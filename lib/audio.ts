/** Ambiente sintético (Web Audio): grave abafado ~120 Hz com pulso de 120 BPM + ruído filtrado. */
let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let filter: BiquadFilterNode | null = null;
let nodes: AudioScheduledSourceNode[] = [];
let on = false;

const BASE_CUTOFF = 240;

export const isAudioOn = () => on;

export function startAudio() {
  if (on) return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const t = ctx.currentTime;

  master = ctx.createGain();
  master.gain.setValueAtTime(0, t);
  master.gain.linearRampToValueAtTime(0.2, t + 1.5);
  master.connect(ctx.destination);

  filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = BASE_CUTOFF;
  filter.Q.value = 3;
  filter.connect(master);

  // Pulso four-on-the-floor: LFO 2 Hz (120 BPM) modulando o ganho do grave
  const pulse = ctx.createGain();
  pulse.gain.value = 0.55;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 2;
  const lfoDepth = ctx.createGain();
  lfoDepth.gain.value = 0.45;
  lfo.connect(lfoDepth).connect(pulse.gain);
  pulse.connect(filter);

  const mk = (type: OscillatorType, f: number, g: number, dest: AudioNode) => {
    const o = ctx!.createOscillator();
    o.type = type; o.frequency.value = f;
    const gn = ctx!.createGain(); gn.gain.value = g;
    o.connect(gn).connect(dest);
    return o;
  };
  const oscs = [
    mk("sine", 60, 0.9, pulse),
    mk("sine", 120, 0.7, pulse),
    mk("sawtooth", 55, 0.25, filter),
    mk("sawtooth", 55.4, 0.25, filter),
  ];

  // Ruído abafado
  const len = ctx.sampleRate * 2;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buf; noise.loop = true;
  const ng = ctx.createGain(); ng.gain.value = 0.12;
  noise.connect(ng).connect(filter);

  nodes = [...oscs, lfo, noise];
  nodes.forEach((n) => n.start());
  on = true;
}

export function stopAudio() {
  if (!on || !ctx || !master) return;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(0, t + 0.6);
  const old = nodes;
  nodes = [];
  setTimeout(() => old.forEach((n) => { try { n.stop(); } catch {} }), 700);
  on = false;
}

/** Abertura transitória do filtro (ex.: ao focar um flyer ou clicar em "Garantir Ingresso"). */
export function openFilter() {
  if (!on || !ctx || !filter) return;
  const t = ctx.currentTime;
  const f = filter.frequency;
  f.cancelScheduledValues(t);
  f.setValueAtTime(f.value, t);
  f.linearRampToValueAtTime(2800, t + 0.25);
  f.setTargetAtTime(BASE_CUTOFF, t + 0.45, 0.5);
}

import { eventName, type HypeEvent } from "@/lib/data";

/** Flyer do evento. Usa a imagem oficial (ev.flyer) ou um flyer tipográfico sobre vídeo de pista. */
export default function Flyer({ ev }: { ev: HypeEvent }) {
  const low = typeof document !== "undefined" && document.documentElement.dataset.perf === "low";
  const c = ev.accent === "volt" ? "#CCFF00" : "#FF1F7D";
  if (ev.flyer) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={ev.flyer} alt={`Flyer ${eventName(ev)}`} className="h-full w-full object-cover" />;
  }
  return (
    <div className="relative h-full w-full overflow-hidden bg-obsidian">
      {low ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/media/hero-poster.webp" alt="" className="absolute inset-0 h-full w-full scale-125 object-cover opacity-80" />
      ) : (
        <video className="absolute inset-0 h-full w-full scale-125 object-cover opacity-80" src="/media/clip-a.mp4"
          autoPlay muted loop playsInline aria-hidden />
      )}
      <div className="absolute inset-0 opacity-50" style={{ background: `linear-gradient(160deg, ${c}, transparent 70%)` }} />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/50" />
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-start justify-between">
          <span className="display text-7xl leading-none" style={{ color: c }}>{ev.day}</span>
          <span className="text-right text-[10px] font-bold uppercase leading-tight tracking-[.25em] text-white/80">
            {ev.month}<br />{ev.weekday}<br />22h–05h
          </span>
        </div>
        <div>
          <p className="display text-4xl text-white">{ev.title}</p>
          {ev.subtitle && <p className="display mt-1 text-2xl" style={{ color: c }}>{ev.subtitle}</p>}
          <p className="mt-3 text-[10px] font-bold uppercase tracking-[.3em] text-white/60">Hype House · Jaraguá · +18</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MessageCircle, Pause, Play, RotateCcw } from "lucide-react";
import { openFilter } from "@/lib/audio";
import { zapLink } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Coloque o vídeo em /public/media/hero.mp4 (e opcionalmente hero.webm / hero-poster.jpg).
const VIDEO = "/media/hero.mp4";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  // O <video> só é criado no cliente: assim `muted` já nasce como propriedade do DOM e o autoplay é liberado
  // (renderizado no servidor, o React perde o `muted` na hidratação e o navegador bloqueia o autoplay).
  const [mountVideo, setMountVideo] = useState(false);
  useEffect(() => setMountVideo(true), []);

  // Toca 5 vezes seguidas e para no último quadro (poupa GPU/bateria). O botão permite pausar/retomar/repetir.
  const MAX_PLAYS = 5;
  const [status, setStatus] = useState<"playing" | "paused" | "done">("playing");
  const control = useRef<() => void>(() => {});

  useEffect(() => {
    const v = vid.current, r = root.current;
    if (!mountVideo || !v || !r) return;
    let plays = 0, visible = true, userPaused = false, done = false;

    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.loop = false;

    const sync = () => {
      if (done || userPaused) return;
      if (visible && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const onEnded = () => {
      plays++;
      if (plays >= MAX_PLAYS) { done = true; v.pause(); setStatus("done"); return; }
      v.currentTime = 0;
      v.play().catch(() => {});
    };
    // Botão: pausa/retoma; ao terminar, reinicia as 5 reproduções
    control.current = () => {
      if (done) { done = false; userPaused = false; plays = 0; v.currentTime = 0; v.play().catch(() => {}); setStatus("playing"); return; }
      if (userPaused) { userPaused = false; v.play().catch(() => {}); setStatus("playing"); }
      else { userPaused = true; v.pause(); setStatus("paused"); }
    };

    v.addEventListener("ended", onEnded);
    v.addEventListener("canplay", sync);
    v.addEventListener("loadeddata", sync);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(r);
    document.addEventListener("visibilitychange", sync);
    sync();

    // Fallback: se o navegador exigir gesto (ex.: iOS em baixa energia), tenta de novo no primeiro toque/rolagem
    const evs = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, sync, { once: true, passive: true }));
    return () => {
      io.disconnect();
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("canplay", sync);
      v.removeEventListener("loadeddata", sync);
      document.removeEventListener("visibilitychange", sync);
      evs.forEach((e) => window.removeEventListener(e, sync));
    };
  }, [mountVideo]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-line]", { yPercent: 110, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.2 });
      gsap.from("[data-fade]", { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.8 });
      // Parallax: o título sobe mais devagar que o vídeo ao rolar
      if (document.documentElement.dataset.perf !== "low") {
        gsap.to("[data-parallax]", {
          yPercent: -18, opacity: 0.2, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={root} className="noise relative flex min-h-[100svh] items-end overflow-hidden pb-24 pt-28 sm:items-center sm:pb-0">
      {/* Fundo: vídeo ampliado e ancorado no topo para cortar marcas d'água no rodapé */}
      <div className="absolute inset-0 overflow-hidden bg-obsidian">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_30%,rgba(255,31,125,.35),transparent),radial-gradient(40%_40%_at_20%_80%,rgba(204,255,0,.12),transparent)]" />
        {/* Poster estático: aparece na hora, antes do vídeo montar e enquanto ele carrega */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/hero-poster.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full origin-top scale-110 object-cover" />
        {mountVideo && (
          <video ref={vid}
            className="absolute inset-0 h-full w-full origin-top scale-110 object-cover"
            autoPlay muted playsInline preload="auto" src={VIDEO}
            poster="/media/hero-poster.webp" aria-hidden="true"
            onError={(e) => ((e.currentTarget as HTMLVideoElement).style.display = "none")}
          />
        )}
        {/* Overlay vertical para contraste (WCAG) */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/40 to-obsidian" />
      </div>

      {mountVideo && (
        <button onClick={() => control.current()} data-cursor="buy"
          aria-label={status === "playing" ? "Pausar vídeo de fundo" : status === "done" ? "Repetir vídeo de fundo" : "Reproduzir vídeo de fundo"}
          className="absolute bottom-5 right-4 z-10 inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-obsidian/60 px-4 text-[11px] font-bold uppercase tracking-widest text-white/80 transition-colors hover:border-volt hover:text-volt sm:right-8">
          {status === "playing" ? <Pause size={14} /> : status === "done" ? <RotateCcw size={14} /> : <Play size={14} />}
          <span className="hidden sm:inline">{status === "playing" ? "Pausar" : status === "done" ? "Repetir" : "Play"}</span>
        </button>
      )}

      <div data-parallax className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <p data-fade className="mb-4 inline-flex items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.25em] text-volt">
          <span className="h-2 w-2 animate-pulse rounded-full bg-volt" /> Uma nova frequência · +18
        </p>

        <h1 className="display text-[clamp(3.6rem,15vw,13rem)]">
          <span className="block overflow-hidden"><span data-line className="block">Tudo acaba</span></span>
          <span className="block overflow-hidden">
            <span data-line className="block">em <span className="text-volt text-glow">Hype</span></span>
          </span>
        </h1>

        <p data-fade className="mt-6 max-w-xl text-base text-white/80 sm:text-lg">
          Eletrônico, pop, funk, brasilidades e pagode no casarão histórico de Jaraguá.
          Sextas e sábados, das 22h às 05h.
        </p>

        <div data-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#agenda" data-cursor="buy" onClick={openFilter} className="btn-volt text-base"><ArrowDown size={18} /> Garantir Ingresso</a>
          <a href="#lista-amiga" data-cursor="buy" className="btn-ghost text-base">
            <MessageCircle size={18} /> Lista Amiga / Reservas
          </a>
        </div>
      </div>
    </section>
  );
}

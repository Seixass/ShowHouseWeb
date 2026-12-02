"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, MessageCircle } from "lucide-react";
import { openFilter } from "@/lib/audio";
import { zapLink } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

// Coloque o vídeo em /public/media/hero.mp4 (e opcionalmente hero.webm / hero-poster.jpg).
const VIDEO = "/media/hero.mp4";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  // Pausa o vídeo quando o hero sai da tela ou a aba fica oculta (poupa GPU/bateria)
  useEffect(() => {
    const v = vid.current, r = root.current;
    if (!v || !r) return;
    // Só abre mão do vídeo com "economia de dados" ou 2G/3G; em celulares fracos ele continua tocando.
    if (document.documentElement.dataset.save === "1") {
      v.pause(); v.querySelector("source")?.remove(); v.load();
      return;
    }
    // React não aplica `muted` de forma confiável na hidratação: sem isso, Chrome/Safari bloqueiam o autoplay.
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");
    v.playsInline = true;

    let visible = true;
    const sync = () => {
      if (visible && !document.hidden) v.play().catch(() => {});
      else v.pause();
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.05 });
    io.observe(r);
    document.addEventListener("visibilitychange", sync);
    v.addEventListener("canplay", sync);
    sync();
    // iOS em modo de baixa energia só libera autoplay após um gesto: tenta de novo no primeiro toque/rolagem
    const kick = () => { sync(); };
    const evs = ["touchstart", "pointerdown", "scroll", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, kick, { once: true, passive: true }));
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      v.removeEventListener("canplay", sync);
      evs.forEach((e) => window.removeEventListener(e, kick));
    };
  }, []);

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
        <video ref={vid}
          className="absolute inset-0 h-full w-full origin-top scale-110 object-cover"
          autoPlay muted loop playsInline preload="auto"
          poster="/media/hero-poster.webp" aria-hidden="true"
          onError={(e) => ((e.currentTarget as HTMLVideoElement).style.display = "none")}
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
        {/* Overlay vertical para contraste (WCAG) */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/40 to-obsidian" />
      </div>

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
          <a href={zapLink("Olá, Hype! Quero a Lista Amiga / Reservas.")} target="_blank" rel="noopener noreferrer" data-cursor="buy" className="btn-ghost text-base">
            <MessageCircle size={18} /> Lista Amiga / Reservas
          </a>
        </div>
      </div>
    </section>
  );
}

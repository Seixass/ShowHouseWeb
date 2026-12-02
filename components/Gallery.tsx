"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import KineticTitle from "./KineticTitle";
import { SHOWCASE } from "@/lib/data";

/** Hero Showcase: imagem 16:9 grande + abas que alternam com fade (sem vídeo, leve). */
export default function Gallery() {
  const [i, setI] = useState(0);
  const cur = SHOWCASE[i];
  const box = useRef<HTMLDivElement>(null);

  // Lanterninha: atualiza variáveis CSS direto no DOM (sem re-render) para manter 60fps
  const onMove = (e: React.PointerEvent) => {
    const el = box.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section id="a-casa" className="relative mx-auto max-w-[1500px] scroll-mt-20 px-4 py-32 sm:px-8">
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <KineticTitle>O casarão de Jaraguá</KineticTitle>
        <p className="max-w-xs text-sm text-white/60">Tijolo aparente, luz vermelha e a pista que não para.</p>
      </div>

      <div ref={box} data-cursor="explore" onPointerMove={onMove}
        className="group relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-surface shadow-[0_40px_120px_-30px_rgba(255,31,125,.35)]">
        {SHOWCASE.map((s, k) => (
          <motion.img key={s.id} src={s.src} alt={s.alt} width={1600} height={900} decoding="async"
            loading={k === 0 ? "eager" : "lazy"}
            initial={false} animate={{ opacity: k === i ? 1 : 0, scale: k === i ? 1 : 1.05 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            aria-hidden={k !== i}
            className="absolute inset-0 h-full w-full object-cover" />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(8,8,10,.7)_100%)]" />
        {/* Spotlight que segue o cursor */}
        <div aria-hidden className="pointer-events-none absolute inset-0 spot opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(255,255,255,.16), transparent 70%)" }} />
        <div aria-hidden className="spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,31,125,.14), transparent 70%)" }} />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian/80 to-transparent" />
        <p className="absolute bottom-5 left-6 display text-3xl text-white sm:text-5xl">{cur.tab.replace(/^\d+\s/, "")}</p>
        <p className="absolute bottom-6 right-6 text-xs font-bold tracking-[.3em] text-white/60">{String(i + 1).padStart(2, "0")} / {String(SHOWCASE.length).padStart(2, "0")}</p>
      </div>

      <div role="tablist" aria-label="Ambientes do casarão" className="-mx-4 mt-5 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:gap-3">
        {SHOWCASE.map((s, k) => (
          <button key={s.id} role="tab" aria-selected={k === i}
            onClick={() => setI(k)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setI(k)}
            className={`min-h-11 shrink-0 snap-start whitespace-nowrap rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-[.18em] transition-colors duration-300 sm:text-sm ${
              k === i ? "border-volt bg-volt text-obsidian" : "border-white/20 text-white/70 hover:border-white/60 hover:text-white"}`}>
            {s.tab}
          </button>
        ))}
      </div>
    </section>
  );
}

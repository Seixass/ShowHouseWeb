"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useScrolledPast } from "@/lib/useScrolled";
import { startAudio, stopAudio } from "@/lib/audio";

const BARS = [
  { h: [30, 100, 45, 80, 30], d: 0.9 },
  { h: [70, 35, 100, 50, 70], d: 1.1 },
  { h: [45, 85, 30, 100, 45], d: 0.8 },
  { h: [90, 40, 75, 35, 90], d: 1.0 },
];

/** Pílula flutuante (canto inferior esquerdo) com equalizador animado. */
export default function AudioToggle() {
  const [on, setOn] = useState(false);
  const past = useScrolledPast(0.7); // sobe para não cobrir o CTA fixo no celular
  const toggle = () => { on ? stopAudio() : startAudio(); setOn(!on); };

  return (
    <button onClick={toggle} aria-pressed={on} aria-label={`Áudio ambiente da pista: ${on ? "ligado" : "desligado"}`}
      className={`fixed left-3 z-50 inline-flex h-11 min-w-11 items-center justify-center gap-3 rounded-full border border-white/10 bg-obsidian/70 px-3 transition-[bottom,color] duration-300 sm:left-4 sm:px-4 md:left-6 md:bottom-6 ${past ? "bottom-[calc(5.25rem+env(safe-area-inset-bottom))]" : "bottom-4"} text-[11px] font-bold uppercase tracking-widest backdrop-blur-md transition-colors md:bottom-6 md:left-6 ${
        on ? "text-volt" : "text-white/60 hover:text-white"}`}>
      <span className="flex h-4 items-end gap-[3px]" aria-hidden>
        {BARS.map((b, i) => (
          <motion.span key={i} className="w-[3px] rounded-full bg-current" style={{ height: "100%", originY: 1 }}
            animate={on ? { scaleY: b.h.map((v) => v / 100) } : { scaleY: 0.2 }}
            transition={on ? { duration: b.d, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }} />
        ))}
      </span>
      <span className="hidden sm:inline">Pista: {on ? "On" : "Off"}</span>
    </button>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { NAV_LINKS, zapLink } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  const cta = zapLink("Olá, Hype! Quero ingressos sem taxa pelo ZapHype.");

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? "glass" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#top" aria-label="Hype House — início"><Logo /></a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-xs font-semibold uppercase tracking-widest text-white/70 transition hover:text-volt lg:text-sm">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={cta} data-cursor="buy" target="_blank" rel="noopener noreferrer"
            className="btn-volt animate-pulseGlow !min-h-10 !px-4 !py-2 text-xs sm:text-sm">
            <MessageCircle size={16} /> ZapHype
          </a>
          <button className="rounded-full p-2 md:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {/* Barra de progresso amarela (transform only) */}
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="h-[2px] origin-left bg-volt shadow-[0_0_10px_#CCFF00]" />

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-4 pb-4 md:hidden"
          >
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}
                  className="display block border-b border-white/10 py-4 text-3xl hover:text-volt">{l.label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import KineticTitle from "./KineticTitle";
import Flyer from "./Flyer";
import { useListaAmiga } from "./ListaAmiga";
import { useAtmosphere } from "./Atmosphere";
import { openFilter } from "@/lib/audio";
import { EVENTS, badgesOf, SYMPLA_URL, eventName, zapLink, type HypeEvent } from "@/lib/data";

const link = "inline-flex min-h-9 items-center gap-1 border-b border-white/30 text-xs font-bold uppercase tracking-widest text-white/70 transition hover:border-volt hover:text-volt";

/** Celular/tablet sem mouse: o flyer abre e fecha só por toque no próprio evento. */
const isTouch = () => typeof window !== "undefined" && window.matchMedia("(hover: none)").matches;

export default function Agenda() {
  const [active, setActive] = useState<string | null>(null);
  const lista = useListaAmiga();
  const setAtmos = useAtmosphere();
  const ev = EVENTS.find((e) => e.id === active) ?? null;

  // Flyer flutuante: segue o cursor com spring e inclina em 3D conforme a posição na tela.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 140, damping: 18 });
  const y = useSpring(py, { stiffness: 140, damping: 18 });
  const rotY = useTransform(x, (v) => (typeof window === "undefined" ? 0 : (v / window.innerWidth - 0.5) * -34));
  const rotX = useTransform(y, (v) => (typeof window === "undefined" ? 0 : (v / window.innerHeight - 0.5) * 24));
  const ul = useRef<HTMLUListElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    px.set(e.clientX + 40);
    py.set(e.clientY - 190);
  };
  const activate = (e: HypeEvent | null) => {
    if (e && e.id !== active) openFilter();
    setActive(e?.id ?? null); setAtmos(e?.accent ?? null);
  };

  return (
    <section id="agenda" className="relative mx-auto max-w-[1500px] scroll-mt-20 px-4 py-32 sm:px-8">
      <div className="mb-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <KineticTitle>Agenda Dez/26</KineticTitle>
        <p className="max-w-xs text-sm text-white/60">Passe o mouse (ou toque) em uma festa. Ingresso no Sympla ou sem taxa no ZapHype.</p>
      </div>

      <ul ref={ul} onPointerMove={onMove} onPointerLeave={(e) => e.pointerType === "mouse" && activate(null)} className="border-t border-white/10">
        {EVENTS.map((e) => {
          const on = active === e.id;
          const dim = active && !on;
          const color = "#CCFF00";
          return (
            <li key={e.id} className={`border-b border-white/10 transition-opacity duration-500 ${dim ? "opacity-25" : ""}`}>
              <div tabIndex={0} role="group" data-cursor="flyer" aria-label={eventName(e)}
                onPointerEnter={(p) => p.pointerType === "mouse" && activate(e)}
                onFocus={() => !isTouch() && activate(e)}
                onBlur={(f) => !isTouch() && !f.currentTarget.contains(f.relatedTarget as Node) && activate(null)}
                onClick={() => isTouch() && activate(on ? null : e)}
                className="grid cursor-pointer grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 py-6 outline-none lg:grid-cols-[110px_1fr_auto] lg:py-8">
                <div className="font-bold uppercase leading-tight tracking-widest text-white/50">
                  <span className="display block text-3xl text-white lg:text-4xl" style={on ? { color } : undefined}>{e.day}.12</span>
                  <span className="text-[11px]">{e.weekday}</span>

                </div>

                <h3 className="display text-[clamp(2.2rem,7.2vw,7rem)] transition-colors duration-300 [-webkit-text-stroke:1.5px_rgba(255,255,255,.6)]"
                  style={{ color: on ? color : "transparent", WebkitTextStrokeColor: on ? color : undefined }}>
                  {e.title}
                  {e.subtitle && <span className="ml-3 block text-[0.38em] tracking-wide lg:inline lg:align-middle">/ {e.subtitle}</span>}
                </h3>

                <div className={`col-span-2 flex flex-wrap items-center gap-x-5 gap-y-1 transition-opacity lg:col-span-1 lg:justify-end ${on ? "opacity-100" : "lg:opacity-40"}`}
                  onClick={(ev) => ev.stopPropagation()}>
                  <a href={SYMPLA_URL} data-cursor="buy" target="_blank" rel="noopener noreferrer" className={link}>Sympla <ArrowUpRight size={12} /></a>
                  <a href={zapLink(`Olá, Hype! Quero ingresso sem taxa para ${eventName(e)} (${e.day}/12).`)} data-cursor="buy" target="_blank" rel="noopener noreferrer"
                    className={`${link} !text-volt !border-volt/60`}>{e.lot.status === "esgotado" ? "Lista de espera" : "ZapHype sem taxa"} <ArrowUpRight size={12} /></a>
                  <button onClick={() => lista(e.id)} className={link}>Lista Amiga</button>
                </div>

                <div className="col-span-2 flex flex-wrap items-center gap-2 lg:col-start-2">
                  {badgesOf(e).map((b) => (
                    <span key={b.text} className={`rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${
                      b.tone === "volt" ? "border-volt/60 bg-volt/10 text-volt" : b.tone === "magenta" ? "border-magenta/60 bg-magenta/10 text-magenta" : "border-white/30 text-white/80"}`}>
                      {b.text}
                    </span>
                  ))}
                  <span className="text-xs font-semibold uppercase tracking-widest text-white/50">
                    {e.lineup ? <>Com <span className="text-white/90">{e.lineup}</span></> : "Line-up em breve"}
                  </span>
                </div>
              </div>

              {/* Mobile/touch: flyer inline */}
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden lg:hidden">
                    <div className="mx-auto mb-6 aspect-[4/5] w-[70%] max-w-xs overflow-hidden rounded-2xl"><Flyer ev={e} /></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {/* Desktop: flyer flutuante com tilt 3D */}
      <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:block" style={{ perspective: 900 }}>
        <AnimatePresence>
          {ev && (
            <motion.div key="fly" style={{ x, y, rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              className="h-[380px] w-[300px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,.7)]">
              <AnimatePresence mode="popLayout">
                <motion.div key={ev.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Flyer ev={ev} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

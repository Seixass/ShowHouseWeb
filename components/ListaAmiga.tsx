"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Send } from "lucide-react";
import { EVENTS, eventName, zapLink } from "@/lib/data";
import { useLenis } from "./SmoothScroll";

const Ctx = createContext<(eventId?: string) => void>(() => {});
export const useListaAmiga = () => useContext(Ctx);

export function ListaAmigaProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [name, setName] = useState("");
  const lenis = useLenis();

  const show = useCallback((id?: string) => {
    if (id) setEventId(id);
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    lenis?.current?.stop();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      lenis?.current?.start();
    };
  }, [open, lenis]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ev = EVENTS.find((x) => x.id === eventId)!;
    const msg = `Olá, quero colocar meu nome na Lista Amiga da festa ${eventName(ev)}!\nNome: ${name.trim()}`;
    window.open(zapLink(msg), "_blank", "noopener");
    setOpen(false);
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-base text-white outline-none transition focus:border-volt";

  return (
    <Ctx.Provider value={show}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.form
              role="dialog" aria-modal="true" aria-label="Lista Amiga"
              onSubmit={submit} onClick={(e) => e.stopPropagation()}
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
              className="relative w-full max-w-md space-y-4 rounded-t-3xl border border-white/10 bg-surface p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
            >
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar"
                className="absolute right-4 top-4 rounded-full p-2 text-white/60 hover:text-white">
                <X size={22} />
              </button>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-volt">Lista Amiga</p>
              <h3 className="display text-4xl">Seu nome na lista</h3>
              <p className="text-sm text-white/60">Digite seu nome e finalize pelo WhatsApp da Hype.</p>

              <label className="block space-y-1 text-sm text-white/70">Nome completo
                <input required autoFocus={typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches} value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
              </label>
              <p className="rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white/80">
                <span className="block text-[10px] font-bold uppercase tracking-[.3em] text-volt">Festa</span>
                {eventName(EVENTS.find((x) => x.id === eventId)!)} · {EVENTS.find((x) => x.id === eventId)!.day}/12
              </p>
              <button type="submit" className="btn-volt w-full"><Send size={18} /> Enviar pelo WhatsApp</button>
              <p className="text-center text-xs text-white/40">Proibido para menores de 18 anos.</p>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

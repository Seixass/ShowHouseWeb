"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, UserPlus } from "lucide-react";
import KineticTitle from "./KineticTitle";
import { EVENTS, eventName, zapLink } from "@/lib/data";

/** Seção dedicada à Lista Amiga: escolhe a festa, digita o nome e finaliza no WhatsApp com a mensagem pronta. */
export default function ListaAmigaSection() {
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [name, setName] = useState("");
  const ev = EVENTS.find((e) => e.id === eventId)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Olá, quero colocar meu nome na Lista Amiga da festa ${eventName(ev)}!\nNome: ${name.trim()}`;
    window.open(zapLink(msg), "_blank", "noopener");
  };

  return (
    <section id="lista-amiga" className="relative mx-auto max-w-[1500px] scroll-mt-20 px-4 py-28 sm:px-8">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.3em] text-volt">
            <UserPlus size={16} /> Entrada facilitada
          </p>
          <KineticTitle>Lista Amiga</KineticTitle>
          <p className="mt-6 max-w-md text-lg text-white/70">
            Coloque seu nome na lista da festa que você quer ir. É só escolher a noite, digitar seu nome e finalizar
            no WhatsApp da Hype. Chame a galera: quanto mais gente na lista, melhor a noite.
          </p>
          <ul className="mt-6 space-y-2 text-sm font-bold uppercase tracking-widest text-white/60">
            <li><span className="text-volt">01 ·</span> Escolha a festa</li>
            <li><span className="text-volt">02 ·</span> Digite seu nome</li>
            <li><span className="text-volt">03 ·</span> Confirme no WhatsApp</li>
          </ul>
        </div>

        <motion.form onSubmit={submit}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}
          className="space-y-6 rounded-3xl border border-white/10 bg-surface p-6 shadow-[0_0_60px_-20px_rgba(204,255,0,.25)] sm:p-8">
          <fieldset>
            <legend className="mb-3 text-xs font-bold uppercase tracking-[.3em] text-white/60">Qual festa?</legend>
            <div className="flex flex-wrap gap-2">
              {EVENTS.map((e) => (
                <button key={e.id} type="button" aria-pressed={e.id === eventId} onClick={() => setEventId(e.id)}
                  className={`min-h-11 rounded-full border px-4 text-xs font-bold uppercase tracking-widest transition-colors ${
                    e.id === eventId ? "border-volt bg-volt text-obsidian" : "border-white/20 text-white/70 hover:border-white/60"}`}>
                  {e.day}/12 · {e.title}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm text-white/60">
              Selecionada: <span className="font-bold text-white">{eventName(ev)}</span>
            </p>
          </fieldset>

          <label className="block text-xs font-bold uppercase tracking-[.3em] text-white/60">
            Seu nome completo
            <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
              placeholder="Nome e sobrenome"
              className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-base font-normal normal-case tracking-normal text-white outline-none transition focus:border-volt" />
          </label>

          <button type="submit" className="btn-volt w-full"><Send size={18} /> Entrar na Lista pelo WhatsApp</button>
          <p className="text-center text-xs text-white/40">Proibido para menores de 18 anos. Apresente documento oficial com foto.</p>
        </motion.form>
      </div>
    </section>
  );
}

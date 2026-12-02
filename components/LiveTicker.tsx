"use client";

import { useEffect, useState } from "react";
import { EVENTS, doorsClose, doorsOpen, eventName, type HypeEvent } from "@/lib/data";
import KineticTitle from "./KineticTitle";

const pad = (n: number) => String(n).padStart(2, "0");

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export default function LiveTicker() {
  const now = useNow();
  const upcoming = now === null ? [] : EVENTS.filter((e) => doorsClose(e).getTime() > now);
  const next: HypeEvent | undefined = upcoming[0];
  const isOpen = !!next && now! >= doorsOpen(next).getTime();
  const target = next ? (isOpen ? doorsClose(next) : doorsOpen(next)).getTime() : 0;
  const diff = Math.max(0, target - (now ?? 0));
  const parts = [
    ["dias", Math.floor(diff / 864e5)],
    ["horas", Math.floor(diff / 36e5) % 24],
    ["min", Math.floor(diff / 6e4) % 60],
    ["seg", Math.floor(diff / 1e3) % 60],
  ] as const;

  const tape = [
    next ? `${isOpen ? "PORTAS ABERTAS" : "PRÓXIMA NOITE"}: ${eventName(next).toUpperCase()}` : "NOVAS DATAS EM BREVE",
    ...upcoming.filter((e) => e.sold !== undefined).map((e) =>
      e.sold! >= 100 ? `${e.day}/12 ${e.title.toUpperCase()} — LOTE ${e.lot.label.toUpperCase()} ESGOTADO`
        : `${e.day}/12 ${e.title.toUpperCase()} — ${e.sold}% DO ${e.lot.label.toUpperCase()} VENDIDO`),
    "LISTA AMIGA ABERTA: GARANTA SEU NOME PELO ZAPHYPE",
    "INGRESSO SEM TAXA NO ZAPHYPE",
    "+18 · DOCUMENTO OFICIAL COM FOTO",
  ];

  return (
    <section id="ao-vivo" aria-label="Painel ao vivo" className="relative py-28">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-8">
        <KineticTitle color="#FF1F7D" gradient="linear-gradient(90deg,#FF1F7D,#ff6fb0 60%,#ffb3d4)">Ao vivo da Hype</KineticTitle>

        <div className="mt-12 grid gap-12 border-t border-white/10 pt-10 lg:grid-cols-2 lg:items-start lg:gap-20">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.3em] text-white/60">
              <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" /><span className="relative h-3 w-3 rounded-full bg-red-500" /></span>
              {!next ? "Sem datas abertas" : isOpen ? "Portas abertas · fechamos às 05h" : "Abertura das portas · 22h"}
            </p>
            <div className="flex gap-4 sm:gap-8" role="timer" aria-live="off">
              {parts.map(([l, v]) => (
                <div key={l} className="text-left">
                  <span className="display block text-[clamp(3.2rem,8vw,7rem)] leading-[.9] tabular-nums text-white">{now === null ? "--" : pad(v)}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[.3em] text-volt">{l}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.3em] text-white/60">Lotes em andamento</p>
          <ul className="space-y-5">
            {upcoming.filter((e) => e.sold !== undefined).slice(0, 4).map((e) => (
              <li key={e.id}>
                <div className="mb-1 flex justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-white/80">{e.day}/12 · {e.title}</span>
                  <span className={e.sold! >= 100 ? "text-magenta" : "text-volt"}>{e.sold! >= 100 ? "Esgotado" : `${e.sold}%`}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-magenta to-volt transition-[width] duration-1000" style={{ width: `${e.sold}%` }} />
                </div>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </div>

      {/* Fita de transmissão */}
      <div className="relative mt-16 flex items-stretch overflow-hidden border-y border-white/15 bg-black/80">
        <div className="z-10 flex shrink-0 items-center gap-2 bg-red-600 px-4 text-xs font-black uppercase tracking-widest sm:px-6">
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" /> Ao vivo
        </div>
        <div className="group flex-1 overflow-hidden py-3">
          <div className="flex w-max animate-tape whitespace-nowrap group-hover:[animation-play-state:paused]">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1} className="flex shrink-0">
                {tape.map((t, i) => (
                  <li key={i} className="px-8 text-sm font-bold uppercase tracking-[.2em] text-white/85">
                    {t} <span className="ml-8 text-volt">///</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
      <p className="mx-auto mt-3 max-w-[1500px] px-4 text-[10px] text-white/30 sm:px-8">* Percentuais de lotes ilustrativos até a integração com a bilheteria.</p>
    </section>
  );
}

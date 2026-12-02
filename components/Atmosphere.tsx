"use client";

import { createContext, useContext, useMemo, useState } from "react";

type Accent = "volt" | "magenta" | null;
const COLORS = { volt: "#CCFF00", magenta: "#FF1F7D" };

const Ctx = createContext<(a: Accent) => void>(() => {});
/** Muda a "temperatura" da luz de fundo (ex.: ao focar um evento na agenda). */
export const useAtmosphere = () => useContext(Ctx);

/**
 * Atmosfera 100% CSS: só `transform` é animado (compositor/GPU), sem filter:blur e sem mix-blend.
 * Suavidade vem de gradientes; no modo de baixo desempenho (html[data-perf=low]) as animações pausam.
 */
export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  const [accent, setAccent] = useState<Accent>(null);
  const c1 = accent === "magenta" ? COLORS.magenta : COLORS.volt; // amarelo é a cor principal
  const c2 = COLORS.magenta;
  const set = useMemo(() => setAccent, []);

  return (
    <Ctx.Provider value={set}>
      <div aria-hidden className="atmos pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
        style={{ "--c1": c1, "--c2": c2 } as React.CSSProperties}>
        <i className="beam" style={{ left: "6%", animationDuration: "16s" }} />
        <i className="beam beam-alt" style={{ left: "46%", animationDuration: "21s", animationDelay: "-6s" }} />
        <i className="beam" style={{ left: "80%", animationDuration: "18s", animationDelay: "-11s" }} />
        <i className="fog" style={{ left: "-20%", top: "10%", animationDuration: "38s" }} />
        <i className="fog fog-alt" style={{ left: "35%", top: "45%", animationDuration: "46s", animationDelay: "-14s" }} />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#08080A_100%)]" />
      </div>
      <div className="relative z-10">{children}</div>
    </Ctx.Provider>
  );
}

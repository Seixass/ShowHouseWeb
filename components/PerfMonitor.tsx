"use client";

import { useEffect } from "react";

/**
 * Mede o FPS real do dispositivo e marca <html data-perf="high|low">.
 * - Qualquer taxa de atualização funciona (60/90/120/144 Hz): animações usam tempo, não frames.
 * - Se a média ficar abaixo de ~45 fps em duas janelas seguidas, ativa o modo "low" (menos efeitos).
 * - Dispositivos com economia de dados / movimento reduzido já começam em "low".
 */
export default function PerfMonitor() {
  useEffect(() => {
    const root = document.documentElement;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    void nav;
    if (!root.dataset.perf) root.dataset.perf = "high";
    if (root.dataset.perf === "low") return; // já decidido pelo script inicial

    let raf = 0, last = 0, frames = 0, start = 0, strikes = 0;
    const WINDOW = 2500;

    const tick = (t: number) => {
      if (!start) { start = last = t; }
      // ignora frames muito longos (aba em segundo plano, troca de aba)
      if (t - last > 500) { start = t; frames = 0; strikes = 0; }
      frames++; last = t;
      if (t - start >= WINDOW) {
        const fps = (frames * 1000) / (t - start);
        strikes = fps < 45 ? strikes + 1 : 0;
        root.dataset.fps = String(Math.round(fps));
        if (strikes >= 2) { root.dataset.perf = "low"; return; } // para de medir
        start = t; frames = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    // aguarda o carregamento inicial assentar
    const id = setTimeout(() => { raf = requestAnimationFrame(tick); }, 2500);
    return () => { clearTimeout(id); cancelAnimationFrame(raf); };
  }, []);
  return null;
}

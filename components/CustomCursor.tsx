"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "flyer" | "buy" | "explore";
const LABEL: Partial<Record<Mode, string>> = { flyer: "Ver flyer", explore: "Explorar" };
const SIZE: Record<Mode, number> = { default: 12, flyer: 64, buy: 60, explore: 84 };

/** Cursor customizado (só desktop com mouse). Use data-cursor="flyer|buy|explore" nos elementos. */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40, mass: 0.4 });
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40, mass: 0.4 });
  const magnet = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const release = () => { if (magnet.current) { magnet.current.style.transform = ""; magnet.current = null; } };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]") ?? null;
      const m = (el?.dataset.cursor as Mode | undefined) ?? "default";
      setMode((p) => (p === m ? p : m));

      if (m === "buy" && el) {
        // Magnetismo: anel é puxado ao centro do botão e o botão é puxado levemente ao cursor
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        x.set(e.clientX + (cx - e.clientX) * 0.35);
        y.set(e.clientY + (cy - e.clientY) * 0.35);
        if (magnet.current !== el) release();
        magnet.current = el;
        el.style.transition = "transform .15s ease-out";
        el.style.transform = `translate(${(e.clientX - cx) * 0.18}px, ${(e.clientY - cy) * 0.28}px)`;
      } else {
        release();
        x.set(e.clientX); y.set(e.clientY);
      }
    };
    const leave = () => { release(); setMode("default"); };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
      release();
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = SIZE[mode];

  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[200] mix-blend-difference">
      <motion.div
        animate={{ width: size, height: size, backgroundColor: mode === "buy" ? "rgba(204,255,0,0)" : "#CCFF00", borderWidth: mode === "buy" ? 2 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border-solid border-volt">
        <motion.span animate={{ opacity: LABEL[mode] ? 1 : 0, scale: LABEL[mode] ? 1 : 0.6 }}
          className="px-1 text-center text-[10px] font-black uppercase leading-none tracking-wider text-obsidian">
          {LABEL[mode]}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

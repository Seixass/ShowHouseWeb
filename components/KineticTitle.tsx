"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** Título vazado (text-stroke) que se preenche com neon conforme entra na tela. */
export default function KineticTitle({ children, className = "", color = "#CCFF00", gradient }: {
  children: string; className?: string; color?: string; gradient?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.92", "start 0.35"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const base = "display text-[clamp(3rem,9vw,7rem)] break-words";

  return (
    <h2 ref={ref} className={`relative ${base} ${className}`}>
      <span className="text-transparent [-webkit-text-stroke:1.5px_rgba(204,255,0,.5)]">{children}</span>
      <motion.span aria-hidden data-kfill className="absolute inset-0"
        style={gradient
          ? { clipPath: clip, backgroundImage: gradient, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
          : { clipPath: clip, color, textShadow: `0 0 48px ${color}88` }}>
        {children}
      </motion.span>
    </h2>
  );
}

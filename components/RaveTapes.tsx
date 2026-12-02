"use client";

import { useEffect, useRef } from "react";
import { useScroll, useSpring, useVelocity } from "framer-motion";

const T1 = "TUDO ACABA EM HYPE • SEX + SÁB DAS 22H ÀS 05H • JARAGUÁ • MACEIÓ • ";
const T2 = "INGRESSOS SEM TAXA NO ZAPHYPE • CLASSIFICAÇÃO +18 • PROIBIDO FICAR PARADO • ";

/**
 * Fita infinita via Web Animations API: só `transform`, executado no compositor (independe do JS por frame),
 * logo acompanha 60/120/144 Hz. A aceleração com o scroll muda apenas `playbackRate`.
 */
function Tape({ text, dir, rotate, className, register }: {
  text: string; dir: 1 | -1; rotate: number; className: string; register: (a: Animation) => () => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const frames = dir === -1
      ? [{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(-25%,0,0)" }]
      : [{ transform: "translate3d(-25%,0,0)" }, { transform: "translate3d(0,0,0)" }];
    const anim = el.animate(frames, { duration: 40000, iterations: Infinity, easing: "linear" });
    return register(anim);
  }, [dir, register]);

  return (
    <div aria-hidden className={`absolute inset-x-0 ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <div ref={track} className="flex w-max whitespace-nowrap will-change-transform">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="display shrink-0 px-2 text-3xl sm:text-5xl">{text}</span>
        ))}
      </div>
    </div>
  );
}

export default function RaveTapes() {
  const anims = useRef(new Set<Animation>());
  const register = useRef((a: Animation) => { anims.current.add(a); return () => { anims.current.delete(a); a.cancel(); }; }).current;

  const { scrollY } = useScroll();
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  useEffect(() => smooth.on("change", (v) => {
    const rate = 1 + Math.min(Math.abs(v) / 3000, 1) * 3; // até 4x
    anims.current.forEach((a) => (a.playbackRate = rate));
  }), [smooth]);

  return (
    <div className="relative z-20 -my-6 h-44 overflow-hidden sm:h-52" role="presentation">
      <span className="sr-only">Tudo acaba em Hype. Sexta e sábado, das 22h às 05h. Ingressos sem taxa no ZapHype. Classificação 18 anos.</span>
      {/* Trilho 115vw centralizado: as fitas vazam a tela inteira, sem cortes secos nas laterais */}
      <div className="relative -ml-[7.5vw] h-full w-[115vw]">
        <Tape text={T1} dir={-1} rotate={-2} register={register}
          className="top-8 z-10 border-y border-black bg-volt py-3 text-obsidian shadow-[0_10px_40px_rgba(0,0,0,.5)]" />
        <Tape text={T2} dir={1} rotate={1.5} register={register}
          className="top-[5.6rem] z-0 border-y border-magenta bg-obsidian py-3 text-magenta shadow-[0_0_30px_rgba(255,31,125,.5)] sm:top-[6.2rem]" />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Disc3, Lightbulb, Zap, QrCode, type LucideIcon } from "lucide-react";
import KineticTitle from "./KineticTitle";

gsap.registerPlugin(ScrollTrigger);

// DADOS FICTÍCIOS (placeholder de layout). Confirme as especificações reais antes de publicar.
const CARDS: { icon: LucideIcon; eyebrow: string; title: string; stat: string; unit: string; text: string }[] = [
  { icon: Disc3, eyebrow: "Som", title: "Sistema Line Array", stat: "120", unit: "dB", text: "Pressão sonora de pista com isolamento acústico dedicado." },
  { icon: Lightbulb, eyebrow: "Luz & Clima", title: "Iluminação Cinética", stat: "18", unit: "°C", text: "Feixes de laser volumétricos e ambiente climatizado." },
  { icon: Zap, eyebrow: "Bar Ágil", title: "Fluxo Contínuo", stat: "<3", unit: "min", text: "3 estações de bar independentes. Espera média inferior a 3 minutos." },
  { icon: QrCode, eyebrow: "Portaria", title: "Acesso Priority", stat: "QR", unit: "check-in", text: "Fila rápida com check-in por QR Code para ingressos antecipados." },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-bento]", {
        opacity: 0, y: 40, duration: 0.7, ease: "power3.out", stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experiencia" ref={root} className="mx-auto max-w-[1500px] scroll-mt-20 px-4 py-28 sm:px-8">
      <KineticTitle className="mb-12">Experiência Hype</KineticTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {CARDS.map(({ icon: Icon, eyebrow, title, stat, unit, text }) => (
          <article key={title} data-bento
            className="group relative flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7 overflow-hidden rounded-3xl border border-white/10 bg-surface/90 p-5 transition-[border-color,box-shadow] duration-500 hover:border-[#CCFF00]/50 hover:shadow-[0_0_25px_rgba(204,255,0,0.15)] sm:p-6">
            <div aria-hidden className="absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,31,125,.28),transparent)] transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70" />
            <p className="display relative flex shrink-0 items-baseline gap-1 text-[clamp(3.5rem,8vw,5.5rem)] text-white sm:min-w-[9rem]">
              {stat}<span className="text-[.3em] text-volt">{unit}</span>
            </p>
            <div className="relative min-w-0 sm:border-l sm:border-white/10 sm:pl-7">
              <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.3em] text-volt">
                <Icon size={14} /> {eyebrow}
              </p>
              <h3 className="display text-xl sm:text-2xl">{title}</h3>
              <p className="mt-1 text-sm text-white/65">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

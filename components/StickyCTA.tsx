"use client";

import { MessageCircle } from "lucide-react";
import { zapLink } from "@/lib/data";
import { useScrolledPast } from "@/lib/useScrolled";

/** CTA fixo na base, ao alcance do polegar (só telas pequenas). Só aparece depois do hero, para não duplicar os botões dele. */
export default function StickyCTA() {
  const past = useScrolledPast(0.7);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))] transition-all duration-300 md:hidden ${
      past ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`}>
      <a href={zapLink("Olá, Hype! Quero ingresso sem taxa pelo ZapHype.")} target="_blank" rel="noopener noreferrer"
        tabIndex={past ? 0 : -1}
        className="btn-volt w-full shadow-[0_8px_40px_rgba(204,255,0,.35)]">
        <MessageCircle size={18} /> Ingresso sem taxa · ZapHype
      </a>
    </div>
  );
}

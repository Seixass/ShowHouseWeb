import Logo from "./Logo";
import { HOUSE, NAV_LINKS, zapLink } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pb-28 pt-16 sm:pb-12">
      <p aria-hidden className="display pointer-events-none select-none whitespace-nowrap text-center text-[22vw] text-white/[0.04]">TUDO ACABA EM HYPE</p>
      <div className="relative mx-auto -mt-[8vw] grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-white/60">Uma nova frequência.<br />{HOUSE.address}</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold uppercase tracking-widest text-white/70">
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href} className="hover:text-volt">{l.label}</a>)}
        </nav>
        <div className="text-sm text-white/60">
          <p>ZapHype</p>
          <a href={zapLink("Olá, Hype!")} target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-volt">{HOUSE.whatsappDisplay}</a>
        </div>
      </div>
      <div className="relative mx-auto mt-12 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs leading-relaxed text-white/40 sm:px-6">
        <p className="font-bold text-white/70">⚠ PROIBIDA A ENTRADA DE MENORES DE 18 ANOS. Apresente documento oficial com foto.</p>
        <p className="mt-1">Beba com moderação. Se beber, não dirija. © {new Date().getFullYear()} Hype House Maceió. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

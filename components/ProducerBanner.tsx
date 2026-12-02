import { ArrowUpRight } from "lucide-react";
import { PRODUCER_LINK } from "@/lib/data";

/** Banner fino para produtoras: aluguel do casarão para eventos externos. */
export default function ProducerBanner() {
  return (
    <section aria-label="Aluguel do espaço" className="relative mx-auto max-w-[1500px] px-4 pb-24 sm:px-8">
      <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-full border border-white/10 bg-surface/90 px-8 py-6 md:flex-row md:items-center md:px-12 max-md:rounded-3xl">
        <div aria-hidden className="pointer-events-none absolute -left-20 top-1/2 h-48 w-96 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,31,125,.3),transparent)]" />
        <p className="display relative text-2xl sm:text-3xl lg:text-4xl">
          Tem uma festa ou projeto? <span className="text-volt">Traga seu evento para o casarão da Hype.</span>
        </p>
        <a href={PRODUCER_LINK} target="_blank" rel="noopener noreferrer" className="btn-volt relative shrink-0">
          Falar no ZapHype <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

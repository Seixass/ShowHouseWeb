import KineticTitle from "./KineticTitle";
import { Clock, MapPin, Navigation, ShieldAlert } from "lucide-react";
import { HOUSE, MAPS_EMBED, MAPS_URL } from "@/lib/data";

export default function Location() {
  return (
    <section id="como-chegar" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-24 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-8 border-l-2 border-volt/60 pl-6 sm:pl-10 p-8 sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-volt">Como chegar</p>
            <KineticTitle className="mt-3 !text-[clamp(2.8rem,7vw,5.5rem)]">Coração de Jaraguá</KineticTitle>
          </div>
          <ul className="space-y-5 text-lg">
            <li className="flex gap-4"><MapPin className="mt-1 shrink-0 text-volt" />
              <span>{HOUSE.address}<br /><span className="text-white/50">CEP {HOUSE.cep}</span></span></li>
            <li className="flex gap-4"><Clock className="mt-1 shrink-0 text-volt" /><span>{HOUSE.hours}</span></li>
            <li className="flex gap-4"><ShieldAlert className="mt-1 shrink-0 text-volt" /><span>Classificação {HOUSE.age} anos</span></li>
          </ul>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-volt w-full sm:w-fit">
            <Navigation size={18} /> Traçar Rota no Maps
          </a>
        </div>
        <div className="min-h-[360px] overflow-hidden rounded-3xl border border-white/10">
          <iframe title="Mapa da Hype House Maceió" src={MAPS_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full min-h-[360px] rounded-2xl filter invert-[0.9] hue-rotate-[180deg] contrast-[1.2] grayscale-[0.3]" />
        </div>
      </div>
    </section>
  );
}

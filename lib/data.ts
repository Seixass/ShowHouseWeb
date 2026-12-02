export const HOUSE = {
  name: "Hype House Maceió",
  address: "R. Barão de Jaraguá, 725 - Jaraguá, Maceió - AL",
  cep: "57022-140",
  hours: "Sextas e Sábados, das 22h às 05h",
  age: "+18",
  whatsappDisplay: "(82) 98772-8525",
  whatsappNumber: "5582987728525",
};

// TODO: troque pelo link real da página da Hype House no Sympla.
export const SYMPLA_URL = "https://www.sympla.com.br/";

export const zapLink = (msg: string) =>
  `https://wa.me/${HOUSE.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${HOUSE.address} ${HOUSE.cep}`
)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  `${HOUSE.address} ${HOUSE.cep}`
)}&output=embed`;

export type LotStatus = "esgotado" | "ativo" | "proximo" | "em-breve";

export interface HypeEvent {
  id: string;
  day: string; // "04"
  month: string; // "DEZ"
  weekday: "Sex" | "Sáb";
  title: string;
  subtitle?: string;
  time?: string;
  featured?: boolean;
  accent: "volt" | "magenta";
  // Status de lote ilustrativo — atualize conforme a bilheteria real.
  lot: { label: string; status: LotStatus };
  /** % de ingressos do lote atual vendidos. DADO ILUSTRATIVO: atualize com a bilheteria real. */
  sold?: number;
  /** DJs e atrações de destaque. Confirme cada line-up com a produção/Instagram oficial. */
  lineup?: string;
  /** Lista Amiga aberta para este evento (ilustrativo: atualize conforme a operação). */
  listaAberta?: boolean;
  /** Caminho do flyer oficial (ex.: /media/flyers/pabllo.jpg). Sem ele, usa-se o flyer tipográfico. */
  flyer?: string;
}

export const EVENTS: HypeEvent[] = [
  { id: "2026-12-04", listaAberta: true, sold: 78, day: "04", month: "DEZ", weekday: "Sex", title: "Festa da Pabllo", subtitle: "The Eras", time: "A partir das 22h", featured: true, accent: "magenta", lot: { label: "2º Lote", status: "ativo" } },
  { id: "2026-12-05", sold: 100, day: "05", month: "DEZ", weekday: "Sáb", title: "Festa da Patroa", subtitle: "Festejos do Brasil", time: "A partir das 22h", featured: true, accent: "volt", lot: { label: "1º Lote", status: "esgotado" } },
  { id: "2026-12-11", listaAberta: true, sold: 41, day: "11", month: "DEZ", weekday: "Sex", title: "Mística Produções", accent: "magenta", lot: { label: "1º Lote", status: "ativo" } },
  { id: "2026-12-12", listaAberta: true, sold: 36, day: "12", month: "DEZ", weekday: "Sáb", title: "Carnaval Fora de Época", accent: "volt", lot: { label: "1º Lote", status: "ativo" } },
  { id: "2026-12-18", sold: 12, lineup: "DJ Ramemes e convidados",  day: "18", month: "DEZ", weekday: "Sex", title: "Hype Club", subtitle: "Eletrônica Experience", accent: "magenta", lot: { label: "Em breve", status: "proximo" } },
  { id: "2026-12-19", sold: 8, day: "19", month: "DEZ", weekday: "Sáb", title: "Summer Eletrohype", subtitle: "Verão da Hype", accent: "volt", lot: { label: "Em breve", status: "proximo" } },
  { id: "2026-12-26", day: "26", month: "DEZ", weekday: "Sáb", title: "Festa da Patroa", subtitle: "Especial de Fim de Ano", accent: "volt", lot: { label: "Em breve", status: "em-breve" } },
];

export const eventName = (e: HypeEvent) =>
  e.subtitle ? `${e.title}: ${e.subtitle}` : e.title;

export const MARQUEE_TEXT = "HYPE • JARAGUÁ • MACEIÓ • SEX + SÁB • 22H ÀS 05H • TUDO ACABA EM HYPE •";

export const NAV_LINKS = [
  { href: "#agenda", label: "Agenda" },
  { href: "#lista-amiga", label: "Lista Amiga" },
  { href: "#a-casa", label: "A Casa" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#como-chegar", label: "Como Chegar" },
];


/** Início das portas (22h, horário de Maceió, UTC-3) e fim (05h do dia seguinte). */
export const doorsOpen = (e: HypeEvent) => new Date(`${e.id}T22:00:00-03:00`);
export const doorsClose = (e: HypeEvent) => new Date(doorsOpen(e).getTime() + 7 * 3600 * 1000);

// Vitrine da galeria (WebP 16:9, 1600x900). Fotos reais do casarão (pista, tijolos, bar, pátio).
// A aba 02 (lasers) ainda usa um frame de vídeo de pista — troque por foto real com o mesmo nome (lasers.webp).
export const SHOWCASE = [
  { id: "pista", tab: "01 Pista principal", src: "/media/gallery/pista.webp", alt: "Pista do casarão em luz vermelha, com a cabine do DJ ao fundo" },
  { id: "lasers", tab: "02 Feixes de laser", src: "/media/gallery/lasers.webp", alt: "Feixes de laser verdes e magenta cortando a fumaça" },
  { id: "casarao", tab: "03 Casarão de tijolos", src: "/media/gallery/casarao.webp", alt: "Corredor do casarão com pilares de tijolo aparente e telhado de madeira" },
  { id: "bar", tab: "04 Bar central", src: "/media/gallery/bar.webp", alt: "Bar com estrutura laranja, folhagens e lâmpadas sob o telhado histórico" },
  { id: "patio", tab: "05 Pátio", src: "/media/gallery/patio.webp", alt: "Pátio com pilar de tijolo, muro branco curvo e iluminação quente" },
];

export const badgesOf = (e: HypeEvent) => {
  const b: { text: string; tone: "volt" | "magenta" | "white" }[] = [];
  if (e.lot.status === "esgotado") b.push({ text: "Esgotado", tone: "magenta" });
  else {
    if (e.lot.status === "ativo") b.push({ text: `LOTE ${e.lot.label.replace(/\D/g, "")}`.trim(), tone: "volt" });
    if (e.sold !== undefined && e.sold >= 70) b.push({ text: "Esgotando", tone: "magenta" });
  }
  if (e.listaAberta) b.push({ text: "Lista Amiga aberta", tone: "volt" });
  return b;
};

export const PRODUCER_LINK = zapLink("Olá! Tenho um projeto de evento e quero realizar no casarão da Hype House. Podem me passar informações sobre o aluguel do espaço e valores?");

import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import PerfMonitor from "@/components/PerfMonitor";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

const display = Anton({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Hype House Maceió — Tudo acaba em Hype",
  description:
    "Casa noturna no coração de Jaraguá, Maceió. Sextas e sábados, das 22h às 05h. Agenda, ingressos sem taxa no ZapHype e Lista Amiga.",
  openGraph: {
    title: "Hype House Maceió — Tudo acaba em Hype",
    description: "Uma nova frequência. Sex + Sáb, 22h às 05h em Jaraguá.",
    locale: "pt_BR",
    type: "website",
  },
};
export const viewport: Viewport = { themeColor: "#08080A" };

/** Roda antes da hidratação: celulares fracos/antigos, economia de dados e "reduzir movimento" entram em modo leve. */
const PERF_SCRIPT = `(function(){try{var n=navigator,d=document.documentElement,c=n.connection||{},coarse=matchMedia("(pointer:coarse)").matches,reduced=matchMedia("(prefers-reduced-motion:reduce)").matches,mem=n.deviceMemory||8,cores=n.hardwareConcurrency||8,small=Math.min(screen.width,screen.height)<=480,slow=/2g|3g/.test(c.effectiveType||"");var low=reduced||c.saveData||slow||mem<=3||(coarse&&(cores<=6||small&&mem<=4));d.dataset.perf=low?"low":"high";if(c.saveData||slow)d.dataset.save="1";if(coarse)d.dataset.touch="1"}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PERF_SCRIPT }} />
      </head>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <CustomCursor />
        <PerfMonitor />
      </body>
    </html>
  );
}

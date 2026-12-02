import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RaveTapes from "@/components/RaveTapes";
import Agenda from "@/components/Agenda";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import LiveTicker from "@/components/LiveTicker";
import { AtmosphereProvider } from "@/components/Atmosphere";
import Location from "@/components/Location";
import ProducerBanner from "@/components/ProducerBanner";
import AudioToggle from "@/components/AudioToggle";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import { ListaAmigaProvider } from "@/components/ListaAmiga";

export default function Home() {
  return (
    <AtmosphereProvider>
    <ListaAmigaProvider>
      <Navbar />
      <main>
        <Hero />
        <RaveTapes />
        <Agenda />
        <Experience />
        <Gallery />
        <LiveTicker />
        <Location />
        <ProducerBanner />
      </main>
      <Footer />
      <StickyCTA />
      <AudioToggle />
    </ListaAmigaProvider>
    </AtmosphereProvider>
  );
}

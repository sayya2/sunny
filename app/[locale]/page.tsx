import Hero from "../components/Hero";
import SectionOverview from "../components/SectionOverview";
import About from "../components/About";
import Rooms from "../components/Rooms";
import Restaurant from "../components/Restaurant";
import Excursions from "../components/Excursions";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <SectionOverview />
      <About />
      <Rooms />
      <Restaurant />
      <Excursions />
      <Gallery />
      <Contact />
    </main>
  );
}

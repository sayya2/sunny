import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Rooms from "./components/Rooms";
import Restaurant from "./components/Restaurant";
import Excursions from "./components/Excursions";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Restaurant />
        <Excursions />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Benefits from "./components/Benefits";
import Pricing from "./components/Pricing";
import LocationMap from "./components/LocationMap";
import ContactCTA from "./components/ContactCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Features />
        <Gallery />
        <Benefits />
        <Pricing />
        <LocationMap />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

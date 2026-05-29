import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Certifications from "../components/Certifications";
import TherapeuticAreas from "../components/TherapeuticAreas";
import ExportMarkets from "../components/ExportMarkets";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Certifications />
      <TherapeuticAreas />
      <ExportMarkets />
      <ContactSection />
      <Footer />
    </>
  );
}
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseAlaska";
import Certifications from "../components/Certifications";
import DosageForms from "../components/DosageForms";
import TherapeuticAreas from "../components/TherapeuticAreas";
import GlobalPresence from "../components/GlobalPresence";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import CompanyHighlights from "../components/CompanyHighlights";
import VisionMission from "../components/VisionMission";
import TrustedWorldwide from "@/components/TrustedWorldwide";
import WhyChooseAlaska from "@/components/WhyChooseAlaska";
import RFQForm from "@/components/RFQForm";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <TrustedWorldwide />

        <WhyChooseAlaska />

        <CompanyHighlights />

        <Certifications />

        <DosageForms />

        <TherapeuticAreas />

        <GlobalPresence />

        <VisionMission />

        <section id="rfq">
  <RFQForm />
</section>

        <section id="contact">
  <ContactSection />
</section>
        

      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
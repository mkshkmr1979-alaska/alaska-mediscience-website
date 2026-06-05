import Hero from "../components/Hero";
import Certifications from "../components/Certifications";
import DosageForms from "../components/DosageForms";
import TherapeuticAreas from "../components/TherapeuticAreas";
import GlobalPresence from "../components/GlobalPresence";
import ContactSection from "../components/ContactSection";
import CompanyHighlights from "../components/CompanyHighlights";
import VisionMission from "../components/VisionMission";

import TrustedWorldwide from "@/components/TrustedWorldwide";
import WhyChooseAlaska from "@/components/WhyChooseAlaska";
import RFQForm from "@/components/RFQForm";

export default function Home() {
  return (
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
  );
}
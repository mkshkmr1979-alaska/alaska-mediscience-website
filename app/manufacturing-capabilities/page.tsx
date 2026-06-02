import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import ManufacturingHero from "../../components/ManufacturingHero";
import FacilityGallery from "../../components/FacilityGallery";
import ProductionCapacity from "../../components/ProductionCapacity";
import QualityLaboratory from "../../components/QualityLaboratory";
import QualityStandards from "../../components/QualityStandards";
import TechnicalTeam from "../../components/TechnicalTeam";

export default function ManufacturingCapabilitiesPage() {
  return (
    <>
      <Navbar />

      <ManufacturingHero />

      <FacilityGallery />

      <ProductionCapacity />

      <QualityLaboratory />

      <QualityStandards />

      <TechnicalTeam />

      <Footer />
    </>
  );
}
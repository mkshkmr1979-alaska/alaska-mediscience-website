import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductPortfolioCTA from "../../components/ProductPortfolioCTA";

export const metadata = {
  title: "Pharmaceutical Product Catalogue | Alaska Mediscience",
  description:
    "Explore Alaska Mediscience pharmaceutical product portfolio across multiple therapeutic categories and dosage forms.",
};

export default function ProductCataloguePage() {
  const therapeuticAreas = [
    "Anti-Infectives",
    "Cardiology",
    "Diabetology",
    "Gastroenterology",
    "Neurology",
    "Orthopaedics",
    "Respiratory Care",
    "Dermatology",
    "Gynaecology",
    "Paediatrics",
    "Urology",
    "Nutraceuticals",
  ];

  const dosageForms = [
    "Tablets",
    "Capsules",
    "Softgel Capsules",
    "Dry Syrups",
    "Oral Liquids",
    "Injectables",
    "Ointments",
    "Creams",
    "Powders",
    "Sachets",
    "Protein Supplements",
    "Nutraceuticals",
  ];

  return (
    <>
      <Navbar />

      {/* Hero */}

      <section className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-flex px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
            Product Portfolio
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            Comprehensive Pharmaceutical Catalogue
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-slate-200">
            Offering a broad range of pharmaceutical and nutraceutical
            products across multiple therapeutic categories and dosage
            forms for global healthcare markets.
          </p>

        </div>

      </section>

      {/* Stats */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-5xl font-bold text-blue-900">1000+</h3>
              <p className="mt-3 text-slate-600">Products</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">20+</h3>
              <p className="mt-3 text-slate-600">Therapeutic Areas</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">12+</h3>
              <p className="mt-3 text-slate-600">Dosage Forms</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">20+</h3>
              <p className="mt-3 text-slate-600">Export Markets</p>
            </div>

          </div>

        </div>

      </section>

      {/* Therapeutic Areas */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Therapeutic Categories
            </h2>

          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

            {therapeuticAreas.map((area) => (
              <div
                key={area}
                className="bg-white rounded-2xl p-8 border hover:shadow-lg transition text-center"
              >
                <h3 className="font-semibold text-lg">
                  {area}
                </h3>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Dosage Forms */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Available Dosage Forms
            </h2>

          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

            {dosageForms.map((form) => (
              <div
                key={form}
                className="bg-slate-50 rounded-2xl p-8 border hover:shadow-lg transition text-center"
              >
                <h3 className="font-semibold text-lg">
                  {form}
                </h3>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* Product Portfolio Download */}

<section className="py-24 bg-blue-900 text-white">

  <div className="max-w-5xl mx-auto text-center px-6">

    <h2 className="text-7xl font-bold">
      Download Global Product Portfolio
    </h2>

    <p className="mt-6 text-blue-100">
      Access our complete pharmaceutical and nutraceutical
      product portfolio designed for distributors,
      importers, healthcare institutions and private label partners.
    </p>

    <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-blue-100">

      <span>✓ Contract Manufacturing</span>

      <span>✓ Private Label Solutions</span>

      <span>✓ Export Documentation Support</span>

      <span>✓ Regulatory Assistance</span>

    </div>

    <div className="mt-10 flex justify-center">
  <ProductPortfolioCTA />
</div>

  </div>

</section>

      {/* CTA */}

      <section className="py-24 bg-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Looking for Specific Products?
          </h2>

          <p className="mt-6 text-slate-600">
            Contact our business development team for product lists,
            private label opportunities and contract manufacturing
            requirements.
          </p>

          <a
            href="/#contact"
            className="inline-flex mt-8 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold"
          >
            Request Product Information
          </a>

        </div>

      </section>

      <Footer />
    </>
  );
}
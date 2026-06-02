import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";

export const metadata: Metadata = {
  title:
    "Private Label Pharmaceutical & Nutraceutical Manufacturing | Alaska Mediscience",

  description:
    "Launch your own pharmaceutical or nutraceutical brand with Alaska Mediscience. Private label manufacturing solutions supported by WHO GMP, EU GMP and PIC/S compliant facilities.",
};

export default function PrivateLabelPage() {
  return (
    <>
      <Navbar />

      <main>

        {/* Hero Section */}

        <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white py-24">

          <div className="max-w-7xl mx-auto px-6">

            <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
              Private Label Solutions
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold mt-8 mb-8 leading-tight">
              Build Your Own Pharmaceutical & Nutraceutical Brand
            </h1>

            <p className="max-w-3xl text-xl text-slate-300">
              Alaska Mediscience helps distributors, importers and healthcare
              businesses launch their own brands through comprehensive private
              label manufacturing and export solutions.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="/#contact"
                className="bg-emerald-600 hover:bg-emerald-700 px-8 py-4 rounded-xl font-semibold transition"
              >
                Request Proposal
              </a>

              <a
                href="/catalogue.pdf"
                target="_blank"
                className="border border-white px-8 py-4 rounded-xl font-semibold"
              >
                Download Catalogue
              </a>

            </div>

          </div>

        </section>

        {/* Overview */}

        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold mb-8">
              End-to-End Private Label Manufacturing
            </h2>

            <p className="text-slate-600 text-lg leading-relaxed max-w-4xl">
              We support partners seeking to establish and expand their own
              pharmaceutical and nutraceutical brands through globally compliant
              manufacturing facilities. Our solutions cover product selection,
              formulation support, packaging development, branding assistance,
              regulatory documentation and export logistics.
            </p>

          </div>

        </section>

        {/* Services */}

        <section className="py-24 bg-slate-50">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold text-center mb-16">
              Private Label Services
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

              {[
                "Brand Development",
                "Product Selection",
                "Custom Packaging",
                "Artwork Design Support",
                "Regulatory Documentation",
                "Export Logistics Support",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-3xl p-8 border shadow-sm hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-semibold">
                    {item}
                  </h3>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Product Categories */}

        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold text-center mb-16">
              Product Categories
            </h2>

            <div className="grid md:grid-cols-2 gap-8">

              <div className="bg-slate-50 rounded-3xl p-10">

                <h3 className="text-3xl font-bold mb-6">
                  Pharmaceuticals
                </h3>

                <ul className="space-y-3 text-lg">
                  <li>✓ Tablets</li>
                  <li>✓ Capsules</li>
                  <li>✓ Softgel Capsules</li>
                  <li>✓ Injectables</li>
                  <li>✓ Therapeutic Formulations</li>
                </ul>

              </div>

              <div className="bg-slate-50 rounded-3xl p-10">

                <h3 className="text-3xl font-bold mb-6">
                  Nutraceuticals
                </h3>

                <ul className="space-y-3 text-lg">
                  <li>✓ Vitamins</li>
                  <li>✓ Minerals</li>
                  <li>✓ Wellness Supplements</li>
                  <li>✓ Health & Nutrition Products</li>
                </ul>

              </div>

            </div>

          </div>

        </section>

        {/* Why Choose Us */}

        <section className="py-24 bg-slate-50">

          <div className="max-w-7xl mx-auto px-6">

            <h2 className="text-5xl font-bold text-center mb-16">
              Why Choose Alaska Mediscience
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

              {[
                "WHO GMP Standards",
                "EU GMP Compliance",
                "PIC/S GMP Compliance",
                "Global Export Experience",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white rounded-3xl p-8 text-center shadow-sm"
                >
                  <h3 className="font-semibold text-lg">
                    {item}
                  </h3>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="py-24 bg-gradient-to-r from-blue-900 to-emerald-700 text-white">

          <div className="max-w-5xl mx-auto px-6 text-center">

            <h2 className="text-5xl font-bold mb-8">
              Ready To Launch Your Brand?
            </h2>

            <p className="text-xl text-slate-200 mb-10">
              Contact Alaska Mediscience to discuss your private label
              pharmaceutical or nutraceutical requirements.
            </p>

            <a
              href="/#contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
            >
              Request Private Label Proposal
            </a>

          </div>

        </section>

      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
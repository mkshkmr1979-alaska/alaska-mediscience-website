import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";

import {
  Factory,
  PackageCheck,
  FileCheck,
  Globe,
  ShieldCheck,
  BadgeCheck,
  Pill,
  Syringe,
  FlaskConical,
  
} from "lucide-react";

export const metadata = {
  title:
    "Contract Manufacturing Pharma India | Alaska Mediscience",

  description:
    "WHO GMP, EU GMP and PIC/S GMP compliant contract manufacturing and private label pharmaceutical solutions from India.",
};

export default function ContractManufacturing() {
  const capabilities = [
    {
      title: "Tablets",
      icon: Pill,
    },
    {
      title: "Capsules",
      icon: Pill,
    },
    {
      title: "Softgel Capsules",
      icon: Pill,
    },
    {
      title: "Syrups",
      icon: FlaskConical,
    },
    {
      title: "Dry Syrups",
      icon: FlaskConical,
    },
    {
      title: "Injectables",
      icon: Syringe,
    },
    {
      title: "Nutraceuticals",
      icon: PackageCheck,
    },
    {
      title: "Packaging Solutions",
      icon: PackageCheck,
    },
  ];

  const services = [
    {
      title: "Contract Manufacturing",
      icon: Factory,
    },
    {
      title: "Private Label Manufacturing",
      icon: PackageCheck,
    },
    {
      title: "Regulatory Support",
      icon: FileCheck,
    },
    {
      title: "Artwork & Packaging",
      icon: PackageCheck,
    },
    {
      title: "Export Documentation",
      icon: Globe,
    },
    {
      title: "Product Registration Support",
      icon: BadgeCheck,
    },
  ];

  const benefits = [
    "WHO GMP Manufacturing",
    "EU GMP Compliance",
    "PIC/S GMP Standards",
    "Competitive Pricing",
    "Global Export Expertise",
    "Reliable Supply Chain",
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}

      <section className="bg-gradient-to-r from-blue-900 to-emerald-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
            WHO GMP • EU GMP • PIC/S GMP
          </span>

          <h1 className="text-6xl font-bold mt-8">
            Pharmaceutical Contract Manufacturing in India
          </h1>

          <p className="max-w-4xl mx-auto mt-8 text-xl text-slate-200">
            End-to-end pharmaceutical contract manufacturing and
            private label solutions for distributors, importers
            and healthcare companies across global markets.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">

            <a
              href="/#contact"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
            >
              Request Manufacturing Proposal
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

      {/* Manufacturing Capabilities */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold text-slate-900">
              Manufacturing Capabilities
            </h2>

            <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
              Flexible manufacturing solutions across multiple
              dosage forms supporting global pharmaceutical markets.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-slate-50 p-8 rounded-3xl border hover:shadow-lg transition"
                >
                  <Icon className="w-10 h-10 text-emerald-600 mb-4" />

                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Services */}

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold text-slate-900">
              Services Offered
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {services.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white p-8 rounded-3xl shadow-sm"
                >
                  <Icon className="w-10 h-10 text-blue-700 mb-4" />

                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>
                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Why Partner */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Why Partner With Alaska Mediscience
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="bg-slate-50 p-8 rounded-3xl border"
              >
                <ShieldCheck className="w-10 h-10 text-emerald-600 mb-4" />

                <h3 className="font-semibold text-lg">
                  {benefit}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="py-24 bg-gradient-to-r from-blue-900 to-emerald-700 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-6">
            Ready to Launch Your Pharmaceutical Brand?
          </h2>

          <p className="text-xl text-slate-200 mb-10">
            Contact our export team for manufacturing proposals,
            quotations and partnership opportunities.
          </p>

          <a
            href="/#contact"
            className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
          >
            Request Quotation
          </a>

        </div>
      </section>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
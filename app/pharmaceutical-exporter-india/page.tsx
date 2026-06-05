import type { Metadata } from "next";

export const metadata: Metadata = {
title:
"Pharmaceutical Exporter India | Alaska Mediscience",

description:
"Alaska Mediscience is a pharmaceutical and nutraceutical exporter from India supporting distributors, importers, healthcare organizations and private label partners across Africa, CIS, Middle East, Southeast Asia and LATAM.",
};

const productCategories = [
"Tablets",
"Capsules",
"Dry Syrups",
"Oral Liquids",
"Injectables",
"Ointments & Creams",
"Nutraceuticals",
"Herbal Products",
];

const exportMarkets = [
"Africa",
"CIS Countries",
"Middle East",
"Southeast Asia",
"LATAM",
];

const faqs = [
{
question: "Do you provide private label pharmaceutical products?",
answer:
"Yes. Alaska Mediscience supports private label pharmaceutical and nutraceutical manufacturing for international distributors and healthcare brands.",
},
{
question: "Can you support product registration requirements?",
answer:
"Yes. We support regulatory documentation including COA, COPP, product dossiers, stability data support and registration-related documentation.",
},
{
question: "Which export markets do you serve?",
answer:
"We support distributors and importers across Africa, CIS Countries, Middle East, Southeast Asia and LATAM markets.",
},
{
question: "Do you offer contract manufacturing services?",
answer:
"Yes. We support contract manufacturing through WHO GMP, EU GMP and PIC/S GMP compliant manufacturing partnerships.",
},
];

export default function PharmaExporterIndiaPage() {
return ( <main>

```
  {/* Hero */}

  <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white py-28">
    <div className="max-w-7xl mx-auto px-6">

      <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
        Pharmaceutical & Nutraceutical Exports
      </span>

      <h1 className="text-6xl font-bold mt-8 mb-8 max-w-5xl">
        Leading Pharmaceutical & Nutraceutical Exporter from India
      </h1>

      <p className="max-w-4xl text-xl text-slate-300 leading-relaxed">
        Alaska Mediscience supports pharmaceutical distributors,
        importers, healthcare organizations and private label
        partners through a growing international network of
        WHO GMP, EU GMP and PIC/S GMP compliant manufacturing
        facilities.
      </p>

    </div>
  </section>

  {/* Why Import From India */}

  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">

      <h2 className="text-5xl font-bold mb-10">
        Why Import Pharmaceuticals from India?
      </h2>

      <div className="max-w-5xl space-y-6 text-lg text-slate-600 leading-relaxed">

        <p>
          India is recognized globally as one of the world's
          largest pharmaceutical manufacturing hubs, supplying
          affordable and quality medicines to healthcare systems
          across developed and emerging markets.
        </p>

        <p>
          The country's strong pharmaceutical ecosystem, skilled
          workforce, regulatory compliance capabilities and export
          infrastructure make it a preferred sourcing destination
          for distributors and healthcare organizations worldwide.
        </p>

        <p>
          Through strategic manufacturing partnerships, Alaska
          Mediscience enables international buyers to access
          quality pharmaceutical and nutraceutical products
          supported by internationally recognized quality systems.
        </p>

      </div>

    </div>
  </section>

  {/* Why Alaska */}

  <section className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-6">

      <div className="text-center mb-16">

        <h2 className="text-5xl font-bold mb-6">
          Why Choose Alaska Mediscience?
        </h2>

        <p className="max-w-3xl mx-auto text-slate-600 text-lg">
          A trusted pharmaceutical and nutraceutical export
          partner focused on quality, compliance and long-term
          international business relationships.
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold mb-3">
            500+ Products
          </h3>
          <p className="text-slate-600">
            Diverse pharmaceutical and nutraceutical portfolio.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold mb-3">
            Global Compliance
          </h3>
          <p className="text-slate-600">
            WHO GMP, EU GMP and PIC/S GMP aligned facilities.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h3 className="text-2xl font-bold mb-3">
            Regulatory Support
          </h3>
          <p className="text-slate-600">
            Documentation and registration assistance.
          </p>
        </div>

      </div>

    </div>
  </section>

  {/* Product Portfolio */}

  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">

      <h2 className="text-5xl font-bold text-center mb-16">
        Pharmaceutical & Nutraceutical Portfolio
      </h2>

      <div className="grid md:grid-cols-4 gap-6">

        {productCategories.map((item) => (
          <div
            key={item}
            className="bg-slate-100 rounded-3xl p-8 text-center"
          >
            <h3 className="font-semibold text-lg">
              {item}
            </h3>
          </div>
        ))}

      </div>

    </div>
  </section>

  {/* Export Markets */}

  <section className="py-24 bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto px-6">

      <h2 className="text-5xl font-bold text-center mb-16">
        Global Export Markets
      </h2>

      <div className="grid md:grid-cols-5 gap-6">

        {exportMarkets.map((market) => (
          <div
            key={market}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
          >
            <h3 className="font-semibold">
              {market}
            </h3>
          </div>
        ))}

      </div>

    </div>
  </section>

  {/* Regulatory Support */}

  <section className="py-24">
    <div className="max-w-7xl mx-auto px-6">

      <h2 className="text-5xl font-bold mb-10">
        Regulatory & Documentation Support
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        <ul className="space-y-4 text-lg text-slate-600">
          <li>✓ Certificate of Analysis (COA)</li>
          <li>✓ Certificate of Pharmaceutical Product (COPP)</li>
          <li>✓ Product Dossiers</li>
          <li>✓ ACTD / CTD Support</li>
        </ul>

        <ul className="space-y-4 text-lg text-slate-600">
          <li>✓ Stability Data Support</li>
          <li>✓ Export Documentation</li>
          <li>✓ Registration Assistance</li>
          <li>✓ Shipping Documentation</li>
        </ul>

      </div>

    </div>
  </section>

  {/* FAQ */}

  <section className="py-24 bg-slate-50">
    <div className="max-w-5xl mx-auto px-6">

      <h2 className="text-5xl font-bold text-center mb-16">
        Frequently Asked Questions
      </h2>

      <div className="space-y-8">

        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="bg-white rounded-3xl p-8"
          >
            <h3 className="font-bold text-xl mb-3">
              {faq.question}
            </h3>

            <p className="text-slate-600">
              {faq.answer}
            </p>

          </div>
        ))}

      </div>

    </div>
  </section>

  {/* CTA */}

  <section className="py-24 bg-slate-950 text-white">
    <div className="max-w-5xl mx-auto px-6 text-center">

      <h2 className="text-5xl font-bold mb-8">
        Looking for a Reliable Pharmaceutical Export Partner?
      </h2>

      <p className="text-slate-300 text-lg mb-10">
        Discuss your import requirements, private label projects
        and contract manufacturing opportunities with our team.
      </p>

      <a
        href="/#contact"
        className="inline-block bg-emerald-600 hover:bg-emerald-700 px-8 py-4 rounded-xl font-semibold"
      >
        Discuss Your Import Requirements
      </a>

    </div>
  </section>

</main>


);
}

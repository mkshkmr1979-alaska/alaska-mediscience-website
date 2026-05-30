import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Global Pharmaceutical Export Markets | Alaska Mediscience",
  description:
    "Pharmaceutical exports to Africa, CIS, Middle East, Southeast Asia and LATAM through globally compliant manufacturing partnerships.",
};

export default function ExportMarketsPage() {
  const markets = [
    {
      region: "Africa",
      desc: "Supporting pharmaceutical distributors, importers and healthcare organizations across key African markets with quality and affordable healthcare solutions.",
    },
    {
      region: "CIS Countries",
      desc: "Providing export support and pharmaceutical supply solutions tailored to CIS market requirements and distribution networks.",
    },
    {
      region: "Middle East",
      desc: "Delivering compliant pharmaceutical products and documentation support for growing healthcare markets across the region.",
    },
    {
      region: "Southeast Asia",
      desc: "Partnering with importers and healthcare businesses through reliable pharmaceutical export and supply chain solutions.",
    },
    {
      region: "LATAM",
      desc: "Expanding access to quality pharmaceutical products across emerging healthcare markets in Latin America.",
    },
  ];

  return (
    <main>
      {/* Hero */}

      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
            Global Presence
          </span>

          <h1 className="text-6xl font-bold mt-8 mb-8">
            Global Export Markets
          </h1>

          <p className="max-w-3xl text-xl text-slate-300">
            Supporting pharmaceutical distributors, importers and healthcare
            organizations through quality-focused export solutions and globally
            compliant manufacturing partnerships.
          </p>
        </div>
      </section>

      {/* Overview */}

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-8">
            International Market Focus
          </h2>

          <p className="max-w-4xl mx-auto text-lg text-slate-600">
            Alaska Mediscience is focused on building long-term relationships
            with pharmaceutical importers, distributors and healthcare
            organizations across key emerging and developing markets worldwide.
          </p>
        </div>
      </section>

      {/* Markets */}

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-8">

            {markets.map((market) => (
              <div
                key={market.region}
                className="bg-white rounded-3xl p-10 shadow-sm border"
              >
                <h3 className="text-3xl font-bold mb-6">
                  {market.region}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {market.desc}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Capabilities */}

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Export Support Capabilities
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              "Regulatory Documentation",
              "Product Registration Support",
              "Private Label Solutions",
              "Contract Manufacturing",
            ].map((item) => (
              <div
                key={item}
                className="bg-slate-50 rounded-3xl p-8 text-center"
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

      <section className="py-24 bg-slate-950 text-white">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold mb-8">
            Looking for a Reliable Export Partner?
          </h2>

          <p className="text-slate-300 text-lg mb-10">
            Contact Alaska Mediscience to discuss pharmaceutical exports,
            contract manufacturing and private label opportunities.
          </p>

          <a
            href="/#contact"
            className="bg-emerald-600 hover:bg-emerald-700 px-8 py-4 rounded-xl"
          >
            Request Business Proposal
          </a>

        </div>

      </section>

    </main>
  );
}
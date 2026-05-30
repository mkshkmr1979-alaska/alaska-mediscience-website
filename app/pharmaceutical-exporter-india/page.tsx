import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Pharmaceutical Exporter India | Alaska Mediscience",

  description:
    "Alaska Mediscience is a pharmaceutical export company from India supplying quality pharmaceutical formulations to Africa, CIS, Middle East, Southeast Asia and LATAM markets.",
};

export default function PharmaExporterIndiaPage() {
  return (
    <main>

      {/* Hero */}

      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
            Global Pharmaceutical Exports
          </span>

          <h1 className="text-6xl font-bold mt-8 mb-8">
            Pharmaceutical Exporter from India
          </h1>

          <p className="max-w-3xl text-xl text-slate-300">
            Delivering quality pharmaceutical products to international
            healthcare markets through globally compliant manufacturing
            partnerships and export expertise.
          </p>

        </div>

      </section>

      {/* Company Overview */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold mb-8">
            Trusted Pharmaceutical Export Partner
          </h2>

          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            Established in 2018, Alaska Mediscience supports
            pharmaceutical distributors, importers and healthcare
            organizations with a diverse portfolio of pharmaceutical
            formulations manufactured through WHO GMP, EU GMP and
            PIC/S GMP compliant facilities.
          </p>

          <p className="text-slate-600 text-lg leading-relaxed">
            Our commitment to quality, affordability and regulatory
            compliance enables us to support healthcare systems across
            emerging and developing markets.
          </p>

        </div>

      </section>

      {/* Portfolio */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Product Portfolio
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-4">
                Tablets
              </h3>
              <p>Wide range of therapeutic formulations.</p>
            </div>

            <div className="bg-white p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-4">
                Capsules
              </h3>
              <p>Comprehensive pharmaceutical capsule portfolio.</p>
            </div>

            <div className="bg-white p-10 rounded-3xl">
              <h3 className="text-3xl font-bold mb-4">
                Injectables
              </h3>
              <p>Sterile injectable formulations for global markets.</p>
            </div>

          </div>

        </div>

      </section>

      {/* Export Markets */}

      <section className="py-24">

        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-16">
            Export Markets
          </h2>

          <div className="grid md:grid-cols-5 gap-6">

            {[
              "Africa",
              "CIS",
              "Middle East",
              "Southeast Asia",
              "LATAM",
            ].map((market) => (
              <div
                key={market}
                className="bg-slate-100 rounded-3xl p-8 text-center"
              >
                <h3 className="font-semibold">
                  {market}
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
            Looking for a Pharmaceutical Export Partner?
          </h2>

          <p className="text-slate-300 text-lg mb-10">
            Contact Alaska Mediscience to discuss product sourcing,
            private label manufacturing and pharmaceutical export
            opportunities.
          </p>

          <a
            href="/"
            className="bg-emerald-600 px-8 py-4 rounded-xl"
          >
            Request Business Proposal
          </a>

        </div>

      </section>

    </main>
  );
}
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "About Alaska Mediscience | Pharmaceutical Exporter & Contract Manufacturer",
  description:
    "Learn about Alaska Mediscience, a trusted pharmaceutical exporter and contract manufacturing partner serving global healthcare markets.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}

      <section className="bg-gradient-to-br from-blue-900 to-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-flex px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
            About Alaska Mediscience
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            Global Pharmaceutical Partner
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-slate-200">
            Delivering high-quality pharmaceutical products, contract
            manufacturing solutions and private label services to
            international healthcare markets.
          </p>

        </div>
      </section>

      {/* Company Overview */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <img
              src="/about/company-overview.jpg"
              alt="Alaska Mediscience"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>

            <h2 className="text-4xl font-bold mb-8">
              Who We Are
            </h2>

            <p className="text-slate-600 leading-relaxed mb-6">
              Alaska Mediscience is a pharmaceutical company focused on
              contract manufacturing, private label manufacturing and
              global pharmaceutical exports. We work with distributors,
              importers, healthcare institutions and pharmaceutical
              companies across international markets.
            </p>

            <p className="text-slate-600 leading-relaxed">
              Our commitment to quality, regulatory compliance and
              customer-centric service enables us to deliver reliable
              pharmaceutical solutions tailored to market requirements.
            </p>

          </div>

        </div>
      </section>

      {/* Vision Mission */}

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white p-10 rounded-3xl shadow-sm">

              <h3 className="text-3xl font-bold mb-6">
                Our Vision
              </h3>

              <p className="text-slate-600">
                To become a globally trusted pharmaceutical partner
                delivering affordable and high-quality healthcare
                solutions worldwide.
              </p>

            </div>

            <div className="bg-white p-10 rounded-3xl shadow-sm">

              <h3 className="text-3xl font-bold mb-6">
                Our Mission
              </h3>

              <p className="text-slate-600">
                To provide innovative pharmaceutical products,
                manufacturing excellence and dependable supply chain
                solutions that improve patient outcomes globally.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Strengths */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold">
              Why Choose Alaska Mediscience
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "WHO GMP Manufacturing",
              "Private Label Solutions",
              "Contract Manufacturing",
              "Global Export Expertise",
              "Regulatory Support",
              "Quality Assurance Systems",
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

      {/* Metrics */}

      <section className="py-24 bg-blue-900 text-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-5xl font-bold">500+</h3>
              <p className="mt-3">Products</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">20+</h3>
              <p className="mt-3">Therapeutic Areas</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">50+</h3>
              <p className="mt-3">Export Markets</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">100+</h3>
              <p className="mt-3">Business Partners</p>
            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-24 bg-white">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-4xl font-bold">
            Partner With Alaska Mediscience
          </h2>

          <p className="text-slate-600 mt-6">
            Looking for a reliable pharmaceutical manufacturing and
            export partner? Let's discuss your requirements.
          </p>

          <a
            href="/#contact"
            className="inline-flex mt-8 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold"
          >
            Request Business Proposal
          </a>

        </div>

      </section>

      <Footer />
    </>
  );
}
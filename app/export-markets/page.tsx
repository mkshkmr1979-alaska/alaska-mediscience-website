import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Global Presence | Alaska Mediscience",
  description:
    "Serving pharmaceutical markets across Africa, Middle East, Latin America and South East Asia.",
};

const regions = [
  {
    title: "Africa",
   countries: [
  "Nigeria",
  "Ghana",
  "Kenya",
  "Uganda",
  "Tanzania",
  "Ethiopia",
  "Rwanda",
  "Zambia",
  "Zimbabwe",
  "Botswana",
  "South Africa",
],
    color: "border-green-500",
  },
  {
    title: "Middle East",
    countries: ["Iraq", "United Arab Emirates"],
    color: "border-blue-500",
  },
  {
    title: "Latin America",
    countries: ["Chile", "Peru"],
    color: "border-orange-500",
  },
  {
    title: "South East Asia",
    countries: ["Philippines", "Vietnam", "Cambodia"],
    color: "border-purple-500",
  },
];

export default function ExportMarketsPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white py-28">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-flex px-5 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
            Global Pharmaceutical Export Network
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-8">
            Global
            <span className="block text-emerald-400">
              Our Presence
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-slate-200">
            Delivering quality pharmaceutical and nutraceutical products
            to healthcare markets across Africa, Middle East,
            Latin America and South East Asia.
          </p>

        </div>

      </section>

      {/* STATS */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-5xl font-bold text-blue-900">
                20+
              </h3>
              <p className="mt-3 text-slate-600">
                Countries Served
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">
                500+
              </h3>
              <p className="mt-3 text-slate-600">
                Products
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">
                WHO
              </h3>
              <p className="mt-3 text-slate-600">
                GMP Standards
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-blue-900">
                Global
              </h3>
              <p className="mt-3 text-slate-600">
                Export Support
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* MAP */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Our Export Footprint
            </h2>

            <p className="mt-5 text-slate-600">
              Strategic presence across emerging pharmaceutical markets.
            </p>

          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-xl">

            <img
              src="/export-markets/global-presence-map.jpg"
              alt="Global Presence Map"
              className="w-full"
            />

          </div>

        </div>

      </section>

      {/* REGIONS */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Key Export Markets
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {regions.map((region) => (
              <div
                key={region.title}
                className={`bg-slate-50 border-t-4 ${region.color} rounded-3xl p-8`}
              >

                <h3 className="text-2xl font-bold mb-6">
                  {region.title}
                </h3>

                <ul className="space-y-3">

                  {region.countries.map((country) => (
                    <li
                      key={country}
                      className="text-slate-700"
                    >
                      ✓ {country}
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* WHY BUYERS CHOOSE US */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-5xl font-bold">
              Why Global Buyers Choose Us
            </h2>

          </div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "WHO GMP Manufacturing",
              "Private Label Solutions",
              "Contract Manufacturing",
              "Regulatory Documentation Support",
              "Reliable Export Logistics",
              "Dedicated International Business Team",
            ].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl p-8 shadow-sm text-center"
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

      <section className="bg-blue-900 text-white py-24">

        <div className="max-w-4xl mx-auto text-center px-6">

          <h2 className="text-5xl font-bold">
            Looking For A Reliable Export Partner?
          </h2>

          <p className="mt-6 text-blue-100">
            Connect with Alaska Mediscience for pharmaceutical exports,
            contract manufacturing and private label opportunities.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center mt-10">

            <a
              href="/product-catalogue"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
            >
              View Product Catalogue
            </a>

            <a
              href="/#contact"
              className="bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-xl font-semibold transition"
            >
              Request Business Proposal
            </a>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}
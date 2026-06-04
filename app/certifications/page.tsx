import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Certifications & Quality Compliance | Alaska Mediscience",
  description:
    "WHO GMP, EU GMP, PIC/S GMP, CDSCO, ISO and other regulatory certifications supporting Alaska Mediscience's commitment to pharmaceutical quality.",
};

const certifications = [
  {
    title: "WHO GMP",
    image: "/certifications/who-gmp.jpg",
    desc: "Good Manufacturing Practices ensuring consistent pharmaceutical quality and patient safety.",
  },
  {
    title: "EU GMP",
    image: "/certifications/eu-gmp.jpg",
    desc: "European Good Manufacturing Practice standards supporting regulated market requirements.",
  },
  {
    title: "PIC/S GMP",
    image: "/certifications/pics-gmp.jpg",
    desc: "Internationally harmonized pharmaceutical inspection and quality standards.",
  },
  {
    title: "CDSCO",
    image: "/certifications/cdsco.jpg",
    desc: "Compliance with Indian pharmaceutical regulatory requirements.",
  },
  {
    title: "ISO Standards",
    image: "/certifications/iso.jpg",
    desc: "Quality management systems supporting operational excellence and consistency.",
  },
  {
    title: "MSME",
    image: "/certifications/msme.jpg",
    desc: "Government-recognized enterprise supporting pharmaceutical manufacturing growth.",
  },
  {
    title: "Pharmexcil",
    image: "/certifications/pharmexcil.jpg",
    desc: "Member of India's Pharmaceutical Export Promotion Council.",
  },
  {
    title: "Wholesale Drug License",
    image: "/certifications/wholesale-license.jpg",
    desc: "Authorized pharmaceutical distribution and export operations.",
  },
];

export default function CertificationsPage() {
  return (
    <>
      <Navbar />

      {/* HERO */}

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white py-28">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <span className="inline-flex px-5 py-2 rounded-full border border-white/20 bg-white/10 text-sm">
            Quality • Compliance • Regulatory Excellence
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-8">
            Certifications &
            <span className="block text-emerald-400">
              Quality Standards
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-slate-200 leading-relaxed">
            Alaska Mediscience operates with a strong commitment to
            international pharmaceutical quality standards, regulatory
            compliance and continuous improvement across manufacturing,
            testing and export operations.
          </p>

        </div>

      </section>

      {/* TRUST METRICS */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-4 gap-8">

            <div className="text-center">
              <h3 className="text-5xl font-bold text-blue-900">
                100%
              </h3>
              <p className="mt-3 text-slate-600">
                Batch Testing
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-blue-900">
                GMP
              </h3>
              <p className="mt-3 text-slate-600">
                Compliant Operations
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-blue-900">
                QC
              </h3>
              <p className="mt-3 text-slate-600">
                Advanced Testing
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-5xl font-bold text-blue-900">
                Global
              </h3>
              <p className="mt-3 text-slate-600">
                Regulatory Support
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CERTIFICATIONS */}

      <section className="py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold">
              Regulatory Certifications of our Manufacturing Partners
            </h2>

            <p className="mt-5 text-slate-600 max-w-3xl mx-auto">
              Demonstrating our commitment to pharmaceutical quality,
              compliance and international manufacturing excellence.
            </p>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-2xl transition duration-300 group"
              >

                <div className="h-56 flex items-center justify-center bg-white p-8">

                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="max-h-36 object-contain group-hover:scale-105 transition duration-300"
                  />

                </div>

                <div className="p-6">

                  <h3 className="text-xl font-bold text-center mb-4">
                    {cert.title}
                  </h3>

                  <p className="text-slate-600 text-sm text-center leading-relaxed">
                    {cert.desc}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* QUALITY SYSTEM */}

      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>

              <img
                src="/facility/qc-laboratory.jpg"
                alt="Quality Control Laboratory"
                className="rounded-2xl shadow-xl"
              />

            </div>

            <div>

              <h2 className="text-5xl font-bold mb-8">
                Quality Assurance System
              </h2>

              <p className="text-slate-600 leading-relaxed mb-6">
                Every stage of manufacturing is supported by
                comprehensive quality assurance systems, advanced
                analytical testing and rigorous documentation practices.
              </p>

              <ul className="space-y-4 text-slate-700">

                <li>✓ Raw Material Testing</li>
                <li>✓ In-Process Quality Control</li>
                <li>✓ Finished Product Analysis</li>
                <li>✓ HPLC & Instrumental Testing</li>
                <li>✓ Stability Studies</li>
                <li>✓ Regulatory Documentation</li>

              </ul>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-blue-900 text-white py-24">

        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold">
            Need Regulatory Support?
          </h2>

          <p className="mt-6 text-blue-100">
            Our team supports product registration, export documentation,
            contract manufacturing and private label pharmaceutical projects.
          </p>

          <a
            href="/#contact"
            className="inline-flex mt-10 bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-xl font-semibold transition"
          >
            Request Consultation
          </a>

        </div>

      </section>

      <Footer />
    </>
  );
}
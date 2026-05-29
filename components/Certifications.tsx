export default function Certifications() {
  const certifications = [
    "WHO GMP",
    "EU GMP",
    "PIC/S GMP",
    "Drug Licence",
    "Wholesale Pharma Licence",
    "ISO Certified",
    "Pharmexcil",
    "FIEO",
    "DGFT",
    "MSME",
    "FPME",
    "FSSAI",
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Quality & Compliance
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Global Regulatory Infrastructure
          </h2>

          <p className="max-w-3xl mx-auto text-slate-600 text-lg">
            Built on internationally recognized pharmaceutical quality systems,
            licenses and export certifications supporting global market access.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {certifications.map((item) => (
            <div
              key={item}
              className="bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-700 to-emerald-500 flex items-center justify-center text-white text-xl font-bold mb-5">
                ✓
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                {item}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
export default function WhyChooseUs() {
  const points = [
    "WHO GMP Manufacturing",
    "EU GMP & PIC/S Compliance",
    "Private Label Solutions",
    "Contract Manufacturing",
    "Global Export Expertise",
    "Regulatory Documentation Support",
    "Competitive Pricing",
    "Reliable Supply Chain",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm">
            Why Alaska Mediscience
          </span>

          <h2 className="text-5xl font-bold mt-6 text-slate-900">
            Trusted Pharmaceutical Export Partner
          </h2>

          <p className="mt-6 text-slate-600 max-w-3xl mx-auto">
            Delivering quality pharmaceutical products and regulatory
            excellence to international healthcare markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {points.map((point) => (
            <div
              key={point}
              className="bg-slate-50 p-8 rounded-3xl border hover:shadow-lg transition"
            >
              <div className="text-3xl mb-4">✓</div>

              <h3 className="font-semibold text-lg">
                {point}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
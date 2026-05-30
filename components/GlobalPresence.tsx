export default function GlobalPresence() {
  const regions = [
    "Africa",
    "CIS Countries",
    "Middle East",
    "Southeast Asia",
    "LATAM",
  ];

  return (
    <section className="py-24 bg-slate-900 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
            International Presence
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Global Export Markets
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-slate-300">
            Supplying pharmaceutical products to emerging healthcare
            markets across multiple continents.
          </p>

        </div>

        <div className="grid md:grid-cols-5 gap-6">

          {regions.map((region) => (
            <div
              key={region}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <div className="text-4xl mb-4">
                🌍
              </div>

              <h3 className="font-semibold">
                {region}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
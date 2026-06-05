export default function TrustedWorldwide() {
  const stats = [
    {
      number: "18+",
      title: "Countries Served",
    },
    {
      number: "500+",
      title: "Products",
    },
    {
      number: "20+",
      title: "Therapeutic Areas",
    },
    {
      number: "WHO GMP & EU GMP",
      title: "Manufacturing Standards",
    },
    {
      number: "Private Label",
      title: "Solutions",
    },
    {
      number: "Contract",
      title: "Manufacturing",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-flex px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
            Trusted Global Pharmaceutical Partner
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Trusted Worldwide
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-600 text-lg">
            Supporting pharmaceutical importers, distributors and healthcare
            organizations through quality manufacturing, regulatory support
            and reliable export services.
          </p>

        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">

          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition"
            >
              <h3 className="text-2xl font-bold text-blue-900">
                {item.number}
              </h3>

              <p className="mt-4 text-slate-600">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
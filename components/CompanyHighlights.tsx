export default function CompanyHighlights() {
  const stats = [
    {
      number: "2018",
      label: "Established",
    },
    {
      number: "1000+",
      label: "Formulations",
    },
    {
      number: "20+",
      label: "Countries Served",
    },
    {
      number: "WHO GMP",
      label: "Compliant Manufacturing",
    },
    {
      number: "B2B",
      label: "Export Focused",
    },
  ];

  return (
    <section className="bg-white py-16 border-b">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">

          {stats.map((item) => (
            <div
              key={item.label}
              className="text-center"
            >
              <h3 className="text-3xl font-bold text-emerald-600">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-600 text-sm">
                {item.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
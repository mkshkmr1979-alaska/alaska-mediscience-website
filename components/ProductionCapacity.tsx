export default function ProductionCapacity() {
  const capacities = [
    {
      title: "Tablets",
      value: "50 Million / Month",
    },
    {
      title: "Capsules",
      value: "30 Million / Month",
    },
    {
      title: "Liquids",
      value: "500,000 Bottles / Month",
    },
    {
      title: "Injectables",
      value: "5 Million Units / Month",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Production Capacity
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {capacities.map((item) => (
            <div
              key={item.title}
              className="bg-white p-10 rounded-3xl text-center shadow-sm"
            >
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-3xl font-bold text-emerald-600 mt-4">
                {item.value}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
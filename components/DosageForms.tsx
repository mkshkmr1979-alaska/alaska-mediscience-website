export default function DosageForms() {
  const forms = [
    "Tablets",
    "Capsules",
    "Softgel Capsules",
    "Dry Syrups",
    "Syrups",
    "Injectables",
    "Ointments",
    "Creams",
    "Lotions",
    "Powders",
    "Sachets",
    "Nutraceuticals",
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            Manufacturing Capabilities
          </span>

          <h2 className="text-5xl font-bold mt-6 text-slate-900">
            Dosage Forms
          </h2>

        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">

          {forms.map((form) => (
            <div
              key={form}
              className="bg-white rounded-2xl p-8 border hover:shadow-lg transition text-center"
            >
              <h3 className="font-semibold text-lg">
                {form}
              </h3>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
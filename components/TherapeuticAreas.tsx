export default function TherapeuticAreas() {
  const areas = [
    {
      title: "Anti-Infectives",
      icon: "🦠",
      desc: "Antibiotics, antifungals and anti-infective formulations."
    },
    {
      title: "Cardiac & Diabetic",
      icon: "❤️",
      desc: "Cardiovascular and diabetes management therapies."
    },
    {
      title: "Gastrointestinal",
      icon: "🫃",
      desc: "Digestive health and gastrointestinal formulations."
    },
    {
      title: "Respiratory",
      icon: "🫁",
      desc: "Asthma, allergy and respiratory care products."
    },
    {
      title: "Dermatology",
      icon: "🧴",
      desc: "Creams, ointments and skin care formulations."
    },
    {
      title: "Pain Management",
      icon: "💊",
      desc: "Analgesics, anti-inflammatory and orthopedic products."
    },
    {
      title: "Nutraceuticals",
      icon: "🌿",
      desc: "Vitamins, minerals and wellness supplements."
    },
    {
      title: "Pediatrics",
      icon: "👶",
      desc: "Child-friendly formulations and healthcare products."
    },
    {
      title: "Gynecology",
      icon: "👩",
      desc: "Women's health and gynecological formulations."
    },
    {
      title: "Neurology & Psychiatry",
      icon: "🧠",
      desc: "Neurological and mental health therapies."
    },
    {
      title: "Injectables",
      icon: "💉",
      desc: "Sterile injectable formulations."
    },
    {
      title: "General Medicines",
      icon: "🏥",
      desc: "Comprehensive pharmaceutical product portfolio."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Product Portfolio
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Therapeutic Expertise
          </h2>

          <p className="max-w-3xl mx-auto text-slate-600 text-lg">
            Extensive pharmaceutical formulations across major therapeutic
            categories supporting global healthcare markets.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {areas.map((area) => (
            <div
              key={area.title}
              className="border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >

              <div className="text-5xl mb-5">
                {area.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3 text-slate-900">
                {area.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {area.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
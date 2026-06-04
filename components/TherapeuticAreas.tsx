import {
  Heart,
  Baby,
  Leaf,
  Pill,
  ShieldPlus,
  Stethoscope,
  Brain,
  Syringe,
  Activity,
  Hospital,
  UserRound,
} from "lucide-react";

export default function TherapeuticAreas() {
  const areas = [
    {
      title: "Anti-Infectives",
      icon: Stethoscope,
      desc: "Antibiotics, antifungals and anti-infective formulations.",
    },
    {
      title: "Cardiac & Diabetic",
      icon: Heart,
      desc: "Cardiovascular and diabetes management therapies.",
    },
    {
      title: "Gastrointestinal",
      icon: Pill,
      desc: "Digestive health and gastrointestinal formulations.",
    },
    {
      title: "Respiratory",
      icon: Activity,
      desc: "Asthma, allergy and respiratory care products.",
    },
    {
      title: "Dermatology",
      icon: ShieldPlus,
      desc: "Creams, ointments and skin care formulations.",
    },
    {
      title: "Pain Management",
      icon: Pill,
      desc: "Analgesics, anti-inflammatory and orthopedic products.",
    },
    {
      title: "Nutraceuticals",
      icon: Leaf,
      desc: "Vitamins, minerals and wellness supplements.",
    },
    {
      title: "Pediatrics",
      icon: Baby,
      desc: "Child-friendly formulations and healthcare products.",
    },
    {
      title: "Gynecology",
      icon: UserRound,
      desc: "Women's health and gynecological formulations.",
    },
    {
      title: "Neurology & Psychiatry",
      icon: Brain,
      desc: "Neurological and mental health therapies.",
    },
    {
      title: "Injectables",
      icon: Syringe,
      desc: "Sterile injectable formulations.",
    },
    {
      title: "General Medicines",
      icon: Hospital,
      desc: "Comprehensive pharmaceutical product portfolio.",
    },
  ];

  return (
    <section 
    id="therapeutic-areas"
    className="py-24 bg-white">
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
          {areas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.title}
                className="border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
              >
                <Icon className="w-12 h-12 text-emerald-600 mb-5" />

                <h3 className="text-xl font-semibold mb-3 text-slate-900">
                  {area.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {area.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
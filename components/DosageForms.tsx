import {
  Pill,
  FlaskConical,
  Syringe,
  Package,
  ShieldPlus,
  Droplets,
  Boxes,
  Activity,
} from "lucide-react";

export default function DosageForms() {
  const forms = [
    {
      title: "Tablets",
      icon: Pill,
    },
    {
      title: "Capsules",
      icon: Pill,
    },
    {
      title: "Softgel Capsules",
      icon: Pill,
    },
    {
      title: "Dry Syrups",
      icon: FlaskConical,
    },
    {
      title: "Syrups",
      icon: Droplets,
    },
    {
      title: "Injectables",
      icon: Syringe,
    },
    {
      title: "Ointments",
      icon: ShieldPlus,
    },
    {
      title: "Creams",
      icon: ShieldPlus,
    },
    {
      title: "Lotions",
      icon: Droplets,
    },
    {
      title: "Powders",
      icon: Package,
    },
    {
      title: "Sachets",
      icon: Boxes,
    },
    {
      title: "Nutraceuticals",
      icon: Activity,
    },
  ];

  return (
    <section 
    id="dosage-forms"
    className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            Manufacturing Capabilities
          </span>

          <h2 className="text-5xl font-bold mt-6 text-slate-900">
            Comprehensive Dosage Forms
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-slate-600 text-lg">
            Flexible manufacturing solutions across a wide range of
            pharmaceutical and nutraceutical dosage forms for global markets.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {forms.map((form) => {
            const Icon = form.icon;

            return (
              <div
                key={form.title}
                className="bg-white rounded-3xl p-8 border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <Icon className="w-12 h-12 text-blue-700 mx-auto mb-5" />

                <h3 className="font-semibold text-lg text-slate-900">
                  {form.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
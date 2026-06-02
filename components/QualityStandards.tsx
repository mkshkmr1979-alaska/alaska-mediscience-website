import {
  ShieldCheck,
  FileCheck,
  ClipboardCheck,
  BadgeCheck,
} from "lucide-react";

export default function QualityStandards() {
  const standards = [
    {
      title: "WHO GMP",
      icon: ShieldCheck,
    },
    {
      title: "EU GMP",
      icon: BadgeCheck,
    },
    {
      title: "PIC/S GMP",
      icon: ClipboardCheck,
    },
    {
      title: "Documentation Systems",
      icon: FileCheck,
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Quality & Compliance
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {standards.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-white p-8 rounded-3xl text-center"
              >
                <Icon className="w-12 h-12 mx-auto text-emerald-600 mb-4" />

                <h3 className="font-semibold">
                  {item.title}
                </h3>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
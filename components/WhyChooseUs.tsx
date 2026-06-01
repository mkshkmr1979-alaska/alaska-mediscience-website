import {
  ShieldCheck,
  Factory,
  Globe,
  FileCheck,
  Truck,
  DollarSign,
  BadgeCheck,
  PackageCheck,
} from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "WHO GMP Manufacturing",
      icon: ShieldCheck,
    },
    {
      title: "EU GMP & PIC/S Compliance",
      icon: BadgeCheck,
    },
    {
      title: "Private Label Solutions",
      icon: PackageCheck,
    },
    {
      title: "Contract Manufacturing",
      icon: Factory,
    },
    {
      title: "Global Export Expertise",
      icon: Globe,
    },
    {
      title: "Regulatory Documentation Support",
      icon: FileCheck,
    },
    {
      title: "Competitive Pricing",
      icon: DollarSign,
    },
    {
      title: "Reliable Supply Chain",
      icon: Truck,
    },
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
          {points.map((point) => {
            const Icon = point.icon;

            return (
              <div
                key={point.title}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <Icon className="w-10 h-10 text-emerald-600 mb-4" />

                <h3 className="font-semibold text-lg text-slate-900">
                  {point.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
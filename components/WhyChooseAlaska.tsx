export default function WhyChooseAlaska() {
  const features = [
    {
      title: "WHO GMP Manufacturing",
      description:
        "Manufacturing facilities operating under stringent quality standards and compliance systems.",
      icon: "🏭",
    },
    {
      title: "Private Label Solutions",
      description:
        "Customized branding, packaging and product development for global healthcare markets.",
      icon: "🏷️",
    },
    {
      title: "Contract Manufacturing",
      description:
        "End-to-end pharmaceutical manufacturing support tailored to customer requirements.",
      icon: "⚙️",
    },
    {
      title: "Regulatory Support",
      description:
        "Comprehensive documentation and registration support for international markets.",
      icon: "📋",
    },
    {
      title: "Global Export Network",
      description:
        "Serving pharmaceutical distributors and importers across multiple international regions.",
      icon: "🌍",
    },
    {
      title: "Dedicated Business Team",
      description:
        "Responsive commercial support ensuring smooth communication and execution.",
      icon: "🤝",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
            Why Choose Alaska Mediscience
          </span>

          <h2 className="text-5xl font-bold mt-6">
            Why Global Buyers Choose Us
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-600 text-lg">
            Delivering pharmaceutical excellence through quality manufacturing,
            regulatory expertise and long-term business partnerships.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
            >

              <div className="text-4xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
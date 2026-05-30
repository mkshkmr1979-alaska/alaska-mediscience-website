export default function VisionMission() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
            Our Purpose
          </span>

          <h2 className="text-5xl font-bold mt-6 text-slate-900">
            Vision & Mission
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-white p-10 rounded-3xl shadow-sm border">
            <h3 className="text-3xl font-bold mb-6 text-blue-900">
              Our Vision
            </h3>

            <p className="text-slate-600 leading-relaxed">
              To make quality healthcare products accessible and affordable
              across global markets by delivering trusted pharmaceutical
              solutions, fostering long-term partnerships and contributing
              to healthier communities worldwide.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border">
            <h3 className="text-3xl font-bold mb-6 text-emerald-700">
              Our Mission
            </h3>

            <p className="text-slate-600 leading-relaxed">
              To provide high-quality pharmaceutical formulations,
              nutraceuticals and healthcare solutions through compliant
              manufacturing, innovation, affordability and customer-focused
              partnerships worldwide.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
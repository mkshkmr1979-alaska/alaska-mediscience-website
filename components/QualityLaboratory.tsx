export default function QualityLaboratory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <img
            src="/facility/qc-laboratory.jpg"
            alt="Quality Control Laboratory"
            className="rounded-3xl"
          />

          <div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
              Quality Control
            </span>

            <h2 className="text-5xl font-bold mt-6">
              Comprehensive Laboratory Testing
            </h2>

            <p className="mt-8 text-slate-600 leading-relaxed">
              Our quality control systems support raw material testing,
              in-process testing, finished product analysis and
              documentation review to ensure consistent product quality.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}
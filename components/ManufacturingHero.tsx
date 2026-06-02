export default function ManufacturingHero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-emerald-700 text-white py-28">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
          Manufacturing Excellence
        </span>

        <h1 className="text-6xl font-bold mt-8">
          Advanced Pharmaceutical Manufacturing Capabilities
        </h1>

        <p className="max-w-4xl mx-auto mt-8 text-xl text-slate-200">
          WHO GMP compliant manufacturing infrastructure supported by
          modern technology, robust quality systems and scalable
          production capabilities for global pharmaceutical markets.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <a
            href="/#contact"
            className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
          >
            Request Manufacturing Details
          </a>

          <a
            href="/catalogue.pdf"
            className="border border-white px-8 py-4 rounded-xl font-semibold"
          >
            Download Catalogue
          </a>
        </div>

      </div>
    </section>
  );
}
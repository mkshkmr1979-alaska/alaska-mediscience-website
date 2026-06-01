export default function CatalogueCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-blue-900 to-emerald-700 text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-bold mb-6">
          Explore Our Product Portfolio
        </h2>

        <p className="text-xl text-slate-200 mb-10">
          Access our pharmaceutical and nutraceutical product range
          designed for distributors, importers and healthcare partners
          worldwide.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          <a
            href="/catalogue.pdf"
            target="_blank"
            className="bg-white text-blue-900 px-8 py-4 rounded-xl font-semibold"
          >
            Download Catalogue
          </a>

          <a
            href="/#contact"
            className="border border-white px-8 py-4 rounded-xl font-semibold"
          >
            Request Product List
          </a>

        </div>

      </div>
    </section>
  );
}
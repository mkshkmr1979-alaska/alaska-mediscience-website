export default function ProductCatalogue() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold mb-6">
        Pharmaceutical Product Catalogue
      </h1>

      <p className="text-slate-600 mb-8">
        Explore our comprehensive range of pharmaceutical and
        nutraceutical products.
      </p>

      <a
        href="/catalogue.pdf"
        target="_blank"
        className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold"
      >
        Download Catalogue
      </a>
    </section>
  );
}
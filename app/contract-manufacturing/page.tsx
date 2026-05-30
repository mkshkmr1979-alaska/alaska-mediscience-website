export const metadata = {
  title:
    "Contract Manufacturing Pharma India | Alaska Mediscience",

  description:
    "WHO GMP, EU GMP and PIC/S GMP compliant contract manufacturing and private label pharmaceutical solutions from India.",
};

export default function ContractManufacturing() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">

      <h1 className="text-5xl font-bold mb-8">
        Pharmaceutical Contract Manufacturing in India
      </h1>

      <p className="text-lg text-slate-600 mb-8">
        Alaska Mediscience offers WHO GMP, EU GMP and PIC/S GMP
        compliant contract manufacturing solutions for global
        pharmaceutical companies, distributors and importers.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Manufacturing Capabilities
          </h2>

          <ul className="space-y-2">
            <li>✓ Tablets</li>
            <li>✓ Capsules</li>
            <li>✓ Softgel Capsules</li>
            <li>✓ Syrups</li>
            <li>✓ Dry Syrups</li>
            <li>✓ Injectables</li>
            <li>✓ Nutraceuticals</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Services
          </h2>

          <ul className="space-y-2">
            <li>✓ Contract Manufacturing</li>
            <li>✓ Private Label Manufacturing</li>
            <li>✓ Regulatory Support</li>
            <li>✓ Artwork & Packaging</li>
            <li>✓ Export Documentation</li>
            <li>✓ Product Registration Support</li>
          </ul>
        </div>

      </div>

    </main>
  );
}
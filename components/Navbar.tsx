export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}

          <a href="/" className="flex items-center gap-4">

            <img
              src="/logo.png"
              alt="Alaska Mediscience"
              className="h-14 w-auto"
            />

            <div>
              <h1 className="text-lg font-semibold text-blue-900 tracking-tight">
                Alaska Mediscience
              </h1>

              <p className="text-xs text-slate-500">
                Global Pharmaceutical Export Partner
              </p>
            </div>

          </a>

          {/* Navigation */}

          <nav className="flex items-center gap-6 text-sm font-medium text-slate-700">

            <a
              href="/"
              className="hover:text-emerald-600 transition duration-200"
            >
              Home
            </a>

            <a
              href="/about"
              className="hover:text-emerald-600 transition duration-200"
            >
              About Us
            </a>

            <a
              href="/contract-manufacturing"
              className="hover:text-emerald-600 transition duration-200"
            >
              Contract Manufacturing
            </a>

            <a
              href="/private-label-pharmaceuticals"
              className="hover:text-emerald-600 transition duration-200"
            >
              Private Label
            </a>

            <a
              href="/pharmaceutical-exporter-india"
              className="hover:text-emerald-600 transition duration-200"
            >
              Pharma Exporter
            </a>

            <a
              href="/export-markets"
              className="hover:text-emerald-600 transition duration-200"
            >
              Export Markets
            </a>

            <a
              href="/#contact"
              className="hover:text-emerald-600 transition duration-200"
            >
              Contact
            </a>

          </nav>

          {/* CTA Button */}

          <a
            href="/#contact"
            className="hidden lg:inline-flex bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-medium transition"
          >
            Request RFQ
          </a>

        </div>

      </div>
    </header>
  );
}
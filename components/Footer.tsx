export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      {/* Certification Strip */}

      <div className="border-b border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-300">

            <span>WHO GMP</span>
            <span>EU GMP</span>
            <span>PIC/S GMP</span>
            <span>ISO Certified</span>
            <span>Pharmexcil Member</span>

          </div>

        </div>

      </div>

      {/* Main Footer */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Company */}

          <div>

            <img
              src="/logo.png"
              alt="Alaska Mediscience"
              className="h-16 mb-6"
            />

            <p className="text-slate-400 leading-relaxed">
              Alaska Mediscience Private Limited is a
              pharmaceutical exporter and manufacturing
              partner delivering high-quality healthcare
              products to international markets.
            </p>

            <div className="mt-6 text-sm text-slate-400">

              <div>Ahmedabad, Gujarat, India</div>

              <div className="mt-2">
                exports@alaskamediscience.com
              </div>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>
                <a href="/about" className="hover:text-white">
                  About Us
                </a>
              </li>

              <li>
                <a href="/product-catalogue" className="hover:text-white">
                  Product Catalogue
                </a>
              </li>

              <li>
                <a href="/contract-manufacturing" className="hover:text-white">
                  Contract Manufacturing
                </a>
              </li>

              <li>
                <a href="/certifications" className="hover:text-white">
                  Certifications
                </a>
              </li>

              <li>
                <a href="/export-markets" className="hover:text-white">
                  Global Presence
                </a>
              </li>

              <li>
                <a href="/#contact" className="hover:text-white">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Therapeutic Areas */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Therapeutic Areas
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>Anti-Infectives</li>
              <li>Cardiology</li>
              <li>Gastroenterology</li>
              <li>Neurology</li>
              <li>Respiratory</li>
              <li>Nutraceuticals</li>

            </ul>

          </div>

          {/* Business Enquiries */}

          <div>

            <h3 className="font-semibold text-lg mb-5">
              Business Enquiries
            </h3>

            <p className="text-slate-400 mb-5">
              Looking for pharmaceutical products,
              private label manufacturing or export
              opportunities?
            </p>

            <a
              href="/#contact"
              className="inline-flex bg-emerald-600 hover:bg-emerald-700 px-5 py-3 rounded-xl font-medium transition"
            >
              Request RFQ
            </a>

            <div className="mt-6 text-slate-400 text-sm">

              <div>Export Documentation Support</div>
              <div>Private Label Manufacturing</div>
              <div>Contract Manufacturing</div>
              <div>Regulatory Assistance</div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Bar */}

      <div className="border-t border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <div className="text-slate-500 text-sm">
            © 2026 Alaska Mediscience Private Limited.
            All Rights Reserved.
          </div>

          <div className="text-slate-500 text-sm">
            Pharmaceutical Exporter • Contract Manufacturing • Private Label Partner
          </div>

        </div>

      </div>

    </footer>
  );
}
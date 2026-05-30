export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Company */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Alaska Mediscience
            </h3>

            <p className="text-slate-400 leading-relaxed">
              Pharmaceutical exporter and contract manufacturing partner
              serving Africa, CIS, Middle East, Southeast Asia and LATAM
              markets through WHO GMP, EU GMP and PIC/S compliant facilities.
            </p>

          </div>

          {/* Services */}

          <div>

            <h4 className="font-semibold text-lg mb-6">
              Services
            </h4>

            <ul className="space-y-3 text-slate-400">

              <li>Contract Manufacturing</li>
              <li>Private Label Manufacturing</li>
              <li>Pharmaceutical Exports</li>
              <li>Regulatory Support</li>
              <li>Product Registration</li>

            </ul>

          </div>

          {/* Therapeutic Areas */}

          <div>

            <h4 className="font-semibold text-lg mb-6">
              Therapeutic Areas
            </h4>

            <ul className="space-y-3 text-slate-400">

              <li>Anti-Infectives</li>
              <li>Cardiac & Diabetic</li>
              <li>Gastrointestinal</li>
              <li>Respiratory</li>
              <li>Nutraceuticals</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h4 className="font-semibold text-lg mb-6">
              Contact
            </h4>

            <div className="space-y-4 text-slate-400">

              <p>
                📧 mkumarr@alaskamediscience.com
              </p>

              <p>
                📞 +91 8200671506
              </p>

              <p>
                A-901 Titanium Business Park,
                <br />
                Makarba,
                <br />
                Ahmedabad - 380051,
                <br />
                Gujarat, India
              </p>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-16 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} Alaska Mediscience Private Limited.
              All Rights Reserved.
            </p>

            <div className="flex gap-4 text-sm text-slate-500">

              <span>WHO GMP</span>
              <span>EU GMP</span>
              <span>PIC/S GMP</span>
              <span>Pharmexcil</span>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}
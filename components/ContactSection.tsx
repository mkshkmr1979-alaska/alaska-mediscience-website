export default function ContactSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Contact & RFQ
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Request a Business Proposal
          </h2>

          <p className="max-w-3xl mx-auto text-slate-600 text-lg">
            Looking for a reliable pharmaceutical manufacturing and export
            partner? Contact our team for quotations, product catalogues,
            private label opportunities and contract manufacturing solutions.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <div className="bg-white rounded-3xl p-10 shadow-sm border">

            <h3 className="text-2xl font-bold mb-8 text-slate-900">
              Alaska Mediscience Private Limited
            </h3>

            <div className="space-y-6">

              <div>
                <p className="text-sm text-slate-500 mb-1">
                  Email
                </p>

                <p className="font-medium">
                  mkumarr@alaskamediscience.com
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500 mb-1">
                  Phone
                </p>

                <p className="font-medium">
                  +91 8200671506
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500 mb-1">
                  WhatsApp
                </p>

                <p className="font-medium">
                  +91 8200671506
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500 mb-1">
                  Office Address
                </p>

                <p className="font-medium">
                  A-901, Titanium Business Park,
                  <br />
                  Makarba,
                  <br />
                  Ahmedabad - 380051,
                  <br />
                  Gujarat, India
                </p>
              </div>

            </div>

            <div className="mt-10 bg-blue-50 rounded-2xl p-6">

              <h4 className="font-semibold mb-3">
                Global Export Markets
              </h4>

              <p className="text-slate-600">
                Africa • CIS • Middle East • Southeast Asia • LATAM
              </p>

            </div>

          </div>

          {/* Right Side Form */}

          <div className="bg-white rounded-3xl p-10 shadow-sm border">

            <h3 className="text-2xl font-bold mb-8">
              Request Quotation
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                placeholder="Company Name"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                placeholder="Country"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="email"
                placeholder="Business Email"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                placeholder="Phone / WhatsApp"
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                placeholder="Product Requirement"
                className="w-full border rounded-xl p-4"
              />

              <textarea
                rows={5}
                placeholder="Tell us about your requirements..."
                className="w-full border rounded-xl p-4"
              />

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl transition"
              >
                Request Business Proposal
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
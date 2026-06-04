export default function ContactSection() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="inline-block bg-emerald-100 text-emerald-700 px-8 py-2 rounded-full text-md font-bold large mb-4">
            Contact Us
          </span>

        
        </div>

        <div className="grid lg:grid-cols-1 gap-4">

                   <div className="bg-white rounded-2xl p-10 shadow-sm border">

            <h3 className="text-2xl font-bold mb-6 text-slate-900">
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

         
        </div>

      </div>
    </section>
  );
}
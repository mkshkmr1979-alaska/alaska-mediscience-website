export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-emerald-950 text-white">

      {/* Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-emerald-400 blur-3xl"></div>
        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-blue-400 blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-30">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            <div className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 text-sm mb-8">
              WHO GMP • EU GMP • PIC/S GMP Certified Manufacturing
            </div>

            <h1 className="text-6xl lg:text-7xl font-bold leading-tight mb-8">
              Global Pharmaceutical
              <span className="block text-emerald-400">
                Manufacturing &
              </span>
              Export Excellence
            </h1>

            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Alaska Mediscience delivers high-quality pharmaceutical
              formulations, nutraceuticals and healthcare solutions
              for regulated and semi-regulated markets worldwide.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">

              <button className="bg-emerald-500 hover:bg-emerald-600 px-8 py-4 rounded-xl font-semibold transition">
                Download Product Catalogue
              </button>

              <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition">
                Request Business Proposal
              </button>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              <div>
                <h3 className="text-3xl font-bold text-emerald-400">
                  1000+
                </h3>
                <p className="text-slate-400 text-sm">
                  Formulations
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-emerald-400">
                  Global
                </h3>
                <p className="text-slate-400 text-sm">
                  Markets
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-emerald-400">
                  WHO & EU
                </h3>
                <p className="text-slate-400 text-sm">
                  GMP Standards
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-emerald-400">
                  B2B
                </h3>
                <p className="text-slate-400 text-sm">
                  Export Focused
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

              <h2 className="text-2xl font-bold mb-8">
                Global Presence
              </h2>

              <div className="grid grid-cols-2 gap-4">

                <div className="bg-white/5 rounded-xl p-4">
                  🌍 Africa
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  🌍 CIS
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  🌍 Middle East
                </div>

                <div className="bg-white/5 rounded-xl p-4">
                  🌍 Southeast Asia
                </div>

                <div className="bg-white/5 rounded-xl p-4 col-span-2">
                  🌍 LATAM Markets
                </div>

              </div>

              <div className="mt-10 border-t border-white/10 pt-8">

                <h3 className="font-semibold mb-4">
                  Certifications & Recognition
                </h3>

                <div className="flex flex-wrap gap-3">

                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-2 rounded-lg text-sm">
                    WHO GMP
                  </span>

                  <span className="bg-blue-500/20 text-blue-300 px-3 py-2 rounded-lg text-sm">
                    EU GMP
                  </span>

                  <span className="bg-purple-500/20 text-purple-300 px-3 py-2 rounded-lg text-sm">
                    PIC/S
                  </span>

                  <span className="bg-orange-500/20 text-orange-300 px-3 py-2 rounded-lg text-sm">
                    Pharmexcil
                  </span>

                  <span className="bg-cyan-500/20 text-cyan-300 px-3 py-2 rounded-lg text-sm">
                    FIEO
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
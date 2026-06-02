export default function FacilityGallery() {
  const facilities = [
    {
      image: "/facility/manufacturing-plant.jpg",
      title: "Manufacturing Facility",
      desc: "Modern WHO GMP compliant pharmaceutical manufacturing infrastructure supporting global healthcare markets.",
    },
    {
      image: "/facility/compression.jpg",
      title: "Tablet Manufacturing",
      desc: "High-speed tablet compression systems ensuring quality, consistency and production efficiency.",
    },
    {
      image: "/facility/granulation.jpg",
      title: "Granulation Area",
      desc: "Advanced granulation and blending operations supporting robust pharmaceutical production.",
    },
    {
      image: "/facility/capsule.jpg",
      title: "Capsule Manufacturing",
      desc: "Automated capsule filling lines delivering precision dosage and reliable output.",
    },
    {
      image: "/facility/injectable.jpg",
      title: "Injectable Manufacturing",
      desc: "Sterile injectable production environment following stringent quality standards.",
    },
    {
      image: "/facility/liquid-manufacturing.jpg",
      title: "Liquid Manufacturing",
      desc: "Modern syrup and liquid formulation facilities equipped with stainless steel processing systems.",
    },
    {
      image: "/facility/qc-laboratory.jpg",
      title: "Quality Control Laboratory",
      desc: "Comprehensive analytical testing using advanced pharmaceutical instrumentation.",
    },
    {
      image: "/facility/qc-laboratory1.jpg",
      title: "Analytical Testing Laboratory",
      desc: "HPLC, UV spectrophotometer and quality assurance systems supporting product compliance.",
    },
    {
      image: "/facility/packaging.jpg",
      title: "Packaging Line",
      desc: "Automated cartoning, labeling and packaging operations for export-ready products.",
    },
    {
      image: "/facility/warehouse.jpg",
      title: "Warehouse & Storage",
      desc: "GMP compliant warehousing and inventory management supporting global distribution.",
    },
  ];

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}

        <div className="text-center mb-20">

          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
            Manufacturing Excellence
          </span>

          <h2 className="text-5xl font-bold text-slate-900 mt-6">
            Manufacturing Infrastructure
          </h2>

          <p className="max-w-4xl mx-auto mt-6 text-lg text-slate-600 leading-relaxed">
            Alaska Mediscience operates through WHO GMP compliant
            manufacturing facilities supported by modern production
            technology, advanced quality systems and scalable
            infrastructure serving international pharmaceutical markets.
          </p>

        </div>

        {/* Gallery */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {facilities.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-80 w-full object-cover group-hover:scale-105 transition duration-500"
                />

              </div>

              <div className="p-8">

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
export default function ManufacturingExcellence() {
  const facilities = [
    {
      image: "/facility/manufacturing-plant.jpg",
      title: "Manufacturing Facility",
    },
    {
      image: "/facility/granulation.jpg",
      title: "Granulation Area",
    },
    {
      image: "/facility/capsule.jpg",
      title: "Capsule Filling Line",
    },
    {
      image: "/facility/injectable.jpg",
      title: "Injectable Production",
    },
    {
      image: "/facility/packaging.jpg",
      title: "Packaging Line",
    },
    {
      image: "/facility/warehouse.jpg",
      title: "Warehouse & Storage",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <div className="text-center mb-16">

          <span className="inline-flex px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
            Manufacturing Excellence
          </span>

          <h2 className="text-5xl font-bold mt-6">
            World-Class Pharmaceutical Infrastructure
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-slate-600 text-lg">
            Advanced pharmaceutical manufacturing facilities supported by
            robust quality systems, modern equipment and experienced
            technical professionals.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-300"
            >

              <div className="overflow-hidden">

                <img
                  src={facility.image}
                  alt={facility.title}
                  className="h-72 w-full object-cover group-hover:scale-105 transition duration-500"
                />

              </div>

              <div className="p-6">

                <h3 className="text-xl font-bold text-slate-900">
                  {facility.title}
                </h3>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Stats */}

        <div className="grid md:grid-cols-4 gap-8 mt-20">

          <div className="text-center bg-slate-50 rounded-3xl p-8">

            <h3 className="text-4xl font-bold text-blue-900">
              WHO GMP & EU GMP
            </h3>

            <p className="mt-3 text-slate-600">
              Manufacturing Standards
            </p>

          </div>

          <div className="text-center bg-slate-50 rounded-3xl p-8">

            <h3 className="text-4xl font-bold text-blue-900">
              QC
            </h3>

            <p className="mt-3 text-slate-600">
              Quality Assurance Systems
            </p>

          </div>

          <div className="text-center bg-slate-50 rounded-3xl p-8">

            <h3 className="text-4xl font-bold text-blue-900">
              500+
            </h3>

            <p className="mt-3 text-slate-600">
              Products Portfolio
            </p>

          </div>

          <div className="text-center bg-slate-50 rounded-3xl p-8">

            <h3 className="text-4xl font-bold text-blue-900">
              Global
            </h3>

            <p className="mt-3 text-slate-600">
              Export Capability
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}
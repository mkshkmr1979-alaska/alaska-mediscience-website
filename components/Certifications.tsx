import React from "react";

export default function Certifications() {
const certifications = [
{
title: "WHO GMP",
subtitle: "Certified Manufacturing Facility",
description:
"Manufacturing through WHO GMP compliant facilities ensuring quality, safety and consistency across all product categories.",
},
{
title: "EU GMP",
subtitle: "European Quality Compliance",
description:
"Production partnerships aligned with stringent European pharmaceutical manufacturing standards.",
},
{
title: "PIC/S GMP",
subtitle: "Global GMP Harmonization",
description:
"Facilities operating under internationally recognized pharmaceutical inspection standards.",
},
{
title: "Drug Licence",
subtitle: "Regulatory Authorization",
description:
"Licensed pharmaceutical manufacturing and distribution operations complying with applicable regulations.",
},
{
title: "ISO Certified",
subtitle: "Quality Management Systems",
description:
"Continuous quality improvement through internationally recognized management systems.",
},
{
title: "Pharmexcil",
subtitle: "Export Promotion Council",
description:
"Recognized member supporting pharmaceutical exports from India to global healthcare markets.",
},
{
title: "FIEO",
subtitle: "Export Excellence",
description:
"Member of India's premier federation promoting international trade and export development.",
},
{
title: "DGFT",
subtitle: "Export Authorization",
description:
"Compliant international export operations under India's Directorate General of Foreign Trade.",
},
{
title: "Wholesale Licence",
subtitle: "Supply Chain Compliance",
description:
"Authorized pharmaceutical wholesale operations ensuring reliable distribution practices.",
},
{
title: "MSME",
subtitle: "Government Recognition",
description:
"Recognized enterprise supporting innovation, quality manufacturing and sustainable growth.",
},
{
title: "FPME",
subtitle: "Industry Membership",
description:
"Participation in pharmaceutical manufacturing initiatives promoting operational excellence.",
},
{
title: "FSSAI",
subtitle: "Nutraceutical Compliance",
description:
"Regulatory compliance supporting nutraceutical and food supplement product categories.",
},
];

return ( <section className="py-24 bg-slate-50"> <div className="max-w-7xl mx-auto px-6">

```
    <div className="text-center mb-16">

      <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
        Quality & Compliance
      </span>

      <h2 className="text-5xl font-bold text-slate-900 mb-6">
        Global Certifications & Compliance
      </h2>

      <p className="max-w-3xl mx-auto text-slate-600 text-lg">
        Supported by internationally recognized certifications,
        regulatory registrations and export authorizations that
        enable reliable pharmaceutical supply to global markets.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {certifications.map((item) => (
        <div
          key={item.title}
          className="bg-white rounded-3xl border border-slate-200 p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-700 to-emerald-500 flex items-center justify-center shadow-lg">
            <span className="text-white text-3xl font-bold">
              ✓
            </span>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-2">
            {item.title}
          </h3>

          <p className="text-emerald-600 font-semibold mb-4">
            {item.subtitle}
          </p>

          <p className="text-slate-600 text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>


);
}

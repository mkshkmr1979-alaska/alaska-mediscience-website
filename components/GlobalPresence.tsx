export default function GlobalPresence() {
const regions = [
{
title: "Africa",
flag: "🌍",
description:
"Supporting pharmaceutical distributors, importers and healthcare organizations across key African markets.",
},
{
title: "CIS Countries",
flag: "🌐",
description:
"Supplying quality pharmaceutical formulations to emerging healthcare markets across the CIS region.",
},
{
title: "Middle East",
flag: "🏙️",
description:
"Partnering with healthcare businesses across GCC and Middle Eastern countries.",
},
{
title: "Southeast Asia",
flag: "🌏",
description:
"Serving growing pharmaceutical markets through reliable supply partnerships.",
},
{
title: "LATAM",
flag: "🌎",
description:
"Expanding access to quality pharmaceutical products throughout Latin America.",
},
];

return ( <section className="py-24 bg-slate-900 text-white"> <div className="max-w-7xl mx-auto px-6">

```
    <div className="text-center mb-16">

      <span className="bg-white/10 px-4 py-2 rounded-full text-sm">
        International Presence
      </span>

      <h2 className="text-5xl font-bold mt-6">
        Global Export Markets
      </h2>

      <p className="max-w-3xl mx-auto mt-6 text-slate-300 text-lg">
        Delivering pharmaceutical products to distributors,
        healthcare institutions and private label partners across
        emerging and developing healthcare markets worldwide.
      </p>

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

      {regions.map((region) => (
        <div
          key={region.title}
          className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:bg-white/10 hover:-translate-y-2 transition-all duration-300"
        >
          <div className="text-5xl mb-6">
            {region.flag}
          </div>

          <h3 className="text-xl font-bold mb-4">
            {region.title}
          </h3>

          <p className="text-slate-300 text-sm leading-relaxed">
            {region.description}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>


);
}

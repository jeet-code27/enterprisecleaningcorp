import Link from "next/link";
import { MapPin } from "lucide-react";
import { regionalCitiesByRegion } from "@/data/regional-cities";

const cityLinks: Record<string, string> = {
  "Worcester": "/commercial-cleaning-worcester-ma",
  "Shrewsbury": "/commercial-cleaning-shrewsbury-ma",
  "Auburn": "/commercial-cleaning-auburn-ma",
  "Holden": "/commercial-cleaning-holden-ma",
  "Westborough": "/commercial-cleaning-westborough-ma",
  "West Boylston": "/commercial-cleaning-west-boylston-ma",
  "Northborough": "/commercial-cleaning-northborough-ma",
  "Southborough": "/commercial-cleaning-southborough-ma",
  "Marlborough": "/commercial-cleaning-marlborough-ma",
  "Millbury": "/commercial-cleaning-millbury-ma",
  "Leicester": "/commercial-cleaning-leicester-ma",
  "Spencer": "/commercial-cleaning-spencer-ma",
  "Paxton": "/commercial-cleaning-paxton-ma",
  "Sterling": "/commercial-cleaning-sterling-ma",
  "Clinton": "/commercial-cleaning-clinton-ma",
  "Lancaster": "/commercial-cleaning-lancaster-ma",
  "Leominster": "/commercial-cleaning-leominster-ma",
  "Fitchburg": "/commercial-cleaning-fitchburg-ma",
  "Gardner": "/commercial-cleaning-gardner-ma",
  "Grafton": "/commercial-cleaning-grafton-ma",
  "Upton": "/commercial-cleaning-upton-ma",
  "Uxbridge": "/commercial-cleaning-uxbridge-ma",
  "Whitinsville": "/commercial-cleaning-whitinsville-ma",
  "Oxford": "/commercial-cleaning-oxford-ma",
  "Charlton": "/commercial-cleaning-charlton-ma",
  "Sturbridge": "/commercial-cleaning-sturbridge-ma",
  "Webster": "/commercial-cleaning-webster-ma",
  "Dudley": "/commercial-cleaning-dudley-ma",
  "Boylston": "/commercial-cleaning-boylston-ma",
  "Berlin": "/commercial-cleaning-berlin-ma",
  "Hudson": "/commercial-cleaning-hudson-ma",
  "Framingham": "/commercial-cleaning-framingham-ma",
  "Natick": "/commercial-cleaning-natick-ma",
  "Providence, RI": "/commercial-cleaning-providence-ri",
  "Lowell": "/commercial-cleaning-lowell-ma",
  "Waltham": "/commercial-cleaning-waltham-ma",
  "Nashua, NH": "/commercial-cleaning-nashua-nh",
  "Mansfield": "/commercial-cleaning-mansfield-ma",
  "Burlington": "/best-commercial-cleaning-company-burlington-ma",
  "Woburn": "/best-commercial-cleaning-company-woburn-ma",
  "Newton": "/best-commercial-cleaning-company-newton-ma",
  "Needham": "/best-commercial-cleaning-company-needham-ma",
  "Norwood": "/best-commercial-cleaning-company-norwood-ma",
};

// Central MA city pages that also belong in a regional group.
const EXTRA_REGION_CITIES: Record<string, { slug: string; city: string; state: string }[]> = {
  "Greater Boston": [
    { slug: "commercial-cleaning-framingham-ma", city: "Framingham", state: "MA" },
    { slug: "commercial-cleaning-mansfield-ma", city: "Mansfield", state: "MA" },
  ],
};

const locations = [
  "Worcester", "Shrewsbury", "Auburn", "Holden", "Westborough",
  "West Boylston", "Northborough", "Southborough", "Marlborough", "Millbury",
  "Leicester", "Spencer", "Paxton", "Sterling", "Clinton",
  "Lancaster", "Leominster", "Fitchburg", "Gardner", "Grafton",
  "Upton", "Uxbridge", "Whitinsville", "Oxford", "Charlton",
  "Sturbridge", "Webster", "Dudley", "Boylston", "Berlin",
  "Hudson", "Framingham", "Natick", "Providence, RI", "Lowell", "Waltham",
  "Mansfield",
];

export function ServiceAreas() {
  return (
    <section id="service-areas" className="py-20 md:py-28 bg-white relative overflow-hidden scroll-mt-24">
      {/* Top border accent */}
      <div className="absolute top-0 left-0 w-full h-1" style={{ background: "linear-gradient(to right, #00B8FF, #E31837, #FFE800)" }} />

      {/* Subtle background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: 'radial-gradient(#00B8FF 1.5px, transparent 1.5px)', backgroundSize: '28px 28px' }} />

      <div className="container mx-auto px-6 max-w-6xl relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-red-50 border border-red-100">
            <MapPin className="size-4 text-[#E31837]" />
            <span className="text-[#E31837] font-bold tracking-widest uppercase text-xs">Where We Work</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Proudly Serving <span className="text-[#00B8FF]">Central MA & Beyond</span>
          </h2>
          <p className="mt-4 text-slate-500 font-medium max-w-2xl mx-auto text-sm md:text-base">
            Searching for reliable <strong>commercial cleaning services near me</strong> or <strong>janitorial services near me</strong>? Enterprise Cleaning Corporation provides premier <strong>commercial cleaning massachusetts</strong> businesses trust across Worcester County, Greater Boston, Rhode Island, and Southern NH.
          </p>
        </div>

        <p className="text-center text-slate-600 font-medium max-w-3xl mx-auto text-sm md:text-base mb-8">
          Our home market is{" "}
          <Link href="/commercial-cleaning-worcester-ma" className="text-[#0090c8] font-bold hover:underline">Worcester</Link>{" "}
          and Worcester County. We also serve Greater Boston, Western MA, Rhode Island, Southern New Hampshire and Connecticut.
        </p>

        {/* Grid — 2 cols mobile, 3 cols tablet, 5 cols desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 md:gap-3">
          {locations.map((loc, idx) => {
            const link = cityLinks[loc];
            if (link) {
              return (
                <Link
                  key={idx}
                  href={link}
                  className="flex items-center gap-2 px-3 py-2.5 bg-[#0090c8]/10 border border-[#0090c8]/40 rounded-xl hover:border-[#0090c8] hover:bg-[#0090c8]/20 transition-all duration-200 group font-bold text-[#0090c8]"
                >
                  <span className="w-2 h-2 rounded-full bg-[#0090c8] shrink-0 group-hover:bg-[#E31837] transition-colors" />
                  <span className="text-slate-900 font-bold text-xs md:text-sm leading-tight truncate">
                    {loc}
                  </span>
                </Link>
              );
            }
            return (
              <div
                key={idx}
                className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 border border-slate-100 rounded-xl hover:border-[#00B8FF]/40 hover:bg-[#00B8FF]/5 transition-all duration-200 group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00B8FF] shrink-0 group-hover:bg-[#E31837] transition-colors" />
                <span className="text-slate-700 font-semibold text-xs md:text-sm leading-tight truncate">
                  {loc}
                </span>
              </div>
            );
          })}
        </div>

        {/* Greater Boston, Western MA & Connecticut */}
        <div className="mt-12">
          <h3 className="text-center text-xl md:text-2xl font-extrabold text-slate-900 mb-6">
            Also Serving <span className="text-[#00B8FF]">Greater Boston, Western MA &amp; Connecticut</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {regionalCitiesByRegion().map(group => (
              <div key={group.region} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                <p className="text-xs font-extrabold uppercase tracking-widest text-[#E31837] mb-3">{group.region}</p>
                <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
                  {[
                    ...group.cities.map(c => ({ slug: c.slug, city: c.city, state: c.state })),
                    ...(EXTRA_REGION_CITIES[group.region] || []),
                  ].map(c => (
                    <Link
                      key={c.slug}
                      href={`/${c.slug}`}
                      title={`Commercial cleaning in ${c.city}, ${c.state}`}
                      className="flex items-center gap-2 px-3 py-2.5 bg-[#0090c8]/10 border border-[#0090c8]/40 rounded-xl hover:border-[#0090c8] hover:bg-[#0090c8]/20 transition-all duration-200 group"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#0090c8] shrink-0 group-hover:bg-[#E31837] transition-colors" />
                      <span className="text-slate-900 font-bold text-xs md:text-sm leading-tight">
                        {c.city}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <p className="text-center text-slate-500 text-xs sm:text-sm mt-8 font-medium max-w-3xl mx-auto">
          Looking for a trusted <strong>cleaning company near me</strong>, certified <strong>commercial cleaner near me</strong>, or dependable <strong>building cleaning services near me</strong>? Don&apos;t see your city listed? <a href="/contact" className="text-[#00B8FF] font-bold hover:underline">Contact our regional team</a> — we likely service your area!
        </p>

      </div>
    </section>
  );
}

import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PhoneCall, ArrowRight, CheckCircle2, ChevronDown, MapPin, Trophy,
  Moon, Sun, Briefcase, Ticket, TrainFront, FlaskConical, Stethoscope,
  GraduationCap, Snowflake, Users, ShieldCheck, Award, Clock,
} from "lucide-react";

const PAGE_URL = "https://www.enterprisecleaningcorp.com/day-porter-services-worcester-ma";
const TITLE = "Day Porter Services near me | Enterprise Cleaning Corp";
const DESCRIPTION = "On-site day porter services for Worcester, MA offices, medical buildings and venues. Our own employees, 23 years local. Get a free walkthrough and quote.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: "day porter services Worcester MA, day porter Worcester, commercial day porter Worcester MA, office day porter service near me, day porter services near me, janitorial services Worcester MA, carpet cleaning Worcester MA, post construction cleaning Worcester MA",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Enterprise Cleaning Corporation",
    locale: "en_US",
    type: "website",
    images: [{ url: "https://www.enterprisecleaningcorp.com/images/day_porter_hero.png" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const FAQS = [
  {
    q: "What does a day porter do?",
    a: "A day porter is a cleaning professional who works on site during business hours. They keep lobbies, restrooms, break rooms, and common areas clean and stocked all day, and they respond to spills and messes as they happen.",
  },
  {
    q: "What is the difference between a day porter service near me and a janitor?",
    a: "A janitorial crew usually cleans after hours and does the heavy work. A day porter works while people are in the building and handles upkeep and quick fixes. Many buildings use both.",
  },
  {
    q: "Can I hire a day porter for only a few hours a day?",
    a: "Yes. Plenty of Worcester offices only need coverage around the morning arrival and lunch rush. We build the schedule around when your building is busiest.",
  },
  {
    q: "How much does a day porter cost in Worcester?",
    a: "It depends on the hours, the size of the building, and the task list. We walk the space first and give you a written quote that matches what you actually need.",
  },
  {
    q: "How fast can you start a day porter program?",
    a: "After the walkthrough and agreed task list, we can usually get a porter on site quickly. Larger buildings with several porters take a little more planning, and we will tell you the timeline up front.",
  },
  {
    q: "Do you provide day porters for medical offices and labs?",
    a: "Yes. Our porters follow disinfection protocols for clinical and lab-adjacent spaces, and we adjust the task list to your compliance needs.",
  },
];

const OFFERS = [
  "Day porter services",
  "Carpet cleaning",
  "Post-construction cleaning",
  "Office and janitorial cleaning",
  "Medical and healthcare office cleaning",
  "Floor care",
  "Window cleaning",
  "Pressure washing",
  "Disinfection and electrostatic spraying",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CleaningService",
      "name": "Enterprise Cleaning Corporation",
      "image": "https://res.cloudinary.com/dnd8u5sll/image/upload/v1787296503/ecc-new-logo_wzkxbr.png",
      "url": PAGE_URL,
      "telephone": "+1-508-890-1000",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "99 Hartwell Street",
        "addressLocality": "West Boylston",
        "addressRegion": "MA",
        "postalCode": "01583",
        "addressCountry": "US",
      },
      "areaServed": { "@type": "City", "name": "Worcester, Massachusetts" },
      "geo": { "@type": "GeoCoordinates", "latitude": 42.2714, "longitude": -71.7989 },
      "foundingDate": "2003",
      "makesOffer": OFFERS.map((name) => ({ "@type": "Offer", "itemOffered": { "@type": "Service", "name": name } })),
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      "mainEntity": FAQS.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.enterprisecleaningcorp.com/" },
        { "@type": "ListItem", "position": 2, "name": "Worcester, MA", "item": "https://www.enterprisecleaningcorp.com/commercial-cleaning-worcester-ma" },
        { "@type": "ListItem", "position": 3, "name": "Day Porter Services", "item": PAGE_URL },
      ],
    },
  ],
};

const linkCls = "text-[#0090c8] font-semibold hover:underline";

const BUILDINGS: { icon: React.ElementType; text: string }[] = [
  { icon: Briefcase, text: "Downtown offices and professional suites around Main Street and Worcester Common, where clients and visitors come through the lobby all day" },
  { icon: Ticket, text: "Venues and event spaces near the DCU Center, Mechanics Hall, and the Hanover Theatre, where crowds leave a mess in a hurry" },
  { icon: TrainFront, text: "Buildings in the Canal District and around Union Station, which was restored in 2000 after sitting empty for 25 years, and near Polar Park, home of the Worcester Red Sox" },
  { icon: FlaskConical, text: "Life science and lab buildings at Gateway Park and the Biotech Park, where the city has been building a research cluster since the 1980s" },
  { icon: Stethoscope, text: "Medical offices and clinics near the hospital campuses, where UMass Memorial, UMass Chan Medical School, and Saint Vincent Hospital anchor the local economy" },
  { icon: GraduationCap, text: "Campus and institutional buildings around WPI, Holy Cross, Clark, Worcester State, Assumption, and MCPHS" },
];

const TASKS = [
  "Lobby, reception, and entrance upkeep, including glass, doors, and floors",
  "Restroom checks, restocking, and touch-ups several times a day",
  "Trash and recycling removal from offices, break rooms, and common areas",
  "Break room and kitchenette cleanup",
  "Spill response and spot cleaning on hard floors and carpet",
  "Wiping and disinfecting high touch surfaces like door handles, elevator buttons, and railings",
  "Conference room resets between meetings",
  "Event setup and breakdown help when the building hosts a big day",
];

const OTHER_SERVICES: React.ReactNode[] = [
  <>Nightly and scheduled <Link href="/office-cleaning" className={linkCls}>office</Link> and <Link href="/janitorial-services" className={linkCls}>janitorial cleaning</Link></>,
  <><Link href="/floor-care-services-central-ma" className={linkCls}>Carpet cleaning and floor care</Link>, including strip and wax and VCT maintenance</>,
  <><Link href="/post-construction-cleaning-massachusetts" className={linkCls}>Post construction cleaning</Link> in rough, detail, and final phases</>,
  <><Link href="/medical-office-cleaning" className={linkCls}>Medical and healthcare office cleaning</Link> with proper disinfection protocols</>,
  <>Window cleaning, interior and exterior</>,
  <>Pressure washing for entrances, walkways, and parking areas</>,
  <>Disinfection and electrostatic spraying for high touch surfaces</>,
];

export default function DayPorterWorcesterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute top-0 left-0 w-full h-1" style={{ background: "linear-gradient(to right, #0090c8, #E31837, #FFE800)" }} />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[520px]">
            <div className="py-12 lg:py-16 pr-0 lg:pr-8 space-y-7">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#0090c8] bg-[#0090c8]/8 border border-[#0090c8]/20 px-4 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-[#E31837]" />
                Worcester, MA &bull; On-Site Daytime Coverage
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 mb-2 sm:mb-3">Day Porter Services</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-black leading-[1.1] tracking-tight text-slate-900">
                  Day porter services<br />
                  <span className="text-[#0090c8]">in Worcester, Massachusetts</span>
                </h1>
              </div>

              <p className="text-lg text-slate-500 font-medium leading-relaxed max-w-xl">
                On-site day porter services for Worcester, MA offices, medical buildings and venues. Our own employees, 23 years local.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#0090c8] text-white font-extrabold px-7 py-3.5 rounded-xl hover:bg-[#0078a8] transition-colors shadow-md shadow-[#0090c8]/25 text-base w-full sm:w-auto"
                >
                  Book a Free Walkthrough <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:5083042369"
                  className="inline-flex items-center justify-center gap-2 text-slate-800 font-bold px-7 py-3.5 rounded-xl hover:bg-slate-50 transition-colors border border-slate-200 text-base w-full sm:w-auto"
                >
                  <PhoneCall className="w-4 h-4 text-[#0090c8]" />
                  (508) 304-2369
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                {["97% Client Retention", "4× WBJ Best of Business", "BBB Accredited Since 2007", "Our Own Employees"].map((chip) => (
                  <span key={chip} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0090c8]" />
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative block pb-8 lg:py-10">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200">
                <Image
                  src="/images/day_porter_hero.png"
                  alt="Day porter cleaning a reception desk in a busy office lobby in Worcester MA"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                  priority
                />
                <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-xl flex items-center gap-2.5 sm:gap-3 border border-slate-100">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#E31837] flex items-center justify-center shrink-0">
                    <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-extrabold text-slate-900 text-xs sm:text-sm">4× Best of Business</div>
                    <div className="text-slate-500 text-[10px] sm:text-xs">Worcester Business Journal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-slate-900 text-white py-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:divide-x divide-white/10">
            {[
              { val: "2003", label: "Serving Central MA Since" },
              { val: "97%", label: "Client Retention Rate" },
              { val: "4×", label: "WBJ Best of Business" },
              { val: "2007", label: "BBB Accredited Since" },
            ].map((s) => (
              <div key={s.label} className="px-4 md:px-8 py-2 text-center">
                <div className="text-2xl md:text-3xl font-black text-white">{s.val}</div>
                <div className="text-xs text-slate-400 font-semibold mt-0.5 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WORCESTER INTRO ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-10 items-center">
            <div className="lg:col-span-3 space-y-4 text-slate-600 font-medium leading-relaxed text-[0.97rem]">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8]">The Heart of the Commonwealth</p>
              <p>
                Worcester has been called the Heart of the Commonwealth for a long time, and the city still uses a heart as its official symbol. It earned the name by sitting close to the middle of the state. The town was incorporated in 1722, became the county seat in 1731, and took its city charter on February 29, 1848. Locals call it the City of the Seven Hills. Plenty of people just say the Woo.
              </p>
              <p>
                The city has never been a quiet place. The Blackstone Canal opened in 1828 and tied Worcester to Providence. The Boston and Worcester Railroad was chartered in 1831. Factories turned out wire, textiles, grinding wheels, and envelopes, and Washburn and Moen grew into the biggest wire maker in the country. Elm Park became the first public park in the country when the land was deeded to the city in 1854. Worcester has always run on busy buildings full of people, and busy buildings need somebody on site to keep them in shape.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200">
                <Image
                  src="/images/worcester_skyline_banner.png"
                  alt="Worcester Massachusetts skyline"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DAY PORTER VS NIGHT CREW ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8]">Day vs. Night</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                What a day porter does that a night crew cannot
              </h2>
              <div className="space-y-4 text-slate-600 font-medium leading-relaxed text-[0.97rem]">
                <p>
                  A night cleaning crew resets your building after everyone goes home. A day porter keeps it looking right while everyone is there. That is the whole idea, and it matters more than most facility managers expect.
                </p>
                <p>
                  Think about a normal Tuesday. The lobby floor gets tracked up by ten in the morning. Somebody spills coffee outside the elevator. The restroom runs low on paper at lunch. A client walks in at two and the first thing they see is a full trash can by the front desk. None of that can wait for the night shift. A day porter handles it as it happens, so your space looks the same at four in the afternoon as it did at eight.
                </p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-slate-900 flex items-center justify-center mb-4">
                  <Moon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base mb-2">Night crew</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Resets your building after everyone goes home.</p>
              </div>
              <div className="bg-white rounded-2xl border-2 border-[#0090c8]/40 p-6 shadow-md">
                <div className="w-11 h-11 rounded-xl bg-[#FFE800] flex items-center justify-center mb-4">
                  <Sun className="w-5 h-5 text-slate-900" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base mb-2">Day porter</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Keeps it looking right while everyone is there.</p>
              </div>
              <div className="sm:col-span-2 relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <Image
                  src="/images/service_porter.png"
                  alt="Day porter keeping a Worcester office clean during business hours"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BUILDINGS THAT BENEFIT ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8] mb-2">Who Calls Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Worcester buildings that benefit most from a day porter
            </h2>
            <p className="text-slate-500 font-medium leading-relaxed">
              Worcester is the biggest city in Central Massachusetts, with roughly 214,000 people, and its buildings are as varied as its history. A few kinds of places call us more than the rest.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BUILDINGS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="w-11 h-11 rounded-xl bg-[#0090c8]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#0090c8]" />
                </div>
                <p className="text-slate-600 text-sm font-medium leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-slate-500 font-medium leading-relaxed max-w-3xl mx-auto text-sm md:text-base">
            We are not saying we clean every one of those places. We are saying our day porters work in buildings with the same pressures: steady foot traffic, visitors who judge you in the first thirty seconds, and a staff that should not have to think about the trash.
          </p>
        </div>
      </section>

      {/* ─── WHAT OUR DAY PORTERS HANDLE ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="lg:sticky lg:top-32">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl border border-slate-200">
                <Image
                  src="/images/restroom_cleaning_detail.jpg"
                  alt="Day porter restocking and cleaning a commercial restroom"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
            <div className="space-y-5">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8]">The Task List</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">What our day porters handle</h2>
              <p className="text-slate-600 font-medium leading-relaxed">
                Every building is different, so we write the task list with you after a walkthrough. A typical Worcester program includes:
              </p>
              <ul className="grid gap-3">
                {TASKS.map((t) => (
                  <li key={t} className="flex gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#0090c8] shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm font-medium leading-relaxed">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="text-slate-600 font-medium leading-relaxed">
                Some clients want a porter for a full shift. Others need two or three hours around the lunch rush. Both work. We size the hours to the building, not the other way around.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WINTER ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/day_porter_trust_banner.png"
            alt="Clean office building lobby in winter"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-900/80" />
        </div>
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#00B8FF]">
              <Snowflake className="w-4 h-4" /> Worcester Winters
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">Winter is hard on Worcester lobbies</h2>
            <div className="space-y-4 text-slate-200 font-medium leading-relaxed text-[0.97rem]">
              <p>
                Anyone who has worked here in December knows the routine. Salt, slush, and sand come in on every pair of boots. Left alone, that mix ruins finished floors and leaves white streaks on carpet. It also makes entryways slippery, which is a liability problem as much as an appearance one.
              </p>
              <p>
                A day porter keeps entry mats swapped and flat, mops the wet zones, puts out wet floor signs, and wipes down glass that gets smeared by cold hands. That small routine saves your floors and keeps people on their feet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CARPET + POST CONSTRUCTION ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8] mb-2">One Program</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
            Day porters, carpet care, and post construction work go together
          </h2>
          <div className="space-y-4 text-slate-600 font-medium leading-relaxed text-[0.97rem]">
            <p>
              Our day porters do not work alone. They sit inside a larger program. The porter spot treats carpet stains the day they happen. Our{" "}
              <Link href="/floor-care-services-central-ma" className={linkCls}>carpet cleaning crews</Link>{" "}
              then come in on a schedule for hot water extraction or low moisture cleaning, so the deep clean has less to fight.
            </p>
            <p>
              The same goes for construction. Worcester keeps building, from lab space at Gateway Park to renovated mill buildings in the Canal District. When a project wraps, our{" "}
              <Link href="/post-construction-cleaning-massachusetts" className={linkCls}>post construction crews</Link>{" "}
              handle the rough clean, the detail clean, and the final clean. After turnover, a day porter can keep the new space looking like it did on opening day. One company, one point of contact, and nobody pointing fingers across vendors.
            </p>
          </div>
        </div>
      </section>

      {/* ─── EVERYTHING ELSE IN WORCESTER ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8] mb-2">Full Service Lineup</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Everything else Enterprise Cleaning does in Worcester
            </h2>
            <p className="text-slate-500 font-medium leading-relaxed">
              Day porter service near me is one piece of the lineup. Most Worcester clients add other services once they see how our crews work:
            </p>
          </div>
          <ul className="grid sm:grid-cols-2 gap-3">
            {OTHER_SERVICES.map((item, i) => (
              <li key={i} className="flex gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#0090c8] shrink-0 mt-0.5" />
                <span className="text-slate-700 text-sm font-medium leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-slate-500 font-medium text-sm md:text-base">
            See all of our{" "}
            <Link href="/commercial-cleaning-worcester-ma" className={linkCls}>commercial cleaning services in Worcester, MA</Link>.
          </p>
        </div>
      </section>

      {/* ─── OUR PEOPLE ─── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            <div className="lg:col-span-3 space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8]">Owner Run</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Our own people, owner run, in Central Massachusetts since 2003
              </h2>
              <div className="space-y-4 text-slate-600 font-medium leading-relaxed text-[0.97rem]">
                <p>
                  Enterprise Cleaning Corporation has served Central Massachusetts for 23 years. Owners Steve Buchalter and Julio Biage run the company from West Boylston, a short drive north of Worcester. When you call, you reach the people who run the business.
                </p>
                <p>
                  The people who clean your building are our own employees, not subcontractors. That matters for a day porter in particular, because this is the person your staff and clients see every day. Familiar faces notice small problems early, and they take pride in the place.
                </p>
                <p>
                  We keep 97% of our clients, which is the number we care about most. We have won the Worcester Business Journal Best of Business award four times and have been BBB accredited since 2007. Regional organizations including MacIntire Insurance and the Worcester Club count on us.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { icon: Clock, title: "Since 2003", text: "23 years in Central MA" },
                { icon: Users, title: "Our Employees", text: "Not subcontractors" },
                { icon: Trophy, title: "4× WBJ", text: "Best of Business" },
                { icon: Award, title: "BBB", text: "Accredited since 2007" },
                { icon: ShieldCheck, title: "97%", text: "Client retention" },
                { icon: MapPin, title: "West Boylston", text: "Short drive to Worcester" },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200">
                  <Icon className="w-5 h-5 text-[#0090c8] mb-3" />
                  <div className="font-extrabold text-slate-900 text-sm sm:text-base">{title}</div>
                  <div className="text-slate-500 text-xs sm:text-sm font-medium mt-0.5">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQs ─── */}
      <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#0090c8] mb-2">Common Questions</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
                Common questions from Worcester facility managers
              </h2>
            </div>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group bg-white rounded-2xl border border-slate-200 hover:border-[#0090c8]/30 transition-colors overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 md:p-6 cursor-pointer list-none font-extrabold text-slate-900 hover:text-[#0090c8] transition-colors text-base">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-5 md:px-6 pb-6 text-slate-600 font-medium leading-relaxed text-sm border-t border-slate-200 pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/day_porter_hero.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#00103A]/85" />
        </div>
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-2xl md:text-4xl font-extrabold text-white leading-tight">
              Ready to see what a day porter could do for your Worcester building?
            </h2>
            <p className="text-slate-200 font-medium leading-relaxed">
              Call Enterprise Cleaning Corporation at (508) 304-2369 or use our{" "}
              <Link href="/contact" className="text-[#FFE800] font-bold hover:underline">contact page</Link>{" "}
              to book a free walkthrough and quote.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#E31837] text-white font-extrabold px-8 py-4 rounded-xl hover:bg-[#c1122c] transition-colors shadow-lg shadow-[#E31837]/25 text-base"
              >
                Book a Free Walkthrough <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:5083042369"
                className="inline-flex items-center justify-center gap-2 text-white font-bold px-8 py-4 rounded-xl border border-white/30 hover:bg-white/10 transition-colors text-base"
              >
                <PhoneCall className="w-4 h-4 text-[#00B8FF]" />
                (508) 304-2369
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

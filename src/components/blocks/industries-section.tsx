import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Building2, Factory, GraduationCap, Landmark, Stethoscope, Warehouse } from "lucide-react";

const linkClass = "text-[#0090c8] font-semibold hover:underline";

const INDUSTRIES: { title: string; href: string; icon: typeof Factory; text: ReactNode }[] = [
  {
    title: "Industrial & High-Tech",
    href: "/manufacturing-industrial-cleaning-central-ma",
    icon: Factory,
    text: <>Cleaning programs for manufacturers, labs and engineering sites. Our supervisors hold <strong className="text-slate-800">OSHA 10-hour and 30-hour</strong> training. See our guide to <Link href="/blog/high-technology-janitorial-services-in-massachusetts" className={linkClass}>high-technology janitorial services</Link>.</>,
  },
  {
    title: "Medical & Healthcare",
    href: "/medical-healthcare-cleaning-central-ma",
    icon: Stethoscope,
    text: <>Hospital-standard disinfection for clinics and healthcare facilities. See the <Link href="/success-stories/apderm" className={linkClass}>APDerm case study</Link>.</>,
  },
  {
    title: "Schools & Municipal",
    href: "/school-municipal-cleaning-central-ma",
    icon: GraduationCap,
    text: "Classrooms, gyms, offices and town buildings, scheduled around school days.",
  },
  {
    title: "Offices & Financial",
    href: "/office-financial-cleaning-central-ma",
    icon: Landmark,
    text: "Nightly and day cleaning for offices, banks and credit unions.",
  },
  {
    title: "Property Management",
    href: "/property-management-cleaning-central-ma",
    icon: Building2,
    text: "Common areas, turnovers and multi-building accounts.",
  },
  {
    title: "Warehouses & Distribution",
    href: "/warehouse-distribution-cleaning-central-ma",
    icon: Warehouse,
    text: "Floor scrubbing and dust control on schedules that fit your shifts.",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="py-20 md:py-28 bg-slate-50 relative overflow-hidden scroll-mt-24">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-blue-100">
            <span className="text-[#0090c8] font-bold tracking-widest uppercase text-xs">Industries We Serve</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Commercial Cleaning for <span className="text-[#00B8FF]">Every Type of Facility</span>
          </h2>
          <p className="mt-4 text-slate-500 font-medium max-w-2xl mx-auto text-sm md:text-base">
            Every building has different rules. Our in-house crews are trained for the facility they clean, from labs and plants to schools and clinics.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {INDUSTRIES.map(({ title, href, icon: Icon, text }) => (
            <div
              key={href}
              className="bg-white rounded-2xl border border-slate-200 p-6 md:p-7 shadow-sm hover:shadow-lg hover:border-[#00B8FF]/40 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-[#00B8FF]/10 text-[#0090c8] flex items-center justify-center mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                <Link href={href} className="hover:text-[#0090c8] transition-colors">
                  {title}
                </Link>
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/commercial-cleaning-quote"
            className="group inline-flex items-center justify-center gap-2 bg-[#E31837] text-white px-7 py-3.5 rounded-xl font-bold text-sm md:text-base transition-all duration-300 hover:bg-[#c91530] hover:shadow-[0_8px_40px_rgba(227,24,55,0.35)] hover:-translate-y-0.5"
          >
            Request a free on-site walkthrough
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { ContainerScroll, CardSticky } from "@/components/ui/cards-stack";

const linkClass = "text-[#0090c8] font-semibold hover:underline";

const PROCESS_PHASES: { id: string; title: string; href: string; description: ReactNode }[] = [
  {
    id: "process-1",
    title: "Janitorial Services",
    href: "/janitorial-services",
    description: <>Recurring <Link href="/janitorial-services" className={linkClass}>commercial janitorial services in Massachusetts</Link> with restroom detailing, high-touch sanitizing and daily restocking.</>,
  },
  {
    id: "process-2",
    title: "Office Cleaning",
    href: "/office-cleaning",
    description: <>Tailored <Link href="/office-cleaning" className={linkClass}>office cleaning services in Massachusetts</Link> around your schedule, with nightly crews or a <Link href="/day-porter-services-worcester-ma" className={linkClass}>day porter</Link> during business hours.</>,
  },
  {
    id: "process-3",
    title: "Medical Office Cleaning",
    href: "/medical-office-cleaning",
    description: <>Clinical-grade <Link href="/medical-office-cleaning" className={linkClass}>medical office cleaning</Link> and hospital-standard disinfection for clinics, outpatient centers and healthcare facilities.</>,
  },
  {
    id: "process-4",
    title: "Floor Care Services",
    href: "/floor-care-services-central-ma",
    description: <>Professional <Link href="/floor-care-services-central-ma" className={linkClass}>commercial floor care</Link>: stripping, waxing, buffing and ongoing maintenance for every hard surface.</>,
  },
  {
    id: "process-5",
    title: "Deep Cleaning",
    href: "/specialty-cleaning-services-central-ma",
    description: <>Top-to-bottom <Link href="/specialty-cleaning-services-central-ma" className={linkClass}>commercial deep cleaning</Link> with professional-grade tools and equipment.</>,
  },
  {
    id: "process-6",
    title: "Flood Cleanup",
    href: "/emergency-restoration-services-central-ma",
    description: <><Link href="/emergency-restoration-services-central-ma" className={linkClass}>Emergency commercial cleaning</Link> and flood cleanup, 24/7, with insurance coordination.</>,
  },
  {
    id: "process-7",
    title: "Turnover Cleaning",
    href: "/turnover-cleaning-central-ma",
    description: <><Link href="/turnover-cleaning-central-ma" className={linkClass}>Turnover cleaning</Link> that gets vacant space ready for the next tenant, quickly and on time.</>,
  },
  {
    id: "process-8",
    title: "Post Construction",
    href: "/post-construction-cleaning-massachusetts",
    description: <><Link href="/post-construction-cleaning-massachusetts" className={linkClass}>Post construction cleaning in Massachusetts</Link> that removes debris, dust and residue so the space is move-in ready.</>,
  },
];

export const HowItWorks = () => {
  return (
    <div className="w-full min-h-svh place-content-center bg-white px-6 text-foreground xl:px-12 py-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 md:gap-12 xl:gap-24">
        <div className="left-0 top-0 md:sticky md:h-svh md:py-24 flex flex-col justify-center">
          <div>
            <h5 className="text-sm uppercase tracking-widest font-bold" style={{ color: "#00B8FF" }}>Our Process</h5>
            <h2 className="mb-6 mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              How it Works <br />
              <span style={{ color: "#00B8FF" }}>With Us</span>
            </h2>
            <p className="max-w-prose text-lg text-muted-foreground mt-6 mb-10">
              Let us use our years of experience, skilled employees, and advanced procedures to ensure a clean and healthy environment for your employees, customers and guests.
            </p>
            <div className="relative w-full max-w-[400px] aspect-square rounded-3xl overflow-hidden border-8 border-white shadow-2xl">
              <img 
                src="/images/commercial-cleaning-entrprice.jpeg" 
                alt="Enterprise Commercial Cleaning" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        
        <ContainerScroll className="min-h-[500vh] space-y-8 py-12 md:py-24">
          {PROCESS_PHASES.map((phase, index) => (
            <CardSticky
              key={phase.id}
              index={index + 2}
              className="rounded-3xl border border-border/50 p-8 sm:p-10 shadow-xl bg-card text-card-foreground backdrop-blur-md"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border/50 pb-6 mb-6">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  <Link href={phase.href} className="hover:text-[#0090c8] transition-colors">
                    {phase.title}
                  </Link>
                </h3>
                <span className="text-4xl sm:text-5xl font-extrabold text-brand-blue/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="text-muted-foreground text-lg leading-relaxed">
                {phase.description}
              </p>
            </CardSticky>
          ))}
        </ContainerScroll>
      </div>
    </div>
  );
};

import Link from "next/link";
import { MapPin } from "lucide-react";

const linkClass = "text-[#0090c8] font-semibold hover:underline";

export function RiCtSection() {
  return (
    <section id="rhode-island-connecticut" className="py-16 md:py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 md:p-12 text-center shadow-sm">
          <div className="inline-flex items-center justify-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-red-50 border border-red-100">
            <MapPin className="size-4 text-[#E31837]" />
            <span className="text-[#E31837] font-bold tracking-widest uppercase text-xs">Beyond Central MA</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-5">
            Commercial Cleaning in <span className="text-[#00B8FF]">Rhode Island and Connecticut</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Enterprise Cleaning Corporation serves businesses beyond Central Massachusetts. In Rhode Island, we provide{" "}
            <Link href="/commercial-cleaning-providence-ri" className={linkClass}>commercial cleaning in Providence and across the state</Link>{" "}
            for industrial, medical and high-tech facilities. In Connecticut, our{" "}
            <Link href="/best-commercial-cleaning-company-hartford-ct" className={linkClass}>Hartford team</Link>{" "}
            handles day porters, medical offices and warehouses. Read more in our{" "}
            <Link href="/blog/commercial-cleaning-services-in-rhode-island" className={linkClass}>Rhode Island cleaning guide</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

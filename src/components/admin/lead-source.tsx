import { FileText, Globe, MapPin, Navigation } from "lucide-react";
import { describeTrafficSource, type LeadSource } from "@/lib/lead-source";

const SITE_URL = "https://www.enterprisecleaningcorp.com";

/** One-line "form · page" summary for admin tables. */
export function LeadSourceBadge({ source }: { source?: Partial<LeadSource> | null }) {
  if (!source?.formName) return null;
  return (
    <div className="text-[11px] text-slate-500 mt-1 font-medium leading-snug max-w-[200px]" title={source.pageUrl || ""}>
      <span className="inline-flex items-center gap-1 text-[#0090c8] font-semibold">
        <FileText className="w-3 h-3 shrink-0" />
        {source.formName}
      </span>
      {source.pageUrl && <span className="block truncate text-slate-400">{source.pageUrl}</span>}
    </div>
  );
}

/** Full lead source block for a submission's detail view. */
export function LeadSourceDetails({ source }: { source?: Partial<LeadSource> | null }) {
  const traffic = describeTrafficSource(source);
  const utm = source
    ? [
        ["Source", source.utmSource],
        ["Medium", source.utmMedium],
        ["Campaign", source.utmCampaign],
        ["Term", source.utmTerm],
        ["Content", source.utmContent],
      ].filter(([, v]) => v)
    : [];

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
        <MapPin className="w-4 h-4 text-[#00B8FF]" />
        Lead Source
      </h4>

      {!source?.formName ? (
        <p className="text-sm text-slate-500">Not recorded. This was submitted before source tracking was added.</p>
      ) : (
        <dl className="grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 text-sm">
          <dt className="text-slate-400 font-semibold">Form</dt>
          <dd className="font-semibold text-slate-800 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-[#0090c8] shrink-0" />
            {source.formName}
          </dd>

          <dt className="text-slate-400 font-semibold">Page</dt>
          <dd className="min-w-0">
            {source.pageUrl ? (
              <a href={`${SITE_URL}${source.pageUrl}`} target="_blank" rel="noopener noreferrer" className="text-[#0090c8] font-semibold hover:underline break-all">
                {source.pageUrl}
              </a>
            ) : (
              <span className="text-slate-500">Unknown</span>
            )}
            {source.pageTitle && <span className="block text-xs text-slate-400 mt-0.5">{source.pageTitle}</span>}
          </dd>

          {traffic && (
            <>
              <dt className="text-slate-400 font-semibold">Came from</dt>
              <dd className="font-semibold text-slate-800 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#0090c8] shrink-0" />
                {traffic}
              </dd>
            </>
          )}

          {source.landingPage && (
            <>
              <dt className="text-slate-400 font-semibold">First page</dt>
              <dd className="text-slate-700 break-all flex items-start gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#0090c8] shrink-0 mt-0.5" />
                {source.landingPage}
              </dd>
            </>
          )}

          {source.referrer && (
            <>
              <dt className="text-slate-400 font-semibold">Referrer</dt>
              <dd className="text-slate-700 break-all">{source.referrer}</dd>
            </>
          )}

          {utm.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-slate-400 font-semibold">UTM {label}</dt>
              <dd className="text-slate-700 break-all">{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

/** Plain-text summary for CSV export and search. */
export function leadSourceText(source?: Partial<LeadSource> | null): string {
  if (!source?.formName) return "";
  return [source.formName, source.pageUrl, describeTrafficSource(source)].filter(Boolean).join(" | ");
}

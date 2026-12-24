// Where a website lead came from: which form, which page, and how the visitor reached the site.

export interface LeadSource {
  formName: string;
  pageUrl: string;
  pageTitle?: string;
  landingPage?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  clickId?: string;
}

const FIRST_TOUCH_KEY = "ecc_first_touch";
const FIELDS: (keyof LeadSource)[] = [
  "formName", "pageUrl", "pageTitle", "landingPage", "referrer",
  "utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent", "clickId",
];
const CLICK_IDS: Record<string, string> = { gclid: "Google Ads", fbclid: "Facebook", msclkid: "Microsoft Ads" };

/** Browser only: remembers how the visitor first arrived in this session (landing page, referrer, UTM tags). */
export function rememberFirstTouch() {
  try {
    if (sessionStorage.getItem(FIRST_TOUCH_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    let referrer = "";
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.host !== window.location.host) referrer = document.referrer;
    }
    const clickParam = Object.keys(CLICK_IDS).find((p) => params.has(p));
    sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify({
      landingPage: window.location.pathname + window.location.search,
      referrer,
      utmSource: params.get("utm_source") || "",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || "",
      utmTerm: params.get("utm_term") || "",
      utmContent: params.get("utm_content") || "",
      clickId: clickParam ? `${CLICK_IDS[clickParam]} (${clickParam})` : "",
    }));
  } catch {
    // Storage blocked (private mode etc.): the form still sends its page and form name.
  }
}

/** Browser only: the source details a form sends with its submission. */
export function getLeadSource(formName: string): LeadSource {
  let firstTouch: Partial<LeadSource> = {};
  try {
    firstTouch = JSON.parse(sessionStorage.getItem(FIRST_TOUCH_KEY) || "{}");
  } catch {}
  return {
    ...firstTouch,
    formName,
    pageUrl: window.location.pathname + window.location.search,
    pageTitle: document.title,
  };
}

/** Server side: keeps only known string fields, and falls back to the Referer header for the page. */
export function cleanLeadSource(raw: unknown, referer: string | null, fallbackForm: string): LeadSource {
  const input = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const out: Partial<LeadSource> = {};
  for (const key of FIELDS) {
    const value = input[key];
    if (typeof value === "string" && value.trim()) out[key] = value.trim().slice(0, 300);
  }
  if (!out.pageUrl && referer) {
    try {
      const url = new URL(referer);
      out.pageUrl = url.pathname + url.search;
    } catch {}
  }
  return { ...out, formName: out.formName || fallbackForm, pageUrl: out.pageUrl || "" };
}

/** How the visitor reached the site, in a few words (for the admin panel). */
export function describeTrafficSource(src?: Partial<LeadSource> | null): string {
  if (!src) return "";
  if (src.utmSource) return [src.utmSource, src.utmMedium, src.utmCampaign].filter(Boolean).join(" / ");
  if (src.clickId) return src.clickId;
  if (src.referrer) {
    try {
      return new URL(src.referrer).hostname.replace(/^www\./, "");
    } catch {
      return src.referrer;
    }
  }
  return src.landingPage ? "Direct / unknown" : "";
}

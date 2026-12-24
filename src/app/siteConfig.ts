/*
 * Site-wide contact details and the values still waiting on the owner.
 *
 * PHONE, LEAD_RESCUE_PRICE and NICHE_PRICING are empty for now. Each one stays
 * hidden on the site until a real value is set here.
 */

/** Set to a number like "(703) 555-0100". While null, no phone number or Call button appears anywhere. */
export const PHONE: string | null = null;

/** Chat bubble. Also uncomment its script in index.html when turning this on. */
export const CHAT_ENABLED: boolean = false;

/** Lead Rescue add-on price for dental practices, e.g. "From $297/month". */
export const LEAD_RESCUE_PRICE: string | null = null;

/** Home services and law firm pricing line, e.g. "From $1,500/month". Also set per page in data/niches.ts if they differ. */
export const NICHE_PRICING: string | undefined = undefined;

export const EMAIL = "partnerships@kindsupplydigital.com";

export const BOOK_PATH = "/book";
export const ASSESSMENT_PATH = "/free-assessment";
export const PRICING_HREF = "/#pricing";
export const BOOK_LABEL = "Book 15 Minutes";
export const ASSESSMENT_LABEL = "Free Written Assessment";

/** Secondary niches: the "Other Work We Do" menu, footer and cross-links. */
export const OTHER_WORK = [
  { label: "Home Services", path: "/home-services", desc: "Plumbing, HVAC, roofing and electrical" },
  { label: "Behavioral Health", path: "/behavioral-health", desc: "Counseling, treatment centers and senior living" },
  { label: "Law Firms", path: "/law-firms", desc: "Intake, local search and Google Ads" },
] as const;

export const NICHE_LINKS = [{ label: "Dental Marketing", path: "/dental-marketing" }, ...OTHER_WORK.map(({ label, path }) => ({ label, path }))];

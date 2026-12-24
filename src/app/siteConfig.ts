/*
 * Site-wide contact details and the values still waiting on the owner.
 *
 * TO FILL IN: anything in [BRACKETS] below shows on the site exactly as
 * written until it is replaced. The full list is PHONE, LEAD_RESCUE_PRICE and
 * NICHE_PRICING.
 */

/** Set to a number like "(703) 555-0100". Turns every phone slot into a tel: link and adds it to the schema. */
export const PHONE: string | null = null;
export const PHONE_PLACEHOLDER = "[PHONE]";

/** Lead Rescue add-on price for dental practices, e.g. "From $297/month". */
export const LEAD_RESCUE_PRICE = "[FROM $X/MONTH]";

/** Home services and law firm pricing line, e.g. "From $1,500/month". Also set per page in data/niches.ts if they differ. */
export const NICHE_PRICING = "[PRICING]";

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

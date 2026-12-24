/*
 * Single source of truth for the Complete Dental Growth Package page.
 *
 * Every pricing and terms statement on /dental-marketing must match the
 * general agreement published at AGREEMENT_PATH (Agreement Version:
 * November 16, 2026). If the agreement changes, update this file and re-check
 * dentalFaq.ts and homeFaq.ts against the new text.
 */

/** General agreement and acceptance-gated Stripe checkout for dental enrollment. */
export const AGREEMENT_PATH = "/a/4xrtrhp2ltjj30/index";
export const AGREEMENT_VERSION = "November 16, 2026";

/** Serverless endpoint (api/dental-intake.js) for both forms on the page. */
export const INTAKE_ENDPOINT = "/api/dental-intake";

/** Founder call booking (Google Calendar). Primary action on the dental page. */
export const BOOK_CALL_URL = "https://calendar.app.google/xTjcBRJKfehHL3gh9";

export const CONTACT_EMAIL = "partnerships@kindsupplydigital.com";

export const PACKAGE = {
  name: "Complete Dental Growth Package",
  monthly: 2000,
  months: 6,
  /** $12,000 — Agreement §1.5 Term Commitment. */
  total: 2000 * 6,
  hostingOnlyMonthly: 99, // §3.2
  websiteFilesPurchase: 4500, // §8.4
};

/**
 * New Year Intro: the $800 offer in current outreach. Terms mirror the Dental
 * Growth Program agreement (version DGP-2026-12) at /a/u2hikkstyll3nt/index:
 * 10-page website, three payments, no automatic renewal, no guarantee (§3.7).
 */
export const INTRO = {
  name: "New Year Intro",
  monthly: 800,
  months: 3,
  spots: 15,
  pages: 10,
};

/** First-month new-patient guarantee: Agreement §17. Keep in step with the agreement text. */
export const GUARANTEE = {
  bookedNewPatients: 3,
  periodDays: 30, // from the day the ads start running (§17.2)
  minAdBudget: 1200, // paid by the practice directly to Google (§17.2(d)); never refunded (§17.6)
  refund: 2000, // the first Monthly Fee
};

/*
 * Standalone (unbundled) prices supplied by Kind Supply Digital.
 * Set SHOW_STANDALONE_COMPARISON to false if any of these are not prices the
 * agency genuinely quotes for the same services on their own — a reference
 * price has to be real to be shown.
 */
export const SHOW_STANDALONE_COMPARISON = true;
export const STANDALONE = {
  websiteBuild: 4500,
  seoMonthly: 2000,
  adsManagementMonthly: 1000,
};

export const standaloneSixMonthTotal =
  STANDALONE.websiteBuild +
  STANDALONE.seoMonthly * PACKAGE.months +
  STANDALONE.adsManagementMonthly * PACKAGE.months; // 22,500

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

import type { FaqEntry } from "../marketing/Faq";
import { GUARANTEE, INTRO, PACKAGE, usd } from "./dentalConfig";

/*
 * Homepage FAQ: short answers covering both dental offers. The clause-by-clause
 * version for the $2,000 package is dentalFaq.ts on /dental-marketing. Rendered
 * on the page and emitted word for word as FAQPage JSON-LD.
 */
export const homeFaqs: FaqEntry[] = [
  {
    q: `What does ${usd(PACKAGE.monthly)}/month include?`,
    a: [
      "For one practice location: a custom website of up to 20 pages with online booking or appointment requests, analytics, and two rounds of revisions; ongoing local SEO, including your Google Business Profile and citations; Google Ads management; hosting, security, updates, and up to five hours of minor edits a month; and a written report every month.",
    ],
  },
  {
    q: "Is Google Ads spend included?",
    a: ["No. You pay your ad budget directly to Google from your own account, and we never mark it up. That is true for both programs."],
  },
  {
    q: "How long is the contract?",
    a: [
      `The ${PACKAGE.name} is six months: ${usd(PACKAGE.total)} in total, charged automatically each month. The ${INTRO.name} is ${INTRO.months} months at ${usd(INTRO.monthly)}. Neither can be cancelled for convenience before its term ends.`,
    ],
  },
  {
    q: "What happens after the term?",
    a: [
      `The ${PACKAGE.name} continues month to month at ${usd(PACKAGE.monthly)}, and either side can end it with 30 days’ written notice. To stop when the six months end, give notice at least 30 days before.`,
      `The ${INTRO.name} ends after the third payment and does not renew automatically. After either one, you can keep just the website hosted with us for ${usd(PACKAGE.hostingOnlyMonthly)}/month.`,
    ],
  },
  {
    q: `How does the ${GUARANTEE.bookedNewPatients}-patient guarantee work?`,
    a: [
      `It applies to the ${PACKAGE.name}. If the Google Ads we manage don’t bring in ${GUARANTEE.bookedNewPatients} new booked patients in the first ${GUARANTEE.periodDays} days they run, we refund your first ${usd(GUARANTEE.refund)} payment within 15 days, without you asking, and the agreement ends.`,
      `You need a Google Ads budget of at least ${usd(GUARANTEE.minAdBudget)} for that period, paid to Google, and your first payment made before work begins. Ad spend is not refunded. A booking counts when a new patient schedules, and a campaign call your office doesn’t answer during office hours counts too. Section 17 of the agreement has every condition.`,
    ],
  },
  {
    q: "Who owns the domain, Google Ads account, and Google Business Profile?",
    a: ["You do, along with your logo, photos, and content. When we stop working together, we give up our access and everything stays with you."],
  },
  {
    q: "Who owns the website?",
    a: [
      `The website is licensed to you while your agreement is in effect. After the six-month term is paid in full, you can buy the website files for a one-time ${usd(PACKAGE.websiteFilesPurchase)}, or keep the site hosted with us for ${usd(PACKAGE.hostingOnlyMonthly)}/month.`,
    ],
  },
  {
    q: "Do we need professional photography?",
    a: ["No. It’s optional and quoted separately. Nothing is charged without your written approval."],
  },
  {
    q: "What if we have more than one location?",
    a: ["Each location has its own agreement, with its own scope and pricing. Tell us about all of them and we’ll plan them together."],
  },
  {
    q: "Can a new practice sign up before opening?",
    a: ["Yes. We plan the website, Google Business Profile, and ads around your opening date. The term starts with your first payment, so we’ll talk through timing first."],
  },
  {
    q: "What reporting do we get?",
    a: ["A written report every month covering website traffic, local search visibility, Google Ads performance, and bookings where your system supports tracking. Anything that is an estimate is labeled as one."],
  },
  {
    q: "Do you handle patient information? What about HIPAA?",
    a: ["We don’t need protected health information to do this work, and your website forms shouldn’t collect clinical details. If that ever changes, we sign a business associate agreement first."],
  },
];

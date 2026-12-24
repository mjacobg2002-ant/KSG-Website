/*
 * Content for the three secondary niche pages (pages/NichePage.tsx).
 *
 * Rules: each page speaks only to its own niche; no dental prices or proof
 * outside dental; home services and law firms claim no results, because there
 * are none to publish yet. FAQ strings are also emitted as FAQPage JSON-LD.
 */
import { NICHE_PRICING } from "../siteConfig";
import type { FaqEntry } from "../components/marketing/Faq";
import type { PipelineColumn } from "../components/PipelineBoard";

export type NicheIcon = "map" | "site" | "phone" | "shield" | "clock";

export type Niche = {
  slug: "home-services" | "behavioral-health" | "law-firms";
  name: string;
  seo: { title: string; description: string; serviceType: string; serviceDescription: string };
  eyebrow: string;
  h1: [string, string];
  sub: string;
  heroNote: string;
  demo: { caller: string; text: string };
  leaks: { title: string; intro: string; closing: string; items: { icon: NicheIcon; title: string; text: string }[] };
  response: { eyebrow: string; title: string; text: string; points: [string, string][] };
  included: { title: string; intro: string; items: [string, string][] };
  pipeline?: PipelineColumn[];
  founding?: { title: string; text: string; terms: string[] };
  pricing: { title: string; amount?: string; text: string; points: string[] };
  faq: FaqEntry[];
  final: { title: [string, string]; text: string };
};

const OWNERSHIP = "Your domain, content, and Google accounts stay in your name.";

export const homeServices: Niche = {
  slug: "home-services",
  name: "Home Services",
  seo: {
    title: "Home Services Marketing & SEO | Kind Supply Digital",
    description: "Marketing for plumbing, HVAC, roofing, and electrical companies: websites, local SEO, Google Ads, and missed-call text-back. Book 15 minutes with us today.",
    serviceType: "Home services marketing",
    serviceDescription: "Websites, local SEO, Google Ads management, and missed-call text-back for plumbing, HVAC, roofing, and electrical companies.",
  },
  eyebrow: "Marketing for Plumbing, HVAC, Roofing & Electrical",
  h1: ["More Booked Jobs.", "Not Just More Clicks."],
  sub: "The homeowner with a burst pipe calls until someone answers. We help you show up first, pick up every lead, and get the job on the schedule.",
  heroNote: "Example of a missed-call text-back",
  demo: {
    caller: "Missed call",
    text: "Sorry we missed you! Is this an emergency? Reply YES and we'll call you right back, or tap here to pick a time.",
  },
  leaks: {
    title: "Where booked jobs slip away",
    intro: "Most trades don't have a lead problem first. They have an answering problem.",
    items: [
      { icon: "phone", title: "The after-hours call", text: "A water heater fails at 9 PM. You're at dinner and the call goes to voicemail. That replacement, about $2,400, goes to whoever answers." },
      { icon: "map", title: "The \"near me\" search", text: "\"Emergency plumber near me\" gets answered by the map pack. If you're not on it, the homeowner never sees your number." },
      { icon: "clock", title: "The slow reply", text: "The web form came in at 10 AM. You called back after the last job, at 6. They had already booked someone else by lunch." },
    ],
    closing: "Miss one $2,400 water-heater job a week and that is about $9,600 in four weeks, before you spend a dollar on ads.",
  },
  response: {
    eyebrow: "Speed to Lead · Lead Rescue",
    title: "Answer first, even when you're under a house",
    text: "Lead Rescue texts every missed caller back in under 60 seconds from your existing number. Your crew keeps working and the lead stays yours.",
    points: [
      ["Emergency or routine", "The text asks. A YES goes straight to your phone, and routine work gets a booking link."],
      ["Every lead in one place", "Calls, texts, and web forms land in one pipeline you can check from the truck."],
      ["Live in 7 days", "It runs on the number you already have and takes about 30 minutes of your time."],
    ],
  },
  included: {
    title: "A system built around the emergency call",
    intro: "Take the whole system, or start with the part that's costing you the most.",
    items: [
      ["Website built to call", "Tap-to-call on every screen, a page for each service and town you cover, and online booking for routine work"],
      ["Local SEO and map pack", "Google Business Profile, service-area pages, and citations for \"near me\" and emergency searches"],
      ["Google Ads for urgent jobs", "High-intent keywords such as \"no heat repair\" and \"burst pipe,\" with negatives to screen out DIY searches"],
      ["Missed-call text-back", "A reply in under 60 seconds, day or night, with emergencies flagged"],
      ["Monthly written report", "Calls, forms, and booked jobs where your system supports tracking. Estimates are labeled."],
    ],
  },
  pipeline: [
    { title: "New Lead", leads: [
      { name: "Water heater burst", meta: "Missed call · 9:15 PM · auto-texted", value: "Est. $2,400" },
      { name: "AC not cooling", meta: "Google Ads · 1:20 PM", value: "Est. $650" },
    ] },
    { title: "Contacted", leads: [{ name: "Sump pump failure", meta: "Replied YES · called back", value: "Est. $1,800" }] },
    { title: "Booked", leads: [{ name: "Tankless install", meta: "Fri 1:00 PM", value: "Est. $4,600" }] },
    { title: "Won", leads: [{ name: "Water heater swap", meta: "Closed · review requested", value: "$2,400" }] },
  ],
  founding: {
    title: "We're opening a small number of founding home-service partnerships",
    text: "We don't have home-service results to show you yet, so we won't borrow numbers from another industry. Founding partners work directly with the founder, and we agree in writing on what we'll measure before any work starts.",
    terms: ["Direct access to the founder", "Goals and tracking agreed in writing first", OWNERSHIP],
  },
  pricing: {
    title: "Quoted per trade, in writing",
    amount: NICHE_PRICING,
    text: "A one-truck electrician and a four-crew HVAC company need different things. You get a fixed scope and a fixed monthly price before you commit.",
    points: ["Ad spend is separate and paid directly to Google", "Every term is in the agreement before you pay", "No markup on your ad budget"],
  },
  faq: [
    { q: "Which trades do you work with?", a: ["Plumbing, HVAC, roofing, and electrical. If you run a different home-service trade, ask. The same system applies when customers find you by searching and calling."] },
    { q: "Do I have to change my phone number?", a: ["No. Missed-call text-back runs on the number you already use."] },
    { q: "What does the customer see when I miss a call?", a: ["A text from your number in under 60 seconds. It asks whether it's an emergency and offers a link to book a time."] },
    { q: "Can I start with just the missed-call system?", a: ["Yes. The Speed to Lead System is sold on its own, and you can add a website, local SEO, or Google Ads later."] },
    { q: "Is Google Ads spend included in the price?", a: ["No. You pay Google directly from your own account, and we don't mark it up."] },
    { q: "Do you have results from other home-service companies?", a: ["Not published ones yet. That is why we call these founding partnerships, and why we agree on tracking before we start."] },
  ],
  final: {
    title: ["The next emergency call is coming tonight.", "Be the one who answers."],
    text: "In 15 minutes we'll look at how you show up locally and what happens when a call goes unanswered.",
  },
};

export const behavioralHealth: Niche = {
  slug: "behavioral-health",
  name: "Behavioral Health",
  seo: {
    title: "Behavioral Health Marketing | Kind Supply Digital",
    description: "Websites, SEO, and Google Ads for counseling practices, treatment centers, and senior living, built with privacy in mind. See results, then book 15 minutes.",
    serviceType: "Behavioral health marketing",
    serviceDescription: "Privacy-conscious websites, local SEO, and Google Ads management for counseling practices, treatment centers, and assisted living providers.",
  },
  eyebrow: "Marketing for Counseling, Treatment & Senior Living",
  h1: ["More Inquiries From People Ready for Help.", "Built on Trust."],
  sub: "Families decide whether to trust you before they ever call. We build websites and search campaigns that answer their questions clearly and protect their privacy.",
  heroNote: "",
  demo: { caller: "", text: "" },
  leaks: {
    title: "Where people in need lose their way to you",
    intro: "Reaching out for care is hard. Small obstacles are enough to stop someone.",
    items: [
      { icon: "map", title: "They find a directory instead", text: "Searches for treatment or a counselor nearby often lead to large directories and call centers. A local provider has to be visible in its own community." },
      { icon: "site", title: "The website doesn't answer", text: "What do you treat? Do you take my insurance? What happens when I call? If those answers are hard to find, people keep looking." },
      { icon: "clock", title: "The reply comes too late", text: "The moment someone is ready to ask for help can pass quickly. An inquiry that waits until Monday may not be there on Monday." },
    ],
    closing: "Every inquiry is a person or a family that worked up the courage to ask. They deserve a clear page and a prompt answer.",
  },
  response: {
    eyebrow: "Privacy and Trust",
    title: "Built with HIPAA in mind from the first page",
    text: "In this field a careless form or tracking pixel is a real risk. We design around that instead of fixing it later.",
    points: [
      ["No clinical details in web forms", "Forms ask only for what's needed to start a conversation."],
      ["Careful tracking", "Measurement is set up so it doesn't capture what people type into forms."],
      ["Agreements first", "If the work ever requires protected health information, a business associate agreement is signed before it starts."],
    ],
  },
  included: {
    title: "One system, from first search to first conversation",
    intro: "Each part is scoped to your programs, locations, and levels of care.",
    items: [
      ["Website design", "Clear pages for each program, condition, and location, with accessible design and simple ways to reach admissions"],
      ["Local SEO", "Google Business Profiles, location pages, and technical SEO so nearby families can find you"],
      ["Google Ads management", "Campaigns focused on people looking for care, written to respect advertising rules for healthcare"],
      ["Content", "Plain-language articles that answer the questions families ask before they call"],
      ["Monthly written report", "Inquiries, search visibility, and ad performance. Estimates are labeled."],
    ],
  },
  pricing: {
    title: "Quoted to your organization, in writing",
    text: "A single counseling office and a multi-location treatment provider need different scopes. You get a fixed scope and price before you commit.",
    points: ["Ad spend is separate and paid directly to Google", OWNERSHIP, "Every term is in the agreement before you pay"],
  },
  faq: [
    { q: "Which providers do you work with?", a: ["Counseling and mental health practices, substance-abuse treatment centers, and assisted living providers."] },
    { q: "Are your websites HIPAA compliant?", a: ["Compliance depends on how your whole organization handles information, so no website is compliant by itself. We build with HIPAA in mind: forms avoid clinical details, tracking doesn't capture form contents, and we sign a business associate agreement first if the work ever involves protected health information."] },
    { q: "Where do the results on this page come from?", a: ["From our own client engagements. Each figure describes one client over the period shown. Results vary by market, budget, and starting point, and they aren't a guarantee."] },
    { q: "Can you work with multiple locations?", a: ["Yes. We plan location pages and Google Business Profiles for each one so they don't compete with each other in search."] },
    { q: "Do you manage Google Ads for addiction treatment?", a: ["Google requires certification for many addiction-treatment advertisers. We'll check whether it applies to you before planning any campaign."] },
  ],
  final: {
    title: ["Someone in your community is searching tonight.", "Help them find you."],
    text: "Tell us about your programs in a 15-minute conversation, or ask for a written assessment and read it on your own time.",
  },
};

export const lawFirms: Niche = {
  slug: "law-firms",
  name: "Law Firms",
  seo: {
    title: "Law Firm Marketing: SEO & Ads | Kind Supply Digital",
    description: "Law firm websites, local SEO, Google Ads, and missed-call text-back that help more callers become signed clients. Book 15 minutes or get a free assessment.",
    serviceType: "Law firm marketing",
    serviceDescription: "Websites, local SEO, Google Ads management, and missed-call text-back for law firms.",
  },
  eyebrow: "Marketing for Law Firms",
  h1: ["More Signed Cases.", "Not Just More Clicks."],
  sub: "People who need a lawyer rarely call just one. We help your firm get found for the work you want and respond before the next firm does.",
  heroNote: "Example of a missed-call text-back",
  demo: {
    caller: "Missed call",
    text: "Thank you for calling. We're sorry we missed you. Reply YES if this is urgent and we'll call you back, or tap here to schedule a consultation.",
  },
  leaks: {
    title: "Where good cases go to another firm",
    intro: "Intake is where marketing money is won or lost.",
    items: [
      { icon: "phone", title: "The missed intake call", text: "You're in court and the office is at lunch. The caller leaves no message and dials the next firm on the page." },
      { icon: "map", title: "The practice-area search", text: "People search for the problem they have: a crash, an arrest, a custody hearing. Without a strong page for each one, you're hard to find." },
      { icon: "site", title: "The general website", text: "A page that lists every service and buries the phone number leaves a worried person unsure you handle their kind of case." },
    ],
    closing: "One signed case can be worth more than months of advertising. Losing it to voicemail is the most expensive way to save a few minutes.",
  },
  response: {
    eyebrow: "Intake Speed · Lead Rescue",
    title: "Respond while they're still holding the phone",
    text: "Lead Rescue texts every missed caller back in under 60 seconds from your existing number, so the conversation starts with your firm.",
    points: [
      ["Urgent matters flagged", "A caller who replies YES is sent straight to the person on call."],
      ["One intake pipeline", "Calls, texts, and web forms land in one list, from first contact to signed."],
      ["Live in 7 days", "It runs on the number you already have and takes about 30 minutes of your time."],
    ],
  },
  included: {
    title: "A system built around intake",
    intro: "Each part is scoped to your practice areas and the courts and counties you serve.",
    items: [
      ["Website design", "A clear page for every practice area, attorney profiles, and a consultation request on every screen"],
      ["Local SEO", "Google Business Profile, practice-area and location pages, and citations"],
      ["Google Ads management", "Practice-area keywords, negatives that screen out the wrong matters, and conversion tracking"],
      ["Missed-call text-back", "A reply in under 60 seconds, with urgent matters flagged"],
      ["Monthly written report", "Calls, consultation requests, and signed matters where your system supports tracking. Estimates are labeled."],
    ],
  },
  pipeline: [
    { title: "New Inquiry", leads: [
      { name: "Auto accident", meta: "Missed call · 7:40 PM · auto-texted", value: "New" },
      { name: "Custody question", meta: "Web form · 11:05 AM", value: "New" },
    ] },
    { title: "Contacted", leads: [{ name: "Estate plan", meta: "Text thread active", value: "In conversation" }] },
    { title: "Consultation", leads: [{ name: "Contract dispute", meta: "Thu 10:00 AM", value: "Scheduled" }] },
    { title: "Signed", leads: [{ name: "Small business formation", meta: "Engagement letter signed", value: "Signed" }] },
  ],
  founding: {
    title: "We're opening a small number of founding law-firm partnerships",
    text: "We don't have law-firm results to publish yet, and we won't imply that we do. Founding firms work directly with the founder, and we agree in writing on what we'll measure before any work starts.",
    terms: ["Direct access to the founder", "Goals and tracking agreed in writing first", OWNERSHIP],
  },
  pricing: {
    title: "Quoted per firm, in writing",
    amount: NICHE_PRICING,
    text: "Competition differs widely by practice area and city. You get a fixed scope and a fixed monthly price before you commit.",
    points: ["Ad spend is separate and paid directly to Google", "Every term is in the agreement before you pay", "No markup on your ad budget"],
  },
  faq: [
    { q: "Which practice areas do you work with?", a: ["Any area where clients search for a lawyer and call, such as personal injury, family, criminal defense, and estate planning. We'll tell you honestly if search isn't the right channel for yours."] },
    { q: "Do you follow attorney advertising rules?", a: ["You approve every page and ad before it goes live, so your firm can check it against your state bar's rules. We don't publish guarantees of outcomes or unverified claims."] },
    { q: "Do we have to change our phone number?", a: ["No. Missed-call text-back runs on the number you already use."] },
    { q: "Should web forms collect case details?", a: ["We recommend keeping them short: name, contact details, and the general type of matter. Confidential details belong in a conversation with your firm."] },
    { q: "Is Google Ads spend included in the price?", a: ["No. You pay Google directly from your own account, and we don't mark it up."] },
    { q: "Do you have case results from other firms?", a: ["Not published ones yet. That is why we call these founding partnerships, and why we agree on tracking before we start."] },
  ],
  final: {
    title: ["The next caller won't leave a message.", "Make sure you reach them first."],
    text: "In 15 minutes we'll look at how your firm shows up in search and what happens when an intake call goes unanswered.",
  },
};

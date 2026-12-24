import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Minus, Plus } from "lucide-react";
import { AnimatedSection } from "../components/AnimatedSection";
import { SEOHead, SITE, breadcrumbSchema } from "../components/SEOHead";
import { DevicePreview } from "../components/dental/DevicePreview";
import { IntakeForm, type IntakeField } from "../components/dental/IntakeForm";
import { RoiPreviewCard } from "../components/dental/RoiPreviewCard";
import { TerritoryChecker } from "../components/funnel/TerritoryChecker";
import { DENTAL_TOOLS } from "../data/dentalTools";
import { photos, westparkHomeShots } from "../components/dental/westparkMedia";
import { dentalFaqs } from "../components/dental/dentalFaq";
import { AGREEMENT_PATH, GUARANTEE, INTRO, PACKAGE, usd } from "../components/dental/dentalConfig";
import { DENTAL_INCLUDED, DENTAL_STEPS } from "../components/dental/dentalContent";
import { dentalServiceSchema } from "../components/dental/dentalSchema";
import { Eyebrow, PLAYFAIR, body, display } from "../components/funnel/ui";
import { AssessmentForm } from "../components/marketing/AssessmentForm";
import { CtaPair } from "../components/marketing/Cta";
import { faqSchema } from "../components/marketing/Faq";
import { PricingSection } from "../components/marketing/PricingSection";
import { FaqSection, FounderBlock, IncludedSection, LeadRescueAddOn } from "../components/marketing/Sections";
import { PhotoBackdrop } from "../components/cinematic/Backdrop";
import { WestparkCaseStudy } from "../components/marketing/WestparkCaseStudy";

const PAGE_URL = `${SITE}/dental-marketing`;
/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */
const enrollmentFields: IntakeField[] = [
  { name: "practiceName", label: "Practice name", type: "text", required: true, autoComplete: "organization", half: true },
  { name: "contactName", label: "Your name", type: "text", required: true, autoComplete: "name", half: true },
  { name: "email", label: "Business email", type: "email", required: true, autoComplete: "email", half: true },
  {
    name: "practiceStatus",
    label: "Practice status",
    type: "select",
    required: true,
    options: ["Existing practice", "Opening soon"],
    half: true,
  },
  {
    name: "location",
    label: "Location to be covered",
    type: "text",
    required: true,
    placeholder: "Street address, city, state",
    hint: "The one office this package would cover.",
    autoComplete: "street-address",
  },
  { name: "website", label: "Current website", type: "url", placeholder: "yourpractice.com", autoComplete: "url", half: true },
  {
    name: "locations",
    label: "Total locations",
    type: "select",
    required: true,
    options: ["1", "2", "3 or more"],
    half: true,
  },
  {
    name: "notes",
    label: "Anything we should know",
    type: "textarea",
    maxLength: 800,
    placeholder: "Timing, current marketing, questions about the agreement…",
  },
];

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export function DentalMarketingPage() {
  // Enrollment is the secondary path: collapsed until asked for (or linked to).
  const [enrollOpen, setEnrollOpen] = useState(false);
  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#enroll") setEnrollOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <div className="[--dental-link-focus:#dcc07b] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[color:var(--dental-link-focus)]!">
      <SEOHead
        title="Dental Websites, SEO & Google Ads | Kind Supply Digital"
        description="Dental website design, local SEO, and Google Ads in one plan. Compare the $800 intro and $2,000 package, read the guarantee, and book 15 minutes."
        canonical={PAGE_URL}
        ogImage="dental-marketing"
        ogImageAlt="Dental websites, local SEO, and Google Ads in one plan. Kind Supply Digital."
        structuredData={[dentalServiceSchema(PAGE_URL), faqSchema(dentalFaqs), breadcrumbSchema(["Dental Marketing", "/dental-marketing"])]}
      />
      {/* ============ HERO ============ */}
      <section id="dental-hero" className="relative overflow-hidden -mt-20 pt-20 lg:min-h-[92svh] flex items-center" aria-labelledby="dental-hero-title">
        <PhotoBackdrop photo={photos.reception} eager />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div>
            <Eyebrow>Dental Marketing Services</Eyebrow>
            <h1 id="dental-hero-title" className="text-white mb-6 text-balance" style={display("clamp(2.1rem, 4.1vw, 3.6rem)")}>
              Dental Websites, Local SEO, and Google Ads <span className="text-blue-200">in One Plan.</span>
            </h1>
            <p className="text-white/80 max-w-lg mb-6" style={body("1.1rem")}>
              One team handles how patients find your practice, what they see when they arrive, and how they book.
              This page covers the scope, the terms, and the results so far.
            </p>
            <ul className="list-none m-0 p-0 max-w-lg mb-8 border-l-2 border-blue-500 pl-4 space-y-2 text-white/85" style={body("0.98rem", 1.55)}>
              <li>
                <strong className="text-blue-200">{INTRO.name}:</strong> {usd(INTRO.monthly)}/month for {INTRO.months} months, first {INTRO.spots} practices
              </li>
              <li>
                <strong className="text-blue-200">{PACKAGE.name}:</strong> {usd(PACKAGE.monthly)}/month for six months, with the{" "}
                {GUARANTEE.bookedNewPatients}-patient guarantee
              </li>
              <li>
                <a href="#package" className="inline-flex items-center min-h-[44px] underline underline-offset-4 text-blue-200 hover:text-white">Compare both and read the conditions</a>
              </li>
            </ul>
            <CtaPair />
          </div>

          <figure className="m-0 min-w-0">
            <DevicePreview
              shots={westparkHomeShots}
              desktopAlt="Westpark Dental Studio homepage on desktop, with a Book an Appointment button"
              mobileAlt="Westpark Dental Studio homepage on a phone, with a fixed Call and Book Appointment bar"
              eager
            />
            <figcaption className="mt-3 text-white/65" style={body("0.83rem")}>
              Westpark Dental Studio · Website design by Kind Supply Digital
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section id="process" className="py-20 lg:py-24 scroll-mt-20" aria-labelledby="process-title">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>How It Works</Eyebrow>
            <h2 id="process-title" className="text-white mb-5" style={display("clamp(2.3rem, 4vw, 3.5rem)")}>
              Start with what already works.
            </h2>
            <p className="text-white/75 max-w-md" style={body()}>
              Before we replace a live site, we review your existing URLs, booking links, and account
              access. We identify which pages need redirects and check the booking path before launch.
              Your domain and Google accounts stay in your name.
            </p>
            <div className="mt-8 pt-6 border-t border-white/15 max-w-md">
              <h3 className="text-white mb-2" style={display("1.45rem")}>Opening a new practice?</h3>
              <p className="text-white/70" style={body("0.93rem")}>
                We plan your website, Google Business Profile, and ad launch around your opening.
                The six-month term starts with your first payment.
              </p>
            </div>
          </div>
          <ol className="lg:col-span-7 list-none p-0 m-0 border-t border-white/15">
            {DENTAL_STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.4rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-4 py-5 border-b border-white/15">
                <span className="text-blue-300" style={body("0.88rem")} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-white mb-1.5" style={display("1.35rem")}>{step.title}</h3>
                  <p className="text-white/72 max-w-xl m-0" style={body("0.95rem", 1.65)}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <WestparkCaseStudy showPhotos linkToPage showSite={false} />

      <IncludedSection
        title="What the complete package covers"
        intro="This is the scope of the six-month agreement for one location. The New Year Intro includes a site of up to 10 pages, SEO management, and Google Ads management."
        items={DENTAL_INCLUDED}
      >
        <p className="mt-10 mb-0 border-l-2 border-blue-500 pl-4 max-w-md text-white" style={{ ...body("1rem", 1.55), fontWeight: 500 }}>
          Your domain, content, and Google accounts stay yours.
        </p>
      </IncludedSection>

      <PricingSection id="package" enrollLinks />

      <FounderBlock>
        <p className="text-white/75 max-w-xl mb-4" style={body()}>
          Kind Supply Digital earned its name in behavioral health, the most trust-sensitive niche online. The same care
          goes into how your practice is presented.
        </p>
      </FounderBlock>

      <RoiPreviewCard headingId="dental-roi-preview-title" />

      {/* ============ TERRITORY ============ */}
      <section id="territory" className="scroll-mt-20 py-20 lg:py-24 border-b border-white/8" aria-labelledby="territory-title">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <TerritoryChecker headingId="territory-title" />
        </div>
      </section>

      <LeadRescueAddOn />

      {/* ============ FREE TOOLS ============ */}
      <section id="tools" className="scroll-mt-20 py-20 lg:py-24 border-b border-white/8" aria-labelledby="tools-title">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <Eyebrow>Free tools</Eyebrow>
          <h2 id="tools-title" className="text-white max-w-3xl" style={display("clamp(1.9rem, 3.4vw, 2.7rem)")}>
            See where your practice is losing patients, before you talk to anyone
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {DENTAL_TOOLS.map((t) => (
              <li key={t.path}>
                <Link to={t.path} className="group flex flex-col h-full p-6 border border-white/12 bg-[#0c1525] hover:border-blue-400/60 transition-colors">
                  <span className="text-white flex items-center justify-between gap-3" style={{ ...body("1.02rem", 1.35), fontWeight: 600 }}>
                    {t.label}
                    <ArrowRight size={16} className="text-blue-300 shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </span>
                  <span className="text-white/60 mt-2" style={body("0.9rem", 1.55)}>{t.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection
        items={dentalFaqs}
        intro="Answers with a section number summarize the six-month service agreement and cite where they come from. If an answer and the agreement ever differ, the agreement controls."
      />

      {/* ============ ASSESSMENT (primary) + ENROLLMENT (secondary) ============ */}
      <section id="assessment" className="scroll-mt-20 py-20 lg:py-24 [&_form_a]:inline-flex [&_form_a]:items-center [&_form_a]:min-h-[44px] [&_form_a]:[overflow-wrap:anywhere] [&_form_button[type=submit]]:whitespace-normal max-sm:[&_form_button[type=submit]]:px-3" aria-labelledby="assessment-title">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-14 lg:gap-16">
          <AnimatedSection className="lg:col-span-5">
            <Eyebrow>No Call Required</Eyebrow>
            <h2 id="assessment-title" className="text-white mb-5" style={display("clamp(2.4rem, 4.6vw, 3.8rem)")}>
              A free written assessment for your practice.
            </h2>
            <p className="text-white/75 mb-5" style={body("1.05rem", 1.8)}>
              We review your website, local search presence, and any visible Google Ads. You&rsquo;ll get
              an email explaining what we&rsquo;d change first and why.
            </p>
            <p className="text-white/65" style={body("0.94rem")}>No phone number needed.</p>
          </AnimatedSection>
          <AnimatedSection className="lg:col-span-7" delay={0.06}>
            <AssessmentForm />
          </AnimatedSection>
        </div>

        {/* Direct checkout and optional enrollment help */}
        <div id="enroll" className="max-w-7xl mx-auto px-6 lg:px-8 mt-20 scroll-mt-24">
          <div className="border-t border-white/10 pt-12 grid lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="text-white mb-4" style={display("clamp(1.8rem, 2.8vw, 2.3rem)")}>
                Ready to enroll?
              </h2>
              <p className="text-white/75 mb-6" style={body("0.98rem", 1.75)}>
                Read the full service agreement, confirm that you&rsquo;re authorized to enroll your practice,
                and accept the terms to unlock secure Stripe checkout.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href={AGREEMENT_PATH} className="inline-flex items-center gap-3 min-h-[48px] px-5 bg-blue-500 text-[#0f172a] font-medium hover:bg-blue-400 transition-colors" style={body("0.94rem", 1.4)}>
                  Review agreement &amp; checkout
                  <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  aria-expanded={enrollOpen}
                  aria-controls="enroll-form"
                  onClick={() => setEnrollOpen((v) => !v)}
                  className="inline-flex items-center gap-2 min-h-[44px] text-white/80 hover:text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
                  style={body("0.9rem")}
                >
                  {enrollOpen ? "Hide enrollment form" : "Ask about enrollment"}
                  {enrollOpen ? <Minus size={15} aria-hidden="true" /> : <Plus size={15} aria-hidden="true" />}
                </button>
              </div>
            </div>
            <div id="enroll-form" className="lg:col-span-7" hidden={!enrollOpen}>
              <ol className="list-none p-0 mb-10 grid sm:grid-cols-5 gap-4 sm:gap-3">
                {["Tell us about your practice", "We confirm the fit", "You read and accept the agreement", "Secure Stripe checkout", "Receipt and onboarding"].map((s, i) => (
                  <li key={s} className="text-white/70" style={body("0.82rem", 1.5)}>
                    <span className="block text-blue-300/90 mb-1" style={{ fontFamily: PLAYFAIR, fontSize: "1.2rem" }}>
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <IntakeForm
                kind="enrollment"
                fields={enrollmentFields}
                submitLabel="Request Enrollment"
                successTitle="Thank you. We have your request."
                successBody="We’ll review your practice and reply by email to confirm the package is the right fit. If it is, you’ll receive the service agreement to read and accept, with a secure Stripe checkout. Nothing is charged until you complete that checkout."
              />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-8" style={body("0.9rem")}>
          <Link to="/case-studies" className="inline-flex items-center min-h-[44px] text-blue-300 hover:text-blue-200 underline underline-offset-4">
            See our case studies
          </Link>
        </div>
      </section>

    </div>
  );
}

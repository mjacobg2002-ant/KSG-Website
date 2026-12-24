import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, MapPin, MousePointerClick, PhoneMissed } from "lucide-react";
import { SEOHead, SITE, webSiteSchema } from "../components/SEOHead";
import { AnimatedSection } from "../components/AnimatedSection";
import { Ambient, VideoBackdrop } from "../components/cinematic/Backdrop";
import { TextMarquee } from "../components/cinematic/Motion";
import { RoiPreviewCard } from "../components/dental/RoiPreviewCard";
import { INTRO } from "../components/dental/dentalConfig";
import { homeFaqs } from "../components/dental/homeFaq";
import { dentalServiceSchema } from "../components/dental/dentalSchema";
import { Eyebrow, body, display } from "../components/funnel/ui";
import { CtaPair } from "../components/marketing/Cta";
import { faqSchema } from "../components/marketing/Faq";
import { PricingSection } from "../components/marketing/PricingSection";
import { FaqSection, FinalCta, FounderBlock, IncludedSection, LeadRescueAddOn, LeaksSection } from "../components/marketing/Sections";
import { WESTPARK_PROOF, WestparkCaseStudy } from "../components/marketing/WestparkCaseStudy";
import { OTHER_WORK } from "../siteConfig";
import { DENTAL_INCLUDED, DENTAL_STEPS } from "../components/dental/dentalContent";

const wrap = "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8";
const MARQUEE = ["Custom Dental Websites", "Local SEO", "Google Business Profile", "Google Ads", "Online Booking", "Missed-Call Text-Back", "Monthly Reporting"];

const LEAKS = [
  {
    icon: MapPin,
    title: "Patients can't find you",
    text: "Someone nearby searches for a dentist and picks from the map pack and page one. If your practice isn't there, they never learn it exists.",
  },
  {
    icon: MousePointerClick,
    title: "Your site doesn't convert",
    text: "A brochure site lists your services. A booking site answers the question, shows the next step on every page, and lets a patient schedule at 9 PM.",
  },
  {
    icon: PhoneMissed,
    title: "Calls go unanswered",
    text: "The front desk is with a patient, or it's lunch, or it's Saturday. A caller who reaches voicemail often dials the next practice on the list.",
  },
];

export function HomePage() {
  return (
    <div>
      <SEOHead
        title="Dental Marketing Agency: SEO & Ads | Kind Supply Digital"
        description="Dental marketing for independent practices: custom websites, local SEO, and Google Ads from $800/month. See real results, then book 15 minutes."
        canonical={`${SITE}/`}
        ogImage="home"
        ogImageAlt="More Booked Patients. Not Just More Clicks. Dental marketing by Kind Supply Digital."
        structuredData={[webSiteSchema, dentalServiceSchema(`${SITE}/`), faqSchema(homeFaqs)]}
      />

      {/* ============ HERO + PROOF ============
          -mt-20 pulls the footage up under the transparent navbar. */}
      <section id="hero" className="relative overflow-hidden -mt-20 pt-20 min-h-[100svh] flex flex-col" aria-labelledby="hero-title">
        <VideoBackdrop eager />
        <div className={`${wrap} relative z-10 flex-1 w-full flex flex-col items-center justify-center text-center pt-3 pb-5 sm:py-14`}>
          <p className="text-blue-200 uppercase mb-3 sm:mb-7 tracking-[0.12em] sm:tracking-[0.26em]" style={{ ...body("0.74rem", 1.5), fontWeight: 500 }}>
            Dental Marketing for Independent Practices
          </p>
          <h1 id="hero-title" className="text-white mb-4 sm:mb-7" style={display("clamp(1.95rem, 7vw, 6rem)")}>
            <span className="block">More Booked Patients.</span>{" "}
            <span className="block text-blue-200">Not Just More Clicks.</span>
          </h1>
          <p className="text-white/90 max-w-2xl mb-6 sm:mb-10 text-[0.98rem] sm:text-[1.15rem] leading-[1.55] sm:leading-[1.7]">
            Custom dental websites, local SEO, and Google Ads management — working together to help independent
            practices attract nearby patients and turn interest into scheduled appointments.
          </p>
          <CtaPair center />
        </div>

        <div className={`${wrap} relative z-10 w-full pb-6 lg:pb-9`}>
          <div className="border border-white/15 border-t-blue-500/70 bg-[#0a1120]/75 backdrop-blur-md lg:flex lg:items-stretch">
            <dl className="m-0 flex-1 grid grid-cols-3">
              {WESTPARK_PROOF.map(([value, label], i) => (
                <div key={label} className={`flex flex-col-reverse justify-end px-2.5 sm:px-6 py-3 sm:py-5 ${i ? "border-l border-white/15" : ""}`}>
                  <dt className="text-white/80 text-[0.74rem] sm:text-[0.9rem] leading-[1.35]">{label}</dt>
                  <dd className="m-0 mb-1 text-blue-200 whitespace-nowrap" style={display("clamp(1.15rem, 2.8vw, 2.4rem)")}>{value}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#dental-results"
              className="group flex items-center justify-center lg:justify-start gap-2.5 min-h-[44px] px-6 border-t lg:border-t-0 lg:border-l border-white/15 text-white hover:text-blue-200 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-300"
              style={{ ...body("0.88rem", 1.4), fontWeight: 500 }}
            >
              Westpark Dental Studio case study
              <ArrowRight size={15} className="shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <TextMarquee items={MARQUEE} />

      <LeaksSection
        title="Where new patients slip away"
        intro="Most practices don't need more clicks. They need fewer patients lost between the search and the chair."
        leaks={LEAKS}
        closing="One new patient can mean years of cleanings, treatment, and family referrals. Losing one is rarely losing one visit."
      />

      <WestparkCaseStudy id="dental-results" showPhotos linkToPage />

      <IncludedSection
        title="One system, from search to scheduled"
        intro="These are the pieces of the Complete Dental Growth Package. The New Year Intro covers the same three jobs, website, SEO, and Google Ads, with a site of up to 10 pages."
        items={DENTAL_INCLUDED}
      >
        <div className="mt-12 grid md:grid-cols-[1fr_1fr_auto] gap-6 lg:gap-10 items-center text-white" style={{ ...body("1rem", 1.55), fontWeight: 500 }}>
          <p className="m-0 border-l-2 border-blue-500 pl-4">Your domain, content, and Google accounts stay yours.</p>
          <p className="m-0 border-l-2 border-blue-500 pl-4">
            We cap every ZIP code at 3 partner practices.{" "}
            <Link to="/start" className="text-blue-300 underline underline-offset-4 hover:text-blue-200">Check your ZIP code</Link>
          </p>
          <Link to="/dental-marketing" className="group inline-flex items-center gap-2.5 min-h-[44px] text-blue-300 underline underline-offset-4 hover:text-blue-200">
            See the dental marketing services in detail
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </IncludedSection>

      <PricingSection />

      <FounderBlock />

      {/* ============ HOW IT WORKS ============ */}
      <section id="process" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32 border-t border-white/10" aria-labelledby="process-title">
        <Ambient />
        <div className={`${wrap} relative`}>
          <AnimatedSection>
            <Eyebrow>How It Works</Eyebrow>
            <h2 id="process-title" className="text-white mb-12 lg:mb-20 max-w-3xl" style={display("clamp(2.2rem, 4.4vw, 3.7rem)")}>Five steps, one point of contact</h2>
          </AnimatedSection>
          <div className="relative">
            <motion.div
              className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-gradient-to-r from-blue-500 via-blue-300 to-blue-500/20 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            />
            <ol className="relative list-none m-0 p-0 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-7 gap-y-10">
              {DENTAL_STEPS.map((s, i) => (
                <li key={s.title}>
                  <AnimatedSection delay={i * 0.14}>
                    <span className="grid place-items-center w-14 h-14 rounded-full border border-blue-500 bg-[#0f172a] text-blue-200 mb-6 shadow-[0_0_34px_-6px_rgba(202,163,78,0.6)]" style={display("1.45rem")} aria-hidden="true">{i + 1}</span>
                    <h3 className="text-white mb-2.5" style={{ ...body("1.05rem", 1.4), fontWeight: 600 }}>{s.title}</h3>
                    <p className="text-white/75 m-0" style={body("0.93rem", 1.65)}>{s.short}</p>
                  </AnimatedSection>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-14 mb-0 max-w-3xl text-white/80" style={body("0.98rem")}>
            <strong className="text-white">Opening a new practice?</strong> The six-month term starts with your first
            payment, so we plan your website, Google Business Profile, and ads around your opening date.
          </p>
        </div>
      </section>

      <LeadRescueAddOn />

      <RoiPreviewCard />

      <FaqSection items={homeFaqs} intro="Short answers on both programs. If an answer and your agreement ever differ, the agreement controls.">
        <Link to="/dental-marketing#faq" className="mt-3 inline-flex items-center min-h-[44px] text-blue-300 underline underline-offset-4 hover:text-blue-200" style={body("0.94rem")}>
          Read the detailed agreement FAQ
        </Link>
      </FaqSection>

      <FinalCta
        title={<>The patients you lost this week aren&rsquo;t coming back. <span className="text-blue-200">Next week&rsquo;s still can.</span></>}
        text="Bring your website and your questions. In 15 minutes we'll tell you where we would start and which program fits, if either does."
        note={`Only ${INTRO.spots} practices get the ${INTRO.name} price, and we cap every ZIP code at 3 partner practices.`}
      />

      {/* One restrained line for the other niches */}
      <aside className="border-t border-white/10 bg-[#0a1120]" aria-label="Other work we do">
        <p className={`${wrap} py-6 m-0 text-center text-white/70`} style={body("0.93rem", 1.9)}>
          We also build growth systems for{" "}
          {OTHER_WORK.map((w, i) => (
            <span key={w.path}>
              <Link to={w.path} className="inline-block py-1.5 text-white/90 underline underline-offset-4 hover:text-blue-200">{w.label.toLowerCase()}</Link>
              {i === 0 ? ", " : i === 1 ? ", and " : ""}
            </span>
          ))}
          <span aria-hidden="true"> →</span>
        </p>
      </aside>
    </div>
  );
}

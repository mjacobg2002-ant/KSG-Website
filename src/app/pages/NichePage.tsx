import { Link } from "react-router";
import { Check, Clock, MapPin, MousePointerClick, PhoneMissed, ShieldCheck, type LucideIcon } from "lucide-react";
import { BehavioralLogos, BehavioralResults } from "../components/BehavioralProof";
import { AnimatedSection } from "../components/AnimatedSection";
import { Ambient, VideoBackdrop } from "../components/cinematic/Backdrop";
import { LeadRescueDemo } from "../components/LeadRescueDemo";
import { PipelineBoard } from "../components/PipelineBoard";
import { SEOHead, SITE, breadcrumbSchema } from "../components/SEOHead";
import { SpeedToLeadPromo } from "../components/SpeedToLeadPromo";
import { CREAM, Eyebrow, GOLD_ON_CREAM, body, display, focusScope } from "../components/funnel/ui";
import { BookButton, CtaPair } from "../components/marketing/Cta";
import { faqSchema } from "../components/marketing/Faq";
import { FaqSection, FinalCta, IncludedSection, LeaksSection } from "../components/marketing/Sections";
import { behavioralHealth, homeServices, lawFirms, type Niche, type NicheIcon } from "../data/niches";
import { NICHE_LINKS } from "../siteConfig";

const ICONS: Record<NicheIcon, LucideIcon> = { map: MapPin, site: MousePointerClick, phone: PhoneMissed, shield: ShieldCheck, clock: Clock };
const wrap = "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8";

function NichePage({ n }: { n: Niche }) {
  const path = `/${n.slug}`;
  const url = `${SITE}${path}`;
  const hasProof = n.slug === "behavioral-health";

  return (
    <div className={focusScope}>
      <SEOHead
        title={n.seo.title}
        description={n.seo.description}
        canonical={url}
        ogImage={n.slug}
        ogImageAlt={`${n.h1.join(" ")} ${n.name} marketing by Kind Supply Digital.`}
        structuredData={[
          {
            "@type": "Service",
            "@id": `${url}#service`,
            name: `${n.name} Marketing`,
            serviceType: n.seo.serviceType,
            description: n.seo.serviceDescription,
            provider: { "@id": `${SITE}/#organization` },
            areaServed: { "@type": "Country", name: "United States" },
          },
          faqSchema(n.faq),
          breadcrumbSchema([n.name, path]),
        ]}
      />

      <section id="hero" className="relative overflow-hidden -mt-20 pt-20 lg:min-h-[92svh] flex items-center" aria-labelledby="hero-title">
        <VideoBackdrop eager align={hasProof ? "center" : "left"} />
        <div className={`${wrap} relative z-10 w-full py-14 sm:py-20 lg:py-24 grid grid-cols-1 ${hasProof ? "" : "lg:grid-cols-[1.35fr_1fr]"} gap-14 items-center`}>
          <div className={hasProof ? "lg:text-center lg:flex lg:flex-col lg:items-center" : ""}>
            <Eyebrow>{n.eyebrow}</Eyebrow>
            <h1 id="hero-title" className={`text-white mb-6 ${hasProof ? "max-w-5xl" : ""}`} style={display("clamp(2.3rem, 5.6vw, 5rem)")}>
              <span className="block text-balance">{n.h1[0]}</span>{" "}
              <span className="block text-balance text-blue-200">{n.h1[1]}</span>
            </h1>
            <p className="text-white/90 max-w-xl mb-8" style={body("1.1rem", 1.7)}>{n.sub}</p>
            <CtaPair />
          </div>
          {!hasProof && (
            <figure className="m-0">
              <LeadRescueDemo message={n.demo.text} />
              <figcaption className="mt-4 text-center text-white/70" style={body("0.83rem")}>{n.heroNote}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {hasProof && (
        <>
          <BehavioralResults />
          <BehavioralLogos />
        </>
      )}

      <LeaksSection
        title={n.leaks.title}
        intro={n.leaks.intro}
        closing={n.leaks.closing}
        leaks={n.leaks.items.map((l) => ({ ...l, icon: ICONS[l.icon] }))}
      />

      <section id="response" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32 bg-[#0c1525] border-y border-white/10" aria-labelledby="response-title">
        <Ambient />
        <AnimatedSection className={`${wrap} relative`}>
          <Eyebrow>{n.response.eyebrow}</Eyebrow>
          <h2 id="response-title" className="text-white max-w-3xl mb-5" style={display("clamp(2.1rem, 4vw, 3.3rem)")}>{n.response.title}</h2>
          <p className="text-white/75 max-w-2xl mb-10" style={body("1.05rem")}>{n.response.text}</p>
          <ul className="list-none m-0 p-0 grid md:grid-cols-3 gap-x-10 gap-y-7">
            {n.response.points.map(([t, d]) => (
              <li key={t} className="border-t border-blue-500/50 pt-5">
                <h3 className="text-white mb-2" style={{ ...body("1.05rem", 1.4), fontWeight: 600 }}>{t}</h3>
                <p className="text-white/75 m-0" style={body("0.95rem", 1.65)}>{d}</p>
              </li>
            ))}
          </ul>
          {n.pipeline && (
            <div className="mt-14">
              <PipelineBoard columns={n.pipeline} />
            </div>
          )}
        </AnimatedSection>
      </section>

      <IncludedSection title={n.included.title} intro={n.included.intro} items={n.included.items} />

      {n.slug === "home-services" && <SpeedToLeadPromo />}

      <section id="pricing" className="scroll-mt-20 text-[#0f172a] py-20 lg:py-24" style={{ background: CREAM }} aria-labelledby="pricing-title">
        <div className={`${wrap} grid ${n.founding ? "lg:grid-cols-2" : "lg:grid-cols-[1fr_1fr]"} gap-12 lg:gap-20 items-start`}>
          {n.founding && (
            <div>
              <Eyebrow onCream>Founding Partners</Eyebrow>
              <h2 className="mb-5" style={display("clamp(1.9rem, 3.2vw, 2.7rem)")}>{n.founding.title}</h2>
              <p className="text-[#0f172a]/80 mb-6" style={body("1.02rem", 1.75)}>{n.founding.text}</p>
              <PointList items={n.founding.terms} />
            </div>
          )}
          <div className={n.founding ? "bg-white/65 border border-[#0f172a]/20 border-t-4 border-t-[#7a5c26] p-6 sm:p-9" : ""}>
            <Eyebrow onCream>Pricing</Eyebrow>
            <h2 id="pricing-title" className="mb-4" style={display("clamp(1.8rem, 3vw, 2.5rem)")}>{n.pricing.title}</h2>
            {n.pricing.amount && <p className="mb-4" style={display("clamp(2.2rem, 4vw, 3rem)")} data-placeholder="niche-pricing">{n.pricing.amount}</p>}
            <p className="text-[#0f172a]/80 mb-6" style={body("1rem", 1.75)}>{n.pricing.text}</p>
            {n.founding && <PointList items={n.pricing.points} />}
            {n.founding && <BookButton onCream className="mt-7 max-sm:w-full" />}
          </div>
          {!n.founding && (
            <div className="lg:pt-10">
              <PointList items={n.pricing.points} />
              <BookButton onCream className="mt-7 max-sm:w-full" />
            </div>
          )}
        </div>
      </section>

      <FaqSection items={n.faq} intro="If yours isn't here, bring it to the call or put it in the notes when you ask for an assessment." />

      <FinalCta title={<>{n.final.title[0]} <span className="text-blue-200">{n.final.title[1]}</span></>} text={n.final.text} />

      <nav className="border-t border-white/10 bg-[#0a1120]" aria-label="Other industries">
        <p className={`${wrap} py-6 m-0 text-center text-white/70`} style={body("0.93rem", 1.9)}>
          Also see:{" "}
          {NICHE_LINKS.filter((l) => l.path !== path).map((l, i) => (
            <span key={l.path}>
              {i > 0 && <span aria-hidden="true"> · </span>}
              <Link to={l.path} className="inline-block py-1.5 text-white/90 underline underline-offset-4 hover:text-blue-200">{l.label}</Link>
            </span>
          ))}
        </p>
      </nav>
    </div>
  );
}

function PointList({ items }: { items: string[] }) {
  return (
    <ul className="list-none m-0 p-0 space-y-3" style={body("0.98rem", 1.6)}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check size={17} className="shrink-0 mt-1" style={{ color: GOLD_ON_CREAM }} aria-hidden="true" />
          {t}
        </li>
      ))}
    </ul>
  );
}

export const HomeServicesPage = () => <NichePage n={homeServices} />;
export const BehavioralHealthPage = () => <NichePage n={behavioralHealth} />;
export const LawFirmsPage = () => <NichePage n={lawFirms} />;

/* Section blocks shared by the homepage, /dental-marketing and the niche pages. */
import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Code2, FileText, MapPin, PenLine, PhoneMissed, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { Ambient, VideoBackdrop } from "../cinematic/Backdrop";
import { Float } from "../cinematic/Motion";
import { PipelineBoard, type PipelineColumn } from "../PipelineBoard";
import { ResponsivePhoto } from "../dental/ResponsivePhoto";
import { founderPhoto } from "../dental/westparkMedia";
import { Eyebrow, body, display } from "../funnel/ui";
import { EMAIL, LEAD_RESCUE_PRICE } from "../../siteConfig";
import { LeadRescueDemo } from "../LeadRescueDemo";
import { CtaPair } from "./Cta";
import { FaqList, type FaqEntry } from "./Faq";

const wrap = "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8";

export type Leak = { icon: LucideIcon; title: string; text: string };

export function LeaksSection({ title, intro, leaks, closing }: { title: string; intro: string; leaks: Leak[]; closing: string }) {
  return (
    <section id="leaks" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32" aria-labelledby="leaks-title">
      <Ambient grid={false} />
      <div className={`${wrap} relative`}>
        <AnimatedSection>
          <Eyebrow>The Leaks</Eyebrow>
          <h2 id="leaks-title" className="text-white max-w-3xl mb-5" style={display("clamp(2.1rem, 4vw, 3.3rem)")}>{title}</h2>
          <p className="text-white/75 max-w-2xl mb-12" style={body("1.05rem")}>{intro}</p>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {leaks.map((l, i) => (
            <AnimatedSection key={l.title} delay={i * 0.12} className="h-full">
              <div className="ks-card group h-full border border-white/10 bg-[#131d32] hover:bg-[#17233c] hover:-translate-y-1 p-7 lg:p-9">
                <span className="absolute right-5 top-3 text-white/[0.07] select-none" style={display("5.5rem")} aria-hidden="true">{i + 1}</span>
                <span className="grid place-items-center w-14 h-14 rounded-full border border-blue-500/40 bg-blue-500/10 mb-8 group-hover:bg-blue-500/20 transition-colors duration-500" aria-hidden="true">
                  <l.icon size={24} className="text-blue-300" />
                </span>
                <h3 className="text-white mb-3" style={display("1.6rem")}>{l.title}</h3>
                <p className="text-white/75 m-0" style={body("0.97rem")}>{l.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection delay={0.15}>
          <p className="mt-16 lg:mt-20 mb-0 max-w-4xl mx-auto text-center text-blue-100 text-balance" style={display("clamp(1.45rem, 2.7vw, 2.15rem)")}>{closing}</p>
        </AnimatedSection>
      </div>
    </section>
  );
}

const ICONS: [RegExp, LucideIcon][] = [
  [/text-back/i, PhoneMissed],
  [/seo|map/i, MapPin],
  [/ads/i, TrendingUp],
  [/report/i, FileText],
  [/host|maint/i, ShieldCheck],
  [/content/i, PenLine],
];
const iconFor = (name: string) => ICONS.find(([re]) => re.test(name))?.[1] ?? Code2;

export function IncludedSection({
  eyebrow = "What's Included",
  title,
  intro,
  items,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  items: (readonly [string, string])[];
  children?: ReactNode;
}) {
  return (
    <section id="included" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32 bg-[#0c1525]" aria-labelledby="included-title">
      <Ambient />
      <div className={`${wrap} relative`}>
        <AnimatedSection className="max-w-3xl mb-12 lg:mb-16">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="included-title" className="text-white mb-5" style={display("clamp(2.2rem, 4.4vw, 3.7rem)")}>{title}</h2>
          {intro && <p className="text-white/75 max-w-2xl m-0" style={body("1.05rem", 1.75)}>{intro}</p>}
        </AnimatedSection>
        {/* Two wide cards, then three: the first two services carry the most weight. */}
        <ul className="list-none m-0 p-0 grid sm:grid-cols-2 lg:grid-cols-6 gap-4 lg:gap-6">
          {items.map(([name, detail], i) => {
            const Icon = iconFor(name);
            return (
              <li key={name} className={i < 2 ? "lg:col-span-3" : `lg:col-span-2 ${i === items.length - 1 && items.length % 2 ? "sm:max-lg:col-span-2" : ""}`}>
                <AnimatedSection delay={(i % 3) * 0.1} className="h-full">
                  <div className={`ks-card group h-full border border-white/10 bg-[#0f172a]/80 hover:bg-[#162036] p-7 ${i < 2 ? "lg:p-11" : "lg:p-8"}`}>
                    <Icon size={i < 2 ? 34 : 28} strokeWidth={1.4} className="text-blue-400 mb-7 group-hover:text-blue-200 group-hover:scale-110 origin-left transition-all duration-500" aria-hidden="true" />
                    <h3 className="text-white mb-3" style={display(i < 2 ? "1.8rem" : "1.4rem")}>{name}</h3>
                    <p className="text-white/75 m-0" style={body(i < 2 ? "1.02rem" : "0.95rem", 1.7)}>{detail}</p>
                  </div>
                </AnimatedSection>
              </li>
            );
          })}
        </ul>
        {children}
      </div>
    </section>
  );
}

export function FounderBlock({ children }: { children?: ReactNode }) {
  return (
    <section id="founder" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32" aria-labelledby="founder-title">
      <Ambient grid={false} />
      <div className={`${wrap} relative grid sm:grid-cols-[minmax(15rem,2fr)_minmax(0,3fr)] lg:grid-cols-[24rem_1fr] gap-8 sm:gap-12 lg:gap-20 items-center`}>
        <AnimatedSection className="relative w-full max-w-sm lg:max-w-none">
          <div className="absolute -left-3 -top-3 lg:-left-5 lg:-top-5 w-full h-full border border-blue-500/50" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden group">
          <ResponsivePhoto photo={founderPhoto} sizes="(min-width: 1024px) 384px, (min-width: 640px) 38vw, (min-width: 432px) 384px, calc(100vw - 40px)" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-1000" />
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <Eyebrow>Your Point of Contact</Eyebrow>
          <h2 id="founder-title" className="text-white mb-2" style={display("clamp(2.5rem, 5vw, 4.2rem)")}>Marcel Grisard</h2>
          <p className="text-blue-300 mb-5" style={body("0.96rem")}>Founder, Kind Supply Digital</p>
          <p className="text-white/80 max-w-xl mb-4" style={body("1.1rem", 1.75)}>
            You work directly with Marcel, who oversees the website, local search, and advertising strategy for your practice.
          </p>
          {children}
          <a href={`mailto:${EMAIL}`} className="text-blue-300 hover:text-blue-200 [overflow-wrap:anywhere] min-h-[44px] inline-flex items-center underline underline-offset-4" style={body("0.94rem")}>
            {EMAIL}
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}

const RESCUE_POINTS = [
  ["Text-back in under 60 seconds", "Every missed caller gets a text before they dial the next practice."],
  ["Emergencies flagged", "Urgent replies go straight to your phone. Routine visits get a booking link."],
  ["One pipeline", "Calls, texts, and forms land in one list, so nobody is forgotten."],
  ["Your existing number", "Live in 7 days, with about 30 minutes of your time."],
];

const DENTAL_PIPELINE: PipelineColumn[] = [
  { title: "New", leads: [
    { name: "Cracked tooth", meta: "Missed call · 9:15 PM · auto-texted", value: "Urgent" },
    { name: "New patient exam", meta: "Web form · 1:20 PM", value: "Routine" },
  ] },
  { title: "Contacted", leads: [{ name: "Implant question", meta: "Text thread active", value: "In conversation" }] },
  { title: "Booked", leads: [{ name: "Invisalign consult", meta: "Thu 10:00 AM", value: "Scheduled" }] },
  { title: "Seen", leads: [{ name: "Whitening visit", meta: "Visit complete", value: "Review requested" }] },
];

/** Dental add-on. The price stays a marked placeholder until it is set in siteConfig.ts. */
export function LeadRescueAddOn() {
  return (
    <section id="lead-rescue" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-32 bg-[#0c1525] border-y border-white/10" aria-labelledby="rescue-title">
      <Ambient />
      {/* Old homepage anchor (/#speed-to-lead), kept so existing links still land somewhere useful. */}
      <span id="speed-to-lead" className="block scroll-mt-24" aria-hidden="true" />
      <div className={`${wrap} relative grid lg:grid-cols-[1.25fr_1fr] gap-12 lg:gap-20 items-center`}>
        <AnimatedSection>
          <Eyebrow>Optional Add-On · Lead Rescue</Eyebrow>
          <h2 id="rescue-title" className="text-white mb-6" style={display("clamp(2rem, 3.8vw, 3.1rem)")}>
            What happens to the calls your front desk can&rsquo;t pick up?
          </h2>
          <ul className="list-none m-0 p-0 grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-8">
            {RESCUE_POINTS.map(([t, d]) => (
              <li key={t} className="border-t border-white/15 pt-4">
                <h3 className="text-white mb-1.5" style={{ ...body("1rem", 1.4), fontWeight: 600 }}>{t}</h3>
                <p className="text-white/75 m-0" style={body("0.93rem", 1.6)}>{d}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <p className="m-0 text-blue-200" style={{ ...body("1.05rem", 1.4), fontWeight: 600 }} data-placeholder="lead-rescue-price">{LEAD_RESCUE_PRICE}</p>
            <Link to="/demo-call" className="group inline-flex items-center gap-2.5 min-h-[48px] text-white underline underline-offset-4 hover:text-blue-200" style={{ ...body("0.96rem"), fontWeight: 500 }}>
              Simulate a missed call to a dental office
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>
        </AnimatedSection>
        <Float by={30}><LeadRescueDemo /></Float>
      </div>
      <AnimatedSection className={`${wrap} relative mt-16 lg:mt-20`}>
        <PipelineBoard columns={DENTAL_PIPELINE} />
      </AnimatedSection>
    </section>
  );
}

export function FaqSection({ items, intro, children }: { items: FaqEntry[]; intro: string; children?: ReactNode }) {
  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#0c1525] scroll-mt-20" aria-labelledby="faq-title">
      <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-16`}>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="text-white mb-5" style={display("clamp(2.2rem, 4vw, 3.2rem)")}>Common questions</h2>
            <p className="text-white/70 m-0" style={body("0.98rem", 1.75)}>{intro}</p>
            {children}
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}

export function FinalCta({ title, text, note }: { title: ReactNode; text: string; note?: string }) {
  return (
    <section id="start" className="relative overflow-hidden min-h-[78vh] flex items-center py-28 lg:py-36 border-t border-white/10" aria-labelledby="final-title">
      <VideoBackdrop />
      <AnimatedSection className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <h2 id="final-title" className="text-white mb-6 text-balance" style={display("clamp(2.5rem, 6vw, 4.8rem)")}>{title}</h2>
        <p className="text-white/85 max-w-2xl mx-auto mb-9" style={body("1.06rem", 1.75)}>{text}</p>
        <CtaPair center />
        {note && <p className="text-blue-200 mt-7 mb-0" style={body("0.92rem", 1.6)}>{note}</p>}
      </AnimatedSection>
    </section>
  );
}

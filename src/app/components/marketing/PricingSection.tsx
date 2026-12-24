import type { ReactNode } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { AnimatedSection } from "../AnimatedSection";
import { AGREEMENT_PATH, GUARANTEE, INTRO, PACKAGE, STANDALONE, usd } from "../dental/dentalConfig";
import { CREAM, Eyebrow, GOLD_ON_CREAM, body, display } from "../funnel/ui";
import { BookButton } from "./Cta";

const Feature = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3">
    <Check size={17} className="shrink-0 mt-1" style={{ color: GOLD_ON_CREAM }} aria-hidden="true" />
    <span>{children}</span>
  </li>
);

/**
 * Both dental offers, side by side, so a practice coming from any letter or
 * email finds the one it was pitched. Terms mirror the two published
 * agreements (see dentalConfig.ts); keep them in step.
 */
export function PricingSection({ id = "pricing", enrollLinks = false }: { id?: string; enrollLinks?: boolean }) {
  return (
    <section id={id} className="scroll-mt-20 text-[#0f172a] py-20 lg:py-24" style={{ background: CREAM }} aria-labelledby={`${id}-title`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Eyebrow onCream>Pricing &amp; Terms</Eyebrow>
        <h2 id={`${id}-title`} className="max-w-3xl mb-4" style={display("clamp(2.1rem, 4.2vw, 3.4rem)")}>
          Two ways to start. Both prices, in full.
        </h2>
        <p className="text-[#0f172a]/80 max-w-2xl mb-10 lg:mb-12" style={body("1.02rem")}>
          Each covers one practice location. Your Google ad spend is always separate, paid directly to Google from
          your own account.
        </p>

        <AnimatedSection className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Card A: intro offer */}
          <article className="flex flex-col bg-[#0f172a] bg-[radial-gradient(ellipse_at_top_right,#2a3b5e,#0f172a_62%)] text-white shadow-[0_40px_80px_-40px_rgba(15,23,42,0.75)] hover:-translate-y-1 transition-transform duration-500 border-t-4 border-blue-500 p-6 sm:p-9" aria-labelledby={`${id}-intro`} data-cta="pricing-intro">
            <p className="self-start bg-blue-500 text-[#0f172a] px-3 py-1.5 mb-6 uppercase" style={{ ...body("0.72rem", 1.3), fontWeight: 700, letterSpacing: "0.12em" }}>
              One-Time Offer · Only {INTRO.spots} Spots
            </p>
            <h3 id={`${id}-intro`} className="mb-3" style={display("1.75rem")}>{INTRO.name}</h3>
            <p className="m-0" style={display("clamp(3rem, 5.4vw, 4.4rem)")}>
              {usd(INTRO.monthly)}
              <span className="text-white/75" style={body("1.05rem")}> /month</span>
            </p>
            <p className="font-semibold mt-2 mb-6" style={body("1rem", 1.5)}>
              {INTRO.months}-month program · {usd(INTRO.monthly * INTRO.months)} in total
            </p>
            {/* Scarcity uses the real cap only. Show a claimed count here only if it is the true number of signed practices. */}
            <p className="border-l-2 border-blue-500 bg-blue-500/10 pl-4 pr-3 py-3 mb-7 text-blue-100" style={body("0.95rem", 1.55)}>
              <strong className="text-white">First {INTRO.spots} practices only.</strong> When the {INTRO.spots} spots are gone, so is
              the {usd(INTRO.monthly)} price. We won&rsquo;t offer it again.
            </p>
            <ul className="list-none m-0 p-0 space-y-3 text-white/85 mb-7 [&_svg]:text-blue-300!" style={body("0.96rem", 1.6)}>
              <Feature>New website of up to {INTRO.pages} pages, hosted during the program</Feature>
              <Feature>SEO management, including your Google Business Profile</Feature>
              <Feature>Google Ads management with conversion tracking</Feature>
              <Feature>Billing stops after the third payment. It does not renew automatically.</Feature>
            </ul>
            <p className="text-white/75 mb-7" style={body("0.86rem", 1.6)}>
              Ad spend is separate and paid directly to Google. This program has a three-month commitment and does not
              include the new-patient guarantee.
            </p>
            <BookButton className="mt-auto w-full sm:w-auto sm:self-start" />
          </article>

          {/* Card B: standard package */}
          <article className="flex flex-col bg-white/75 shadow-[0_40px_80px_-48px_rgba(15,23,42,0.5)] hover:-translate-y-1 transition-transform duration-500 border border-[#0f172a]/20 border-t-4 border-t-[#7a5c26] p-6 sm:p-9" aria-labelledby={`${id}-package`} data-cta="pricing-package">
            <p className="self-start border border-[#7a5c26]/60 px-3 py-1.5 mb-6 uppercase" style={{ ...body("0.72rem", 1.3), fontWeight: 700, letterSpacing: "0.12em", color: GOLD_ON_CREAM }}>
              With the {GUARANTEE.bookedNewPatients}-patient guarantee
            </p>
            <h3 id={`${id}-package`} className="mb-3" style={display("1.75rem")}>{PACKAGE.name}</h3>
            <p className="m-0" style={display("clamp(3rem, 5.4vw, 4.4rem)")}>
              {usd(PACKAGE.monthly)}
              <span className="text-[#0f172a]/75" style={body("1.05rem")}> /month</span>
            </p>
            <p className="font-semibold mt-2 mb-6" style={body("1rem", 1.5)}>Six-month agreement · One practice location</p>
            <ul className="list-none m-0 p-0 space-y-3 mb-7" style={body("0.96rem", 1.6)}>
              <Feature><strong>{usd(STANDALONE.websiteBuild)}</strong> website build fee <strong>waived</strong></Feature>
              <Feature><strong>{usd(STANDALONE.adsManagementMonthly)}/month</strong> Google Ads management fee <strong>waived</strong></Feature>
              <Feature>Website of up to 20 pages, ongoing local SEO, hosting, maintenance, and a monthly written report</Feature>
              <Feature>Ad spend separate, paid directly to Google from your own account</Feature>
            </ul>
            <BookButton onCream className="mt-auto w-full sm:w-auto sm:self-start" />
          </article>
        </AnimatedSection>

        <div className="mt-6 lg:mt-8 border-2 border-[#7a5c26] bg-white/65 p-6 sm:p-9 grid lg:grid-cols-[5fr_6fr] gap-6 lg:gap-12" aria-labelledby={`${id}-guarantee`} role="group">
          <div>
            <p className="flex items-center gap-2 mb-3 uppercase" style={{ ...body("0.76rem", 1.4), fontWeight: 600, letterSpacing: "0.12em", color: GOLD_ON_CREAM }}>
              <ShieldCheck size={17} aria-hidden="true" /> {PACKAGE.name} only
            </p>
            <h3 id={`${id}-guarantee`} className="m-0" style={display("clamp(1.45rem, 2.5vw, 1.95rem)")}>
              {GUARANTEE.bookedNewPatients} new booked patients from Google Ads in the first {GUARANTEE.periodDays} days
              the ads run, or your first {usd(GUARANTEE.refund)} payment is refunded and you can walk away.
            </h3>
          </div>
          <div className="text-[#0f172a]/80" style={body("0.9rem", 1.65)}>
            <p className="font-semibold text-[#0f172a] mb-2">The conditions</p>
            <ul className="m-0 ps-5 list-disc space-y-1.5">
              <li>A Google Ads budget of at least {usd(GUARANTEE.minAdBudget)} for that period, paid to Google.</li>
              <li>Your first payment is made before work begins.</li>
              <li>If we miss, we refund you within 15 days. You don&rsquo;t need to ask.</li>
              <li>Ad spend paid to Google is not refunded.</li>
              <li>
                Full conditions are in <a href={AGREEMENT_PATH} className="underline underline-offset-4 font-medium">the agreement (&sect;17)</a> and{" "}
                <a href="#faq" className="underline underline-offset-4 font-medium">the FAQ</a>.
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-7 mb-0 max-w-3xl text-[#0f172a]/80" style={body("0.93rem", 1.7)}>
          <strong className="text-[#0f172a]">After the six months,</strong> the {PACKAGE.name} continues month to month, and
          either side can end it with 30 days&rsquo; written notice. After either program, you can keep just the website
          hosted with us for {usd(PACKAGE.hostingOnlyMonthly)}/month.
        </p>
        {enrollLinks && (
          <p className="mt-4 mb-0" style={body("0.93rem", 1.7)}>
            <a href={AGREEMENT_PATH} className="inline-flex items-center min-h-[44px] underline underline-offset-4 font-medium">
              Review the {usd(PACKAGE.monthly)}/month agreement &amp; checkout
            </a>
          </p>
        )}
      </div>
    </section>
  );
}

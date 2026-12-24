import { Link } from "react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { BOOKING_URL } from "../booking";
import { SEOHead, SITE, breadcrumbSchema } from "../components/SEOHead";
import { Eyebrow, body, display, focusScope } from "../components/funnel/ui";
import { VideoBackdrop } from "../components/cinematic/Backdrop";
import { ASSESSMENT_PATH, EMAIL } from "../siteConfig";

const TOPICS = [
  "How patients find and book with you today",
  "Where we would start, and why",
  "Which program fits, and what it costs",
];

export function BookPage() {
  return (
    <div className={focusScope}>
      <SEOHead
        title="Book 15 Minutes | Kind Supply Digital"
        description="Book 15 minutes with Marcel Grisard, founder of Kind Supply Digital. Talk through your website, local search, and Google Ads, and leave with a clear next step."
        canonical={`${SITE}/book`}
        ogImage="book"
        ogImageAlt="Book 15 minutes with Kind Supply Digital"
        structuredData={breadcrumbSchema(["Book 15 Minutes", "/book"])}
      />
      <section className="relative overflow-hidden -mt-20 pt-20" aria-labelledby="book-title">
        <VideoBackdrop eager align="left" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-9 lg:gap-14 items-start">
          <div>
            <Eyebrow>Pick a Time</Eyebrow>
            <h1 id="book-title" className="text-white mb-5" style={display("clamp(2.3rem, 4.6vw, 3.6rem)")}>Book 15 Minutes</h1>
            <p className="text-white/80 mb-6 max-w-md" style={body("1.05rem")}>
              You&rsquo;ll talk with Marcel Grisard, the founder, about your business. Have your website address handy.
            </p>
            <ul className="list-none m-0 p-0 space-y-3 mb-7 text-white/85" style={body("0.98rem", 1.55)}>
              {TOPICS.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check size={18} className="text-blue-300 shrink-0 mt-0.5" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="text-white/75 m-0 max-w-md" style={body("0.95rem")}>
              Prefer not to talk yet?{" "}
              <Link to={ASSESSMENT_PATH} className="text-blue-300 underline underline-offset-4 hover:text-blue-200">Get a free written assessment by email</Link>{" "}
              instead, or write to{" "}
              <a href={`mailto:${EMAIL}`} className="text-blue-300 underline underline-offset-4 hover:text-blue-200 [overflow-wrap:anywhere]">{EMAIL}</a>.
            </p>
          </div>
          <div className="min-w-0">
            <iframe
              src={`${BOOKING_URL}?gv=true`}
              title="Choose a time for a 15-minute call"
              className="block w-full h-[680px] bg-white border border-white/15"
            />
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 min-h-[44px] text-blue-300 underline underline-offset-4 hover:text-blue-200" style={body("0.93rem")}>
              Calendar not loading? Open it in a new tab
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

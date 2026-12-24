import { Link } from "react-router";
import { SEOHead, SITE, breadcrumbSchema } from "../components/SEOHead";
import { Eyebrow, body, display, focusScope } from "../components/funnel/ui";
import { AssessmentForm } from "../components/marketing/AssessmentForm";
import { VideoBackdrop } from "../components/cinematic/Backdrop";
import { BOOK_LABEL, BOOK_PATH } from "../siteConfig";

const REVIEWED = [
  ["Your website", "How quickly a visitor can understand what you offer and take the next step, especially on a phone."],
  ["Your local search presence", "Where you show up on the map and in Google results for the services you want to grow."],
  ["Any visible Google Ads", "What's running, and whether the ads lead to pages that match them."],
];

export function FreeAssessmentPage() {
  return (
    <div className={focusScope}>
      <SEOHead
        title="Free Written Marketing Assessment | Kind Supply Digital"
        description="Get a free written assessment of your website, local search presence, and Google Ads by email. No call required, no phone number needed. Request yours today."
        canonical={`${SITE}/free-assessment`}
        ogImage="free-assessment"
        ogImageAlt="Free written marketing assessment by Kind Supply Digital. No call required."
        structuredData={breadcrumbSchema(["Free Written Assessment", "/free-assessment"])}
      />
      <section className="relative overflow-hidden -mt-20 pt-20" aria-labelledby="assessment-title">
        <VideoBackdrop eager align="left" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-16 grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-16 items-start">
          <div>
            <Eyebrow>No Call Required</Eyebrow>
            <h1 id="assessment-title" className="text-white mb-5" style={display("clamp(2.3rem, 4.6vw, 3.6rem)")}>Get a Free Written Assessment</h1>
            <p className="text-white/80 mb-8 max-w-lg" style={body("1.08rem")}>
              We review how people find and contact you online, then email you what we&rsquo;d change first and why.
              No phone number needed.
            </p>
            <h2 className="text-white mb-2" style={display("1.45rem")}>What we look at</h2>
            <dl className="m-0 border-t border-white/15 max-w-lg">
              {REVIEWED.map(([t, d]) => (
                <div key={t} className="py-4 border-b border-white/15">
                  <dt className="text-white mb-1" style={{ ...body("1rem", 1.4), fontWeight: 600 }}>{t}</dt>
                  <dd className="m-0 text-white/75" style={body("0.94rem", 1.6)}>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <AssessmentForm />
            <p className="mt-4 mb-0 text-white/75" style={body("0.93rem")}>
              Would rather talk?{" "}
              <Link to={BOOK_PATH} className="inline-flex items-center min-h-[44px] text-blue-300 underline underline-offset-4 hover:text-blue-200">{BOOK_LABEL}</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

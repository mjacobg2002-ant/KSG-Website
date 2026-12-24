import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { BehavioralResults } from "../components/BehavioralProof";
import { VideoBackdrop } from "../components/cinematic/Backdrop";
import { SEOHead, SITE, breadcrumbSchema } from "../components/SEOHead";
import { Eyebrow, body, display, focusScope } from "../components/funnel/ui";
import { FinalCta } from "../components/marketing/Sections";
import { WestparkCaseStudy } from "../components/marketing/WestparkCaseStudy";

const wrap = "max-w-7xl mx-auto px-5 sm:px-6 lg:px-8";
const nextLink = "group inline-flex items-center gap-2.5 min-h-[44px] text-blue-300 underline underline-offset-4 hover:text-blue-200";

export function CaseStudiesPage() {
  return (
    <div className={focusScope}>
      <SEOHead
        title="Dental Marketing Case Studies | Kind Supply Digital"
        description="See how Westpark Dental Studio went from 13 to 39 website bookings a month, with sources and caveats, plus results from our behavioral health clients."
        canonical={`${SITE}/case-studies`}
        ogImage="case-studies"
        ogImageAlt="Westpark Dental Studio case study: website bookings up 46% in the launch month"
        structuredData={breadcrumbSchema(["Case Studies", "/case-studies"])}
      />
      <section className="relative overflow-hidden -mt-20 pt-20" aria-labelledby="cases-title">
        <VideoBackdrop eager align="left" />
        <div className={`${wrap} relative z-10 py-20 lg:py-32`}>
          <Eyebrow>Case Studies</Eyebrow>
          <h1 id="cases-title" className="text-white mb-5 max-w-4xl" style={display("clamp(2.6rem, 6.4vw, 5.4rem)")}>Results You Can Check</h1>
          <p className="text-white/80 max-w-2xl m-0" style={body("1.08rem")}>
            We start with dental: what we built for Westpark Dental Studio, what changed, and what else may have played a
            part. Source screenshots are linked.
          </p>
        </div>
      </section>

      <WestparkCaseStudy showPhotos />

      <div className="border-b border-white/10">
        <div className={`${wrap} py-8 flex flex-wrap gap-x-10 gap-y-1`} style={body("0.97rem")}>
          <Link to="/dental-marketing" className={nextLink}>
            See the dental marketing plan behind this
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <Link to="/calculator" className={nextLink}>
            Estimate your own patient leak
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <BehavioralResults heading="Where we earned our name" />
      <div className="bg-[#0c1525] border-b border-white/10">
        <div className={`${wrap} pb-12`} style={body("0.97rem")}>
          <Link to="/behavioral-health" className={nextLink}>
            More about our behavioral health marketing
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <FinalCta
        title={<>Want to know what this could look like <span className="text-blue-200">for your practice?</span></>}
        text="We'll look at your website and local search presence and tell you what we'd change first."
      />
    </div>
  );
}

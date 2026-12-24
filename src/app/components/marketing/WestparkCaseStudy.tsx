import { Link } from "react-router";
import { AnimatedSection } from "../AnimatedSection";
import { PhotoBackdrop } from "../cinematic/Backdrop";
import { CountUp, Float } from "../cinematic/Motion";
import { DevicePreview } from "../dental/DevicePreview";
import { ResponsivePhoto } from "../dental/ResponsivePhoto";
import { photos, westparkHomeShots } from "../dental/westparkMedia";
import { CREAM, Eyebrow, GOLD_ON_CREAM, body, display } from "../funnel/ui";
import { BookingsChart } from "./BookingsChart";

const SEARCH_RESULTS = [
  {
    value: "24",
    label: "Non-branded searches averaging page one of Google",
    detail: "Google Search Console, 7 days ending October 5, 2026.",
  },
  {
    value: "122 → 268",
    label: "Daily Google impressions",
    detail: "September 26 to October 2, 2026. Google Search Console.",
  },
];

const EVIDENCE = [
  ["August website bookings", "bookings-aug.png"],
  ["September website bookings", "bookings-sep.png"],
  ["Google Search Console rankings", "gsc-screenshot.png"],
];

const PRACTICE_PHOTOS = [photos.exterior, photos.reception, photos.sterilization, photos.cerec];

/** The three headline results, for the strip under a hero. */
export const WESTPARK_PROOF = [
  ["+46%", "website bookings in the launch month"],
  ["24", "non-branded searches averaging Google page one"],
  ["122 → 268", "daily Google impressions"],
] as const;

/**
 * Westpark Dental Studio, Tysons Corner. Every figure here is a stated client
 * result; do not round, restate as patients, or extend past October 2026.
 */
export function WestparkCaseStudy({ id = "work", showPhotos = false, linkToPage = false, showSite = true }: { id?: string; showPhotos?: boolean; linkToPage?: boolean; showSite?: boolean }) {
  const link = "inline-flex items-center min-h-[44px] underline underline-offset-4 font-medium";
  return (
    <section id={id} className="scroll-mt-20" aria-labelledby={`${id}-title`}>
      <div className="relative overflow-hidden border-t border-white/10">
        <PhotoBackdrop photo={photos.roomWide} />
        <div className={`relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 lg:py-32 ${showSite ? "grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-16 items-center" : ""}`}>
          <AnimatedSection>
            <Eyebrow>Case Study · Tysons Corner, Virginia</Eyebrow>
            <h2 id={`${id}-title`} className="text-white mb-6" style={display("clamp(2.6rem, 5.4vw, 4.6rem)")}>Westpark Dental Studio</h2>
            <p className="text-white/85 max-w-xl m-0" style={body("1.05rem", 1.75)}>
              Westpark wanted nearby patients to find specific treatments and book online. We built 22 service pages,
              linked booking from every page, and added a call and book bar on mobile. The site launched September 12, 2026.
            </p>
          </AnimatedSection>
          {showSite && (
            <Float>
              <figure className="m-0 min-w-0">
                <DevicePreview
                  shots={westparkHomeShots}
                  desktopAlt="Westpark Dental Studio homepage on desktop, with a Book an Appointment button"
                  mobileAlt="Westpark Dental Studio homepage on a phone, with a fixed Call and Book Appointment bar"
                />
                <figcaption className="mt-3 text-white/80" style={body("0.83rem")}>Website design by Kind Supply Digital</figcaption>
              </figure>
            </Float>
          )}
        </div>
      </div>

      <div className="text-[#0f172a] py-20 lg:py-28" style={{ background: CREAM }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 border-t border-[#0f172a]/20 pt-7">
            <BookingsChart />
            <p className="mt-6 mb-0" style={body("1rem", 1.6)}>
              <strong>+46% in the launch month,</strong> from 13 to 19, then 39 in October.
            </p>
          </div>
          <dl className="lg:col-span-5 m-0 border-t border-[#0f172a]/20">
            {SEARCH_RESULTS.map((r) => (
              <div key={r.label} className="py-7 border-b border-[#0f172a]/20">
                <dt className="font-semibold mb-2" style={body("0.98rem", 1.4)}>{r.label}</dt>
                <dd className="m-0">
                  <p className="mb-2" style={display("clamp(3rem, 5.6vw, 4.8rem)")}><CountUp value={r.value} /></p>
                  <p className="text-[#0f172a]/75 m-0" style={body("0.86rem", 1.55)}>{r.detail}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`mt-9 grid gap-8 lg:gap-14 ${showPhotos ? "lg:grid-cols-12" : ""}`}>
          <div className={showPhotos ? "lg:col-span-5" : "max-w-3xl"}>
            <p className="text-[#0f172a]/75 mb-3" style={body("0.86rem", 1.65)}>
              Website bookings exclude phone calls and other channels. September includes 11 days before launch.
              Seasonality and the practice&rsquo;s own efforts may also have affected bookings.
            </p>
            <details>
              <summary className="min-h-[44px] py-2 cursor-pointer font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7a5c26]" style={{ ...body("0.92rem"), color: GOLD_ON_CREAM }}>
                View source screenshots
              </summary>
              <ul className="list-none m-0 p-0">
                {EVIDENCE.map(([label, file]) => (
                  <li key={file}>
                    <a href={`/westpark-case-study/assets/${file}`} className={link} style={{ ...body("0.92rem"), color: GOLD_ON_CREAM }}>{label}</a>
                  </li>
                ))}
              </ul>
            </details>
            <div className="flex flex-wrap gap-x-7" style={{ ...body("0.94rem"), color: GOLD_ON_CREAM }}>
              <a href="/westpark-case-study" className={link}>Read the full Westpark case study</a>
              {linkToPage && <Link to="/case-studies" className={link}>See all case studies</Link>}
            </div>
          </div>
          {showPhotos && (
            <figure className="lg:col-span-7 m-0">
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 sm:gap-3">
                {PRACTICE_PHOTOS.map((photo) => (
                  <div key={photo.alt} className="aspect-[3/2] overflow-hidden group">
                    <ResponsivePhoto photo={photo} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 28vw, (min-width: 640px) 25vw, 50vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-[#0f172a]/75" style={body("0.83rem")}>
                Westpark practice photography, shown with permission.
              </figcaption>
            </figure>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}

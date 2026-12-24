import { AnimatedSection } from "./AnimatedSection";
import { Ambient } from "./cinematic/Backdrop";
import { CountUp } from "./cinematic/Motion";
import { Eyebrow, body, display } from "./funnel/ui";
import gracePath from "../assets/clients/grace-path.webp";
import ltc from "../assets/clients/ltc.webp";
import abideThrive from "../assets/clients/abide-thrive.webp";

/* Documented client outcomes. Shown on /behavioral-health and /case-studies only. */
const RESULTS = [
  ["340%", "More new-patient inquiries", "12-location counseling practice, within 4 months"],
  ["180+", "Admissions inquiries a month", "Substance-abuse treatment center, within 90 days"],
  ["2x", "Facility tour bookings", "Assisted living provider, in the first quarter"],
  ["35%", "Lower patient-acquisition cost", "Behavioral health provider group"],
] as const;

/*
 * Behavioral health clients only. Dulaney (a house-cleaning company) and "sn."
 * (industry unconfirmed) were on the old mixed logo wall and are left out here;
 * their files are still in assets/clients. `h` is the display height in px.
 */
const LOGOS = [
  { src: gracePath, alt: "Grace Path Wellness Center", h: 64 },
  { src: ltc, alt: "LTC", h: 60 },
  { src: abideThrive, alt: "Abide & Thrive", h: 92 },
];

export function BehavioralResults({ heading = "What our work has done for providers" }: { heading?: string }) {
  return (
    <section id="results" className="relative overflow-hidden scroll-mt-20 py-24 lg:py-28 bg-[#0c1525] border-b border-white/10" aria-labelledby="results-title">
      <Ambient />
      <AnimatedSection className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <Eyebrow>Behavioral Health Results</Eyebrow>
        <h2 id="results-title" className="text-white mb-10 max-w-3xl" style={display("clamp(2rem, 3.6vw, 3rem)")}>{heading}</h2>
        <dl className="m-0 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-9">
          {RESULTS.map(([value, label, detail]) => (
            <div key={label} className="flex flex-col-reverse justify-end border-l border-blue-500/50 pl-5">
              <dt>
                <span className="block text-white mb-1.5" style={{ ...body("1rem", 1.4), fontWeight: 600 }}>{label}</span>
                <span className="block text-white/70" style={body("0.88rem", 1.6)}>{detail}</span>
              </dt>
              <dd className="m-0 mb-3 text-blue-200" style={display("clamp(3.2rem, 6vw, 5.2rem)")}><CountUp value={value} /></dd>
            </div>
          ))}
        </dl>
        <p className="mt-9 mb-0 text-white/70" style={body("0.86rem")}>
          Each figure is from one client over the period shown. Results vary and aren&rsquo;t a guarantee.
        </p>
      </AnimatedSection>
    </section>
  );
}

export function BehavioralLogos() {
  return (
    <section className="py-12 lg:py-14 border-b border-white/10" aria-labelledby="logos-title">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <h2 id="logos-title" className="text-center text-white/80 mb-8" style={{ ...body("0.98rem", 1.5), fontWeight: 500 }}>Providers we&rsquo;ve built for</h2>
        <ul className="list-none m-0 p-0 flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
          {LOGOS.map((l) => (
            <li key={l.alt}>
              <img src={l.src} alt={l.alt} height={l.h} loading="lazy" className="w-auto object-contain" style={{ height: l.h }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

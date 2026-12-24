import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { RangeField } from "./RoiControls";
import { usd } from "./dentalConfig";
import { DEFAULT_INPUTS, LIMITS, ROI, ROI_PATH, compute, present, roiQuery, type RoiInputs } from "./roiMath";
import { INTER, PLAYFAIR, body, eyebrowStyle } from "../funnel/ui";

const pct = (n: number) => `${Math.round(n * 100)}%`;

/*
 * Working teaser for the patient-leak calculator (homepage and
 * /dental-marketing). Every input behind the total is on screen and editable;
 * the button opens /calculator with the same numbers.
 */
export function RoiPreviewCard({ headingId = "roi-preview-title" }: { headingId?: string }) {
  const [inputs, setInputs] = useState<RoiInputs>(DEFAULT_INPUTS);
  const set = (key: "missed" | "visitors" | "cvr" | "value") => (v: number) => setInputs((p) => ({ ...p, [key]: v }));
  const r = compute(inputs);
  const d = present(inputs, r);
  const row = "flex items-baseline justify-between gap-4 py-3 border-b border-white/10";

  return (
    <section id="calculator" className="scroll-mt-20 bg-[#0a1120] border-y border-blue-500/30 py-16 lg:py-20 text-white" aria-labelledby={headingId}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="border border-blue-500/60 bg-[#131d32] grid md:grid-cols-2">
          <div className="p-5 sm:p-9 lg:p-11 md:border-r border-white/10">
            <p className="text-blue-300 uppercase mb-5" style={eyebrowStyle}>Free Calculator</p>
            <h2 id={headingId} className="text-white mb-4 text-balance" style={{ fontFamily: PLAYFAIR, fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)", fontWeight: 400, lineHeight: 1.16, letterSpacing: "-0.02em" }}>
              How many new patients go to voicemail each month?
            </h2>
            <p className="text-white/75 mb-8" style={body("0.98rem")}>
              We start from conservative numbers. Replace them with your own.
            </p>
            <div className="space-y-7">
              <RangeField label="Missed calls per week" {...LIMITS.missed} value={inputs.missed} valueText={`${inputs.missed} missed calls per week`} onChange={set("missed")} />
              <RangeField label="Website visitors per month" {...LIMITS.visitors} value={inputs.visitors} valueText={`${inputs.visitors} visitors per month`} onChange={set("visitors")} />
              <RangeField label="Visitors who book" {...LIMITS.cvr} decimals={1} suffix="%" value={inputs.cvr} valueText={`${inputs.cvr} percent`} onChange={set("cvr")} />
              <RangeField label="First-year value of a new patient" {...LIMITS.value.first} prefix="$" value={inputs.value} valueText={`${usd(inputs.value)} per new patient`} onChange={set("value")} />
            </div>
          </div>

          <div className="p-5 sm:p-9 lg:p-11 border-t md:border-t-0 border-white/10 flex flex-col">
            <p className="m-0 text-white/75" style={body("0.95rem", 1.5)}>New patients lost to voicemail</p>
            <p className="mt-1 mb-6 text-blue-200 tabular-nums lining-nums" style={{ fontFamily: PLAYFAIR, fontSize: "clamp(2.4rem, 4.6vw, 3.4rem)", lineHeight: 1.1 }}>
              <output>about {r.lostPatientsFromCalls.toFixed(1)}</output>
              <span className="text-white/75" style={body("1rem")}> a month</span>
            </p>
            <dl className="m-0 border-t border-white/15" style={{ fontFamily: INTER }}>
              <div className={row}>
                <dt className="text-white/75" style={{ fontSize: "0.9rem" }}>Voicemail leak</dt>
                <dd className="m-0 text-white tabular-nums lining-nums" style={{ fontWeight: 600 }}>{usd(d.callLeak)}/mo</dd>
              </div>
              <div className={row}>
                <dt className="text-white/75" style={{ fontSize: "0.9rem" }}>Website conversion leak</dt>
                <dd className="m-0 text-white tabular-nums lining-nums" style={{ fontWeight: 600 }}>{usd(d.siteLeak)}/mo</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 pt-4">
                <dt className="text-white" style={{ fontSize: "0.95rem", fontWeight: 600 }}>Estimated monthly leak</dt>
                <dd className="m-0 text-white tabular-nums lining-nums" style={{ fontFamily: PLAYFAIR, fontSize: "clamp(1.7rem, 3vw, 2.2rem)", lineHeight: 1 }}>
                  <output>{usd(d.totalLeak)}</output>
                </dd>
              </div>
            </dl>
            <p className="text-white/70 mt-6 mb-7" style={body("0.82rem", 1.65)}>
              <strong className="text-white/90">This is an estimate.</strong> It assumes {pct(ROI.VOICEMAIL_HANGUP_RATE)} of
              callers who reach voicemail hang up, {pct(ROI.NEW_PATIENT_CALL_SHARE)} of calls are new patients,
              and {pct(ROI.FRONT_DESK_BOOK_RATE)} of them would have booked. The website figure compares your booking rate with
              a {r.targetSiteCvr}% planning target. The full calculator lists the source or assumption behind each one.
            </p>
            <Link
              to={`${ROI_PATH}?${roiQuery(inputs).toString()}`}
              className="mt-auto inline-flex items-center justify-center gap-3 min-h-[54px] px-6 py-3 bg-blue-500 text-[#0f172a] hover:bg-blue-400 transition-colors text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
              style={{ ...body("0.95rem", 1.35), fontWeight: 600 }}
            >
              Open the full patient-leak calculator
              <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "motion/react";
import { GOLD_ON_CREAM, body, display } from "../funnel/ui";

/** Westpark bookings from the practice's own website, by month (2026). */
export const WESTPARK_BOOKINGS = [
  { month: "August", value: 13, note: "Before the new site" },
  { month: "September", value: 19, note: "Launch month (live Sept 12)" },
  { month: "October", value: 39, note: "First full month" },
] as const;

const MAX = Math.max(...WESTPARK_BOOKINGS.map((b) => b.value));

/** Single-series column chart on cream. Every bar carries its value and month as text. */
export function BookingsChart() {
  return (
    <figure className="m-0">
      <figcaption className="font-semibold mb-6" style={body("0.98rem", 1.4)}>
        Website bookings per month, 2026
      </figcaption>
      <ul className="list-none m-0 p-0 grid grid-cols-3 gap-4 sm:gap-8 items-end">
        {WESTPARK_BOOKINGS.map((b, i) => (
          <li key={b.month} className="group" title={`${b.month} 2026: ${b.value} website bookings`}>
            <p className="m-0 mb-2 text-center" style={display("clamp(1.7rem, 3vw, 2.3rem)")}>
              <span className="sr-only">{b.month} ({b.note}): </span>
              {b.value}
            </p>
            <div className="border-b border-[#0f172a]/40 flex justify-center">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.9, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[96px] origin-bottom rounded-t-[4px] opacity-90 group-hover:opacity-100 transition-opacity"
                style={{ height: `${Math.round((b.value / MAX) * 250)}px`, background: GOLD_ON_CREAM }}
                aria-hidden="true"
              />
            </div>
          </li>
        ))}
      </ul>
      <ul className="list-none m-0 p-0 grid grid-cols-3 gap-4 sm:gap-8 mt-3 text-center" aria-hidden="true">
        {WESTPARK_BOOKINGS.map((b) => (
          <li key={b.month}>
            <span className="block font-semibold" style={body("0.9rem", 1.4)}>{b.month}</span>
            <span className="block text-[#0f172a]/75" style={body("0.78rem", 1.4)}>{b.note}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

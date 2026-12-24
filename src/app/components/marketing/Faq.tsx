import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { PLAYFAIR, body } from "../funnel/ui";

export type FaqEntry = { q: string; a: string[]; ref?: string };

/** FAQPage JSON-LD built from the same entries the page shows. */
export const faqSchema = (items: FaqEntry[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
});

function FaqItem({ q, a, refText, index }: { q: string; a: string[]; refText?: string; index: number }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${index}`;
  return (
    <div className="border-b border-white/10">
      <h3 className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-start justify-between gap-6 py-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60"
        >
          <span className="text-white group-hover:text-blue-100 transition-colors" style={{ fontFamily: PLAYFAIR, fontSize: "clamp(1.1rem, 2vw, 1.35rem)", fontWeight: 400, lineHeight: 1.4 }}>
            {q}
          </span>
          <span className="shrink-0 mt-1 text-blue-300" aria-hidden="true">
            {open ? <Minus size={18} /> : <Plus size={18} />}
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className="pb-8 pr-2 sm:pr-16">
        {a.map((p, i) => (
          <p key={i} className="text-white/75 mb-3 last:mb-0" style={body("0.98rem", 1.8)}>
            {p}
          </p>
        ))}
        {refText ? (
          <p className="text-white/60 mt-3" style={body("0.78rem")}>
            {refText} of the service agreement
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function FaqList({ items }: { items: FaqEntry[] }) {
  return (
    <div className="border-t border-white/10">
      {items.map((f, i) => (
        <FaqItem key={f.q} q={f.q} a={f.a} refText={f.ref} index={i} />
      ))}
    </div>
  );
}

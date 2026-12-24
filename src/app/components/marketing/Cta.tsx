import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { ASSESSMENT_LABEL, ASSESSMENT_PATH, BOOK_LABEL, BOOK_PATH } from "../../siteConfig";
import { body, buttonText } from "../funnel/ui";

/** The site's one primary action. */
export function BookButton({ onCream = false, className = "" }: { onCream?: boolean; className?: string }) {
  return (
    <Link
      to={BOOK_PATH}
      className={`group inline-flex items-center justify-center gap-3 min-h-[52px] px-7 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-14px_rgba(202,163,78,0.75)] focus-visible:outline-2 focus-visible:outline-offset-4 ${
        onCream
          ? "bg-[#0f172a] text-white hover:bg-[#1e293b] focus-visible:outline-[#7a5c26]"
          : "bg-blue-500 text-[#0f172a] hover:bg-blue-400 focus-visible:outline-blue-300"
      } ${className}`}
      style={buttonText}
    >
      {BOOK_LABEL}
      <ArrowRight size={16} className="shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
    </Link>
  );
}

/** Primary + secondary pair, with the no-call reassurance under them. */
export function CtaPair({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "flex flex-col items-center" : ""}>
      <div className={`flex flex-col sm:flex-row sm:flex-wrap gap-3 ${center ? "sm:justify-center" : ""} max-sm:w-full`}>
        <BookButton />
        <Link
          to={ASSESSMENT_PATH}
          className="inline-flex items-center justify-center min-h-[52px] px-6 border border-white/35 bg-[#0f172a]/55 text-white hover:border-blue-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
          style={buttonText}
        >
          Get a {ASSESSMENT_LABEL}
        </Link>
      </div>
      <p className="text-white/75 mt-3 mb-0" style={body("0.85rem", 1.5)}>
        Assessment: no call required. No phone number needed.
      </p>
    </div>
  );
}

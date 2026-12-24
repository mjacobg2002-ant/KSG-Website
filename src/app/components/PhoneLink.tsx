import type { ReactNode } from "react";
import { PHONE, PHONE_PLACEHOLDER } from "../siteConfig";

/** tel: link once PHONE is set in siteConfig.ts; a visible placeholder until then. */
export function PhoneLink({ className = "", prefix }: { className?: string; prefix?: ReactNode }) {
  if (!PHONE) {
    return (
      <span className={className} data-placeholder="phone">
        {prefix}
        {PHONE_PLACEHOLDER}
      </span>
    );
  }
  return (
    <a href={`tel:+1${PHONE.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`} className={className}>
      {prefix}
      {PHONE}
    </a>
  );
}

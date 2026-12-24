import type { ReactNode } from "react";
import { PHONE } from "../siteConfig";

/** tel: link once PHONE is set in siteConfig.ts; nothing until then. */
export function PhoneLink({ className = "", prefix }: { className?: string; prefix?: ReactNode }) {
  if (!PHONE) return null;
  return (
    <a href={`tel:+1${PHONE.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`} className={className}>
      {prefix}
      {PHONE}
    </a>
  );
}

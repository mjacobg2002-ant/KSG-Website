/*
 * Conversion events. Each one is pushed once to the dataLayer that the existing
 * Google Tag Manager container (GTM-PP6WFMVZ) reads; map them to GA4, Google
 * Ads or Meta with Custom Event triggers in GTM. Nothing is sent to a second
 * destination from here, so a conversion can't be counted twice.
 *
 *   book_15_minutes_click      any link to /book
 *   booking_calendar_open      the Google Calendar opened in its own tab
 *   assessment_form_submit     free written assessment delivered
 *   calculator_complete        calculator results opened
 *   phone_click                any tel: link
 */
export type ConversionEvent =
  | "book_15_minutes_click"
  | "booking_calendar_open"
  | "assessment_form_submit"
  | "calculator_complete"
  | "phone_click";

export function track(event: ConversionEvent, params: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_path: window.location.pathname, ...params });
}

/** One delegated listener for link conversions, so no CTA can be missed or wired twice. */
export function onLinkClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a) return;
  const href = a.getAttribute("href") ?? "";
  const cta_location = a.closest("[data-cta]")?.getAttribute("data-cta") ?? a.closest("section[id]")?.id ?? "page";
  if (href.startsWith("tel:")) track("phone_click", { cta_location });
  else if (href === "/book") track("book_15_minutes_click", { cta_location });
  else if (/^https:\/\/calendar\.(google\.com|app\.google)\//.test(href)) track("booking_calendar_open", { cta_location });
}

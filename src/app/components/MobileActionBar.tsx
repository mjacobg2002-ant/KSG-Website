import { useEffect } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, Phone } from "lucide-react";
import { BOOK_LABEL, BOOK_PATH, CHAT_ENABLED, PHONE } from "../siteConfig";
import { PhoneLink } from "./PhoneLink";

/** Pages with their own single action, where the bar would compete or cover it. */
export const hidesActionBar = (pathname: string) =>
  pathname === "/cart" || pathname === BOOK_PATH || pathname.startsWith("/speed-to-lead") || pathname.startsWith("/portal/");

/*
 * The LeadConnector chat bubble sits in the bottom-right corner, on top of the
 * Book button. Its widget has an open shadow root, so one style rule lifts it
 * above the bar. Only runs while CHAT_ENABLED is on.
 */
const LIFT_ID = "ks-lift-above-bar";
const LIFT_CSS = `@media (max-width: 1023.98px) {
  #lc_text-widget:not(.lc_text-widget--active), #lc_text-widget--btn:not(.active) { bottom: calc(80px + env(safe-area-inset-bottom)) !important; }
}`;

function useLiftChatBubble(active: boolean) {
  useEffect(() => {
    if (!active) return;
    let style: HTMLStyleElement | undefined;
    const lift = () => {
      const root = document.querySelector("chat-widget")?.shadowRoot;
      if (!root) return false;
      if (!root.getElementById(LIFT_ID)) {
        style = document.createElement("style");
        style.id = LIFT_ID;
        style.textContent = LIFT_CSS;
        root.appendChild(style);
      }
      return true;
    };
    // The widget loads on its own schedule; stop looking after 30 seconds.
    let tries = 0;
    const timer = window.setInterval(() => {
      if (lift() || ++tries >= 60) window.clearInterval(timer);
    }, 500);
    return () => {
      window.clearInterval(timer);
      style?.remove();
    };
  }, [active]);
}

/** Phone/tablet bar: call (once PHONE is set) and book. Layout reserves matching space under the footer. */
export function MobileActionBar() {
  const { pathname } = useLocation();
  const hidden = hidesActionBar(pathname);
  useLiftChatBubble(CHAT_ENABLED && !hidden);
  if (hidden) return null;
  return (
    <div
      data-cta="mobile-bar"
      className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0a1120]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
    >
      <div className={`grid gap-2 px-3 py-2.5 ${PHONE ? "grid-cols-[2fr_3fr]" : ""}`} style={{ fontFamily: "'Inter', 'Inter Fallback', sans-serif", fontSize: "0.9rem", fontWeight: 600 }}>
        <PhoneLink
          prefix={<><Phone size={16} aria-hidden="true" /> Call </>}
          className="inline-flex items-center justify-center gap-1.5 min-h-[48px] border border-white/25 text-white whitespace-nowrap"
        />
        <Link to={BOOK_PATH} className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-blue-500 text-[#0f172a] whitespace-nowrap">
          {BOOK_LABEL}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

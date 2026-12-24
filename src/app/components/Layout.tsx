import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MobileActionBar, hidesActionBar } from "./MobileActionBar";
import { onLinkClick } from "../track";

/**
 * Hide the LeadConnector chat bubble on the buy flow (/speed-to-lead, /cart):
 * its bubble and greeting popup cover the Add to cart / Checkout buttons on
 * phones. Those pages carry their own "Questions?" links.
 */
function HideChatOnCheckout() {
  const { pathname } = useLocation();
  useEffect(() => {
    const hide = pathname === "/cart" || pathname.startsWith("/speed-to-lead");
    document.documentElement.classList.toggle("hide-chat-widget", hide);
  }, [pathname]);
  return null;
}

/** New page: start at the top, or at the section named in the link (/#pricing). */
function ScrollToTarget() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

function TrackConversions() {
  useEffect(() => {
    document.addEventListener("click", onLinkClick, true);
    return () => document.removeEventListener("click", onLinkClick, true);
  }, []);
  return null;
}

export function Layout() {
  const { pathname } = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen bg-[#0f172a] text-white ${hidesActionBar(pathname) ? "" : "max-lg:pb-[calc(69px+env(safe-area-inset-bottom))]"}`}
        style={{ fontFamily: "'Inter', 'Inter Fallback', sans-serif" }}
      >
        <TrackConversions />
        <HideChatOnCheckout />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-500 focus:text-[#0f172a]"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="pt-20">
          <Outlet />
        </main>
        <Footer />
        <MobileActionBar />
        <ScrollToTarget />
        <Analytics />
      </div>
    </MotionConfig>
  );
}

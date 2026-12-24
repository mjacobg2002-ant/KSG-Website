import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronDown, Menu, Phone, ShoppingCart, X } from "lucide-react";
import logoWhite from "../../imports/kind-supply-digital-logo-white.svg";
import { ASSESSMENT_LABEL, ASSESSMENT_PATH, BOOK_LABEL, BOOK_PATH, OTHER_WORK, PRICING_HREF } from "../siteConfig";
import { useCart } from "./cart";
import { PhoneLink } from "./PhoneLink";

const INTER = "'Inter', 'Inter Fallback', sans-serif";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300";
const linkStyle = { fontFamily: INTER, fontSize: "0.84rem", letterSpacing: "0.04em", fontWeight: 500 } as const;

/** Shown only when something is in the cart (Speed to Lead is sold from its own page). */
function CartLink() {
  const { count } = useCart();
  if (!count) return null;
  return (
    <Link
      to="/cart"
      className={`relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-white/80 hover:text-white transition-colors ${focusRing}`}
      aria-label={`Cart, ${count} item`}
    >
      <ShoppingCart size={21} aria-hidden="true" />
      <span
        className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-500 text-[#0f172a] flex items-center justify-center"
        style={{ fontFamily: INTER, fontSize: "0.68rem", fontWeight: 700 }}
        aria-hidden="true"
      >
        {count}
      </span>
    </Link>
  );
}

export function Navbar() {
  const { pathname, key } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const workRef = useRef<HTMLDivElement>(null);
  const workButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const onOtherWork = OTHER_WORK.some((w) => w.path === pathname);

  useEffect(() => {
    setWorkOpen(false);
    setMobileOpen(false);
  }, [key]);

  // Escape closes whichever menu is open and returns focus to its button.
  useEffect(() => {
    if (!workOpen && !mobileOpen) return;
    const onDown = (e: MouseEvent) => !workRef.current?.contains(e.target as Node) && setWorkOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (workOpen ? workButton : menuButton).current?.focus();
      setWorkOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [workOpen, mobileOpen]);

  // Transparent at the very top; navy fades in once the visitor scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tone = (on: boolean) => (on ? "text-blue-200" : "text-white/75 hover:text-white");
  const top = `inline-flex items-center min-h-[44px] transition-colors duration-300 ${focusRing}`;
  const current = (path: string) => (pathname === path ? "page" : undefined);
  const mobileLink = `flex items-center min-h-[48px] transition-colors ${focusRing}`;

  return (
    <header
      data-cta="header"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        mobileOpen ? "bg-[#0f172a] border-white/10" : scrolled ? "bg-[#0f172a]/90 backdrop-blur-xl border-white/10 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.9)]" : "bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between gap-4 h-20">
          <Link to="/" className={`flex items-center shrink-0 min-h-[44px] ${focusRing}`} aria-label="Kind Supply Digital - Homepage">
            <img src={logoWhite} alt="Kind Supply Digital" width={160} height={40} className="h-10 w-auto" />
          </Link>

          <div className="hidden lg:flex items-center gap-5 xl:gap-8 whitespace-nowrap" style={linkStyle}>
            <Link to="/dental-marketing" aria-current={current("/dental-marketing")} className={`${top} ${tone(pathname === "/dental-marketing")}`}>
              Dental Marketing
            </Link>
            <div
              ref={workRef}
              className="relative"
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && e.relatedTarget && setWorkOpen(false)}
            >
              <button
                ref={workButton}
                type="button"
                aria-expanded={workOpen}
                aria-controls="other-work-menu"
                onClick={() => setWorkOpen((o) => !o)}
                className={`${top} gap-1 ${tone(onOtherWork)}`}
                style={linkStyle}
              >
                Other Work We Do
                <ChevronDown size={14} className={`transition-transform ${workOpen ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {workOpen && (
                <div id="other-work-menu" className="absolute left-0 top-full pt-2 z-50">
                  <ul className="list-none m-0 p-0 py-2 w-[310px] bg-[#0f172a] border border-white/15 shadow-2xl whitespace-normal">
                    {OTHER_WORK.map((w) => (
                      <li key={w.path}>
                        <Link to={w.path} aria-current={current(w.path)} className={`block px-5 py-3 hover:bg-white/5 focus-visible:bg-white/5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-300 ${pathname === w.path ? "bg-white/5" : ""}`}>
                          <span className="block text-white" style={{ fontSize: "0.9rem", fontWeight: 600 }}>{w.label}</span>
                          <span className="block text-white/65 mt-0.5" style={{ fontSize: "0.8rem", fontWeight: 400, letterSpacing: 0 }}>{w.desc}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <Link to="/case-studies" aria-current={current("/case-studies")} className={`${top} ${tone(pathname === "/case-studies")}`}>
              Case Studies
            </Link>
            <Link to={PRICING_HREF} className={`${top} ${tone(false)}`}>
              Pricing
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap" style={linkStyle}>
            <CartLink />
            <PhoneLink prefix={<Phone size={15} className="text-blue-300" aria-hidden="true" />} className={`${top} gap-2 text-white/85 hover:text-white`} />
            <Link to={BOOK_PATH} className={`inline-flex items-center min-h-[44px] px-5 xl:px-6 bg-blue-500 text-[#0f172a] hover:bg-blue-400 transition-colors ${focusRing}`} style={{ fontWeight: 600 }}>
              {BOOK_LABEL}
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-1">
            <CartLink />
            <Link
              to={BOOK_PATH}
              className={`inline-flex items-center min-h-[44px] px-3.5 bg-blue-500 text-[#0f172a] whitespace-nowrap ${focusRing}`}
              style={{ fontFamily: INTER, fontSize: "0.8rem", fontWeight: 600 }}
            >
              {BOOK_LABEL}
            </Link>
            <button
              ref={menuButton}
              type="button"
              className={`inline-flex items-center justify-center text-white min-h-[44px] min-w-[44px] -mr-2.5 ${focusRing}`}
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-menu" className="lg:hidden border-t border-white/10 py-4 pb-24 max-h-[calc(100dvh-5rem)] overflow-y-auto" style={{ fontFamily: INTER, fontSize: "1rem", fontWeight: 500 }}>
            <Link to="/dental-marketing" className={`${mobileLink} ${tone(pathname === "/dental-marketing")}`}>Dental Marketing</Link>
            <Link to="/case-studies" className={`${mobileLink} ${tone(pathname === "/case-studies")}`}>Case Studies</Link>
            <Link to={PRICING_HREF} className={`${mobileLink} ${tone(false)}`}>Pricing</Link>
            <Link to={ASSESSMENT_PATH} className={`${mobileLink} ${tone(pathname === ASSESSMENT_PATH)}`}>{ASSESSMENT_LABEL}</Link>
            <p className="mt-4 mb-1 text-blue-300/80 uppercase" style={{ fontSize: "0.7rem", letterSpacing: "0.2em", fontWeight: 600 }}>Other Work We Do</p>
            {OTHER_WORK.map((w) => (
              <Link key={w.path} to={w.path} className={`${mobileLink} pl-4 border-l border-white/15 ${tone(pathname === w.path)}`}>{w.label}</Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

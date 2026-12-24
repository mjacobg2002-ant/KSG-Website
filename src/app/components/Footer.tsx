import type { ReactNode } from "react";
import { Link } from "react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logoWhite from "../../imports/kind-supply-digital-logo-white.svg";
import { DENTAL_TOOLS } from "../data/dentalTools";
import { ASSESSMENT_LABEL, ASSESSMENT_PATH, BOOK_LABEL, BOOK_PATH, EMAIL, OTHER_WORK, PHONE, PRICING_HREF } from "../siteConfig";
import { PhoneLink } from "./PhoneLink";

const text = { fontFamily: "'Inter', 'Inter Fallback', sans-serif", fontSize: "0.88rem", lineHeight: 1.5 } as const;
const linkClass = "inline-flex items-center min-h-[36px] max-lg:min-h-[44px] text-white/65 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-white/85 uppercase mb-4" style={{ fontFamily: "'Inter', 'Inter Fallback', sans-serif", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.15em" }}>
        {title}
      </h2>
      <ul className="list-none m-0 p-0" style={text}>{children}</ul>
    </div>
  );
}

const Item = ({ to, children }: { to: string; children: ReactNode }) => (
  <li><Link to={to} className={linkClass}>{children}</Link></li>
);

export function Footer() {
  return (
    <footer className="bg-[#0a1120] border-t border-white/10" data-cta="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1fr] gap-x-8 gap-y-12">
          <div>
            <Link to="/" aria-label="Kind Supply Digital - Homepage" className="inline-block mb-5">
              <img src={logoWhite} alt="Kind Supply Digital" width={144} height={36} loading="lazy" className="h-9 w-auto" />
            </Link>
            <p className="text-white/65 max-w-xs mb-5" style={{ ...text, lineHeight: 1.7 }}>
              Websites, local SEO, and Google Ads management that help independent dental practices book more patients.
            </p>
            <ul className="list-none m-0 p-0" style={text}>
              {PHONE && (
                <li>
                  <PhoneLink prefix={<Phone size={14} className="shrink-0" aria-hidden="true" />} className={`${linkClass} gap-2.5`} />
                </li>
              )}
              <li>
                <a href={`mailto:${EMAIL}`} className={`${linkClass} gap-2.5 [overflow-wrap:anywhere]`}>
                  <Mail size={14} className="shrink-0" aria-hidden="true" />
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-h-[36px] text-white/65">
                <MapPin size={14} className="shrink-0" aria-hidden="true" />
                Serving practices across the United States
              </li>
            </ul>
            <Link to={BOOK_PATH} className="mt-5 inline-flex items-center min-h-[48px] px-6 bg-blue-500 text-[#0f172a] hover:bg-blue-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300" style={{ ...text, fontWeight: 600 }}>
              {BOOK_LABEL}
            </Link>
          </div>

          <Column title="Dental">
            <Item to="/dental-marketing">Dental Marketing</Item>
            <Item to={PRICING_HREF}>Pricing</Item>
            <Item to="/case-studies">Case Studies</Item>
            <li><a href="/westpark-case-study" className={linkClass}>Westpark Case Study</a></li>
            <Item to={ASSESSMENT_PATH}>{ASSESSMENT_LABEL}</Item>
          </Column>

          <Column title="Free Dental Tools">
            {DENTAL_TOOLS.map((t) => <Item key={t.path} to={t.path}>{t.label}</Item>)}
          </Column>

          <div className="space-y-10">
            <Column title="Other Work We Do">
              {OTHER_WORK.map((w) => <Item key={w.path} to={w.path}>{w.label}</Item>)}
              <Item to="/speed-to-lead">Speed to Lead System</Item>
              <Item to="/services">All Services</Item>
            </Column>
            <Column title="Company">
              <Item to="/about">About</Item>
              <Item to="/process">Process</Item>
              <Item to="/insights">Insights</Item>
              <Item to="/contact">Contact</Item>
            </Column>
          </div>
        </div>

        <div className="mt-14 pt-7 border-t border-white/10 flex flex-col md:flex-row justify-between md:items-center gap-3 text-white/60" style={{ ...text, fontSize: "0.82rem" }}>
          <p className="m-0" suppressHydrationWarning>&copy; {new Date().getFullYear()} Kind Supply Digital. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className={linkClass}>Privacy Policy</Link>
            <Link to="/terms" className={linkClass}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

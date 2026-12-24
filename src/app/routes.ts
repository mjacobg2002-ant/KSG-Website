import type { RouteRecord } from "vite-react-ssg";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";

/*
 * Plain route records consumed by vite-react-ssg (which builds the router
 * internally for both static generation and client rendering).
 *
 * Only the homepage ships in the main bundle. Every other page is its own
 * chunk, loaded when it is visited, so a homepage visitor doesn't download the
 * calculator, audit or checkout code. URLs that moved are 301s in vercel.json.
 */
const page =
  <K extends string>(load: () => Promise<Record<K, React.ComponentType>>, name: K) =>
  async () => ({ Component: (await load())[name] });

export const routes: RouteRecord[] = [
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "dental-marketing", lazy: page(() => import("./pages/DentalMarketingPage"), "DentalMarketingPage") },
      { path: "home-services", lazy: page(() => import("./pages/NichePage"), "HomeServicesPage") },
      { path: "behavioral-health", lazy: page(() => import("./pages/NichePage"), "BehavioralHealthPage") },
      { path: "law-firms", lazy: page(() => import("./pages/NichePage"), "LawFirmsPage") },
      { path: "case-studies", lazy: page(() => import("./pages/CaseStudiesPage"), "CaseStudiesPage") },
      { path: "calculator", lazy: page(() => import("./pages/DentalRoiPage"), "DentalRoiPage") },
      { path: "free-assessment", lazy: page(() => import("./pages/FreeAssessmentPage"), "FreeAssessmentPage") },
      { path: "book", lazy: page(() => import("./pages/BookPage"), "BookPage") },
      { path: "about", lazy: page(() => import("./pages/AboutPage"), "AboutPage") },
      { path: "services", lazy: page(() => import("./pages/ServicesPage"), "ServicesPage") },
      { path: "audit", lazy: page(() => import("./pages/AuditPage"), "AuditPage") },
      { path: "demo-call", lazy: page(() => import("./pages/DemoCallPage"), "DemoCallPage") },
      { path: "map-gap", lazy: page(() => import("./pages/MapGapPage"), "MapGapPage") },
      { path: "start", lazy: page(() => import("./pages/StartPage"), "StartPage") },
      { path: "speed-to-lead", lazy: page(() => import("./pages/SpeedToLeadPage"), "SpeedToLeadPage") },
      { path: "speed-to-lead/welcome", lazy: page(() => import("./pages/SpeedToLeadWelcomePage"), "SpeedToLeadWelcomePage") },
      { path: "cart", lazy: page(() => import("./pages/CartPage"), "CartPage") },
      { path: "portal/:slug", lazy: page(() => import("./pages/PortalPage"), "PortalPage") },
      { path: "process", lazy: page(() => import("./pages/ProcessPage"), "ProcessPage") },
      { path: "insights", lazy: page(() => import("./pages/InsightsPage"), "InsightsPage") },
      { path: "insights/:slug", lazy: page(() => import("./pages/InsightArticlePage"), "InsightArticlePage") },
      { path: "contact", lazy: page(() => import("./pages/ContactPage"), "ContactPage") },
      { path: "privacy-policy", lazy: page(() => import("./pages/PrivacyPolicyPage"), "PrivacyPolicyPage") },
      { path: "terms", lazy: page(() => import("./pages/TermsPage"), "TermsPage") },
      { path: "*", lazy: page(() => import("./pages/NotFoundPage"), "NotFoundPage") },
    ],
  },
];

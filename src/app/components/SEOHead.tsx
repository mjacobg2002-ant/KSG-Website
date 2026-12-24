import { Head } from "vite-react-ssg";
import { EMAIL, PHONE } from "../siteConfig";
import interFont from "../assets/fonts/inter-latin.woff2?url";
import playfairFont from "../assets/fonts/playfair-display-latin.woff2?url";

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogType?: string;
  /** Name of a 1200x630 card in public/og/ (without .png). */
  ogImage?: string;
  ogImageAlt?: string;
  /** Extra page-specific JSON-LD (Article, Service, FAQ, Breadcrumb, …). */
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

// Canonical host. The site is served on the www subdomain (the apex 301s to
// www), so every canonical / OG / schema URL must use www to stay consistent.
export const SITE = "https://www.kindsupplydigital.com";

// Organization schema, on every page. WebSite schema goes on the homepage only.
const ORG_ID = `${SITE}/#organization`;
const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Kind Supply Digital",
  description:
    "Dental marketing agency for independent practices across the United States: custom websites, local SEO, and Google Ads management. Also serves home services, behavioral health, and law firms.",
  url: `${SITE}/`,
  logo: `${SITE}/og/logo.png`,
  image: `${SITE}/og/home.png`,
  email: EMAIL,
  ...(PHONE ? { telephone: PHONE } : {}),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: EMAIL,
    // Added automatically once PHONE is set in siteConfig.ts.
    ...(PHONE ? { telephone: PHONE } : {}),
    areaServed: "US",
    availableLanguage: "English",
  },
  priceRange: "$$",
  areaServed: { "@type": "Country", name: "United States" },
  address: { "@type": "PostalAddress", addressCountry: "US" },
  knowsAbout: ["Dental practice marketing", "Dental website design", "Local SEO", "Google Business Profile", "Google Ads management", "Missed-call text-back"],
};

export const webSiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: "Kind Supply Digital",
  url: `${SITE}/`,
  publisher: { "@id": ORG_ID },
};

export function SEOHead({
  title,
  description,
  keywords,
  canonical,
  ogType = "website",
  ogImage = "home",
  ogImageAlt = "Kind Supply Digital: dental websites, local SEO, and Google Ads management",
  structuredData,
  noIndex = false,
}: SEOHeadProps) {
  const canonicalUrl = canonical;
  const ogUrl = `${SITE}/og/${ogImage}.png`;
  const robots = noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const pageSchemas = structuredData
    ? (Array.isArray(structuredData) ? structuredData : [structuredData]).map(
        (s) => ({ "@context": "https://schema.org", ...s })
      )
    : [];

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <meta name="robots" content={robots} />
      <meta name="author" content="Kind Supply Digital" />
      <meta name="publisher" content="Kind Supply Digital" />

      {/* Geo targeting */}
      <meta name="geo.region" content="US" />
      <meta name="geo.placename" content="United States" />

      {/* No canonical on pages that pass none (404), so they never claim to be the homepage. */}
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}

      <link rel="preload" as="font" type="font/woff2" href={playfairFont} crossOrigin="anonymous" />
      <link rel="preload" as="font" type="font/woff2" href={interFont} crossOrigin="anonymous" />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Kind Supply Digital" />
      <meta property="og:locale" content="en_US" />
      {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}
      <meta property="og:image" content={ogUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:alt" content={ogImageAlt} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogUrl} />
      <meta name="twitter:image:alt" content={ogImageAlt} />

      {/* Structured data */}
      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      {pageSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Head>
  );
}

/** Home > … > this page. */
export const breadcrumbSchema = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: ([["Home", "/"], ...trail] as [string, string][]).map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE}${path}`,
  })),
});

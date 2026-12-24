import { SITE } from "../SEOHead";
import { INTRO, PACKAGE } from "./dentalConfig";

const offer = (name: string, monthly: number, months: number, url: string, description: string) => ({
  "@type": "Offer",
  name,
  url,
  priceCurrency: "USD",
  price: monthly.toFixed(2),
  priceSpecification: {
    "@type": "UnitPriceSpecification",
    price: monthly.toFixed(2),
    priceCurrency: "USD",
    unitText: "month",
    billingDuration: { "@type": "QuantitativeValue", value: months, unitCode: "MON" },
  },
  description,
});

/** Service schema carrying both published dental offers. */
export const dentalServiceSchema = (pageUrl: string) => {
  const pricing = pageUrl === `${SITE}/` ? `${SITE}/#pricing` : `${pageUrl}#package`;
  return {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: "Dental Marketing for Independent Practices",
    serviceType: "Dental practice marketing",
    description: "Custom dental website, local SEO, and Google Ads management for independent dental practices.",
    provider: { "@id": `${SITE}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: "Independent dental practices" },
    offers: [
      offer(INTRO.name, INTRO.monthly, INTRO.months, pricing, `Three-month program for the first ${INTRO.spots} practices: new website, SEO management, and Google Ads management. Ad spend is paid directly to Google and is not included.`),
      offer(PACKAGE.name, PACKAGE.monthly, PACKAGE.months, pricing, "Six-month agreement for one practice location. Google ad spend is paid directly to Google and is not included."),
    ],
  };
};

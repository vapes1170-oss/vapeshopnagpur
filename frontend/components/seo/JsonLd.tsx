import type { FAQPage, Graph, LocalBusiness, WebPage, WebSite } from "schema-dts";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";
import { FAQ_ITEMS, NAGPUR_ZONES } from "@/data/catalog";

export function JsonLd() {
  const siteUrl = getProductionSiteUrl();
  const baseId = siteUrl ?? undefined;

  const localBusiness: LocalBusiness = {
    "@type": "Store",
    ...(baseId ? { "@id": `${baseId}/#organization`, url: siteUrl! } : {}),
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.description,
    telephone: "+91-62653-21741",
    logo: baseId ? `${baseId}/logo.jpg` : "/logo.jpg",
    image: baseId ? `${baseId}/opengraph-image` : "/opengraph-image",
    areaServed: NAGPUR_ZONES.map((zone) => ({
      "@type": "Place",
      name: `${zone.name}, ${SITE_CONFIG.city}, ${SITE_CONFIG.region}`,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.city,
      addressRegion: SITE_CONFIG.region,
      addressCountry: SITE_CONFIG.country,
    },
  };

  const website: WebSite = {
    "@type": "WebSite",
    ...(baseId ? { "@id": `${baseId}/#website`, url: siteUrl! } : {}),
    name: SITE_CONFIG.brandName,
    inLanguage: SITE_CONFIG.language,
    ...(baseId ? { publisher: { "@id": `${baseId}/#organization` } } : {}),
  };

  const webpage: WebPage = {
    "@type": "WebPage",
    ...(baseId ? { "@id": `${baseId}/#webpage`, url: siteUrl! } : {}),
    name: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    inLanguage: SITE_CONFIG.language,
    ...(baseId ? { isPartOf: { "@id": `${baseId}/#website` } } : {}),
  };

  const faqPage: FAQPage = {
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [localBusiness, website, webpage, faqPage],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

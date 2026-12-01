import type { MetadataRoute } from "next";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getProductionSiteUrl();

  if (SITE_CONFIG.isStaging) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteUrl ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}

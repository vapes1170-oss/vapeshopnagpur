import type { MetadataRoute } from "next";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";
import { CATALOG_ITEMS } from "@/data/catalog";
import { BLOG_POSTS } from "@/data/blog";
import { NAGPUR_HUBS } from "@/data/locations";
import { CATEGORY_INFOS, getAllBrands } from "@/data/brands";

export default function sitemap(): MetadataRoute.Sitemap {
  if (SITE_CONFIG.isStaging) {
    return [];
  }

  const siteUrl = getProductionSiteUrl();
  if (!siteUrl) {
    return [];
  }

  const productEntries: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${siteUrl}/products/${item.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const locationEntries: MetadataRoute.Sitemap = NAGPUR_HUBS.map((hub) => ({
    url: `${siteUrl}/locations/${hub.id}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const brandEntries: MetadataRoute.Sitemap = getAllBrands().map((brand) => ({
    url: `${siteUrl}/brands/${brand.slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORY_INFOS.map((cat) => ({
    url: `${siteUrl}/categories/${cat.slug}`,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/locations`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/brands`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...locationEntries,
    ...categoryEntries,
    ...brandEntries,
    ...productEntries,
    ...blogEntries,
  ];
}

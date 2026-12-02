#!/usr/bin/env node
/**
 * Full Internal Link & Sitemap Crawler
 * Usage: node scripts/check-links.mjs --url http://localhost:3005
 */

import * as cheerio from "cheerio";

function getBaseUrl(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--url" && argv[i + 1]) return argv[i + 1].replace(/\/+$/, "");
    if (argv[i].startsWith("--url=")) return argv[i].slice("--url=".length).replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}

async function main() {
  const baseUrl = getBaseUrl(process.argv.slice(2));
  console.log(`\nCrawling all sitemap pages & internal links at: ${baseUrl}\n`);

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  if (sitemapRes.status !== 200) {
    console.error(`[FAIL] /sitemap.xml returned HTTP ${sitemapRes.status}`);
    process.exit(1);
  }
  const sitemapXml = await sitemapRes.text();
  const $xml = cheerio.load(sitemapXml, { xmlMode: true });
  const locs = $xml("url > loc")
    .map((_, el) => $xml(el).text().trim())
    .get();

  console.log(`Found ${locs.length} URLs in /sitemap.xml.`);

  const pathsToCheck = new Set(
    locs.map((loc) => {
      const u = new URL(loc);
      return u.pathname || "/";
    })
  );

  const discoveredLinks = new Set();
  const brokenPages = [];
  const brokenAssets = [];
  const checkedAssets = new Set();

  // Crawl every sitemap route
  for (const path of pathsToCheck) {
    const res = await fetch(`${baseUrl}${path}`, { redirect: "manual" });
    if (res.status !== 200) {
      brokenPages.push({ path, status: res.status });
      continue;
    }
    const html = await res.text();
    const $ = cheerio.load(html);

    $("a[href]").each((_, el) => {
      const href = $(el).attr("href")?.trim();
      if (!href || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("#")) {
        return;
      }
      const cleanPath = href.split("#")[0].split("?")[0] || "/";
      if (cleanPath.startsWith("/")) {
        discoveredLinks.add(cleanPath);
      }
    });

    const imgElements = $("img").toArray();
    for (const el of imgElements) {
      const src = $(el).attr("src")?.trim();
      if (!src || src.startsWith("data:") || checkedAssets.has(src)) continue;
      checkedAssets.add(src);
      const assetUrl = src.startsWith("http") ? src : `${baseUrl}${src}`;
      const assetRes = await fetch(assetUrl, { redirect: "manual" });
      if (assetRes.status !== 200) {
        brokenAssets.push({ src, status: assetRes.status, page: path });
      }
    }
  }

  // Verify any discovered internal links not in sitemap
  for (const linkPath of discoveredLinks) {
    if (pathsToCheck.has(linkPath)) continue;
    const res = await fetch(`${baseUrl}${linkPath}`, { redirect: "manual" });
    if (res.status !== 200) {
      brokenPages.push({ path: linkPath, status: res.status });
    }
  }

  console.log(`Checked ${pathsToCheck.size} sitemap pages.`);
  console.log(`Checked ${discoveredLinks.size} unique internal links.`);
  console.log(`Checked ${checkedAssets.size} unique image assets.`);
  console.log(`Broken pages/links: ${brokenPages.length}`);
  console.log(`Broken image assets: ${brokenAssets.length}`);

  if (brokenPages.length > 0) {
    console.error("\nBroken pages/links:", brokenPages);
  }
  if (brokenAssets.length > 0) {
    console.error("\nBroken assets:", brokenAssets);
  }

  if (brokenPages.length > 0 || brokenAssets.length > 0) {
    process.exit(1);
  }

  console.log("\n[PASS] All sitemap pages, internal links, and image assets returned HTTP 200!\n");
}

main();

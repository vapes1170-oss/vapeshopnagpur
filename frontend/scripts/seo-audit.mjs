#!/usr/bin/env node
/**
 * Automated SEO & HTML Audit Script
 * Usage: node scripts/seo-audit.mjs --url http://localhost:3000 [--strict-prod]
 */

import * as cheerio from "cheerio";

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  let strictProd = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--url=")) {
      url = arg.slice("--url=".length);
    } else if (arg === "--strict-prod") {
      strictProd = true;
    }
  }

  return { url: url.replace(/\/+$/, ""), strictProd };
}

async function fetchWithTimeout(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, redirect: "manual" });
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const { url: baseUrl, strictProd } = parseArgs(process.argv.slice(2));
  const configuredProdUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";

  let passes = 0;
  let warns = 0;
  let fails = 0;

  const pass = (msg) => {
    passes += 1;
    console.log(`[PASS] ${msg}`);
  };
  const warn = (msg) => {
    warns += 1;
    console.warn(`[WARN] ${msg}`);
  };
  const fail = (msg) => {
    fails += 1;
    console.error(`[FAIL] ${msg}`);
  };

  console.log(`\nRunning SEO audit against: ${baseUrl}`);
  if (strictProd) {
    console.log("Mode: STRICT PRODUCTION CHECK\n");
  } else {
    console.log("Mode: LOCAL / PRE-LAUNCH CHECK\n");
  }

  // 1. Homepage HTTP & Content-Type
  let html = "";
  try {
    const res = await fetchWithTimeout(`${baseUrl}/`);
    if (res.status === 200) {
      pass(`Homepage returned HTTP 200`);
    } else {
      fail(`Homepage returned HTTP ${res.status} (expected 200)`);
    }

    const ct = res.headers.get("content-type") || "";
    if (ct.includes("text/html")) {
      pass(`Homepage Content-Type is HTML (${ct})`);
    } else {
      fail(`Unexpected Content-Type: ${ct}`);
    }

    const xRobots = res.headers.get("x-robots-tag") || "";
    if (xRobots.toLowerCase().includes("noindex")) {
      fail(`X-Robots-Tag header contains noindex: ${xRobots}`);
    } else {
      pass(`No X-Robots-Tag noindex header detected`);
    }

    html = await res.text();
  } catch (err) {
    fail(`Failed to fetch homepage: ${err.message}`);
    process.exit(1);
  }

  const $ = cheerio.load(html);

  // 2. Title & Meta Description
  const title = $("title").first().text().trim();
  if (title.length >= 20) {
    pass(`Title present (${title.length} chars): "${title}"`);
  } else {
    fail(`Title missing or too short (${title.length} chars)`);
  }

  const description = $('meta[name="description"]').attr("content")?.trim() || "";
  if (description.length >= 70) {
    pass(`Meta description present (${description.length} chars)`);
  } else {
    fail(`Meta description missing or too short (${description.length} chars)`);
  }

  const metaRobots = $('meta[name="robots"]').attr("content")?.toLowerCase() || "";
  if (metaRobots.includes("noindex")) {
    fail(`Meta robots contains noindex: "${metaRobots}"`);
  } else {
    pass(`Meta robots permits indexing (${metaRobots || "default"})`);
  }

  // 3. Canonical & Production Domain
  const canonicals = $('link[rel="canonical"]');
  if (canonicals.length > 1) {
    fail(`Multiple canonical tags found (${canonicals.length})`);
  } else if (canonicals.length === 1) {
    const href = canonicals.attr("href") || "";
    if (
      href.includes("localhost") ||
      href.includes("127.0.0.1") ||
      href.includes("example.com")
    ) {
      fail(`Canonical contains placeholder/local URL: ${href}`);
    } else if (configuredProdUrl && !href.startsWith(configuredProdUrl)) {
      fail(`Canonical (${href}) does not match NEXT_PUBLIC_SITE_URL (${configuredProdUrl})`);
    } else {
      pass(`Canonical URL valid: ${href}`);
    }
  } else {
    if (strictProd || configuredProdUrl) {
      fail(`Missing <link rel="canonical"> in production mode`);
    } else {
      warn(
        `No <link rel="canonical"> emitted because NEXT_PUBLIC_SITE_URL is not configured yet (launch blocker)`
      );
    }
  }

  // 4. Headings & Visible Content
  const h1s = $("h1");
  if (h1s.length === 1) {
    pass(`Single primary <h1> found: "${h1s.first().text().trim()}"`);
  } else {
    fail(`Expected 1 <h1>, found ${h1s.length}`);
  }

  // Clone body and remove scripts/styles/hidden elements for visible word check
  const $body = $("body").clone();
  $body.find("script, style, noscript, [hidden]").remove();
  const visibleWords = $body.text().replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (visibleWords.length >= 150) {
    pass(`Initial HTML contains ${visibleWords.length} visible words`);
  } else {
    fail(`Initial HTML has insufficient visible text (${visibleWords.length} words)`);
  }

  // 5. Duplicate IDs
  const seenIds = new Set();
  const dupIds = new Set();
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (id) {
      if (seenIds.has(id)) dupIds.add(id);
      seenIds.add(id);
    }
  });
  if (dupIds.size === 0) {
    pass(`No duplicate element IDs found (${seenIds.size} unique IDs)`);
  } else {
    fail(`Duplicate IDs found: ${Array.from(dupIds).join(", ")}`);
  }

  // 6. Image alt attributes
  const images = $("img");
  let missingAlt = 0;
  images.each((_, el) => {
    if ($(el).attr("alt") === undefined) {
      missingAlt += 1;
    }
  });
  if (missingAlt === 0) {
    pass(`All <img> elements (${images.length}) have alt attributes`);
  } else {
    fail(`${missingAlt} <img> elements are missing alt attributes`);
  }

  // 7. JSON-LD Parsing
  const jsonLdScripts = $('script[type="application/ld+json"]');
  if (jsonLdScripts.length === 0) {
    fail("No JSON-LD structured data scripts found");
  } else {
    let validJsonLd = 0;
    jsonLdScripts.each((idx, el) => {
      try {
        const parsed = JSON.parse($(el).html() || "");
        if (parsed && (parsed["@context"] || parsed["@graph"])) {
          validJsonLd += 1;
        } else {
          fail(`JSON-LD script #${idx + 1} missing @context or @graph`);
        }
      } catch (e) {
        fail(`JSON-LD script #${idx + 1} has invalid JSON: ${e.message}`);
      }
    });
    if (validJsonLd === jsonLdScripts.length) {
      pass(`Parsed ${validJsonLd} JSON-LD script(s) cleanly`);
    }
  }

  // 8. robots.txt & sitemap.xml
  try {
    const robotsRes = await fetchWithTimeout(`${baseUrl}/robots.txt`);
    if (robotsRes.status === 200) {
      const robotsText = await robotsRes.text();
      if (robotsText.toLowerCase().includes("user-agent:")) {
        pass(`/robots.txt returned 200 and contains User-agent rules`);
      } else {
        fail(`/robots.txt missing User-agent directive`);
      }
    } else {
      fail(`/robots.txt returned HTTP ${robotsRes.status}`);
    }
  } catch (e) {
    fail(`Failed to fetch /robots.txt: ${e.message}`);
  }

  try {
    const sitemapRes = await fetchWithTimeout(`${baseUrl}/sitemap.xml`);
    if (sitemapRes.status === 200) {
      const sitemapText = await sitemapRes.text();
      if (sitemapText.includes("<urlset")) {
        if (
          sitemapText.includes("localhost") ||
          sitemapText.includes("example.com")
        ) {
          fail(`/sitemap.xml contains localhost or example.com`);
        } else if (!configuredProdUrl && !sitemapText.includes("<loc>")) {
          if (strictProd) {
            fail(`/sitemap.xml has no <loc> entries in strict production mode`);
          } else {
            warn(
              `/sitemap.xml returned 200 with 0 URLs because NEXT_PUBLIC_SITE_URL is unset (launch blocker)`
            );
          }
        } else {
          pass(`/sitemap.xml returned 200 and valid <urlset>`);
        }
      } else {
        fail(`/sitemap.xml missing <urlset>`);
      }
    } else {
      fail(`/sitemap.xml returned HTTP ${sitemapRes.status}`);
    }
  } catch (e) {
    fail(`Failed to fetch /sitemap.xml: ${e.message}`);
  }

  // 9. Key metadata assets (icon from <link rel="icon"> + /opengraph-image)
  const iconHref = $('link[rel="icon"]').first().attr("href") || "/icon";
  const resolvedIconPath = iconHref.startsWith("http")
    ? new URL(iconHref).pathname
    : iconHref.split("?")[0];
  for (const assetPath of [resolvedIconPath, "/opengraph-image"]) {
    try {
      const assetRes = await fetchWithTimeout(`${baseUrl}${assetPath}`);
      if (assetRes.status === 200) {
        pass(`Asset ${assetPath} returned HTTP 200`);
      } else {
        fail(`Asset ${assetPath} returned HTTP ${assetRes.status}`);
      }
    } catch (e) {
      fail(`Failed to fetch ${assetPath}: ${e.message}`);
    }
  }

  // 10. 404 check
  try {
    const notFoundRes = await fetchWithTimeout(`${baseUrl}/nonexistent-seo-probe-404`);
    if (notFoundRes.status === 404) {
      pass(`Nonexistent route returned HTTP 404`);
    } else {
      fail(`Nonexistent route returned HTTP ${notFoundRes.status} (expected 404)`);
    }
  } catch (e) {
    fail(`404 probe failed: ${e.message}`);
  }

  console.log(`\nSummary: ${passes} passed, ${warns} warnings, ${fails} failed.\n`);
  if (fails > 0) {
    process.exit(1);
  }
}

main();

import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { BlogList } from "@/components/sections/BlogList";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";

const siteUrl = getProductionSiteUrl();

export const metadata: Metadata = {
  title: `Vape Blog — Buying Guides & Nagpur Delivery | ${SITE_CONFIG.brandName}`,
  description:
    "20 expert buying guides, device reviews, e-liquid comparisons, and Nagpur express delivery tips from Vape Shop Nagpur.",
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/blog",
        },
      }
    : {}),
};

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">Blog</span>
          </nav>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl">
            Vape <span className="text-[#B800B8]">Blog</span>
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Buying guides, brand comparisons and {SITE_CONFIG.city} delivery
            advice.
          </p>

          <BlogList />
        </div>
      </main>

      <Footer />
    </div>
  );
}

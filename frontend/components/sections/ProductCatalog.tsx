"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search, ShieldCheck } from "lucide-react";
import {
  CATALOG_ITEMS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/catalog";
import { getWhatsAppOrderUrl, SITE_CONFIG } from "@/config/seo";

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      All: CATALOG_ITEMS.length,
      "Disposable Vapes": 0,
      "Pod Systems & Kits": 0,
      "IQOS Heated Tobacco": 0,
      "E-Liquids & Coils": 0,
    };
    for (const item of CATALOG_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.flavorNote.toLowerCase().includes(q) ||
        item.specLabel.toLowerCase().includes(q) ||
        item.priceFormatted.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="products" className="bg-[#F7F2E7] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B800B8]">
              <span
                className="h-2 w-2 rounded-full bg-[#FD08FC]"
                aria-hidden="true"
              />
              VERIFIED 100% AUTHENTIC CATALOG
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0F2135] sm:text-3xl">
              Trending Devices &amp; Flavors
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Showing {filteredItems.length} verified products with same-day{" "}
              {SITE_CONFIG.city} dispatch (30-60 Mins Delivery)
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <label htmlFor="catalog-search" className="sr-only">
              Search brand, device, or price
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand, device, flavor..."
              className="w-full rounded-lg border border-[#EAE2D3] bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#FD08FC] focus:outline-none focus:ring-1 focus:ring-[#FD08FC]"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mt-6 flex flex-wrap gap-2"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "border-[#FD08FC] bg-[#FD08FC] text-slate-950 shadow-sm"
                    : "border-[#EAE2D3] bg-white text-slate-700 hover:border-[#FD08FC]/60"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-slate-950/15 text-slate-950"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#EAE2D3] bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No devices matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs font-bold text-[#B800B8] underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE2D3] bg-white p-2 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#FD08FC] hover:shadow-[0_10px_24px_-8px_rgba(253,8,252,0.28)] sm:p-2.5"
              >
                <div>
                  {/* Compact 4:3 Image with Overlaid Badges */}
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FDFBF5]"
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-center transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F2135] to-[#1E3A5F] p-3 text-center text-white">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#FD08FC]">
                          {item.brand}
                        </span>
                        <span className="mt-1 text-xs font-extrabold leading-tight line-clamp-2 sm:text-sm">
                          {item.name}
                        </span>
                      </div>
                    )}

                    {/* Top-Left Highlight Pill */}
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#FD08FC] px-2 py-0.5 text-[9px] font-extrabold text-slate-950 shadow-xs sm:text-[10px]">
                      <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                      <span className="truncate">{item.highlightTag}</span>
                    </span>

                    {/* Top-Right Brand Pill */}
                    <span className="absolute right-2 top-2 rounded-md bg-[#0F2135]/80 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase backdrop-blur-xs sm:text-[10px]">
                      {item.brand}
                    </span>
                  </Link>

                  {/* Compact Details */}
                  <div className="px-1 pt-2.5">
                    <p className="text-[10px] font-semibold text-[#B800B8] line-clamp-1">
                      {item.specLabel}
                    </p>
                    <h3 className="mt-0.5 text-xs font-bold leading-snug text-[#0F2135] line-clamp-2 sm:text-[13px]">
                      <Link
                        href={`/products/${item.slug}`}
                        className="transition hover:text-[#B800B8]"
                      >
                        {item.name}
                      </Link>
                    </h3>
                  </div>
                </div>

                {/* Compact Price + Action Row */}
                <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-slate-100 px-1 pt-2">
                  <div className="flex flex-col leading-none">
                    <span className="text-sm font-extrabold text-[#0F2135] sm:text-base">
                      {item.priceFormatted}
                    </span>
                    {item.mrpFormatted && (
                      <span className="mt-0.5 text-[10px] text-slate-400 line-through">
                        {item.mrpFormatted}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1">
                    <Link
                      href={`/products/${item.slug}`}
                      aria-label={`View details for ${item.name}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#EAE2D3] bg-[#FDFBF5] text-[#0F2135] transition hover:border-[#FD08FC] hover:bg-[#FD08FC]/10 sm:h-8 sm:w-8"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={getWhatsAppOrderUrl(
                        `${item.name} (${item.priceFormatted})`
                      )}
                      data-whatsapp-link=""
                      data-whatsapp-text={`Hi Vape Shop Nagpur, I want to order: ${item.name} (${item.priceFormatted})`}
                      target={SITE_CONFIG.whatsappNumber ? "_blank" : undefined}
                      rel={
                        SITE_CONFIG.whatsappNumber
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#0F2135] px-2.5 text-[11px] font-bold text-white transition hover:bg-[#FD08FC] hover:text-slate-950 sm:h-8 sm:px-3"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

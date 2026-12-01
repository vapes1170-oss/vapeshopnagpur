import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { getAllBrands, getProductsByBrandName } from "@/data/brands";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";

const siteUrl = getProductionSiteUrl();

export const metadata: Metadata = {
  title: `Authentic Vape Brands in Nagpur | ${SITE_CONFIG.brandName}`,
  description:
    "Browse 100% genuine vape brands available at Vape Shop Nagpur: Elfbar, iGET, IQOS ILUMA, Uwell Caliburn, Vaporesso, VOOPOO, Geek Bar, Lost Mary, and more.",
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/brands",
        },
      }
    : {}),
};

export default function BrandsPage() {
  const brands = getAllBrands();

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">Brands</span>
          </nav>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl">
            Authentic Vape <span className="text-[#B800B8]">Brands</span> in
            Nagpur
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Every brand we carry is sourced from authorized channels with
            scannable manufacturer QR verification and 30–60 minute Nagpur
            delivery.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((brand) => {
              const count = getProductsByBrandName(brand.name).length;
              return (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-2xs transition hover:border-[#FD08FC] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-lg font-extrabold text-[#0F2135] group-hover:text-[#B800B8]">
                        {brand.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FD08FC]/10 px-2.5 py-0.5 text-xs font-bold text-[#A800A8]">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        {count} Products
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#B800B8]">
                      {brand.tagline}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {brand.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F2135] group-hover:text-[#B800B8]">
                    <span>Explore {brand.name} Devices</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

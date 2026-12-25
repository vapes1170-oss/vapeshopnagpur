import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, CollectionPage, Graph } from "schema-dts";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import {
  getAllBrands,
  getBrandBySlug,
  getProductsByBrandName,
} from "@/data/brands";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

interface BrandPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBrands().map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: BrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return { title: `Brand Not Found | ${SITE_CONFIG.brandName}` };
  }

  const siteUrl = getProductionSiteUrl();

  return {
    title: `${brand.name} Vapes & Kits in Nagpur | ${SITE_CONFIG.brandName}`,
    description: brand.description,
    ...(siteUrl
      ? {
          alternates: {
            canonical: `/brands/${brand.slug}`,
          },
        }
      : {}),
  };
}

export default async function BrandDetailPage({ params }: BrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const products = getProductsByBrandName(brand.name);
  const siteUrl = getProductionSiteUrl();

  const collectionSchema: CollectionPage = {
    "@type": "CollectionPage",
    name: `${brand.name} — ${SITE_CONFIG.brandName}`,
    description: brand.description,
    ...(siteUrl ? { url: `${siteUrl}/brands/${brand.slug}` } : {}),
  };

  const breadcrumbSchema: BreadcrumbList = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        ...(siteUrl ? { item: `${siteUrl}/` } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Brands",
        ...(siteUrl ? { item: `${siteUrl}/brands` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: brand.name,
        ...(siteUrl ? { item: `${siteUrl}/brands/${brand.slug}` } : {}),
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [collectionSchema, breadcrumbSchema],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
        }}
      />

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
            <Link href="/brands" className="font-medium hover:text-[#B800B8]">
              Brands
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">{brand.name}</span>
          </nav>

          <div className="rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-xs sm:p-8">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FD08FC] px-3 py-1 text-xs font-bold text-slate-950">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              100% Authentic {brand.name}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#0F2135] sm:text-4xl">
              {brand.name} in Nagpur —{" "}
              <span className="text-[#B800B8]">{brand.tagline}</span>
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {brand.description} {brand.verificationNote}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {products.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE2D3] bg-white p-2.5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#FD08FC]"
              >
                <div>
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FDFBF5]"
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-center transition duration-300 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[#FD08FC] px-2 py-0.5 text-[9px] font-extrabold text-slate-950">
                      {item.highlightTag}
                    </span>
                  </Link>
                  <div className="px-1 pt-2.5">
                    <p className="text-[10px] font-semibold text-[#B800B8] line-clamp-1">
                      {item.specLabel}
                    </p>
                    <h2 className="mt-0.5 text-xs font-bold text-[#0F2135] line-clamp-2 sm:text-sm">
                      <Link href={`/products/${item.slug}`}>{item.name}</Link>
                    </h2>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-slate-100 px-1 pt-2">
                  <div className="flex flex-col leading-none">
                    <span className="text-sm font-extrabold text-[#0F2135]">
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
                      aria-label={`Details for ${item.name}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#EAE2D3] bg-[#FDFBF5] text-[#0F2135] hover:border-[#FD08FC]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={getWhatsAppOrderUrl(
                        `${item.name} (${item.priceFormatted})`
                      )}
                      data-whatsapp-link=""
                      data-whatsapp-text={`Hi Vape Shop Nagpur, I want to order: ${item.name} (${item.priceFormatted})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 rounded-lg bg-[#0F2135] px-2.5 text-[11px] font-bold text-white hover:bg-[#FD08FC] hover:text-slate-950"
                    >
                      <MessageCircle className="h-3 w-3" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

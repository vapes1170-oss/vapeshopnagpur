import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, Graph, Product } from "schema-dts";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import {
  CATALOG_ITEMS,
  getProductBySlug,
  NAGPUR_ZONES,
} from "@/data/catalog";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getProductBySlug(slug);

  if (!item) {
    return {
      title: `Product Not Found | ${SITE_CONFIG.brandName}`,
    };
  }

  const siteUrl = getProductionSiteUrl();
  const title = `${item.name} (${item.priceFormatted}) — ${SITE_CONFIG.brandName}`;
  const description = `${item.description} Available for 30–60 minute express delivery in Nagpur.`;
  const ogImage = item.image ?? "/opengraph-image";

  return {
    title,
    description,
    ...(siteUrl
      ? {
          alternates: {
            canonical: `/products/${item.slug}`,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      type: "website",
      locale: SITE_CONFIG.locale,
      siteName: SITE_CONFIG.brandName,
      images: [
        {
          url: ogImage,
          alt: item.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = getProductBySlug(slug);

  if (!item) {
    notFound();
  }

  const siteUrl = getProductionSiteUrl();
  const relatedItems = CATALOG_ITEMS.filter(
    (other) => other.id !== item.id && other.category === item.category
  ).slice(0, 4);

  const resolvedImage = item.image ?? "/opengraph-image";
  const productSchema: Product = {
    "@type": "Product",
    ...(siteUrl ? { "@id": `${siteUrl}/products/${item.slug}#product` } : {}),
    name: item.name,
    description: item.description,
    image: siteUrl ? `${siteUrl}${resolvedImage}` : resolvedImage,
    sku: item.id,
    brand: {
      "@type": "Brand",
      name: item.brand,
    },
    category: item.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: item.priceInr,
      availability: "https://schema.org/InStock",
      ...(siteUrl ? { url: `${siteUrl}/products/${item.slug}` } : {}),
    },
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
        name: "Products",
        ...(siteUrl ? { item: `${siteUrl}/#products` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        ...(siteUrl ? { item: `${siteUrl}/products/${item.slug}` } : {}),
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [productSchema, breadcrumbSchema],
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

      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#products" className="font-medium hover:text-[#B800B8]">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">{item.name}</span>
          </nav>

          {/* Product Main Card */}
          <div className="grid gap-8 rounded-2xl border border-[#EAE2D3] bg-white p-5 shadow-xs sm:p-8 lg:grid-cols-12">
            {/* Image Column */}
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#EAE2D3] bg-[#FDFBF5]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F2135] to-[#1E3A5F] p-6 text-center text-white">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#FD08FC]">
                      {item.brand}
                    </span>
                    <span className="mt-2 text-xl font-extrabold leading-tight">
                      {item.name}
                    </span>
                    <span className="mt-3 rounded-full bg-white/10 px-3 py-1 text-xs text-slate-200">
                      {item.specLabel}
                    </span>
                  </div>
                )}
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#FD08FC] px-3 py-1 text-xs font-bold text-slate-950 shadow-sm">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.highlightTag}
                </span>
              </div>
            </div>

            {/* Info Column */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[#EAE2D3] bg-[#FDFBF5] px-2.5 py-1 text-xs font-bold tracking-wider text-[#0F2135] uppercase">
                    {item.brand}
                  </span>
                  <span className="rounded-md bg-[#FD08FC]/10 px-2.5 py-1 text-xs font-semibold text-[#A800A8]">
                    {item.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {item.specLabel}
                  </span>
                </div>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0F2135] sm:text-3xl">
                  {item.name}
                </h1>

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#0F2135]">
                    {item.priceFormatted}
                  </span>
                  {item.mrpFormatted && (
                    <span className="text-lg font-medium text-slate-400 line-through">
                      {item.mrpFormatted}
                    </span>
                  )}
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    In Stock • Nagpur Express
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {item.description}
                </p>

                {/* Highlights */}
                <div className="mt-6">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#B800B8]">
                    Key Highlights
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B800B8]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Delivery Trust Strip */}
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <div className="flex items-center gap-2 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] p-3 text-xs font-semibold text-slate-700">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#B800B8]"
                      aria-hidden="true"
                    />
                    <span>30–60 Min Nagpur Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] p-3 text-xs font-semibold text-slate-700">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#B800B8]"
                      aria-hidden="true"
                    />
                    <span>100% QR Verified</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] p-3 text-xs font-semibold text-slate-700">
                    <PackageCheck
                      className="h-4 w-4 shrink-0 text-[#B800B8]"
                      aria-hidden="true"
                    />
                    <span>Discreet Tamper-Proof Pack</span>
                  </div>
                </div>
              </div>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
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
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#FD08FC] px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-[#ff3dff] sm:flex-initial"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp — {item.priceFormatted}</span>
                </a>

                <Link
                  href="/#products"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] px-5 py-3.5 text-sm font-bold text-[#0F2135] transition hover:border-[#FD08FC]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Products</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Delivery Neighborhoods */}
          <section
            aria-label="Nagpur Delivery Coverage"
            className="mt-10 rounded-2xl border border-[#EAE2D3] bg-white p-6"
          >
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0F2135]">
              <MapPin className="h-4 w-4 text-[#FD08FC]" aria-hidden="true" />
              <span>Same-Day Express Delivery Areas in Nagpur</span>
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {NAGPUR_ZONES.map((zone) => (
                <span
                  key={zone.name}
                  className="rounded-lg border border-[#EAE2D3] bg-[#FDFBF5] px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  {zone.name}{" "}
                  <span className="text-slate-400">({zone.etaMinutes}m)</span>
                </span>
              ))}
            </div>
          </section>

          {/* Related Products */}
          {relatedItems.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-12">
              <h2
                id="related-heading"
                className="text-xl font-extrabold text-[#0F2135] sm:text-2xl"
              >
                More in {item.category}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {relatedItems.map((rel) => (
                  <article
                    key={rel.id}
                    className="group flex flex-col justify-between rounded-xl border border-[#EAE2D3] bg-white p-2.5 transition hover:border-[#FD08FC] sm:rounded-2xl sm:p-4"
                  >
                    <div>
                      <Link
                        href={`/products/${rel.slug}`}
                        className="relative block aspect-square w-full overflow-hidden rounded-lg bg-[#FDFBF5] sm:rounded-xl"
                      >
                        {rel.image ? (
                          <Image
                            src={rel.image}
                            alt={rel.name}
                            fill
                            sizes="(max-width: 1024px) 50vw, 25vw"
                            className="object-cover object-center transition duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0F2135] to-[#1E3A5F] p-3 text-center text-white">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FD08FC]">
                              {rel.brand}
                            </span>
                            <span className="mt-1 text-xs font-bold leading-tight">
                              {rel.name}
                            </span>
                          </div>
                        )}
                      </Link>
                      <div className="mt-2.5 flex items-baseline justify-between gap-1 sm:mt-3 sm:gap-2">
                        <span className="text-[10px] font-bold text-[#B800B8] sm:text-[11px]">
                          {rel.brand}
                        </span>
                        <span className="text-xs font-extrabold text-[#0F2135] sm:text-sm">
                          {rel.priceFormatted}
                        </span>
                      </div>
                      <h3 className="mt-1 text-xs font-bold text-[#0F2135] line-clamp-2 sm:text-sm">
                        <Link
                          href={`/products/${rel.slug}`}
                          className="hover:text-[#B800B8]"
                        >
                          {rel.name}
                        </Link>
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

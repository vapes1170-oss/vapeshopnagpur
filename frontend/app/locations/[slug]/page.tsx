import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BreadcrumbList, Graph, LocalBusiness } from "schema-dts";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { NAGPUR_HUBS } from "@/data/locations";
import { CATALOG_ITEMS } from "@/data/catalog";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

interface LocationDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return NAGPUR_HUBS.map((hub) => ({
    slug: hub.id,
  }));
}

export async function generateMetadata({
  params,
}: LocationDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const hub = NAGPUR_HUBS.find((h) => h.id === slug);

  if (!hub) {
    return { title: `Location Not Found | ${SITE_CONFIG.brandName}` };
  }

  const siteUrl = getProductionSiteUrl();
  const title = `Vape Shop in ${hub.name}, Nagpur — ${hub.etaLabel} Express Delivery`;
  const description = `${hub.description} Pincodes covered: ${hub.pincodes.join(", ")}. Key areas: ${hub.keyAreas}.`;

  return {
    title,
    description,
    ...(siteUrl
      ? {
          alternates: {
            canonical: `/locations/${hub.id}`,
          },
        }
      : {}),
  };
}

export default async function LocationDetailPage({
  params,
}: LocationDetailProps) {
  const { slug } = await params;
  const hub = NAGPUR_HUBS.find((h) => h.id === slug);

  if (!hub) {
    notFound();
  }

  const siteUrl = getProductionSiteUrl();
  const featuredProducts = CATALOG_ITEMS.slice(0, 8);
  const otherHubs = NAGPUR_HUBS.filter((h) => h.id !== hub.id).slice(0, 6);

  const localBusiness: LocalBusiness = {
    "@type": "Store",
    name: `${SITE_CONFIG.brandName} — ${hub.name}`,
    description: hub.description,
    telephone: "+91-88585-21370",
    areaServed: {
      "@type": "Place",
      name: `${hub.name}, Nagpur, Maharashtra`,
    },
    ...(siteUrl ? { url: `${siteUrl}/locations/${hub.id}` } : {}),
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
        name: "Locations",
        ...(siteUrl ? { item: `${siteUrl}/locations` } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: hub.name,
        ...(siteUrl ? { item: `${siteUrl}/locations/${hub.id}` } : {}),
      },
    ],
  };

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [localBusiness, breadcrumbSchema],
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
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations" className="font-medium hover:text-[#B800B8]">
              Locations
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">{hub.name}</span>
          </nav>

          {/* Hub Hero Card */}
          <section className="rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FD08FC] px-3 py-1 text-xs font-bold text-slate-950">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {hub.etaLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#EAE2D3] bg-[#FDFBF5] px-3 py-1 text-xs font-semibold text-[#B800B8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {hub.hubSubtitle}
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl">
              Vape Shop in {hub.name}, Nagpur —{" "}
              <span className="text-[#B800B8]">Same-Day Express Delivery</span>
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {hub.description}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Pincodes Covered
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {hub.pincodes.map((pin) => (
                    <span
                      key={pin}
                      className="rounded-md bg-white px-3 py-1 text-xs font-bold text-[#0F2135] border border-[#EAE2D3]"
                    >
                      {pin}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Key Landmarks &amp; Streets
                </p>
                <p className="mt-2 text-xs font-semibold text-slate-700 sm:text-sm">
                  {hub.keyAreas}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppOrderUrl(
                  `Express Vape Delivery in ${hub.name}, Nagpur`
                )}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi Vape Shop Nagpur, I want to order: Express Vape Delivery in ${hub.name}, Nagpur`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FD08FC] px-6 py-3 text-sm font-extrabold text-slate-950 transition hover:bg-[#ff3dff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order in {hub.name} on WhatsApp</span>
              </a>
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE2D3] bg-[#FDFBF5] px-5 py-3 text-sm font-bold text-[#0F2135] transition hover:border-[#FD08FC]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Nagpur Hubs</span>
              </Link>
            </div>
          </section>

          {/* Popular Products in Hub */}
          <section className="mt-10">
            <h2 className="text-xl font-extrabold text-[#0F2135] sm:text-2xl">
              Popular Devices Available in {hub.name}
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {featuredProducts.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-2.5 transition hover:border-[#FD08FC]"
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
                        <ShieldCheck className="h-2.5 w-2.5" aria-hidden="true" />
                        {item.highlightTag}
                      </span>
                    </Link>
                    <h3 className="mt-2 text-xs font-bold text-[#0F2135] line-clamp-2 sm:text-sm">
                      <Link href={`/products/${item.slug}`}>{item.name}</Link>
                    </h3>
                  </div>
                  <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-extrabold text-[#0F2135]">
                      {item.priceFormatted}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      In Stock
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Other Nearby Hubs */}
          <section className="mt-10 rounded-2xl border border-[#EAE2D3] bg-white p-6">
            <h2 className="text-base font-extrabold text-[#0F2135]">
              Nearby Nagpur Delivery Hubs
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherHubs.map((other) => (
                <Link
                  key={other.id}
                  href={`/locations/${other.id}`}
                  className="rounded-lg border border-[#EAE2D3] bg-[#FDFBF5] px-3 py-1.5 text-xs font-semibold text-[#0F2135] transition hover:border-[#FD08FC] hover:text-[#B800B8]"
                >
                  {other.name} ({other.etaLabel})
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

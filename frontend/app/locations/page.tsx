import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { NAGPUR_HUBS } from "@/data/locations";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

const siteUrl = getProductionSiteUrl();

export const metadata: Metadata = {
  title: `Nagpur Store Locations & Express Delivery Hubs | ${SITE_CONFIG.brandName}`,
  description:
    "Explore Vape Shop Nagpur express delivery hubs across Dharampeth, Sadar, Sitabuldi, Civil Lines, Ramdaspeth, Laxmi Nagar, Manish Nagar & Wardha Road with pin code coverage.",
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/locations",
        },
      }
    : {}),
};

export default function LocationsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <Navbar />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              &lt; Home
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="font-semibold text-[#B800B8]">
              Nagpur Locations
            </span>
          </nav>

          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE2D3] bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <Sparkles className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
            <span>Local Express Hub Network</span>
            <span className="text-slate-400">•</span>
            <span className="text-[#B800B8]">
              {NAGPUR_HUBS.length} Active Nagpur Corridors
            </span>
          </div>

          {/* Heading */}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl">
            Vape Shop {SITE_CONFIG.city} —{" "}
            <span className="text-[#B800B8]">
              Store Locations &amp; Express Hubs
            </span>
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            We operate dedicated local logistics hubs across Nagpur to guarantee
            20 to 60 minutes doorstep courier delivery. View your neighborhood
            below for pincode coverage, estimated dispatch times, and key
            landmarks.
          </p>

          {/* Quick Jump Area Pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {NAGPUR_HUBS.map((hub) => (
              <Link
                key={hub.id}
                href={`/locations/${hub.id}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#EAE2D3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2135] transition hover:border-[#FD08FC] hover:text-[#B800B8]"
              >
                <MapPin className="h-3 w-3 text-[#FD08FC]" aria-hidden="true" />
                <span>{hub.name}</span>
              </Link>
            ))}
          </div>

          {/* 3-Column Hubs Grid */}
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NAGPUR_HUBS.map((hub) => (
              <article
                key={hub.id}
                className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-5 shadow-xs transition hover:border-[#FD08FC] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0F2135]">
                        <Link
                          href={`/locations/${hub.id}`}
                          className="transition hover:text-[#B800B8]"
                        >
                          {hub.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-[#B800B8]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{hub.hubSubtitle}</span>
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FD08FC]/40 bg-[#FD08FC]/10 px-2.5 py-1 text-[11px] font-bold text-[#A800A8]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {hub.etaLabel}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {hub.description}
                  </p>

                  {/* Pincodes */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      PINCODES COVERED:
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {hub.pincodes.map((pin) => (
                        <span
                          key={pin}
                          className="rounded-md border border-[#EAE2D3] bg-[#FDFBF5] px-2.5 py-0.5 text-xs font-bold text-[#0F2135]"
                        >
                          {pin}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Areas */}
                  <div className="mt-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      KEY AREAS:
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-700">
                      {hub.keyAreas}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-3.5">
                  <Link
                    href={`/locations/${hub.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#EAE2D3] bg-[#FDFBF5] px-3 py-2 text-xs font-bold text-[#0F2135] transition hover:border-[#FD08FC] hover:bg-[#FD08FC]/10"
                  >
                    <span>Hub Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppOrderUrl(
                      `Express Delivery in ${hub.name}, Nagpur`
                    )}
                    data-whatsapp-link=""
                    data-whatsapp-text={`Hi Vape Shop Nagpur, I want to order: Express Delivery in ${hub.name}, Nagpur`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F2135] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#FD08FC] hover:text-slate-950"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Order</span>
                  </a>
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

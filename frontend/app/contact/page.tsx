import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import {
  getProductionSiteUrl,
  getWhatsAppOrderUrl,
  SITE_CONFIG,
} from "@/config/seo";

const siteUrl = getProductionSiteUrl();

export const metadata: Metadata = {
  title: `Contact ${SITE_CONFIG.brandName} — WhatsApp & Express Delivery`,
  description: `Reach ${SITE_CONFIG.brandName} on WhatsApp or call ${SITE_CONFIG.whatsappDisplayPhone} for instant stock checks and 30–60 minute express delivery across Nagpur.`,
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/contact",
        },
      }
    : {}),
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF5]">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-xs text-slate-600"
          >
            <Link href="/" className="font-medium hover:text-[#B800B8]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0F2135]">Contact</span>
          </nav>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl">
            Contact {SITE_CONFIG.brandName}
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Fastest way to reach us is WhatsApp — instant replies during
            business hours.
          </p>

          {/* Two Contact Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Left Card: Call or WhatsApp */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-xs sm:p-7">
              <div>
                <h2 className="text-lg font-extrabold text-[#0F2135]">
                  Call or WhatsApp
                </h2>
                <p className="mt-2 text-base font-bold text-[#0F2135]">
                  <span data-phone="">{SITE_CONFIG.whatsappDisplayPhone}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Instant stock confirmation &amp; 30–60 min Nagpur dispatch
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={getWhatsAppOrderUrl()}
                  data-whatsapp-link=""
                  data-whatsapp-text="Hi Vape Shop Nagpur, I would like to place an order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FD08FC] px-5 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-[#ff3dff]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="tel:+918858521370"
                  data-phone-link=""
                  className="inline-flex items-center gap-2 rounded-full border border-[#EAE2D3] bg-[#FDFBF5] px-5 py-2.5 text-xs font-bold text-[#0F2135] transition hover:border-[#FD08FC]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B800B8]" aria-hidden="true" />
                  <span>Call now</span>
                </a>
              </div>
            </div>

            {/* Right Card: Service Area & Hours */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-6 shadow-xs sm:p-7">
              <div>
                <h2 className="text-lg font-extrabold text-[#0F2135]">
                  Store Coverage &amp; Hours
                </h2>
                <p className="mt-2 text-sm font-medium text-slate-700">
                  {SITE_CONFIG.city} Express Delivery Hub, {SITE_CONFIG.region},
                  India
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Hours: Mon–Sun, 10:00 AM – 11:00 PM
                </p>
              </div>

              <div className="mt-6">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B800B8] transition hover:text-[#0F2135]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>View All Nagpur Delivery Hubs &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

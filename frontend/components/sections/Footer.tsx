import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  QrCode,
  Truck,
  Zap,
} from "lucide-react";
import {
  FOOTER_BRANDS,
  TRENDING_SEARCH_TAGS,
} from "@/data/catalog";
import { CATEGORY_INFOS } from "@/data/brands";
import { NAGPUR_HUBS } from "@/data/locations";
import { getWhatsAppOrderUrl, SITE_CONFIG } from "@/config/seo";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0B1A2B] pt-14 pb-8 text-slate-300"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Trust Badges */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Vape Shop Nagpur Logo"
                width={48}
                height={48}
                className="h-12 w-12 rounded-full border border-[#FD08FC]/60 object-cover"
              />
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-wide text-white">
                  VAPE SHOP
                </span>
                <span className="block text-[11px] font-bold tracking-widest text-[#FD08FC] uppercase">
                  {SITE_CONFIG.city}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
              Vape Shop {SITE_CONFIG.city} is {SITE_CONFIG.region}&apos;s trusted
              online destination for 100% verified, original imported disposable
              vapes, refillable pod kits, coils, and premium nicotine salts.
              Serving Nagpur neighborhoods with rapid 30–60 minute express
              delivery and unbranded discreet packaging.
            </p>

            {/* 4 Trust Badges */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#112338] px-3 py-2 text-xs font-semibold text-white">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
                <span>100% Authentic</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#112338] px-3 py-2 text-xs font-semibold text-white">
                <Truck className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
                <span>30-60m NGP Express</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#112338] px-3 py-2 text-xs font-semibold text-white">
                <QrCode className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
                <span>QR Code Verified</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#112338] px-3 py-2 text-xs font-semibold text-white">
                <Zap className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>Same-Day Dispatch</span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppOrderUrl()}
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Nagpur, I would like to place an order."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FD08FC] px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-[#ff3dff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order or Inquire on WhatsApp</span>
              </a>
              <a
                href="tel:+918858521370"
                data-phone-link=""
                data-phone-text=""
                className="text-xs font-semibold text-slate-300 transition hover:text-[#FD08FC]"
              >
                {SITE_CONFIG.whatsappDisplayPhone}
              </a>
            </div>
          </div>

          {/* Column 2: Top Brands */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FD08FC]" aria-hidden="true" />
              TOP BRANDS {SITE_CONFIG.city.toUpperCase()}
            </h2>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              {FOOTER_BRANDS.map((brand) => (
                <li key={brand}>
                  <Link
                    href="/brands"
                    className="transition hover:text-[#FD08FC]"
                  >
                    &rsaquo; {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div className="lg:col-span-2">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FD08FC]" aria-hidden="true" />
              CATEGORIES
            </h2>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              {CATEGORY_INFOS.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="transition hover:text-[#FD08FC]"
                  >
                    &rsaquo; {cat.category}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="transition hover:text-[#FD08FC]">
                  &rsaquo; Nagpur Vape Blog (90 Guides)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[#FD08FC]">
                  &rsaquo; Contact &amp; WhatsApp
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Nagpur Express Hubs */}
          <div className="lg:col-span-3">
            <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FD08FC]" aria-hidden="true" />
              {SITE_CONFIG.city.toUpperCase()} EXPRESS HUBS
            </h2>
            <ul className="mt-4 space-y-2 text-xs text-slate-400">
              {NAGPUR_HUBS.slice(0, 9).map((hub) => (
                <li key={hub.id} className="flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#FD08FC]"
                    aria-hidden="true"
                  />
                  <Link
                    href={`/locations/${hub.id}`}
                    className="transition hover:text-[#FD08FC]"
                  >
                    Vape Delivery {hub.name} ({hub.etaLabel})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trending Searches */}
        <div className="mt-10 border-t border-slate-800 pt-7">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            TRENDING {SITE_CONFIG.city.toUpperCase()} VAPE SEARCHES •{" "}
            <span className="text-[#FD08FC]">100% AUTHENTIC STOCK</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRENDING_SEARCH_TAGS.map((tag) => (
              <a
                key={tag}
                href="#products"
                className="rounded-md border border-slate-800 bg-[#112338] px-3 py-1 text-[11px] text-slate-300 transition hover:border-[#FD08FC]/60 hover:text-white"
              >
                {tag}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-center text-[11px] text-slate-500 sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. All
            rights reserved.
          </p>
          <p>
            Adult Use Only (18+). Age verification applies on all local
            deliveries.
          </p>
        </div>
      </div>
    </footer>
  );
}

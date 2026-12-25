"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu, MessageCircle, X, Zap } from "lucide-react";
import { getWhatsAppOrderUrl, SITE_CONFIG } from "@/config/seo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products" },
  { label: "Brands", href: "/brands" },
  { label: "Locations", href: "/locations" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#0B1A2B] px-4 py-2 text-center text-xs text-slate-200 border-b border-slate-800/80">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FD08FC]" aria-hidden="true" />
          <Zap className="h-3.5 w-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <p className="truncate">
            <span className="font-semibold text-white">
              Same Day Express Delivery in {SITE_CONFIG.city}
            </span>{" "}
            <span className="text-slate-400">(Within 30-60 Mins)</span>{" "}
            <span className="hidden sm:inline text-white font-medium">
              • {SITE_CONFIG.tagline}
            </span>
          </p>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="bg-[#15283C] px-4 py-3 text-white"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD08FC] rounded-lg"
          >
            <Image
              src="/logo.jpg"
              alt="Vape Shop Nagpur Logo"
              width={44}
              height={44}
              priority
              className="h-10 w-10 rounded-full border border-[#FD08FC]/60 object-cover"
            />
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-white sm:text-base">
                VAPE SHOP
              </span>
              <span className="block text-[11px] font-bold tracking-widest text-[#FD08FC] uppercase">
                {SITE_CONFIG.city}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-slate-200 transition hover:text-[#FD08FC] focus:outline-none focus-visible:text-[#FD08FC]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/#locations"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-600/80 bg-[#0F2135] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-[#FD08FC]/70"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
              <span>
                Delivering to <strong className="text-white">{SITE_CONFIG.city}</strong>
              </span>
            </Link>

            <a
              href={getWhatsAppOrderUrl()}
              data-whatsapp-link=""
              data-whatsapp-text="Hi Vape Shop Nagpur, I would like to place an order."
              target={SITE_CONFIG.whatsappNumber ? "_blank" : undefined}
              rel={SITE_CONFIG.whatsappNumber ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-lg bg-[#FD08FC] px-4 py-2 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-[#ff3dff] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_CONFIG.whatsappDisplayText}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center rounded-lg border border-slate-600 p-2 text-slate-200 hover:bg-slate-800 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-3 border-t border-slate-700/80 pt-3 lg:hidden">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-md px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-[#FD08FC]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-700/80 pt-3">
              <a
                href="#locations"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-600 bg-[#0F2135] px-3 py-2 text-xs font-medium text-slate-200"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FD08FC]" aria-hidden="true" />
                <span>Delivering to {SITE_CONFIG.city}</span>
              </a>
              <a
                href={getWhatsAppOrderUrl()}
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Nagpur, I would like to place an order."
                target={SITE_CONFIG.whatsappNumber ? "_blank" : undefined}
                rel={SITE_CONFIG.whatsappNumber ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FD08FC] px-4 py-2.5 text-sm font-bold text-slate-950"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONFIG.whatsappDisplayText}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles, Truck } from "lucide-react";
import { NAGPUR_ZONES } from "@/data/catalog";
import { SITE_CONFIG } from "@/config/seo";

export function HeroAndZones() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [showAllZones, setShowAllZones] = useState(false);

  const visibleZones = showAllZones ? NAGPUR_ZONES : NAGPUR_ZONES.slice(0, 12);
  const activeZone = NAGPUR_ZONES.find((z) => z.name === selectedZone);

  return (
    <section className="border-b border-[#EAE2D3] bg-[#FDFBF5] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4">
        {/* Top Hub Pill */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#EAE2D3] bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
          <span className="h-2 w-2 rounded-full bg-[#FD08FC]" aria-hidden="true" />
          <span>100% Genuine Vape Shop</span>
          <span className="text-slate-400">•</span>
          <span className="text-[#A800A8]">{SITE_CONFIG.city} Express Hub</span>
        </div>

        {/* Hero Row */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F2135] sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Vape Shop {SITE_CONFIG.city} —{" "}
              <span className="text-[#B800B8]">#1 Authentic Store</span> &amp;
              30-Min Fast Delivery
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Looking for a verified <strong>vape shop in {SITE_CONFIG.city}</strong>?
              Get 100% genuine disposable vapes (Elf Bar, Lost Mary, iGET, Nasty
              Bolt), refillable pod kits (Caliburn, Vaporesso), coils, and
              premium imported nicotine salts delivered within 30–60 minutes
              across all Nagpur neighborhoods.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FD08FC] px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-[#ff3dff]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Explore Bestsellers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#locations"
                className="inline-flex items-center gap-2 rounded-lg border border-[#EAE2D3] bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#FD08FC]/60 hover:bg-[#F7F2E7]"
              >
                <Truck className="h-4 w-4 text-[#B800B8]" aria-hidden="true" />
                <span>Delivery Zones</span>
              </a>
            </div>
          </div>

          {/* Right 3 Stat Cards */}
          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            <div className="rounded-xl border border-[#EAE2D3] bg-white p-4 text-center">
              <div className="text-xl font-extrabold text-[#B800B8] sm:text-2xl">
                100%
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Authentic QR
              </div>
            </div>
            <div className="rounded-xl border border-[#EAE2D3] bg-white p-4 text-center">
              <div className="text-xl font-extrabold text-[#0F2135] sm:text-2xl">
                30-60m
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                NGP Delivery
              </div>
            </div>
            <div className="rounded-xl border border-[#EAE2D3] bg-white p-4 text-center">
              <div className="text-xl font-extrabold text-[#B800B8] sm:text-2xl">
                Same-Day
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600">
                Discreet Pack
              </div>
            </div>
          </div>
        </div>

        {/* Express Delivery Neighborhoods */}
        <div
          id="locations"
          className="mt-10 border-t border-[#EAE2D3] pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B800B8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                EXPRESS 30-60 MINUTES COVERAGE
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-[#0F2135] sm:text-xl">
                Same-Day Delivery Across {SITE_CONFIG.city} Neighborhoods
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAllZones((prev) => !prev)}
                className="rounded-lg border border-[#EAE2D3] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-[#F7F2E7]"
              >
                {showAllZones ? "Show Less" : "All Areas >"}
              </button>
              <a
                href="#contact"
                className="rounded-lg bg-[#FD08FC] px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-[#ff3dff]"
              >
                Check My Area
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {visibleZones.map((zone) => {
              const isSelected = selectedZone === zone.name;
              return (
                <button
                  key={zone.name}
                  type="button"
                  onClick={() =>
                    setSelectedZone(isSelected ? null : zone.name)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    isSelected
                      ? "border-[#FD08FC] bg-[#FD08FC]/10 text-slate-900 ring-1 ring-[#FD08FC]"
                      : "border-[#EAE2D3] bg-white text-slate-700 hover:border-[#FD08FC]"
                  }`}
                >
                  <MapPin className="h-3 w-3 text-[#FD08FC]" aria-hidden="true" />
                  <span className="font-semibold">{zone.name}</span>
                  <span className="text-slate-400">({zone.etaMinutes}m)</span>
                </button>
              );
            })}
          </div>

          {activeZone && (
            <p className="mt-3 text-xs font-medium text-[#A800A8]">
              Selected hub: <strong>{activeZone.name}</strong> — Estimated
              express dispatch in ~{activeZone.etaMinutes} minutes.{" "}
              <Link
                href="/locations"
                className="font-bold underline hover:text-[#0F2135]"
              >
                View all Nagpur hub pincodes &rarr;
              </Link>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

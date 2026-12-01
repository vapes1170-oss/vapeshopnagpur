import { CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { SITE_CONFIG } from "@/config/seo";

export function AboutSection() {
  return (
    <section
      id="brands"
      aria-labelledby="about-heading"
      className="border-t border-[#EAE2D3] bg-[#FDFBF5] py-14 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#B800B8]">
            ABOUT US
          </p>
          <h2
            id="about-heading"
            className="mt-1.5 text-2xl font-extrabold text-[#0F2135] sm:text-3xl"
          >
            Vape Shop {SITE_CONFIG.city} – Premium Vapes,{" "}
            <span className="text-[#B800B8]">Pods &amp; E-Liquids</span>
          </h2>

          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-600">
            <p>
              Welcome to <strong>Vape Shop {SITE_CONFIG.city}</strong>, a
              dedicated destination for adult customers looking for a curated
              range of disposable vapes, refillable pod systems, and imported
              e-liquids in Nagpur. We focus on genuine products, clear device
              information, scannable QR authentication, and responsive support.
            </p>
            <p>
              Our collection features popular international brands such as{" "}
              <strong>
                Elf Bar, Lost Mary, Uwell Caliburn, Vaporesso, Geekvape, Nasty
                Bolt, iGET, and Pod Salt
              </strong>
              . Whether you are looking for high-puff disposables, refillable
              pod kits, nicotine salts, or replacement mesh coils, our catalog
              makes product discovery straightforward.
            </p>
            <p>
              We serve customers across Nagpur — including{" "}
              <strong>
                Dharampeth, Sadar, Sitabuldi, Civil Lines, Ramdaspeth, Dhantoli,
                Laxmi Nagar, Manish Nagar, and Wardha Road
              </strong>{" "}
              — with fast same-day local dispatch (within 30–60 minutes) and
              discreet, tamper-evident packaging.
            </p>
          </div>
        </div>

        {/* Right Stacked Feature Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#EAE2D3] bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FD08FC]/10 text-[#B800B8]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F2135]">
                100% Authentic
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Original products sourced from authorized channels with
                verifiable scratch-off QR codes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-[#EAE2D3] bg-white p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
              <Zap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F2135]">
                Same-Day Support
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Quick replies on WhatsApp &amp; 30–60 mins express courier
                dispatch across Nagpur pin codes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border-2 border-[#FD08FC] bg-[#FD08FC]/5 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FD08FC] text-slate-950">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F2135]">
                Curated Range
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Best-selling devices &amp; rich imported flavors, stocked and
                ready to dispatch across Nagpur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

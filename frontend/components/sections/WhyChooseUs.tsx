import { Clock, PackageCheck, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/seo";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Guaranteed",
    description:
      "Scan the security hologram scratch sticker on every product package directly on brand official websites.",
  },
  {
    icon: Clock,
    title: "30-60 Mins Express Delivery",
    description: `Got a craving? Our express courier network delivers straight to your doorstep across ${SITE_CONFIG.city} in 30 to 60 minutes.`,
  },
  {
    icon: PackageCheck,
    title: "100% Discreet Packaging",
    description:
      "Orders are packed in completely plain, secure, unbranded packaging with tamper seals to protect privacy.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-us-heading"
      className="border-t border-[#EAE2D3] bg-[#FDFBF5] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#B800B8]">
            UNMATCHED QUALITY
          </p>
          <h2
            id="why-us-heading"
            className="mt-1 text-2xl font-extrabold text-[#0F2135] sm:text-3xl"
          >
            Why We Are {SITE_CONFIG.city}&apos;s #1 Choice
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Every single piece is backed by our zero-counterfeit guarantee and
            genuine QR verification.
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="rounded-2xl border border-[#EAE2D3] bg-white p-6 transition hover:border-[#FD08FC]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FD08FC]/30 bg-[#FD08FC]/10 text-[#B800B8]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0F2135]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

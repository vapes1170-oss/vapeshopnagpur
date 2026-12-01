import { CheckCircle2, ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/catalog";
import { SITE_CONFIG } from "@/config/seo";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#EAE2D3] bg-[#F7F2E7] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FD08FC]/30 bg-[#FD08FC]/10 px-3 py-1 text-xs font-semibold text-[#A800A8]">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Got Questions?
          </span>
          <h2
            id="faq-heading"
            className="mt-3 text-2xl font-extrabold text-[#0F2135] sm:text-3xl"
          >
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Details regarding ordering, authentic products, and same-day
            delivery in {SITE_CONFIG.city}.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-xl border border-[#EAE2D3] bg-white p-5 transition open:border-[#FD08FC]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-[#0F2135] sm:text-base">
                <span className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#B800B8]"
                    aria-hidden="true"
                  />
                  <span>{item.question}</span>
                </span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pl-6 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

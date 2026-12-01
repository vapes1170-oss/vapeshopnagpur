import { CheckCircle2, Star } from "lucide-react";
import { CUSTOMER_HIGHLIGHTS } from "@/data/catalog";
import { SITE_CONFIG } from "@/config/seo";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-t border-[#EAE2D3] bg-[#F7F2E7] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        {/* Centered Header */}
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#B800B8]">
            CUSTOMER EXPERIENCE
          </p>
          <h2
            id="reviews-heading"
            className="mt-1 text-2xl font-extrabold text-[#0F2135] sm:text-3xl"
          >
            Loved across {SITE_CONFIG.city}
          </h2>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#EAE2D3] bg-white px-4 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
            <span className="flex items-center gap-0.5 text-[#FD08FC]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span>Trusted across {SITE_CONFIG.city} neighborhoods</span>
          </div>
        </div>

        {/* 3x2 Grid */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CUSTOMER_HIGHLIGHTS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE2D3] bg-white p-5 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#FD08FC]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                    {review.productTag}
                  </span>
                </div>

                <p className="mt-3.5 text-xs italic leading-relaxed text-slate-600 sm:text-sm">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2135] text-xs font-bold text-white">
                    {review.authorInitial}
                  </div>
                  <div>
                    <p className="flex items-center gap-1 text-xs font-bold text-[#0F2135]">
                      <span>{review.authorLabel}</span>
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#FD08FC]"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {review.neighborhood}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400">
                  {review.timeLabel}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

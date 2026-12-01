"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BannerSlide {
  src: string;
  alt: string;
}

const DESKTOP_SLIDES: BannerSlide[] = [
  {
    src: "/Nagpur Premium Vape Showcase.png",
    alt: "Vape Shop Nagpur — Premium Vape Showcase with Express Delivery",
  },
  {
    src: "/Premium VOOPOO Vaping Showcase.png",
    alt: "Vape Shop Nagpur — Authentic VOOPOO & Pod Systems Showcase",
  },
];

const MOBILE_SLIDES: BannerSlide[] = [
  {
    src: "/Premium Neon Vaping Products in Nagpur.png",
    alt: "Vape Shop Nagpur — Premium Vaping Products & Same-Day Delivery",
  },
  {
    src: "/VOOPOO Premium Vape Showcase.png",
    alt: "Vape Shop Nagpur — Authentic VOOPOO Devices Showcase",
  },
];

const SLIDE_COUNT = DESKTOP_SLIDES.length;
const AUTO_SLIDE_MS = 4500;

export function HomeBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDE_COUNT);
    }, AUTO_SLIDE_MS);

    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SLIDE_COUNT);
  };

  return (
    <section
      id="home"
      aria-label="Featured Store Banner"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full bg-[#FDFBF5] px-2.5 pt-2.5 sm:px-4 sm:pt-3"
    >
      <div className="relative w-full overflow-hidden rounded-2xl border border-[#EAE2D3] bg-[#0B1A2B] shadow-md sm:rounded-3xl">
      {/* Mobile Banner Slider (1112x1415) */}
      <div className="relative w-full aspect-[1112/1415] md:hidden">
        {MOBILE_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Desktop Banner Slider (2120x742) */}
      <div className="relative hidden w-full aspect-[2120/742] md:block">
        {DESKTOP_SLIDES.map((slide, idx) => (
          <div
            key={slide.src}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === activeIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Prev / Next Controls */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous banner slide"
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur-xs transition hover:border-[#FD08FC] hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD08FC] sm:left-5"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next banner slide"
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/20 bg-black/40 p-2 text-white backdrop-blur-xs transition hover:border-[#FD08FC] hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD08FC] sm:right-5"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 backdrop-blur-xs sm:bottom-4">
        {DESKTOP_SLIDES.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to banner slide ${idx + 1}`}
            aria-current={idx === activeIndex ? "true" : undefined}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex
                ? "w-6 bg-[#FD08FC]"
                : "w-2 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
      </div>
    </section>
  );
}

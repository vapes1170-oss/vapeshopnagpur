export interface BusinessConfig {
  brandName: string;
  shortName: string;
  city: string;
  region: string;
  country: string;
  locale: string;
  language: string;
  tagline: string;
  title: string;
  description: string;
  deliveryPromise: string;
  whatsappNumber: string;
  whatsappDisplayPhone: string;
  whatsappDisplayText: string;
  homeBannerImage: string | null;
  homeBannerAlt: string;
  isStaging: boolean;
  gscVerification: string | null;
}

const DEFAULT_PRODUCTION_URL = "https://vapeshopnagpur.in";

/**
 * Validates and returns the configured production HTTPS origin.
 * Never emits localhost or example.com.
 */
export function getProductionSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_PRODUCTION_URL;
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    const hostname = parsed.hostname.toLowerCase();
    if (
      parsed.protocol !== "https:" ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "example.com" ||
      hostname.endsWith(".example.com")
    ) {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export const SITE_CONFIG: BusinessConfig = {
  brandName: "Vape Shop Nagpur",
  shortName: "Vape Shop",
  city: "Nagpur",
  region: "Maharashtra",
  country: "IN",
  locale: "en_IN",
  language: "en-IN",
  tagline: "100% Original Authentic",
  title: "Vape Shop Nagpur — #1 Authentic Store & 30-Min Express Delivery",
  description:
    "Verified vape shop in Nagpur for 100% genuine disposable vapes, refillable pod kits, coils, and imported nicotine salts with 30-60 minute express delivery.",
  deliveryPromise: "Same Day Express Delivery in Nagpur (Within 30-60 Mins)",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "916265321741",
  whatsappDisplayPhone: "+91 62653 21741",
  whatsappDisplayText: "Order on WhatsApp",
  // Set to "/images/home-banner.jpg" (or .webp/.png) once the banner asset is placed in public/images/
  homeBannerImage: null,
  homeBannerAlt: "Vape Shop Nagpur — Authentic Vapes and Express Delivery Banner",
  isStaging: process.env.NEXT_PUBLIC_STAGING === "true",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || null,
};

export function getWhatsAppOrderUrl(productName?: string): string {
  const baseText = productName
    ? `Hi Vape Shop Nagpur, I want to order: ${productName}`
    : "Hi Vape Shop Nagpur, I would like to place an order.";
  const encoded = encodeURIComponent(baseText);

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

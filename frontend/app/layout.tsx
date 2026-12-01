import type { Metadata } from "next";
import "./globals.css";
import { getProductionSiteUrl, SITE_CONFIG } from "@/config/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { FloatingWhatsApp } from "@/components/sections/FloatingWhatsApp";

const siteUrl = getProductionSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  robots: SITE_CONFIG.isStaging
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.brandName,
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  ...(SITE_CONFIG.gscVerification
    ? {
        verification: {
          google: SITE_CONFIG.gscVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE_CONFIG.language}>
      <body className="font-sans antialiased bg-[#FDFBF5] text-slate-900">
        <JsonLd />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

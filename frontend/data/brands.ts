import { CATALOG_ITEMS, type CatalogItem, type ProductCategory } from "@/data/catalog";

export interface BrandInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  verificationNote: string;
}

export interface CategoryInfo {
  slug: string;
  category: Exclude<ProductCategory, "All">;
  title: string;
  description: string;
}

export const CATEGORY_INFOS: CategoryInfo[] = [
  {
    slug: "disposable-vapes",
    category: "Disposable Vapes",
    title: "Disposable Vapes in Nagpur (5K to 80K Puffs)",
    description:
      "Shop 100% authentic high-puff disposable vapes in Nagpur from Elfbar, iGET, Lost Mary, Geek Bar, Nasty Bolt, Bang Box, and Yuoto with 30–60 min express delivery.",
  },
  {
    slug: "pod-systems-and-kits",
    category: "Pod Systems & Kits",
    title: "Refillable Pod Systems & Vape Kits in Nagpur",
    description:
      "Explore genuine refillable pod systems and starter kits in Nagpur from Uwell Caliburn, Vaporesso XROS & Armour, VOOPOO Drag & Argus, Geekvape B60, SMOK, and JUUL.",
  },
  {
    slug: "iqos-heated-tobacco",
    category: "IQOS Heated Tobacco",
    title: "IQOS ILUMA i Heated Tobacco Kits in Nagpur",
    description:
      "Order sealed IQOS ILUMA i Prime and IQOS ILUMA i One heated tobacco kits in Nagpur with Smartcore Induction technology and discreet same-day delivery.",
  },
  {
    slug: "e-liquids-and-coils",
    category: "E-Liquids & Coils",
    title: "Imported Nicotine Salts & Replacement Pods in Nagpur",
    description:
      "Genuine 30ml nicotine salt e-liquids (Elfliq, Pod Salt, Nasty Juice) and original replacement pod cartridges (VOOPOO Argus V2, Geekvape Q) delivered across Nagpur.",
  },
];

function toBrandSlug(brand: string): string {
  return brand
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const BRAND_DESCRIPTIONS: Record<string, { tagline: string; description: string }> = {
  ELFBAR: {
    tagline: "World-Leading Disposable Vapes & QUAQ Mesh Tech",
    description:
      "Shop authentic Elfbar BC5000, AF5000, Ice King 40K, Nic King 30K, Moonnight 40K, and Raya D1/D2/D3 series in Nagpur with scannable QR verification.",
  },
  IGET: {
    tagline: "High-Puff Disposables & Dual-Flavor Series",
    description:
      "Order original iGET Move B50000, iGET B5000 40K, iGET Astro B18000, and iGET 10000 Puffs in Nagpur with 30–60 minute doorstep delivery.",
  },
  IQOS: {
    tagline: "Smartcore Induction Bladeless Heated Tobacco",
    description:
      "Sealed IQOS ILUMA i Prime and IQOS ILUMA i One (Slate Blue, Neon Multi-Color, Moss Green) heated tobacco kits available for discreet Nagpur delivery.",
  },
  UWELL: {
    tagline: "PRO-FOCS Flavor Pod Systems",
    description:
      "Genuine Uwell Caliburn G3 Pro, G4 Mini, G5 KOKO, G3, A2, and Classic pod systems stocked in Nagpur with manufacturer QR seals.",
  },
  VAPORESSO: {
    tagline: "COREX Heating & GTX Coil Innovation",
    description:
      "Explore Vaporesso XROS 5, XROS 3 Mini, Armour G 80W, and GTX ONE 40W kits in Nagpur with express same-day dispatch.",
  },
  VOOPOO: {
    tagline: "GENE Chip & iCOSM Pod Engineering",
    description:
      "Authentic VOOPOO Drag H40 Pro, Argus G2 Mini, Drag & VMATE Gift Set, and Argus Top Fill V2 pods delivered across Nagpur.",
  },
  "GEEK BAR": {
    tagline: "Ultra-High-Puff Smart Screen Disposables",
    description:
      "Shop Geek Bar Burj 80000 and Geek Bar CLR 25K/50K disposables in Nagpur with curved telemetry screens and dual-mesh coils.",
  },
  "LOST MARY": {
    tagline: "Ergonomic Flagship Disposables",
    description:
      "Order Lost Mary Nera FullView 70000, MT35000 Turbo, and BM6000 disposables in Nagpur with verified QR authenticity.",
  },
  GEEKVAPE: {
    tagline: "IP68 Tri-Proof Mods & VPU Pods",
    description:
      "Genuine Geekvape B60 (Aegis Boost 2) 60W kits and Geekvape Q replacement pod cartridges available in Nagpur.",
  },
  SMOK: {
    tagline: "Iconic Nord & Priv Starter Kits",
    description:
      "Shop original SMOK Nord 1100mAh and SMOK Priv N19 30W starter kits in Nagpur with sealed manufacturer packaging.",
  },
  NASTY: {
    tagline: "Malaysian Imported Nic Salts & Hyper Puffs",
    description:
      "Order Nasty Bolt 50K Hyper Puff disposables and Nasty Juice 30ml premium salt nic bottles in Nagpur.",
  },
  VGOD: {
    tagline: "Signature Cubano Tobacco Kits & Salts",
    description:
      "Authentic VGOD Cubano Black Tobacco 60W and 50W Ice kits bundled with 30ml Nic Salt in Nagpur.",
  },
  "POD SALT": {
    tagline: "UK-Formulated Smooth Nicotine Salts",
    description:
      "Genuine Pod Salt Hit The Spot Classic Tobacco 30ml nicotine salt e-liquids delivered discreetly across Nagpur.",
  },
  ELFLIQ: {
    tagline: "Official Elfbar Bottled Nicotine Salts",
    description:
      "Order Elfliq Ice King 30ml nicotine salts in Nagpur for authentic disposable-style flavor in your refillable pod.",
  },
};

export function getAllBrands(): BrandInfo[] {
  const seen = new Map<string, string>();
  for (const item of CATALOG_ITEMS) {
    if (!seen.has(item.brand)) {
      seen.set(item.brand, toBrandSlug(item.brand));
    }
  }

  return Array.from(seen.entries()).map(([name, slug]) => {
    const meta = BRAND_DESCRIPTIONS[name];
    return {
      slug,
      name,
      tagline: meta?.tagline ?? `100% Authentic ${name} Devices in Nagpur`,
      description:
        meta?.description ??
        `Shop genuine ${name} vape devices and accessories at Vape Shop Nagpur with scannable QR verification and 30–60 minute express delivery.`,
      verificationNote: `Every ${name} product box carries a scratch-off security hologram verifiable on the official manufacturer portal.`,
    };
  });
}

export function getBrandBySlug(slug: string): BrandInfo | undefined {
  return getAllBrands().find((b) => b.slug === slug);
}

export function getProductsByBrandName(brandName: string): CatalogItem[] {
  return CATALOG_ITEMS.filter((item) => item.brand === brandName);
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORY_INFOS.find((c) => c.slug === slug);
}

export function getProductsByCategory(
  category: Exclude<ProductCategory, "All">
): CatalogItem[] {
  return CATALOG_ITEMS.filter((item) => item.category === category);
}

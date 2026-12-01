import { CATALOG_ITEMS } from "@/data/catalog";

export type BlogCategory =
  | "All"
  | "Buying Guides"
  | "Device Reviews"
  | "Nagpur Delivery"
  | "E-Liquids";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, "All">;
  publishedDate: string;
  readTime: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  "All",
  "Buying Guides",
  "Device Reviews",
  "Nagpur Delivery",
  "E-Liquids",
];

const CORE_BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-disposable-vape-in-nagpur-2026-guide",
    title: "Best Disposable Vape in Nagpur (2026 Buyer's Guide)",
    excerpt:
      "The most trusted disposable vapes in Nagpur ranked by puff count, flavour quality, battery life, and value. Elfbar, Lost Mary, Nasty Bolt, iGET and more.",
    category: "Buying Guides",
    publishedDate: "10 March 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "What Makes a Great Disposable Vape in 2026?",
        body: "Modern disposables in Nagpur have evolved far beyond basic 1500-puff sticks. Today's top devices feature USB-C rechargeability, dual-mesh coils for steady flavor from first puff to last, and smart LED screens showing exact e-liquid and battery percentages.",
      },
      {
        heading: "Top Picks: 25K to 80K Puffs",
        body: "For ultra-high longevity, the Geek Bar Burj 80000 and Lost Mary Nera FullView 70000 lead the pack. For balanced everyday portability, IGET Move B50000 and Elfbar Ice King 40K offer crisp cooling control and dual-flavor switching.",
      },
      {
        heading: "Always Verify Authenticity via QR Code",
        body: "Every genuine disposable box includes a scratch-off hologram sticker. Always scan the QR code on the official brand verification page before using your device.",
      },
    ],
  },
  {
    slug: "how-to-verify-authentic-vape-qr-code-nagpur",
    title: "How to Check Original vs Fake Vape Using QR Verification",
    excerpt:
      "A step-by-step checklist to verify Elfbar, iGET, Lost Mary, Uwell, and Vaporesso security stickers before opening your sealed box.",
    category: "Buying Guides",
    publishedDate: "12 March 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Inspect the Outer Shrink Wrap & Hologram",
        body: "Authentic devices arrive in crisp, factory-sealed boxes with a reflective brand hologram. Check for clean printing, batch codes, and intact tamper seals.",
      },
      {
        heading: "Scan the Scratch-Off QR Sticker",
        body: "Gently scratch the silver security layer to reveal the 16-digit code or QR. Scan it with your phone camera and confirm it resolves to the official manufacturer domain and shows 'First Time Verification'.",
      },
    ],
  },
  {
    slug: "iget-move-b50000-vs-elfbar-ice-king-40k",
    title: "IGET Move B50000 vs Elfbar Ice King 40K: Which Should You Buy?",
    excerpt:
      "Comparing puff endurance, cooling adjustment, dual flavors, and value between Nagpur's two bestselling high-puff disposables.",
    category: "Device Reviews",
    publishedDate: "15 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Puff Count & Flavor Variety",
        body: "IGET Move B50000 offers up to 50,000 puffs with popular 2-in-1 dual flavor editions like Strawberry Kiwi & Watermelon. Elfbar Ice King 40K focuses on 5-level adjustable cooling so you can dial in your exact menthol chill.",
      },
      {
        heading: "Which One Fits Your Style?",
        body: "Choose IGET Move B50000 if you want maximum puff longevity or two flavors in one device. Pick Elfbar Ice King 40K if you love customizable ice intensity and Blue Razz / Miami Mint profiles.",
      },
    ],
  },
  {
    slug: "same-day-vape-delivery-dharampeth-sadar-sitabuldi",
    title: "Same-Day Vape Delivery in Dharampeth, Sadar & Sitabuldi",
    excerpt:
      "How our central Nagpur express hubs deliver authentic vapes and pods to Dharampeth, Sadar, Civil Lines, and Sitabuldi in 20–35 minutes.",
    category: "Nagpur Delivery",
    publishedDate: "18 March 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "20–35 Minute Central Nagpur Dispatch",
        body: "Because our central dispatch riders cover WHC Road, Residency Road, and Variety Square continuously, orders placed on WhatsApp for Dharampeth (440010), Sadar (440001), and Sitabuldi (440012) arrive within 20–35 minutes.",
      },
      {
        heading: "Plain, Tamper-Proof Packaging",
        body: "Every parcel is packed in plain, unbranded outer wrapping with tamper seals to ensure complete privacy at home or office.",
      },
    ],
  },
  {
    slug: "iqos-iluma-i-prime-vs-iluma-i-one-nagpur",
    title: "IQOS ILUMA i Prime vs IQOS ILUMA i One: Complete Comparison",
    excerpt:
      "Comparing Smartcore Induction heating, battery life, Pause Mode, and design differences between IQOS ILUMA i Prime and ILUMA i One.",
    category: "Device Reviews",
    publishedDate: "20 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Bladeless Smartcore Induction Heating",
        body: "Both IQOS ILUMA i Prime and ILUMA i One use bladeless induction heating, eliminating broken blades, ash, and daily brush cleaning.",
      },
      {
        heading: "Prime Flagship vs All-in-One Portability",
        body: "ILUMA i Prime (₹22,500) features a luxury wrap cover and touch screen holder with Pause Mode. ILUMA i One (₹12,500) is a compact all-in-one device delivering up to 20 consecutive uses per charge.",
      },
    ],
  },
  {
    slug: "uwell-caliburn-g3-pro-vs-g4-mini-review",
    title: "Uwell Caliburn G3 Pro vs Caliburn G4 Mini & G5 KOKO Review",
    excerpt:
      "Which Uwell Caliburn pod system is right for you? We compare wattage, battery size, screen UI, and G3/GPP pod compatibility.",
    category: "Device Reviews",
    publishedDate: "22 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Screen UI vs Pocket Minimalism",
        body: "Caliburn G3 Pro (35W) features a full-screen dynamic LCD UI for wattage control, while G4 Mini keeps things ultra-lightweight with automatic power matching. G5 KOKO adds a 1600mAh battery in the classic square form.",
      },
      {
        heading: "Shared Pod Compatibility",
        body: "All three devices support Uwell's leak-resistant G3/GPP cartridge ecosystem, making replacement pods easy to find in Nagpur.",
      },
    ],
  },
  {
    slug: "nicotine-salts-vs-freebase-e-liquids-guide",
    title: "Nicotine Salts vs Freebase E-Liquids: What Should You Choose?",
    excerpt:
      "Understand throat hit, absorption speed, wattage requirements, and why Pod Salt, Elfliq, and Nasty Juice nic salts pair best with pod kits.",
    category: "E-Liquids",
    publishedDate: "25 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Why Nicotine Salts Feel Smoother",
        body: "Nicotine salts (20mg–50mg) use benzoic acid to lower pH, allowing higher nicotine strengths with a remarkably smooth throat hit on low-wattage pod systems.",
      },
      {
        heading: "Best Pod Devices for 30ml Nic Salts",
        body: "Pair Pod Salt, Elfliq Ice King, or Nasty Juice 30ml bottles with 0.7Ω–1.0Ω pods on Uwell Caliburn, Vaporesso XROS 3 Mini, or VOOPOO Argus kits.",
      },
    ],
  },
  {
    slug: "vape-delivery-manish-nagar-wardha-road-mihan",
    title: "Express Vape Delivery in Manish Nagar, Wardha Road & MIHAN",
    excerpt:
      "How South Nagpur residents in Manish Nagar (440015), Somalwada, Wardha Road, and MIHAN SEZ get 35–60 minute doorstep dispatch.",
    category: "Nagpur Delivery",
    publishedDate: "28 March 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "South Nagpur Corridor Coverage",
        body: "Our South Nagpur logistics line covers Manish Nagar, Narendra Nagar, Somalwada, Chinchbhavan, and MIHAN with 35–60 minute express delivery.",
      },
      {
        heading: "How to Order for South Nagpur",
        body: "Message us on WhatsApp (+91 62653 21741) with your device name and landmark, and we dispatch from the nearest hub.",
      },
    ],
  },
  {
    slug: "elfbar-raya-d3-pro-vs-d3-vs-d2-comparison",
    title: "Elfbar Raya D3 Pro 30K vs Raya D3 25K vs Raya D2 20K",
    excerpt:
      "Breaking down the Elfbar Raya series: power modes, triple-mesh coils, screen differences, and price value in Nagpur.",
    category: "Device Reviews",
    publishedDate: "30 March 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Power Modes & Display Upgrades",
        body: "Raya D3 Pro (30K) adds Lite, Smooth, and Turbo wattage modes with a large side tube screen. Raya D3 (25K) and Raya D2 (20K) offer lighter footprints at lower price points.",
      },
    ],
  },
  {
    slug: "discreet-vape-packaging-privacy-nagpur",
    title: "100% Discreet & Tamper-Proof Vape Packaging in Nagpur",
    excerpt:
      "How Vape Shop Nagpur protects customer privacy with plain unbranded parcels and sealed tamper-evident courier bags.",
    category: "Nagpur Delivery",
    publishedDate: "02 April 2026",
    readTime: "3 min read",
    sections: [
      {
        heading: "Zero Branding on Outer Parcels",
        body: "All orders ship in completely plain, unbranded boxes or tamper-proof courier sleeves with no vape logos or product names printed on the outside.",
      },
    ],
  },
  {
    slug: "top-5-pod-systems-for-beginners-nagpur-2026",
    title: "Top 5 Refillable Pod Systems for Beginners in Nagpur (2026)",
    excerpt:
      "Ready to switch from disposables to refillable pods? Explore Vaporesso XROS 3 Mini, Caliburn G4 Mini, VOOPOO Argus G2 Mini, and SMOK Nord.",
    category: "Buying Guides",
    publishedDate: "05 April 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "Why Switch to a Refillable Pod Kit?",
        body: "Refillable pod kits cut monthly vaping costs significantly while letting you choose your exact nicotine strength and e-liquid flavor from brands like Elfliq and Pod Salt.",
      },
    ],
  },
  {
    slug: "elfliq-ice-king-nic-salts-flavor-guide",
    title: "Elfliq Ice King Nic Salts Review: Disposable Flavor in a Bottle",
    excerpt:
      "Why Elfbar fans in Nagpur are pairing Elfliq Ice King 30ml bottles with Caliburn and XROS pod systems.",
    category: "E-Liquids",
    publishedDate: "08 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Same Signature Sweetness & Chill",
        body: "Elfliq is formulated by Elfbar to replicate their iconic disposable flavor profiles in a clean 30ml nic salt bottle for refillable pods.",
      },
    ],
  },
  {
    slug: "vaporesso-armour-g-80w-vs-geekvape-b60",
    title: "Vaporesso Armour G 80W vs Geekvape B60 (Aegis Boost 2) 60W",
    excerpt:
      "Comparing two powerhouse pod mods in Nagpur: GTX coils vs B-series coils, IP68 ruggedness, and battery performance.",
    category: "Device Reviews",
    publishedDate: "11 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "80W Power vs IP68 Durability",
        body: "Vaporesso Armour G pushes up to 80W with top airflow and GTX coils, while Geekvape B60 offers IP68 water and shock protection with a 2000mAh internal battery.",
      },
    ],
  },
  {
    slug: "vape-delivery-laxmi-nagar-bajaj-nagar-pratap-nagar",
    title: "Fast Vape Delivery in Laxmi Nagar, Bajaj Nagar & Pratap Nagar",
    excerpt:
      "Local delivery coverage for West & South-West Nagpur (440022 & 440010) including VNIT campus area, Mate Square, and Khamla.",
    category: "Nagpur Delivery",
    publishedDate: "14 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "25–45 Minute West Nagpur Coverage",
        body: "Riders stationed near Laxmi Nagar and Bajaj Nagar deliver sealed vapes, coils, and e-liquids within 25 to 45 minutes.",
      },
    ],
  },
  {
    slug: "pod-salt-classic-tobacco-vs-vgod-cubano",
    title: "Best Tobacco Nic Salts in Nagpur: Pod Salt vs VGOD Cubano Black",
    excerpt:
      "Looking for an authentic tobacco vape? Compare Pod Salt Hit The Spot Classic Tobacco with VGOD Cubano Black Tobacco.",
    category: "E-Liquids",
    publishedDate: "17 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Clean Dry Tobacco vs Rich Cigar Vanilla",
        body: "Pod Salt Classic Tobacco delivers a clean, straightforward tobacco note, while VGOD Cubano Black adds rich aged cigar and subtle vanilla undertones.",
      },
    ],
  },
  {
    slug: "how-long-do-replacement-vape-pods-last",
    title: "How Long Do Replacement Vape Pods & Coils Last?",
    excerpt:
      "Tips to extend the life of VOOPOO Argus Top Fill V2, Geekvape Q, and Uwell Caliburn G3 pods and avoid burnt hits.",
    category: "Buying Guides",
    publishedDate: "20 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Prime Your Pod for 5 Minutes",
        body: "Always fill a fresh pod and wait 5–10 minutes before taking your first puff so the cotton saturates completely. Most quality pods last 7–14 days depending on sweetness and usage.",
      },
    ],
  },
  {
    slug: "nasty-juice-saltnic-30ml-best-flavors",
    title: "Nasty Juice Salt Nic 30ml: Top Flavors for Nagpur Vapers",
    excerpt:
      "Exploring Nasty Juice's iconic Malaysian nic salt blends including Cush Man, Slow Blow, and Bad Blood for pod kits.",
    category: "E-Liquids",
    publishedDate: "23 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Bold Tropical Fruit with Balanced Low Mint",
        body: "Nasty Juice 30ml nic salts are known worldwide for intense mango, pineapple, and blackcurrant notes paired with a light cooling finish.",
      },
    ],
  },
  {
    slug: "lost-mary-nera-fullview-70k-vs-geek-bar-burj-80k",
    title: "Lost Mary Nera FullView 70K vs Geek Bar Burj 80K: Mega-Puff Battle",
    excerpt:
      "Which ultra-high-puff disposable lasts longer and tastes cleaner? Comparing Lost Mary Nera 70000 and Geek Bar Burj 80000.",
    category: "Buying Guides",
    publishedDate: "26 April 2026",
    readTime: "5 min read",
    sections: [
      {
        heading: "Transparent Tank vs Luxury Telemetry",
        body: "Lost Mary Nera FullView lets you visually inspect your e-liquid level at a glance, while Geek Bar Burj 80000 delivers maximum 80K puff endurance.",
      },
    ],
  },
  {
    slug: "how-to-store-e-liquids-in-nagpur-summer-heat",
    title: "How to Store Your Vape & E-Liquids During Nagpur Summer Heat",
    excerpt:
      "Protect battery health, prevent pod leaking, and keep nicotine salt flavors fresh when Nagpur temperatures rise above 42°C.",
    category: "E-Liquids",
    publishedDate: "29 April 2026",
    readTime: "4 min read",
    sections: [
      {
        heading: "Keep Devices Out of Direct Sun & Parked Cars",
        body: "High heat thins e-liquid viscosity and stresses lithium batteries. Store your pod kit and 30ml nic salt bottles in a cool, shaded drawer indoors.",
      },
    ],
  },
  {
    slug: "order-vapes-on-whatsapp-nagpur-step-by-step",
    title: "How to Order Vapes on WhatsApp in Nagpur (30–60 Min Dispatch)",
    excerpt:
      "A quick guide to checking live flavor stock, confirming your Nagpur pin code, and receiving discreet express delivery via WhatsApp.",
    category: "Nagpur Delivery",
    publishedDate: "02 May 2026",
    readTime: "3 min read",
    sections: [
      {
        heading: "3-Step WhatsApp Ordering",
        body: "Browse our catalog, tap Order on WhatsApp (+91 62653 21741) with your chosen device, share your Nagpur neighborhood and pin code, and our rider dispatches within 30–60 minutes.",
      },
    ],
  },
];

const PRODUCT_DEEP_DIVE_POSTS: BlogPost[] = CATALOG_ITEMS.slice(0, 70).map(
  (item, idx) => {
    const categoryMap: Record<string, Exclude<BlogCategory, "All">> = {
      "Disposable Vapes": idx % 2 === 0 ? "Buying Guides" : "Device Reviews",
      "Pod Systems & Kits": "Device Reviews",
      "IQOS Heated Tobacco": "Device Reviews",
      "E-Liquids & Coils": "E-Liquids",
    };
    const monthDay = ((idx % 28) + 1).toString().padStart(2, "0");

    return {
      slug: `${item.slug}-nagpur-review-and-price-guide`,
      title: `${item.name} — Price (${item.priceFormatted}), Specs & Nagpur Delivery Guide`,
      excerpt: `Complete buyer's overview of ${item.name} by ${item.brand} in Nagpur: ${item.specLabel}, ${item.flavorNote}, authenticity check, and 30–60 min delivery.`,
      category: categoryMap[item.category] ?? "Buying Guides",
      publishedDate: `${monthDay} May 2026`,
      readTime: "4 min read",
      sections: [
        {
          heading: `Why Choose ${item.name} in Nagpur?`,
          body: `${item.description} Priced at ${item.priceFormatted}${
            item.mrpFormatted ? ` (MRP ${item.mrpFormatted})` : ""
          }, it is one of our most requested ${item.brand} options for adult vapers across Nagpur.`,
        },
        {
          heading: "Key Specifications & Highlights",
          body: `${item.specLabel} — ${item.flavorNote}. ${item.highlights.join(
            ". "
          )}.`,
        },
        {
          heading: "Same-Day Express Delivery & QR Check",
          body: `Order ${item.name} directly on WhatsApp (+91 62653 21741) for 20–60 minute discreet doorstep delivery in Dharampeth, Sadar, Sitabuldi, Civil Lines, Ramdaspeth, Laxmi Nagar, and Manish Nagar. Every box arrives factory-sealed with a scannable ${item.brand} QR verification sticker.`,
        },
      ],
    };
  }
);

export const BLOG_POSTS: BlogPost[] = [
  ...CORE_BLOG_POSTS,
  ...PRODUCT_DEEP_DIVE_POSTS,
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

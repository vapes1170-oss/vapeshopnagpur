"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const API_URL =
  "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-nagpur";

interface RemoteSiteData {
  phone?: string;
  whatsapp?: string;
  whatsapp_number?: string;
  mobile?: string;
  number?: string;
}

let cachedDigits: string | null = null;
let cachedDisplay: string | null = null;

function applyContactData(display: string, digits: string) {
  document.querySelectorAll<HTMLElement>("[data-phone]").forEach((el) => {
    el.textContent = display;
  });

  document
    .querySelectorAll<HTMLAnchorElement>("[data-phone-link]")
    .forEach((el) => {
      el.href = `tel:+${digits}`;
      if (el.hasAttribute("data-phone-text")) {
        el.textContent = display;
      }
    });

  document
    .querySelectorAll<HTMLAnchorElement>("[data-whatsapp-link]")
    .forEach((el) => {
      const msg =
        el.getAttribute("data-whatsapp-text") ||
        "Hi Vape Shop Nagpur, I would like to place an order.";
      el.href = `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
    });
}

/**
 * Re-applies the remote phone/WhatsApp number from the Hostinger API
 * on Next.js client-side route transitions as well as initial load.
 */
export function DynamicContactSync() {
  const pathname = usePathname();

  useEffect(() => {
    if (cachedDigits && cachedDisplay) {
      applyContactData(cachedDisplay, cachedDigits);
      return;
    }

    let cancelled = false;

    fetch(API_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: RemoteSiteData | null) => {
        if (cancelled || !data) return;
        const raw =
          data.whatsapp ||
          data.whatsapp_number ||
          data.phone ||
          data.mobile ||
          data.number;
        if (!raw) return;

        const onlyDigits = raw.replace(/\D/g, "");
        const digits =
          onlyDigits.length === 10 ? `91${onlyDigits}` : onlyDigits;
        if (!digits) return;

        const display = raw.trim();
        cachedDigits = digits;
        cachedDisplay = display;
        applyContactData(display, digits);
      })
      .catch(() => {
        // Keep SSR fallback number on network error
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}

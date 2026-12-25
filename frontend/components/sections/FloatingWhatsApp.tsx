import { MessageCircle } from "lucide-react";
import { getWhatsAppOrderUrl } from "@/config/seo";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppOrderUrl()}
      data-whatsapp-link=""
      data-whatsapp-text="Hi Vape Shop Nagpur, I would like to place an order."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg ring-2 ring-white/80 transition hover:scale-105 hover:bg-[#20bd5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FD08FC]"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}

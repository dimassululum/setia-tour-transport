import { MessageCircle } from "lucide-react";

import { waLink, site } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(
        `Halo Admin ${site.name}, saya mau tanya-tanya soal layanan travel, sewa mobil, dan paket wisata.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Admin ABM Trans via WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-whatsapp-foreground shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat Admin</span>
    </a>
  );
}

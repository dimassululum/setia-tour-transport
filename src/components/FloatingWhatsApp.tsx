import { MessageCircle } from "lucide-react";

import { site, waLink } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(
        `Halo ${site.name},\n\nSaya ingin konsultasi mengenai paket wisata atau sewa armada di Malang / Batu / Bromo.\n\nTerima kasih.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Konsultasi ${site.name} via WhatsApp`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-whatsapp-foreground shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Konsultasi WA</span>
    </a>
  );
}

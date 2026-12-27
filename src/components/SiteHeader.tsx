import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/lib/site";

const nav = [
  { to: "/", label: "Beranda" },
  { to: "/paket-wisata-bromo", label: "Paket Wisata" },
  { to: "/sewa-mobil-malang", label: "Armada" },
  { to: "/blog", label: "Blog" },
  { to: "/tentang-kami", label: "Tentang Kami" },
  { to: "/kontak", label: "Kontak" },
] as const;

const defaultWaMessage =
  `Halo ${site.name},\n\nSaya ingin konsultasi mengenai rencana perjalanan wisata di Malang / Batu / Bromo.\n\nTerima kasih.`;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur">
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
        <Link to="/" className="min-w-0" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi Utama">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Button variant="hero" size="sm" className="hidden sm:inline-flex" asChild>
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle /> WhatsApp
            </a>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/80 bg-background lg:hidden" aria-label="Navigasi Mobile">
          <div className="container-page grid gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary/60"
                activeProps={{ className: "bg-secondary text-foreground font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-border/70 pt-3 sm:hidden">
              <Button variant="hero" size="default" className="w-full" asChild>
                <a
                  href={waLink(defaultWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <MessageCircle /> Konsultasi via WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

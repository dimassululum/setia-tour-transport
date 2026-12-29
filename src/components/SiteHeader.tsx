import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site, waLink } from "@/lib/site";

const desktopNav = [
  { to: "/", label: "Beranda" },
  { to: "/paket-wisata-bromo", label: "Paket Wisata" },
  { to: "/sewa-mobil-malang", label: "Armada" },
  { to: "/tentang-kami", label: "Tentang & Kontak" },
] as const;

const mobileNav = [
  { to: "/", label: "Beranda" },
  { to: "/paket-wisata-bromo", label: "Paket Wisata" },
  { to: "/sewa-mobil-malang", label: "Armada" },
  { to: "/blog", label: "Blog" },
  { to: "/tentang-kami", label: "Tentang & Kontak" },
] as const;

const defaultWaMessage =
  `Halo ${site.name},\n\nSaya ingin konsultasi mengenai rencana perjalanan wisata di Malang / Batu / Bromo.\n\nTerima kasih.`;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0F2A44] text-white">
      <div className="container-page flex items-center justify-between gap-4 py-2.5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          to="/"
          className="inline-flex min-w-0 items-center justify-self-start"
          onClick={() => setOpen(false)}
        >
          <BrandLogo variant="inverted" showSubtitle={false} />
        </Link>

        <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Navigasi Utama">
          {desktopNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3.5 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
              activeProps={{ className: "text-white font-semibold" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 justify-self-end">
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center justify-center gap-2 rounded-full bg-[#D96B16] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C25B0E] lg:inline-flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-[10px] border border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white lg:hidden"
                aria-label="Buka menu navigasi"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              data-site-theme="setia"
              className="flex w-[82vw] max-w-[320px] flex-col p-0"
            >
              <SheetTitle className="sr-only">Navigasi {site.name}</SheetTitle>
              <SheetDescription className="sr-only">
                Menu utama website {site.name}.
              </SheetDescription>

              <div className="border-b border-border px-5 py-4 pr-12">
                <Link to="/" onClick={() => setOpen(false)} className="inline-flex items-center">
                  <BrandLogo showSubtitle={false} />
                </Link>
              </div>

              <nav
                aria-label="Navigasi Mobile"
                className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5"
              >
                {mobileNav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3.5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                    activeProps={{
                      className: "bg-secondary text-foreground font-semibold",
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-border p-4">
                <a
                  href={waLink(defaultWaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#D96B16] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C25B0E]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

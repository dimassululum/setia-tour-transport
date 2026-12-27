import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";

import logoAbm from "@/assets/logo-abm.jpg";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/lib/site";

const nav = [
  { to: "/", label: "Beranda" },
  { to: "/travel-malang-juanda", label: "Travel Juanda" },
  { to: "/sewa-mobil-malang", label: "Sewa Mobil" },
  { to: "/paket-wisata-bromo", label: "Paket Wisata" },
  { to: "/tentang-kami", label: "Tentang Kami" },
  { to: "/blog", label: "Blog" },
  { to: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5" onClick={() => setOpen(false)}>
          <img
            src={logoAbm}
            alt="Logo ABM Trans"
            width={80}
            height={80}
            className="h-10 w-10 shrink-0 rounded-xl bg-black object-cover"
          />
          <span className="block min-w-0 truncate font-display text-base font-bold leading-tight">
            {site.name}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 lg:flex">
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
              href={waLink(`Halo Admin ${site.name}, saya mau cek ketersediaan.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Phone /> Pesan Sekarang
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
        <nav className="border-t border-border/70 bg-background lg:hidden">
          <div className="container-page grid gap-1 py-3">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground"
                activeProps={{ className: "bg-secondary text-foreground font-semibold" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

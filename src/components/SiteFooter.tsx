import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Phone, User } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { site, waLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-ink-foreground/10 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <BrandLogo variant="onInk" />
          <p className="mt-4 text-xs font-semibold text-amber-300">
            {site.tagline}
          </p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-foreground/70">
            Paket private trip keluarga, corporate gathering, kunjungan dinas, hingga sewa armada
            berbadan hukum resmi di Malang Raya.
          </p>
          <p className="mt-3 text-xs text-ink-foreground/60">
            {site.legalEntity} &middot; No. Izin Wisata: {site.licenseNumber}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-3 py-2 text-xs font-semibold transition-colors hover:bg-ink-foreground/10"
            >
              <Instagram className="h-4 w-4" /> {site.instagramHandle}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Menu</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link to="/" className="transition-colors hover:text-ink-foreground">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/paket-wisata-bromo" className="transition-colors hover:text-ink-foreground">
                Paket Wisata
              </Link>
            </li>
            <li>
              <Link to="/sewa-mobil-malang" className="transition-colors hover:text-ink-foreground">
                Armada
              </Link>
            </li>
            <li>
              <Link to="/blog" className="transition-colors hover:text-ink-foreground">
                Blog &amp; Tips Wisata
              </Link>
            </li>
            <li>
              <Link to="/tentang-kami" className="transition-colors hover:text-ink-foreground">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link to="/kontak" className="transition-colors hover:text-ink-foreground">
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Kontak &amp; Alamat</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/70">
            <li className="flex gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <a
                href={waLink(`Halo ${site.name}, saya ingin konsultasi perjalanan wisata.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink-foreground"
              >
                WA: {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>
                {site.phoneSecondary} &middot; Kantor: {site.officePhone}
              </span>
            </li>
            <li className="flex gap-2">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>Kontak Person: {site.contactPerson}</span>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{site.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5">
        <p className="container-page text-xs text-ink-foreground/55">
          &copy; {new Date().getFullYear()} {site.shortTitle} &mdash; {site.legalEntity}
        </p>
      </div>
    </footer>
  );
}

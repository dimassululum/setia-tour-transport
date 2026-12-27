import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle, Music2 } from "lucide-react";

import logoAbm from "@/assets/logo-abm.jpg";
import { site, waLink } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={logoAbm}
              alt="Logo ABM Trans"
              width={80}
              height={80}
              className="h-10 w-10 shrink-0 rounded-xl bg-black object-cover"
            />
            <span className="font-display text-lg font-bold">{site.name}</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-ink-foreground/70">
            Jasa travel reguler Malang - Juanda, sewa mobil &amp; Hiace, serta paket wisata Bromo dan
            Malang. Layanan door to door, unit tahun muda, pasti berangkat.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-3 py-2 text-xs font-semibold hover:bg-ink-foreground/10"
            >
              <Instagram className="h-4 w-4" /> {site.instagramHandle}
            </a>
            <a
              href={site.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-3 py-2 text-xs font-semibold hover:bg-ink-foreground/10"
            >
              <Music2 className="h-4 w-4" /> TikTok
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Layanan</h3>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            <li>
              <Link to="/travel-malang-juanda">Travel Malang - Juanda</Link>
            </li>
            <li>
              <Link to="/sewa-mobil-malang">Sewa Mobil &amp; Hiace</Link>
            </li>
            <li>
              <Link to="/paket-wisata-bromo">Paket Wisata Bromo</Link>
            </li>
            <li>
              <Link to="/blog">Blog &amp; Tips Wisata</Link>
            </li>
            <li>
              <Link to="/tentang-kami">Tentang Kami</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Kontak</h3>
          <ul className="mt-4 space-y-3 text-sm text-ink-foreground/70">
            <li className="flex gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={waLink("Halo Admin ABM Trans")} target="_blank" rel="noopener noreferrer">
                {site.whatsappDisplay}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {site.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5">
        <p className="container-page text-xs text-ink-foreground/50">
          &copy; {new Date().getFullYear()} {site.name}. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}

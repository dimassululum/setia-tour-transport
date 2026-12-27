import { Link } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

import { BrandLogo } from "@/components/BrandLogo";
import { site, waLink } from "@/lib/site";

const footerLinks = [
  { to: "/", label: "Beranda" },
  { to: "/paket-wisata-bromo", label: "Paket Wisata" },
  { to: "/sewa-mobil-malang", label: "Armada" },
  { to: "/blog", label: "Blog" },
  { to: "/tentang-kami", label: "Tentang & Kontak" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#0F2A44] text-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <Link to="/" className="inline-block">
            <BrandLogo variant="inverted" />
          </Link>
          <a
            href={site.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex max-w-sm items-start gap-2.5 text-sm leading-relaxed text-slate-300 transition-colors hover:text-white"
          >
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <span>{site.address}</span>
          </a>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            <Instagram className="h-4 w-4 shrink-0 text-amber-300" />
            <span>{site.instagramHandle}</span>
          </a>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Menu</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {footerLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Kontak</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 shrink-0 text-amber-300" />
              <a
                href={waLink(`Halo ${site.name}, saya ingin konsultasi perjalanan wisata.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white transition-colors hover:text-amber-300"
              >
                {site.whatsappDisplay} (WhatsApp)
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-300" />
              <a href="tel:+623415032106" className="transition-colors hover:text-white">
                {site.officePhone} (Kantor)
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{site.operational}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col gap-1 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.shortTitle}</p>
          <p>No. Izin Wisata: {site.licenseNumber}</p>
        </div>
      </div>
    </footer>
  );
}

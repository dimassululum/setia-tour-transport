import { createFileRoute } from "@tanstack/react-router";
import { Building2, Instagram, MapPin, MessageCircle, Phone, User } from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { PageHero, Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { site, waLink } from "@/lib/site";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: `Kontak & Reservasi — ${site.shortTitle}` },
      {
        name: "description",
        content:
          "Hubungi Setia Tour & Transport (PT. SAM JAYA MAKMUR) di Sengkaling Malang untuk konsultasi paket wisata Bromo, Batu, Malang, dan sewa armada.",
      },
      { property: "og:title", content: `Kontak & Reservasi — ${site.shortTitle}` },
      {
        property: "og:description",
        content:
          "WhatsApp 0818-0387-2387, Telepon Kantor 0341-5032106, Kontak Person Ronal Setiawan, Jl. Melati III No. 2, Sengkaling, Malang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Hubungi Kami"
        title={`Kantor & Kontak Resmi ${site.name}`}
        desc="Hubungi kami langsung untuk konsultasi paket wisata, sewa armada, atau permintaan penawaran instansi."
      >
        <Button variant="hero" size="lg" asChild>
          <a
            href={waLink(
              `Halo ${site.name},\n\nSaya ingin konsultasi mengenai layanan paket wisata atau sewa armada di Malang.\n\nTerima kasih.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle /> Konsultasi via WhatsApp
          </a>
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow="Informasi Resmi" title="Cara menghubungi kami" />
            <div className="mt-6 space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Alamat Kantor",
                  value: site.address,
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp Resmi",
                  value: `${site.whatsappDisplay} (WA)`,
                },
                {
                  icon: Phone,
                  label: "Telepon & Kantor",
                  value: `${site.phoneSecondary} • ${site.officePhone} (Kantor)`,
                },
                {
                  icon: User,
                  label: "Kontak Person",
                  value: site.contactPerson,
                },
                {
                  icon: Building2,
                  label: "Legalitas Usaha",
                  value: `${site.legalEntity} • No. Izin Wisata ${site.licenseNumber}`,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-soft"
                >
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="outline" asChild>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Instagram /> {site.instagramHandle}
                </a>
              </Button>
            </div>
          </div>

          <BookingForm
            title="Kirim Pesan Cepat"
            subtitle="Isi detail singkat rencana perjalanan Anda untuk langsung terhubung ke WhatsApp kami."
          />
        </div>
      </Section>
    </>
  );
}

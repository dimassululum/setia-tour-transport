import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  Clock,
  HeartHandshake,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";

import { BookingForm } from "@/components/BookingForm";
import { Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const Route = createFileRoute("/tentang-kami")({
  head: () => ({
    meta: [
      { title: `Tentang Kami & Kontak — ${site.name} (${site.legalEntity})` },
      {
        name: "description",
        content:
          "Profil, legalitas resmi PT. SAM JAYA MAKMUR (No. Izin Wisata 9120206131902), lokasi kantor Sengkaling Malang, dan kontak reservasi Setia Tour & Transport.",
      },
      { property: "og:title", content: `Tentang Kami & Kontak — ${site.name}` },
      {
        property: "og:description",
        content:
          "WhatsApp 0818-0387-2387, Telepon Kantor 0341-5032106, Kontak Person Ronal Setiawan, Jl. Melati III No. 2, Sengkaling, Malang.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: ShieldCheck,
    title: "Berbadan hukum resmi",
    desc: `Beroperasi di bawah ${site.legalEntity} (No. Izin Wisata ${site.licenseNumber}), siap mendukung kebutuhan pribadi maupun administrasi instansi.`,
  },
  {
    icon: Award,
    title: "5+ tahun pengalaman",
    desc: "Telah mendampingi ribuan wisatawan domestik hingga mancanegara untuk private trip hingga rombongan besar.",
  },
  {
    icon: Users,
    title: "Armada terawat & kru lokal",
    desc: "Unit mobil, Hiace/Elf, hingga Bus Pariwisata dirawat rutin dengan sopir lokal yang menguasai jalur Malang, Batu, dan Bromo.",
  },
  {
    icon: HeartHandshake,
    title: "Fleksibel & transparan",
    desc: "Rute, jadwal kegiatan, dan pilihan hotel dapat disesuaikan kebutuhan rombongan dengan rincian biaya jelas sejak awal.",
  },
] as const;

function AboutPage() {
  return (
    <>
      <Section tone="sand" className="border-b border-border/70 py-10 sm:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">Tentang {site.name}</span>
            <h1 className="mt-2.5 text-2xl font-bold leading-tight text-foreground sm:text-4xl">
              Teman Setia Perjalanan Wisata Anda di Malang Raya
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Lebih dari 5 tahun mendampingi ribuan wisatawan perorangan, keluarga, hingga
              rombongan perusahaan dan instansi menjelajahi keindahan Gunung Bromo, Kota Malang,
              dan Kota Batu dengan layanan yang rapi, aman, dan berkesan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="#kontak">Hubungi Kami</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/paket-wisata-bromo">Lihat Paket Wisata</Link>
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
              Legalitas Usaha
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                <dt className="text-muted-foreground">Badan Hukum</dt>
                <dd className="text-right font-semibold text-foreground">{site.legalEntity}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                <dt className="text-muted-foreground">No. Izin Wisata</dt>
                <dd className="text-right font-semibold text-foreground">{site.licenseNumber}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                <dt className="text-muted-foreground">Lokasi Kantor</dt>
                <dd className="text-right font-semibold text-foreground">
                  {site.addressDistrict}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground">Kontak Person</dt>
                <dd className="text-right font-semibold text-foreground">{site.contactPerson}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Komitmen Kami"
          title="Layanan tertata rapi dari konsultasi hingga kepulangan"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-pine-soft text-pine">
                <v.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand" className="scroll-mt-20">
        <div id="kontak" className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Kontak & Lokasi"
              title="Kantor Resmi Sengkaling, Malang"
            />

            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  label: "Alamat Kantor",
                  value: site.address,
                },
                {
                  icon: MessageCircle,
                  label: "WhatsApp & Telepon",
                  value: `${site.whatsappDisplay} (WA) · ${site.phoneSecondary} · ${site.officePhone} (Kantor)`,
                },
                {
                  icon: Clock,
                  label: "Jam Operasional",
                  value: site.operational,
                },
                {
                  icon: User,
                  label: "Kontak Person",
                  value: site.contactPerson,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex gap-3.5 rounded-2xl border border-border/80 bg-card p-4 shadow-soft"
                >
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft">
              <iframe
                src={site.googleMapsEmbedUrl}
                title="Peta Lokasi Kantor Setia Tour & Transport di Sengkaling, Malang"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 px-4 py-3 text-xs">
                <a
                  href={site.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Buka di Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Instagram className="h-3.5 w-3.5" /> {site.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div data-hide-fab="true" className="lg:self-start">
            <BookingForm
              title="Kirim Pesan Cepat"
              subtitle=""
            />
          </div>
        </div>
      </Section>
    </>
  );
}

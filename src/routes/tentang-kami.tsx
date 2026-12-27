import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Clock, HeartHandshake, Instagram, ShieldCheck, Users } from "lucide-react";

import imgGroup from "@/assets/setia-bromo-group.jpg";
import imgMpv from "@/assets/setia-armada-mpv-batu.jpg";
import imgPantai from "@/assets/setia-pantai-malang.jpg";
import imgBus from "@/assets/setia-armada-bus.jpg";
import { Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const Route = createFileRoute("/tentang-kami")({
  head: () => ({
    meta: [
      { title: `Tentang ${site.name} — ${site.legalEntity}` },
      {
        name: "description",
        content:
          "Lebih dari 5 tahun mendampingi wisatawan perorangan, keluarga, hingga perusahaan dan instansi menjelajahi Gunung Bromo, Malang, dan Batu secara resmi.",
      },
      { property: "og:title", content: `Tentang ${site.name} — ${site.legalEntity}` },
      {
        property: "og:description",
        content:
          "Profil & legalitas usaha Setia Tour & Transport (PT. SAM JAYA MAKMUR, No. Izin Wisata 9120206131902).",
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

const galleryPhotos = [
  {
    src: imgGroup,
    alt: "Rombongan wisata di penanjakan Gunung Bromo",
  },
  {
    src: imgMpv,
    alt: "Kebun apel dan perbukitan Batu Malang",
  },
  {
    src: imgPantai,
    alt: "Pantai selatan Kabupaten Malang",
  },
  {
    src: imgBus,
    alt: "Armada bus pariwisata Setia Tour & Transport di Malang",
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
                <Link to="/kontak">Hubungi Kami</Link>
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
          desc="Setiap perjalanan disiapkan dengan standar operasional jelas untuk kenyamanan keluarga maupun rombongan instansi."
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

      <Section tone="sand">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Dokumentasi"
            title="Momen Bersama Tamu Kami"
            desc="Cuplikan perjalanan wisata bersama keluarga, komunitas, perusahaan, dan instansi di Malang Raya."
          />
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            <Instagram className="h-4 w-4" />
            <span>{site.instagramHandle}</span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {galleryPhotos.map((photo) => (
            <div
              key={photo.alt}
              className="aspect-[4/3] overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                width={1000}
                height={750}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Klien Kami"
          title="Dipercaya Perusahaan, Dinas & Lembaga Pendidikan"
          desc="Portofolio sebagian klien korporat, instansi pemerintahan, rumah sakit, dan sekolah yang telah bekerja sama bersama kami."
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {site.clients.map((clientName) => (
            <div
              key={clientName}
              className="rounded-xl border border-border/80 bg-sand px-3.5 py-3.5 text-center text-xs font-semibold text-foreground"
            >
              {clientName}
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: ShieldCheck, label: "Badan Hukum", value: `${site.legalEntity} (${site.licenseNumber})` },
            { icon: Clock, label: "Layanan", value: "Private Trip, Corporate & Dinas, Sewa Armada" },
            { icon: Users, label: "Alamat Kantor", value: site.address },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border/80 bg-card p-6 shadow-soft"
            >
              <span className="eyebrow">{item.label}</span>
              <p className="mt-3 text-sm font-semibold text-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

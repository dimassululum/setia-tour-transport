import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BusFront,
  Compass,
  MessageCircle,
  Star,
} from "lucide-react";

import busArmadaImg from "@/assets/setia-armada-bus.jpg";
import heroBromoImg from "@/assets/setia-bromo-sunrise.jpg";
import groupBromoImg from "@/assets/setia-bromo-group.jpg";
import { BookingForm } from "@/components/BookingForm";
import { ClientMarquee } from "@/components/ClientMarquee";
import { Section, SectionHeading } from "@/components/blocks";
import { fleet } from "@/data/fleet";
import { tourPackages } from "@/data/tours";
import { site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Setia Tour & Transport Malang — Paket Wisata Bromo, Malang, Batu & Sewa Armada",
      },
      {
        name: "description",
        content:
          "Paket private trip keluarga, corporate gathering, kunjungan dinas, hingga sewa armada berbadan hukum resmi PT. SAM JAYA MAKMUR di Malang Raya.",
      },
      {
        property: "og:title",
        content: "Setia Tour & Transport Malang — PT. SAM JAYA MAKMUR",
      },
      {
        property: "og:description",
        content:
          "Jelajahi Bromo, Malang & Batu dengan nyaman dan berkesan. Berpengalaman 5+ tahun, izin wisata resmi No. 9120206131902.",
      },
    ],
  }),
  component: Home,
});

const advantages = [
  {
    number: "01",
    title: "Armada Terawat & Kru Lokal",
    desc: "Unit dirawat rutin bersama sopir lokal yang hafal jalur Bromo, Malang, dan Batu.",
  },
  {
    number: "02",
    title: "Rute & Hotel Fleksibel",
    desc: "Jadwal, destinasi, dan kelas akomodasi bebas disesuaikan kebutuhan rombongan.",
  },
  {
    number: "03",
    title: "Biaya Transparan Sejak Awal",
    desc: "Rincian estimasi jelas sejak awal tanpa biaya tambahan tersembunyi.",
  },
] as const;

const featuredPackages = tourPackages.filter((pkg) => pkg.featured);

function GoogleGIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.22 7.22 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

function HeroTopographyPattern() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 760"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-[#0F2A44] opacity-[0.055]"
    >
      {/* Top-left organic mountain contour rings */}
      <g stroke="currentColor" strokeWidth="1.25">
        <path d="M-90 40 C 10 -20, 140 -10, 175 68 C 208 142, 130 220, 42 232 C -35 242, -98 188, -110 112" />
        <path d="M-120 10 C 30 -75, 225 -50, 268 72 C 306 180, 198 292, 62 308 C -52 321, -135 245, -148 130" />
        <path d="M-150 -25 C 55 -135, 315 -92, 365 76 C 410 225, 272 368, 86 392 C -70 412, -172 310, -185 150" />
        <path d="M-170 -65 C 95 -190, 410 -128, 468 84 C 520 272, 355 448, 118 480 C -80 506, -205 385, -220 180" />
        <path d="M-190 -110 C 145 -245, 515 -162, 578 96 C 635 325, 442 536, 155 574 C -85 606, -238 465, -255 215" />
      </g>

      {/* Subtle mid-canvas elevation sweep */}
      <g stroke="currentColor" strokeWidth="1.1">
        <path d="M-40 650 C 140 580, 285 695, 490 640 C 695 585, 835 455, 1045 485 C 1225 510, 1340 420, 1500 375" />
        <path d="M-40 715 C 165 645, 320 755, 535 695 C 745 635, 885 515, 1095 548 C 1275 576, 1385 490, 1510 445" />
      </g>

      {/* Bottom-right concentric ridge contours */}
      <g stroke="currentColor" strokeWidth="1.25">
        <path d="M1195 790 C 1150 695, 1215 580, 1320 555 C 1425 530, 1515 605, 1525 710" />
        <path d="M1115 805 C 1055 675, 1142 522, 1288 488 C 1435 454, 1555 555, 1568 698" />
        <path d="M1028 820 C 958 655, 1068 462, 1255 418 C 1442 374, 1595 505, 1612 688" />
        <path d="M935 835 C 858 632, 992 400, 1222 346 C 1450 292, 1635 452, 1655 675" />
      </g>

      {/* Top-right soft secondary crest */}
      <g stroke="currentColor" strokeWidth="1.1">
        <path d="M1080 -60 C 1130 55, 1275 115, 1395 62 C 1475 26, 1515 -35, 1500 -95" />
        <path d="M995 -75 C 1060 95, 1265 182, 1435 112 C 1545 66, 1595 -20, 1575 -110" />
      </g>
    </svg>
  );
}

function Home() {
  return (
    <>
      <section
        id="hero-section"
        className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8F7F4] text-[#0F2A44]"
      >
        <HeroTopographyPattern />

        <div className="container-page relative py-8 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h1 className="text-[1.65rem] font-extrabold leading-[1.16] text-[#0F2A44] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.13]">
                Jelajahi Bromo, Malang &amp; Batu dengan Nyaman dan Berkesan
              </h1>
              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:mt-5 lg:text-[1.0625rem]">
                Paket private trip keluarga, corporate gathering, hingga sewa armada berbadan hukum
                resmi di Malang Raya.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3">
                <a
                  href="#konsultasi"
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#D96B16] px-3.5 text-[11.5px] font-semibold text-white shadow-sm transition-colors hover:bg-[#C25B0E] sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
                <Link
                  to="/paket-wisata-bromo"
                  className="inline-flex h-9 items-center justify-center gap-1 rounded-full border border-[#0F2A44]/40 bg-transparent px-3.5 text-[11.5px] font-semibold text-[#0F2A44] transition-colors hover:border-[#0F2A44] hover:bg-[#0F2A44]/5 sm:h-12 sm:gap-2 sm:px-6 sm:text-sm"
                >
                  <span>Lihat Paket Wisata</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                </Link>
              </div>

              <dl className="mt-5 grid grid-cols-3 gap-2.5 rounded-[14px] border border-slate-200/80 bg-white/80 p-3 sm:mt-10 sm:gap-6 sm:rounded-none sm:border-0 sm:border-t sm:border-slate-300/80 sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-6">
                {[
                  ["Pengalaman", site.experience],
                  ["Badan Hukum", site.legalEntity],
                  ["Izin Wisata Resmi", `No. ${site.licenseNumber}`],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-500 sm:text-[11px]">
                      {label}
                    </dt>
                    <dd className="mt-1 break-words font-display text-[11px] font-bold leading-snug text-[#0F2A44] sm:text-sm">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 aspect-[16/10] overflow-hidden rounded-[14px] bg-slate-200 shadow-soft sm:rounded-2xl">
                  <img
                    src={heroBromoImg}
                    alt="Pemandangan matahari terbit Gunung Bromo dan Gunung Batok di Jawa Timur"
                    width={1600}
                    height={1000}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-[14px] bg-slate-200 shadow-soft sm:rounded-2xl">
                  <img
                    src={busArmadaImg}
                    alt="Armada Bus Pariwisata Setia Tour & Transport"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-[14px] bg-slate-200 shadow-soft sm:rounded-2xl">
                  <img
                    src={groupBromoImg}
                    alt="Dokumentasi rombongan wisata menikmati pemandangan Gunung Bromo"
                    width={1200}
                    height={900}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section tone="ink" className="bg-navy">
        <div className="max-w-2xl">
          <span className="eyebrow">Layanan Kami</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Pilih Layanan Sesuai Rombongan Anda
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Link
            to="/paket-wisata-bromo"
            className="group rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.1]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-white/12 text-amber-300">
              <Compass className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">Private Trip</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Liburan keluarga &amp; pasangan ke Bromo, Malang, dan Batu tanpa digabung peserta lain.
            </p>
          </Link>

          <Link
            to="/paket-wisata-bromo"
            search={{ kategori: "corporate" }}
            className="group rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.1]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-white/12 text-amber-300">
              <Building2 className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">Corporate &amp; Dinas</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Gathering perusahaan, kunjungan kerja, dan study tour dengan penawaran resmi PT.
            </p>
          </Link>

          <Link
            to="/sewa-mobil-malang"
            className="group rounded-2xl border border-white/15 bg-white/[0.06] p-6 transition-all hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.1]"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[10px] bg-white/12 text-amber-300">
              <BusFront className="h-5 w-5" />
            </span>
            <h3 className="mt-5 text-xl font-bold text-white">Sewa Armada</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Mobil keluarga, Hiace/Elf, hingga Bus Pariwisata lengkap dengan sopir dan kru.
            </p>
          </Link>
        </div>
      </Section>

      <Section tone="sand">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Paket Tour Favorit"
            title="Pilihan Paket Wisata Terbaik"
          />
          <Link
            to="/paket-wisata-bromo"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            Lihat semua {tourPackages.length} paket <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredPackages.map((tour) => (
            <Link
              key={tour.slug}
              to="/paket-wisata-bromo/$slug"
              params={{ slug: tour.slug }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={tour.image}
                  alt={tour.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-md bg-background/95 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm">
                  {tour.duration}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug text-foreground">
                    {tour.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {tour.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-4">
                  <span className="text-sm font-bold text-pine">
                    {tour.price === "Konsultasi WA"
                      ? "Tanya estimasi"
                      : `${tour.price}${tour.priceNote ? ` ${tour.priceNote}` : ""}`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-primary">
                    Lihat Program <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Armada Kami"
            title="Pilihan Armada Siap Jalan"
          />
          <Link
            to="/sewa-mobil-malang"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            Lihat detail armada <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {fleet.map((v) => (
            <Link
              key={v.slug}
              to="/sewa-mobil-malang"
              className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="aspect-[16/10] overflow-hidden bg-secondary">
                <img
                  src={v.image}
                  alt={v.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={750}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-bold text-foreground">
                    {v.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{v.badge}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Keunggulan Kami"
              title={`Kenapa Memilih ${site.name}?`}
            />
            <div className="mt-6 overflow-hidden rounded-2xl border border-border/80 shadow-soft">
              <img
                src={groupBromoImg}
                alt="Dokumentasi rombongan wisata menikmati matahari terbit di Gunung Bromo"
                loading="lazy"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="divide-y divide-border rounded-2xl border border-border/80 bg-card px-6 shadow-soft lg:col-span-7">
            {advantages.map((item) => (
              <div key={item.number} className="flex items-start gap-4 py-6">
                <span className="pt-0.5 font-display text-sm font-bold text-primary">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Ulasan Pelanggan"
            title="Apa Kata Tamu Kami"
          />

          <a
            href={site.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-3.5 rounded-2xl border border-border/80 bg-card px-4 py-3 shadow-soft transition-colors hover:border-navy/30"
          >
            <GoogleGIcon />
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-lg font-extrabold text-foreground">
                  {site.googleRating.score}
                </span>
                <div className="flex items-center gap-0.5 text-amber-500" aria-label="Rating 4.6 dari 5 bintang">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {site.googleRating.count} ulasan di Google Maps
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
          </a>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {site.testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between rounded-2xl border border-border/80 bg-sand/70 p-6 shadow-soft"
            >
              <div>
                <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-border/70 pt-4">
                <p className="font-display text-sm font-bold text-foreground">{item.author}</p>
                <p className="text-xs text-muted-foreground">{item.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="max-w-2xl">
          <span className="eyebrow">Klien Kami</span>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Dipercaya Perusahaan, Instansi &amp; Ribuan Wisatawan
          </h2>
        </div>
        <div className="mt-10">
          <ClientMarquee />
        </div>
      </Section>

      <Section className="scroll-mt-20">
        <div id="konsultasi" className="mx-auto max-w-2xl">
          <SectionHeading
            eyebrow="Konsultasi & Custom Trip"
            title="Siap Merencanakan Perjalanan atau Ingin Custom Rute?"
            center
          />
          <BookingForm
            defaultService="wisata"
            title="Form Konsultasi Perjalanan"
            subtitle=""
            className="mt-8"
          />
        </div>
      </Section>
    </>
  );
}

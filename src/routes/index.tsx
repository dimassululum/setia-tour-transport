import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BusFront,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  User,
} from "lucide-react";

import heroBromoImg from "@/assets/setia-bromo-sunrise.jpg";
import groupBromoImg from "@/assets/setia-bromo-group.jpg";
import { BookingForm } from "@/components/BookingForm";
import { Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { posts, formatDate } from "@/data/blog";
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
    title: "Berbadan Hukum Resmi",
    desc: `Beroperasi di bawah ${site.legalEntity} dengan No. Izin Wisata ${site.licenseNumber}—aman untuk kebutuhan pribadi maupun administrasi instansi.`,
  },
  {
    number: "02",
    title: "Berpengalaman Lebih dari 5 Tahun",
    desc: "Telah melayani ribuan wisatawan domestik hingga mancanegara, mulai dari private trip hingga rombongan besar.",
  },
  {
    number: "03",
    title: "Armada Terawat & Kru Lokal",
    desc: "Unit mobil dan bus dirawat rutin, didampingi sopir lokal yang menguasai jalur wisata Bromo, Malang, dan Batu.",
  },
  {
    number: "04",
    title: "Fleksibel & Transparan",
    desc: "Rute, jadwal, dan pilihan hotel dapat disesuaikan kebutuhan rombongan dengan rincian biaya jelas sejak awal.",
  },
] as const;

const featuredPackages = tourPackages.filter((pkg) => pkg.featured);

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <img
          src={heroBromoImg}
          alt="Pemandangan matahari terbit Gunung Bromo dan Gunung Batok di Jawa Timur"
          width={1600}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />

        <div className="container-page relative py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
              <span className="h-px w-6 bg-amber-300" aria-hidden="true" />
              Travel &amp; Transport Resmi Malang
            </p>
            <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] text-white sm:text-5xl">
              Jelajahi Bromo, Malang &amp; Batu dengan Nyaman dan Berkesan
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-foreground/85 sm:text-lg">
              Paket private trip keluarga, corporate gathering, hingga sewa armada berbadan hukum
              resmi di Malang Raya.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <a href="#konsultasi">
                  <MessageCircle /> Konsultasi via WhatsApp
                </a>
              </Button>
              <Button variant="onInk" size="lg" asChild>
                <Link to="/paket-wisata-bromo">
                  Lihat Paket Wisata <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-ink-foreground/15 pt-6 sm:gap-6 md:grid-cols-4">
            {[
              ["Pengalaman", site.experience],
              ["Badan Hukum", site.legalEntity],
              ["Izin Wisata Resmi", `No. ${site.licenseNumber}`],
              ["Layanan", "Private & Group Trip"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[11px] font-medium uppercase tracking-wider text-ink-foreground/65">
                  {label}
                </dt>
                <dd className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Pilih Layanan Sesuai Rombongan Anda"
          desc="Layanan wisata dan transportasi tertata rapi untuk keluarga, perusahaan, hingga instansi."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Link
            to="/paket-wisata-bromo"
            className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-pine-soft text-pine">
                  <Compass className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-pine-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-pine">
                  Keluarga
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">Private Trip</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Liburan keluarga &amp; pasangan ke Bromo, Malang, dan Batu tanpa digabung peserta
                lain.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
              Lihat paket <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            to="/paket-wisata-bromo"
            search={{ kategori: "corporate" }}
            className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-foreground">
                  <Building2 className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground">
                  B2B &amp; Instansi
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">Corporate &amp; Dinas</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Gathering perusahaan, kunjungan kerja, dan study tour dengan penawaran resmi PT.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
              Minta penawaran <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>

          <Link
            to="/sewa-mobil-malang"
            className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-foreground">
                  <BusFront className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Dalam &amp; Luar Kota
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">Sewa Armada</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Mobil keluarga, Hiace/Elf, hingga Bus Pariwisata lengkap dengan sopir dan kru.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
              Lihat armada <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </Section>

      <Section tone="sand">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Paket Tour Favorit"
            title="Pilihan Paket Wisata Terbaik"
            desc="Seluruh paket bersifat private trip dengan penjemputan fleksibel di Malang, Batu, maupun Surabaya."
          />
          <Link
            to="/paket-wisata-bromo"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            Lihat semua {tourPackages.length} paket <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    {tour.price}
                    {tour.priceNote ? ` ${tour.priceNote}` : ""}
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
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Keunggulan Kami"
              title={`Kenapa Memilih ${site.name}?`}
              desc="Komitmen kami sederhana: perjalanan yang tertata rapi, transparan sejak awal, dan nyaman untuk setiap peserta."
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
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="Cara Pemesanan"
          title="Mudahnya Merencanakan Liburan Bersama Kami"
          desc="Lima langkah praktis mulai dari memilih paket hingga berangkat menikmati perjalanan."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {site.bookingSteps.map((step, idx) => (
            <div
              key={step.step}
              className={`rounded-2xl border border-border/80 bg-card p-5 shadow-soft ${
                idx === site.bookingSteps.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <span className="font-display text-xs font-bold text-primary">{step.step}</span>
              <h3 className="mt-2 font-display text-sm font-bold text-foreground">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Klien Kami"
          title="Dipercaya Perusahaan, Instansi & Ribuan Wisatawan"
          desc="Sebagian perusahaan, dinas, dan lembaga pendidikan yang telah mempercayakan perjalanannya bersama kami."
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
      </Section>

      <Section tone="sand" className="scroll-mt-20">
        <div
          id="konsultasi"
          className="grid overflow-hidden rounded-3xl border border-border/80 bg-card shadow-lift lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between bg-ink p-7 text-ink-foreground sm:p-10 lg:col-span-5">
            <div>
              <span className="eyebrow">Konsultasi &amp; Custom Trip</span>
              <h2 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                Siap Merencanakan Perjalanan atau Ingin Custom Rute?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-foreground/75">
                Isi detail singkat di samping, tim kami di Malang akan langsung menyiapkan
                rekomendasi rute dan estimasi biaya melalui WhatsApp.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-ink-foreground/15 pt-6 text-sm text-ink-foreground/85">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>
                  WA: {site.whatsappDisplay} / Kantor: {site.officePhone}
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>Kontak Person: {site.contactPerson}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{site.addressShort}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm
              defaultService="wisata"
              title="Form Konsultasi Perjalanan"
              subtitle="Gratis konsultasi rute & estimasi biaya tanpa komitmen."
              className="rounded-none border-0 shadow-none"
            />
          </div>
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Blog & Tips"
            title={`Panduan perjalanan dari ${site.name}`}
            desc="Tips praktis sebelum berangkat ke Gunung Bromo, Kota Batu, dan destinasi Malang Raya."
          />
          <Link
            to="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-primary"
          >
            Semua artikel <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="p-6">
                <span className="eyebrow">{post.category}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug text-foreground">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{post.description}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {formatDate(post.date)} &middot; {post.readingTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BusFront,
  CarFront,
  DoorOpen,
  Instagram,
  Mountain,
  Music2,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import heroImg from "@/assets/hero-bromo-hiace.jpg";
import { BookingDrawer } from "@/components/BookingDrawer";
import { Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { fleet } from "@/data/fleet";
import { posts, formatDate } from "@/data/blog";
import { site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travel & Sewa Mobil Malang — ABM Trans, Pasti Berangkat" },
      {
        name: "description",
        content:
          "ABM Trans Malang: travel harian Malang - Juanda, sewa mobil & Hiace, paket wisata Bromo. Door to door, unit tahun muda, pasti berangkat.",
      },
      { property: "og:title", content: "Travel & Sewa Mobil Malang — ABM Trans" },
      {
        property: "og:description",
        content:
          "Layanan lengkap travel, rental armada, dan paket trip Bromo dari Malang. Cek ketersediaan langsung via WhatsApp.",
      },
    ],
  }),
  component: Home,
});

const pillars = [
  {
    icon: BusFront,
    title: "Travel Reguler",
    desc: "Rute Malang ↔ Bandara Juanda dan kota-kota Jawa Timur, berangkat setiap hari.",
    price: "Mulai Rp150.000 / orang",
    to: "/travel-malang-juanda",
  },
  {
    icon: CarFront,
    title: "Sewa Armada",
    desc: "Sigra, Avanza, Brio Matic, Innova Reborn, hingga Hiace Premio & Commuter.",
    price: "Harian, 3, 5, atau 9 hari",
    to: "/sewa-mobil-malang",
  },
  {
    icon: Mountain,
    title: "Paket Trip",
    desc: "Open Trip Bromo dan Private Trip wisata Malang dengan itinerary fleksibel.",
    price: "Open Trip Rp325.000 / orang",
    to: "/paket-wisata-bromo",
  },
] as const;

const advantages = [
  {
    icon: Sparkles,
    title: "Layanan Lengkap",
    desc: "Rental, travel harian, sampai paket wisata dalam satu pintu.",
  },
  {
    icon: DoorOpen,
    title: "Jemput & Antar Door to Door",
    desc: "Dijemput langsung dari rumah, hotel, atau lokasi Anda.",
  },
  {
    icon: Star,
    title: "Unit Tahun Muda",
    desc: "Armada bersih, terawat, dan nyaman untuk perjalanan jauh.",
  },
  {
    icon: ShieldCheck,
    title: "Pasti Berangkat",
    desc: "Jadwal yang sudah dikonfirmasi tetap jalan, tanpa rasa khawatir.",
  },
] as const;

const featuredFleet = ["brio-matic", "innova-reborn", "hiace-premio"]
  .map((slug) => fleet.find((v) => v.slug === slug))
  .filter((v): v is (typeof fleet)[number] => Boolean(v));

function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={heroImg}
          alt="Armada Hiace ABM Trans di jalur pegunungan dengan latar Gunung Bromo saat sunrise"
          width={1600}
          height={1008}
          className="absolute inset-0 h-full w-full object-cover object-[28%_center] sm:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/60 to-ink/30 lg:bg-ink/65" />
        <div className="container-page relative min-h-[calc(100svh-88px)] py-12 pb-16 sm:min-h-0 sm:py-20 lg:py-24">
          <div className="max-w-3xl text-ink-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/25 bg-ink-foreground/10 px-3 py-1.5 text-xs font-semibold">
              <Mountain className="h-4 w-4" /> Malang &amp; Jawa Timur
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] sm:text-5xl lg:text-6xl">
              Jasa Travel &amp; Wisata Malang Terpercaya — Layanan Lengkap, Pasti Berangkat
            </h1>
            <p className="mt-5 max-w-xl text-base text-ink-foreground/80 sm:text-lg">
              Armada mulai dari Brio sampai Hiace Premio, serta tersedia paket wisata Bromo, Ziarah
              Wali, dan banyak lagi.
            </p>
            <div className="mt-12 translate-y-[30vh] sm:mt-8 sm:translate-y-0">
              <div className="grid max-w-xl grid-cols-2 gap-3">
                <BookingDrawer
                  defaultService="travel"
                  lockService
                  title="Pesan Travel Malang - Juanda"
                  subtitle="Isi rute, tanggal, dan alamat penjemputan Anda."
                  triggerLabel="Pesan Travel"
                  triggerVariant="hero"
                  triggerClassName="h-12 w-full rounded-xl px-3 text-sm sm:h-13 sm:px-8 sm:text-base"
                />
                <Button
                  variant="onInk"
                  size="xl"
                  className="h-12 w-full px-3 text-sm sm:h-13 sm:px-8 sm:text-base"
                  asChild
                >
                  <Link to="/paket-wisata-bromo">Lihat Paket Wisata</Link>
                </Button>
              </div>
              <dl className="mt-2 grid max-w-xl grid-cols-3 gap-3 border-t border-ink-foreground/15 pt-6 sm:mt-9 sm:gap-4">
                {[
                  ["Setiap hari", "Jadwal travel"],
                  ["Door to door", "Antar-jemput"],
                  ["10+ Paket Wisata", "Jawa Timur"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="font-display text-base font-bold sm:text-lg">{value}</dt>
                    <dd className="text-xs text-ink-foreground/70">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Layanan Utama"
          title="Tiga pilar layanan ABM Trans"
          desc="Pilih layanan sesuai kebutuhan perjalanan Anda di Malang dan sekitarnya."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className="group rounded-2xl border border-border/70 bg-card p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <p className="mt-4 text-sm font-semibold text-primary">{p.price}</p>
              <span className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">
                Selengkapnya
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <SectionHeading
          eyebrow="Armada & Driver"
          title="Unit tahun muda, driver berlisensi"
          desc="Foto armada yang siap mengantar perjalanan Anda. Semua unit dicek rutin sebelum berangkat."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredFleet.map((v) => (
            <figure
              key={v.slug}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft"
            >
              <img
                src={v.image}
                alt={`Armada ${v.name} ABM Trans Malang`}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
              <figcaption className="p-5">
                <h3 className="font-display text-base font-bold">{v.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.seats}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Keunggulan"
          title="Kenapa memilih ABM Trans?"
          center
          desc="Empat hal yang membuat pelanggan Malang dan Jawa Timur kembali lagi."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((a) => (
            <div key={a.title} className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-sunrise text-primary-foreground">
                <a.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow">Media Sosial</span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Ikuti keseruan perjalanan kami setiap hari
            </h2>
            <p className="mt-3 max-w-xl text-ink-foreground/75">
              Dokumentasi trip Bromo, armada terbaru, dan promo terbatas kami bagikan lewat Instagram{" "}
              {site.instagramHandle} dan TikTok resmi ABM Trans.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button variant="hero" size="lg" asChild>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram /> Instagram
              </a>
            </Button>
            <Button variant="onInk" size="lg" asChild>
              <a href={site.tiktok} target="_blank" rel="noopener noreferrer">
                <Music2 /> TikTok
              </a>
            </Button>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Blog & Tips"
          title="Panduan perjalanan dari ABM Trans"
          desc="Tips praktis sebelum berangkat ke Bromo, Juanda, dan destinasi Malang lainnya."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to="/blog/$slug"
              params={{ slug: post.slug }}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6">
                <span className="eyebrow">{post.category}</span>
                <h3 className="mt-3 text-lg font-bold leading-snug">{post.title}</h3>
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

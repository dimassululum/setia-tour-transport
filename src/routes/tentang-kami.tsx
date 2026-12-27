import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, HeartHandshake, ShieldCheck, Users } from "lucide-react";

import { PageHero, Section, SectionHeading } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const Route = createFileRoute("/tentang-kami")({
  head: () => ({
    meta: [
      { title: "Tentang ABM Trans — Travel & Sewa Mobil Malang" },
      {
        name: "description",
        content:
          "Kenali ABM Trans, penyedia travel Malang - Juanda, sewa mobil, dan paket wisata Bromo dengan armada terawat dan driver berpengalaman.",
      },
      { property: "og:title", content: "Tentang ABM Trans — Travel & Sewa Mobil Malang" },
      {
        property: "og:description",
        content: "Profil ABM Trans: armada terawat, driver ramah, dan layanan perjalanan Malang 24 jam.",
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
    title: "Aman & terawat",
    desc: "Servis armada berkala dan pengecekan sebelum setiap keberangkatan.",
  },
  {
    icon: Users,
    title: "Driver berpengalaman",
    desc: "Menguasai rute Malang, Surabaya, Bromo, dan destinasi Jawa Timur.",
  },
  {
    icon: Clock,
    title: "Tepat waktu",
    desc: "Penjemputan door to door sesuai jadwal yang disepakati.",
  },
  {
    icon: HeartHandshake,
    title: "Harga transparan",
    desc: "Semua biaya dijelaskan sejak awal, tanpa tambahan mendadak.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title={`${site.name} — partner perjalanan Anda di Malang`}
        desc="Kami melayani travel harian Malang - Juanda, sewa mobil harian dan mingguan, serta paket wisata Bromo untuk keluarga, kantor, dan komunitas."
      >
        <Button variant="hero" size="lg" asChild>
          <Link to="/kontak">Hubungi Kami</Link>
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Cerita Kami"
              title="Berawal dari satu unit, kini melayani ribuan perjalanan"
            />
            <div className="mt-5 space-y-4 text-muted-foreground">
              <p>
                {site.name} berdiri di Kota Malang dengan satu tujuan sederhana: membuat perjalanan
                warga Malang dan wisatawan lebih mudah, nyaman, dan bisa diandalkan.
              </p>
              <p>
                Dari layanan antar-jemput Bandara Juanda, kini kami juga menyediakan sewa mobil dengan
                atau tanpa driver serta paket wisata Bromo dan destinasi Jawa Timur lainnya.
              </p>
              <p>
                Setiap pesanan ditangani langsung oleh admin kami lewat WhatsApp sehingga jadwal,
                armada, dan harga bisa dikonfirmasi dengan cepat.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
                <v.icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { label: "Layanan", value: "Travel, Sewa Mobil, Wisata" },
            { label: "Jam operasional", value: site.operational },
            { label: "Basis operasional", value: site.address },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-card p-6 shadow-soft">
              <span className="eyebrow">{item.label}</span>
              <p className="mt-3 font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Map, ShieldCheck, UserCheck, Users, Wrench } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { PageHero, Section, SectionHeading } from "@/components/blocks";
import { fleet, fleetServiceHighlights } from "@/data/fleet";
import { site } from "@/lib/site";

export const Route = createFileRoute("/sewa-mobil-malang")({
  head: () => ({
    meta: [
      { title: `Sewa Mobil & Bus Pariwisata Malang — ${site.name}` },
      {
        name: "description",
        content:
          "Sewa Mobil Keluarga/MPV, Minibus Hiace/Elf, hingga Bus Pariwisata Medium & Big Bus di Malang lengkap dengan sopir dan kru resmi PT. SAM JAYA MAKMUR.",
      },
      { property: "og:title", content: `Sewa Mobil & Bus Pariwisata Malang — ${site.name}` },
      {
        property: "og:description",
        content:
          "Unit terawat dengan sopir dan kru berpengalaman untuk perjalanan dalam maupun luar Kota Malang.",
      },
    ],
  }),
  component: SewaPage,
});

const fleetStandards = [
  { icon: Wrench, label: "Perawatan Rutin" },
  { icon: UserCheck, label: "Termasuk Sopir & Kru" },
  { icon: ShieldCheck, label: "Berbadan Hukum Resmi" },
  { icon: Map, label: "Dalam & Luar Kota" },
] as const;

function SewaPage() {
  return (
    <>
      <PageHero
        eyebrow="Armada Kami"
        title="Sewa Mobil & Bus Pariwisata Malang"
        desc="Unit terawat dengan sopir dan kru berpengalaman untuk perjalanan dalam maupun luar Kota Malang."
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          {fleet.map((v, idx) => (
            <article
              key={v.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-soft"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary">
                <img
                  src={v.image}
                  alt={v.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      idx === 2
                        ? "bg-secondary text-foreground"
                        : "bg-pine-soft text-pine"
                    }`}
                  >
                    {v.badge}
                  </span>
                  <h2 className="mt-3 font-display text-xl font-bold text-foreground">
                    {v.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.note}</p>

                  <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <Users className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                      <span>{v.seats}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                      <span>{v.serviceMode}</span>
                    </div>
                  </dl>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {v.facilities.map((f) => (
                      <li
                        key={f}
                        className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                      >
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border/70 pt-5">
                  <BookingDrawer
                    defaultService="sewa"
                    defaultUnit={v.name}
                    lockService
                    title={`Cek Ketersediaan ${v.name}`}
                    subtitle="Unit termasuk sopir & kru berpengalaman."
                    triggerLabel="Cek Ketersediaan"
                    triggerVariant="ink"
                    triggerSize="lg"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-border/80 bg-sand p-5 md:grid-cols-4">
          {fleetStandards.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="h-4 w-4 shrink-0 text-pine" />
              <span className="text-sm font-semibold text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Cakupan Layanan"
              title="Armada siap melayani berbagai agenda perjalanan"
              desc={`Semua unit dikelola secara profesional oleh ${site.legalEntity} untuk keamanan dan kenyamanan perjalanan Anda.`}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {fleetServiceHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/70 bg-card p-5 shadow-soft"
                >
                  <p className="font-display text-base font-bold text-foreground">{item.title}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-pine">
                    {item.duration}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
              <span className="eyebrow">Reservasi Cepat</span>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                Cek Ketersediaan &amp; Estimasi Sewa
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Sampaikan kategori armada, tanggal pemakaian, dan tujuan perjalanan Anda. Tim kami
                akan membalas cepat lewat WhatsApp resmi ({site.whatsappDisplay}).
              </p>
              <div className="mt-6">
                <BookingDrawer
                  defaultService="sewa"
                  lockService
                  title="Cek Ketersediaan Armada"
                  subtitle="Pilih kategori unit, tanggal, dan rute perjalanan Anda."
                  triggerLabel="Cek Ketersediaan via WhatsApp"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

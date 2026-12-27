import { createFileRoute } from "@tanstack/react-router";
import { Fuel, KeyRound, Users } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { PageHero, Section, SectionHeading } from "@/components/blocks";
import { fleet, rentalPackages } from "@/data/fleet";

export const Route = createFileRoute("/sewa-mobil-malang")({
  head: () => ({
    meta: [
      { title: "Sewa Mobil & Hiace Malang — Lepas Kunci / Plus Driver" },
      {
        name: "description",
        content:
          "Sewa Hiace Malang, carter mobil, rental Innova Reborn, Avanza, Brio, Sigra. Paket harian, 3, 5, 9 hari. Lepas kunci atau plus driver & BBM.",
      },
      { property: "og:title", content: "Sewa Mobil & Hiace Malang — ABM Trans" },
      {
        property: "og:description",
        content:
          "Katalog armada rental Malang: Hiace Premio & Commuter, Innova Reborn, Avanza, Brio Matic, Sigra. Untuk ziarah dan keliling Jawa - Bali.",
      },
    ],
  }),
  component: SewaPage,
});

function SewaPage() {
  return (
    <>
      <PageHero
        eyebrow="Sewa & Carter Armada"
        title="Pilih unit sesuai kebutuhan"
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fleet.map((v) => (
            <article
              key={v.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft"
            >
              <img
                src={v.image}
                alt={`Sewa ${v.name} di Malang`}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold">{v.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.note}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{v.seats}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>Transmisi {v.transmission}</span>
                  </div>
                </dl>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {v.facilities.map((f) => (
                    <li
                      key={f}
                      className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
                  Cocok untuk: {v.bestFor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Paket Sewa"
              title="Durasi fleksibel sesuai rencana perjalanan"
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {rentalPackages.map((p) => (
                <div key={p.title} className="rounded-2xl bg-card p-5 shadow-soft">
                  <p className="font-display text-lg font-bold">{p.title}</p>
                  <p className="mt-1 text-sm font-semibold text-primary">{p.duration}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-10 text-xl font-bold">Opsi layanan</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-card p-5 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                  <KeyRound className="h-5 w-5" />
                </span>
                <p className="mt-4 font-bold">Sewa Lepas Kunci</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Anda menyetir sendiri. Berlaku syarat jaminan dan area pemakaian.
                </p>
              </div>
              <div className="rounded-2xl bg-card p-5 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-accent-foreground">
                  <Fuel className="h-5 w-5" />
                </span>
                <p className="mt-4 font-bold">Paket Lengkap (+Driver &amp; BBM)</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Untuk ziarah Wali dan keliling Jawa - Bali. Driver berpengalaman, Anda tinggal
                  menikmati perjalanan.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <BookingDrawer
              defaultService="sewa"
              lockService
              title="Cek Ketersediaan Unit"
              subtitle="Pilih unit, tanggal sewa, dan opsi layanan Anda."
              triggerLabel="Cek Ketersediaan via WhatsApp"
            />
          </div>
        </div>
      </Section>
    </>
  );
}

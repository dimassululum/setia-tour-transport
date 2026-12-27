import { createFileRoute } from "@tanstack/react-router";
import { Armchair, Clock, Luggage, MapPin, Snowflake, Wallet } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { PageHero, Section } from "@/components/blocks";

export const Route = createFileRoute("/travel-malang-juanda")({
  head: () => ({
    meta: [
      { title: "Travel Malang Juanda Harian Door to Door — ABM Trans" },
      {
        name: "description",
        content:
          "Travel Malang - Juanda harian door to door mulai Rp150.000/orang. Berangkat setiap hari, AC, reclining seat, bagasi luas. Pesan via WhatsApp.",
      },
      { property: "og:title", content: "Travel Malang Juanda Harian Door to Door — ABM Trans" },
      {
        property: "og:description",
        content:
          "Jadwal travel Malang ↔ Bandara Juanda setiap hari, antar-jemput door to door, harga transparan Rp150.000 per orang.",
      },
    ],
  }),
  component: TravelPage,
});

const schedules = [
  { time: "03.00", note: "Cocok untuk penerbangan pagi" },
  { time: "06.00", note: "Favorit penerbangan siang" },
  { time: "09.00", note: "Perjalanan santai" },
  { time: "12.00", note: "Penerbangan sore" },
  { time: "15.00", note: "Penerbangan malam" },
  { time: "18.00", note: "Kepulangan dari Juanda" },
  { time: "21.00", note: "Perjalanan malam" },
];

const facilities = [
  { icon: Snowflake, title: "AC dingin", desc: "Double blower di seluruh kabin." },
  { icon: Armchair, title: "Reclining seat", desc: "Sandaran dapat direbahkan." },
  { icon: Luggage, title: "Bagasi luas", desc: "Muat koper besar dan kardus." },
  { icon: MapPin, title: "Door to door", desc: "Dijemput dari alamat Anda." },
];

function TravelPage() {
  return (
    <>
      <PageHero
        eyebrow="Travel Reguler"
        title="Travel Malang - Juanda Harian, Door to Door"
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { route: "Malang → Juanda", price: "Rp150.000 / orang" },
                { route: "Juanda → Malang", price: "Rp150.000 / orang" },
                { route: "Travel Jatim (rute lain)", price: "Hubungi admin" },
                { route: "Carter penuh 1 unit", price: "Hubungi admin" },
              ].map((r) => (
                <div
                  key={r.route}
                  className="rounded-2xl border border-border/70 bg-card p-5 shadow-soft"
                >
                  <p className="font-display text-base font-bold">{r.route}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-primary">
                    <Wallet className="h-4 w-4" /> {r.price}
                  </p>
                </div>
              ))}
            </div>

            <h3 className="mt-10 flex items-center gap-2 text-xl font-bold">
              <Clock className="h-5 w-5 text-primary" /> Jam keberangkatan harian
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {schedules.map((s) => (
                <li
                  key={s.time}
                  className="flex items-center justify-between rounded-xl border border-border/70 bg-card px-4 py-3 text-sm"
                >
                  <span className="font-display font-bold">{s.time} WIB</span>
                  <span className="text-muted-foreground">{s.note}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-xl font-bold">Fasilitas di setiap unit</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {facilities.map((f) => (
                <div key={f.title} className="flex gap-3 rounded-xl bg-sand p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-card text-primary">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold">{f.title}</p>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <BookingDrawer
              defaultService="travel"
              lockService
              title="Pesan Travel Malang - Juanda"
              subtitle="Isi rute, tanggal, dan alamat penjemputan Anda."
              triggerLabel="Pesan Travel via WhatsApp"
            />
          </div>
        </div>
      </Section>
    </>
  );
}

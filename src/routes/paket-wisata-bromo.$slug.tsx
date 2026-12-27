import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CheckCircle2, Clock, ShieldCheck, Sparkles, Tag } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { Section } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { getTourPackage } from "@/data/tours";
import { site } from "@/lib/site";

export const Route = createFileRoute("/paket-wisata-bromo/$slug")({
  loader: ({ params }) => {
    const tour = getTourPackage(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: `Paket wisata tidak ditemukan — ${site.name}` },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    const { tour } = loaderData;
    return {
      meta: [
        { title: `${tour.title} — ${site.name}` },
        { name: "description", content: tour.summary },
        { property: "og:title", content: `${tour.title} — ${site.name}` },
        { property: "og:description", content: tour.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: TourNotFound,
  component: TourDetailPage,
});

function TourNotFound() {
  return (
    <Section>
      <h1 className="text-3xl font-bold">Paket wisata tidak ditemukan</h1>
      <p className="mt-3 text-muted-foreground">Paket yang Anda cari belum tersedia.</p>
      <Button className="mt-6" asChild>
        <Link to="/paket-wisata-bromo">Kembali ke Katalog Paket</Link>
      </Button>
    </Section>
  );
}

function TourDetailPage() {
  const { tour } = Route.useLoaderData();

  return (
    <>
      <Section tone="sand" className="border-b border-border/70 py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-pine-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-pine">
                {tour.duration}
              </span>
              <span className="rounded-md bg-secondary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-foreground">
                Private Trip
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-4xl">
              {tour.title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {tour.summary}
            </p>
            <p className="mt-5 font-display text-2xl font-extrabold text-pine sm:text-3xl">
              {tour.price}{" "}
              {tour.priceNote && (
                <span className="text-base font-semibold text-muted-foreground">
                  {tour.priceNote}
                </span>
              )}
            </p>
            <p className="mt-1.5 text-xs font-medium text-muted-foreground">
              Penjemputan fleksibel area Malang, Batu, maupun Surabaya.
            </p>
          </div>
          <img
            src={tour.image}
            alt={tour.imageAlt}
            width={1200}
            height={900}
            className="aspect-[16/10] w-full rounded-2xl border border-border/70 object-cover shadow-soft"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
                <h2 className="text-xl font-bold text-foreground">Destinasi Utama</h2>
                <ul className="mt-4 grid gap-2.5">
                  {tour.destinations.map((destination) => (
                    <li
                      key={destination}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                      <span>{destination}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
                <h2 className="text-xl font-bold text-foreground">Fasilitas Termasuk</h2>
                <ul className="mt-4 grid gap-2.5">
                  {tour.inclusions.map((inclusion) => (
                    <li
                      key={inclusion}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{inclusion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {tour.priceTable && tour.priceTable.length > 0 && (
              <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <Tag className="h-5 w-5 text-pine" /> Estimasi Harga per Peserta
                </h2>
                <div className="mt-4 overflow-hidden rounded-xl border border-border">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border bg-sand text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Jumlah Peserta</th>
                        <th className="px-4 py-3 font-semibold">Estimasi Harga</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {tour.priceTable.map(([pax, price]) => (
                        <tr key={pax}>
                          <td className="px-4 py-3 text-muted-foreground">{pax}</td>
                          <td className="px-4 py-3 font-semibold text-foreground">{price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {tour.priceDisclaimer && (
                  <p className="mt-3 text-xs text-muted-foreground">{tour.priceDisclaimer}</p>
                )}
              </div>
            )}

            <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
              <h2 className="text-xl font-bold text-foreground">Detail Program</h2>
              <ul className="mt-4 grid gap-2.5">
                {tour.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {tour.itinerary && tour.itinerary.length > 0 && (
              <div>
                <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
                  <Clock className="h-5 w-5 text-primary" /> Rencana Perjalanan (Itinerary)
                </h2>
                <ol className="mt-5 space-y-3">
                  {tour.itinerary.map(([time, activity]) => (
                    <li
                      key={`${time}-${activity}`}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border/80 bg-card px-4 py-3 shadow-soft"
                    >
                      <span className="font-display text-sm font-bold text-pine">{time}</span>
                      <span className="text-sm text-muted-foreground">{activity}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <p className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
              <span>
                Dikelola resmi oleh {site.legalEntity} (No. Izin Wisata {site.licenseNumber}). Rute
                dan pilihan hotel dapat disesuaikan permintaan rombongan.
              </span>
            </p>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Estimasi Harga
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-foreground">
                {tour.price}
                {tour.priceNote ? ` ${tour.priceNote}` : ""}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Durasi {tour.duration} &middot; Private Trip
              </p>
              <div className="mt-5">
                <BookingDrawer
                  defaultService="wisata"
                  defaultPackage={tour.title}
                  lockService
                  title={`Konsultasi ${tour.title}`}
                  subtitle="Sampaikan rencana tanggal, jumlah peserta, dan titik penjemputan."
                  triggerLabel="Pesan & Tanya via WhatsApp"
                />
              </div>
              <Button variant="outline" className="mt-3 w-full" asChild>
                <Link to="/paket-wisata-bromo">Kembali ke Katalog Paket</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

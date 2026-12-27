import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Camera, CheckCircle2, Clock, Sparkles } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { Section } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { getTourPackage } from "@/data/tours";

export const Route = createFileRoute("/paket-wisata-bromo/$slug")({
  loader: ({ params }) => {
    const tour = getTourPackage(params.slug);
    if (!tour) throw notFound();
    return { tour };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Paket wisata tidak ditemukan — ABM Trans" }, { name: "robots", content: "noindex" }],
      };
    }

    const { tour } = loaderData;
    return {
      meta: [
        { title: `${tour.title} — Paket Wisata ABM Trans` },
        { name: "description", content: tour.summary },
        { property: "og:title", content: `${tour.title} — ABM Trans` },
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
        <Link to="/paket-wisata-bromo">Kembali ke Katalog</Link>
      </Button>
    </Section>
  );
}

function TourDetailPage() {
  const { tour } = Route.useLoaderData();

  return (
    <>
      <Section tone="sand" className="py-8 sm:py-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-center">
          <div>
            <span className="eyebrow">{tour.eyebrow}</span>
            <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-4xl">{tour.title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              {tour.summary}
            </p>
            <p className="mt-4 font-display text-3xl font-extrabold text-primary">
              {tour.price}{" "}
              {tour.priceNote && (
                <span className="text-base font-semibold text-muted-foreground">
                  {tour.priceNote}
                </span>
              )}
            </p>
            <p className="mt-1 text-sm font-semibold text-muted-foreground">{tour.duration}</p>
          </div>
          <img
            src={tour.image}
            alt={tour.imageAlt}
            width={1200}
            height={900}
            className="aspect-[16/10] w-full rounded-2xl object-cover shadow-soft"
          />
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
                <h2 className="text-xl font-bold">Destinasi</h2>
                <ul className="mt-4 grid gap-2">
                  {tour.destinations.map((destination) => (
                    <li key={destination} className="flex gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {destination}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
                <h2 className="text-xl font-bold">Fasilitas</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {tour.inclusions.map((inclusion) => (
                    <li
                      key={inclusion}
                      className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                    >
                      {inclusion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
              <h2 className="text-xl font-bold">Detail Paket</h2>
              <ul className="mt-4 grid gap-2">
                {tour.details.map((detail) => (
                  <li key={detail} className="flex gap-2 text-sm text-muted-foreground">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            {tour.itinerary && (
              <div className="mt-8">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <Clock className="h-5 w-5 text-primary" /> Susunan Perjalanan
                </h2>
                <ol className="mt-5 space-y-3">
                  {tour.itinerary.map(([time, activity]) => (
                    <li
                      key={time}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border/70 bg-card px-4 py-3"
                    >
                      <span className="font-display text-sm font-bold text-primary">{time}</span>
                      <span className="text-sm text-muted-foreground">{activity}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <p className="mt-8 flex items-start gap-2 text-sm text-muted-foreground">
              <Camera className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Dokumentasi perjalanan akan mengikuti fasilitas tiap paket dan konfirmasi admin.
            </p>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <BookingDrawer
              defaultService="wisata"
              lockService
              title={`Tanya ${tour.title}`}
              subtitle="Pilih tanggal trip dan jumlah peserta."
              triggerLabel="Tanya / Pesan Paket Ini"
            />
            <Button variant="outline" className="mt-4 w-full" asChild>
              <Link to="/paket-wisata-bromo">Kembali ke Katalog Paket</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

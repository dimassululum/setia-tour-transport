import { useEffect, useState } from "react";
import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";

import { BookingDrawer } from "@/components/BookingDrawer";
import { PageHero, Section } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { tourPackages } from "@/data/tours";
import { site, waLink } from "@/lib/site";
import { cn } from "@/lib/utils";

type FilterKey = "semua" | "bromo" | "batu" | "corporate";

function parseCategory(value: unknown): FilterKey {
  if (value === "bromo" || value === "batu" || value === "corporate") {
    return value;
  }
  return "semua";
}

export const Route = createFileRoute("/paket-wisata-bromo")({
  validateSearch: (search: Record<string, unknown>): { kategori?: FilterKey } => {
    const raw = search["kategori"];
    return raw ? { kategori: parseCategory(raw) } : {};
  },
  head: () => ({
    meta: [
      { title: "Pilihan Paket Wisata Malang, Batu & Bromo — Setia Tour & Transport" },
      {
        name: "description",
        content:
          "Katalog 8 paket private trip Setia Tour & Transport: Bromo Midnight, Batu–Malang Full Day, 2H1M, 3H2M, hingga 4H3M dan paket Corporate/Custom.",
      },
      { property: "og:title", content: "Paket Wisata Malang, Batu & Bromo — Setia Tour & Transport" },
      {
        property: "og:description",
        content:
          "Seluruh paket bersifat private trip dengan penjemputan fleksibel di Malang, Batu, maupun Surabaya.",
      },
    ],
  }),
  component: WisataPage,
});

const bromoCount = tourPackages.filter((p) => p.category === "bromo").length;
const batuCount = tourPackages.filter((p) => p.category === "batu").length;

const filterTabs: { id: FilterKey; label: string }[] = [
  { id: "semua", label: `Semua (${tourPackages.length})` },
  { id: "bromo", label: `Wisata Bromo (${bromoCount})` },
  { id: "batu", label: `Wisata Batu & Malang (${batuCount})` },
  { id: "corporate", label: "Corporate & Custom" },
];

function WisataPage() {
  const { pathname } = useRouterState({ select: (state) => state.location });
  const { kategori } = Route.useSearch();
  const [filter, setFilter] = useState<FilterKey>(kategori ?? "semua");

  useEffect(() => {
    if (kategori) setFilter(kategori);
  }, [kategori]);

  if (pathname !== "/paket-wisata-bromo") {
    return <Outlet />;
  }

  const visiblePackages =
    filter === "semua"
      ? tourPackages
      : filter === "corporate"
        ? []
        : tourPackages.filter((tour) => tour.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Paket Wisata"
        title="Pilihan Paket Wisata Malang, Batu & Bromo"
        desc="Seluruh paket bersifat private trip dengan penjemputan fleksibel di Malang, Batu, maupun Surabaya."
      >
        <div className="flex flex-wrap gap-2 pt-1" role="tablist" aria-label="Filter Paket Wisata">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-lg border px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "border-navy bg-navy text-white shadow-sm"
                    : "border-border bg-card text-muted-foreground hover:border-navy/40 hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </PageHero>

      <Section>
        {visiblePackages.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePackages.map((tour) => (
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
                    <span className="eyebrow">{tour.eyebrow}</span>
                    <h2 className="mt-2.5 text-lg font-bold leading-snug text-foreground">
                      {tour.title}
                    </h2>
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
        )}

        <div
          className={cn(
            "grid items-center gap-6 rounded-3xl border border-border/80 bg-ink p-7 text-ink-foreground shadow-lift sm:p-10 lg:grid-cols-12",
            visiblePackages.length > 0 && "mt-12",
          )}
        >
          <div className="lg:col-span-8">
            <span className="eyebrow">Group &amp; Custom Trip</span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Butuh Paket Corporate, Study Tour, atau Rute Custom?
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-foreground/75">
              Sesuaikan destinasi, jadwal kegiatan, pilihan hotel, dan dukungan administrasi resmi{" "}
              {site.legalEntity} untuk rombongan Anda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <BookingDrawer
              defaultService="corporate"
              lockService
              title="Penawaran Corporate & Custom Trip"
              subtitle={`Dukungan penawaran resmi ${site.legalEntity}.`}
              triggerLabel="Minta Penawaran via WhatsApp"
              triggerSize="lg"
              triggerClassName="w-full sm:w-auto"
            />
            <Button variant="onInk" size="lg" className="w-full sm:w-auto" asChild>
              <a
                href={waLink(
                  `Halo ${site.name},\n\nSaya ingin meminta penawaran resmi untuk paket Corporate / Study Tour / Custom Trip:\n• Nama Instansi / Rombongan:\n• Rencana Tanggal:\n• Perkiraan Jumlah Peserta:\n\nTerima kasih.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle /> Chat Langsung
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

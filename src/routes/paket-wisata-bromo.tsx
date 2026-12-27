import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { PageHero, Section } from "@/components/blocks";
import { tourPackages } from "@/data/tours";

export const Route = createFileRoute("/paket-wisata-bromo")({
  head: () => ({
    meta: [
      { title: "Katalog Paket Wisata Malang & Jawa Timur — ABM Trans" },
      {
        name: "description",
        content:
          "Katalog paket wisata ABM Trans: Open Trip Bromo, Pantai Sine, Eksplor Wisata Malang 2H1M, dan custom trip Jawa Timur.",
      },
      { property: "og:title", content: "Katalog Paket Wisata ABM Trans" },
      {
        property: "og:description",
        content:
          "Paket wisata Bromo, Pantai Sine, Eksplor Wisata Malang, dan custom trip dengan armada serta driver ABM Trans.",
      },
    ],
  }),
  component: WisataPage,
});

function WisataPage() {
  const { pathname } = useRouterState({ select: (state) => state.location });

  if (pathname !== "/paket-wisata-bromo") {
    return <Outlet />;
  }

  return (
    <>
      <PageHero
        eyebrow="Paket Wisata"
        title="Katalog Paket Wisata ABM Trans"
      />

      <Section>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {tourPackages.map((tour) => (
            <Link
              key={tour.slug}
              to="/paket-wisata-bromo/$slug"
              params={{ slug: tour.slug }}
              className="flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft"
            >
              <img
                src={tour.image}
                alt={tour.imageAlt}
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="eyebrow">{tour.eyebrow}</span>
                <h2 className="mt-3 text-xl font-bold leading-tight">{tour.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{tour.summary}</p>
                <p className="mt-5 font-display text-2xl font-extrabold text-primary">
                  {tour.price}{" "}
                  {tour.priceNote && (
                    <span className="text-sm font-semibold text-muted-foreground">
                      {tour.priceNote}
                    </span>
                  )}
                </p>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">{tour.duration}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Lihat Detail <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/blocks";
import { posts, formatDate } from "@/data/blog";
import { site } from "@/lib/site";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: `Blog & Tips Perjalanan Malang — ${site.name}` },
      {
        name: "description",
        content:
          "Tips persiapan sunrise Gunung Bromo, panduan itinerary Batu–Malang, dan cara memilih armada wisata dari tim Setia Tour & Transport.",
      },
      { property: "og:title", content: `Blog & Tips Perjalanan Malang — ${site.name}` },
      {
        property: "og:description",
        content:
          "Artikel panduan perjalanan wisata Bromo, Batu, Malang, dan pilihan armada keluarga maupun corporate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <>
      <PageHero
        eyebrow="Blog & Tips"
        title={`Panduan perjalanan dari ${site.name}`}
        desc="Artikel praktis seputar wisata Bromo, itinerary Batu–Malang, dan pilihan armada wisata untuk keluarga maupun rombongan."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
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
                <h2 className="mt-3 text-lg font-bold leading-snug text-foreground">
                  {post.title}
                </h2>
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

import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/blocks";
import { posts, formatDate } from "@/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog & Tips Perjalanan Malang — ABM Trans" },
      {
        name: "description",
        content:
          "Tips wisata Bromo, panduan travel Malang - Juanda, dan info sewa mobil Malang dari tim ABM Trans.",
      },
      { property: "og:title", content: "Blog & Tips Perjalanan Malang — ABM Trans" },
      {
        property: "og:description",
        content: "Artikel panduan perjalanan Bromo, Juanda, dan sewa mobil Malang.",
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
        title="Panduan perjalanan dari ABM Trans"
        desc="Artikel praktis seputar wisata Bromo, travel Malang - Juanda, dan pilihan armada sewa mobil di Malang."
      />
      <Section>
        <div className="grid gap-5 md:grid-cols-3">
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
                <h2 className="mt-3 text-lg font-bold leading-snug">{post.title}</h2>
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

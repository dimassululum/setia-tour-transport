import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { Section } from "@/components/blocks";
import { Button } from "@/components/ui/button";
import { getPost, formatDate } from "@/data/blog";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Artikel tidak ditemukan — ABM Trans" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — ABM Trans` },
        { name: "description", content: post.description },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: PostNotFound,
  component: PostPage,
});

function PostNotFound() {
  return (
    <Section>
      <h1 className="text-3xl font-bold">Artikel tidak ditemukan</h1>
      <p className="mt-3 text-muted-foreground">Artikel yang Anda cari sudah tidak tersedia.</p>
      <Button className="mt-6" asChild>
        <Link to="/blog">Kembali ke Blog</Link>
      </Button>
    </Section>
  );
}

function renderBody(body: string) {
  const blocks = body.split("\n\n");
  return blocks.map((block, i) => {
    const lines = block.split("\n");
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-8 text-2xl font-bold">
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (lines.every((l) => l.startsWith("- "))) {
      return (
        <ul key={i} className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
          {lines.map((l) => (
            <li key={l}>{l.replace("- ", "")}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="mt-4 text-muted-foreground">
        {block}
      </p>
    );
  });
}

function PostPage() {
  const { post } = Route.useLoaderData();

  return (
    <article>
      <Section tone="sand" className="py-8 sm:py-10">
        <div className="max-w-3xl">
          <span className="eyebrow">{post.category}</span>
          <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {formatDate(post.date)} &middot; {post.readingTime}
          </p>
        </div>
      </Section>
      <Section>
        <div className="max-w-3xl">
          {renderBody(post.body)}
          <div className="mt-10 rounded-2xl border border-border/70 bg-card p-6 shadow-soft">
            <h2 className="text-xl font-bold">Butuh armada untuk perjalanan Anda?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tanya ketersediaan jadwal dan harga langsung ke admin ABM Trans.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="whatsapp" asChild>
                <a
                  href={waLink(`Halo ABM Trans, saya membaca artikel "${post.title}" dan ingin bertanya.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat Admin
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/blog">Artikel lainnya</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </article>
  );
}

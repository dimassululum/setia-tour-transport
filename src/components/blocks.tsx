import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  children,
  className,
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "sand" | "ink";
}) {
  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        tone === "sand" && "bg-sand",
        tone === "ink" && "bg-ink text-ink-foreground",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-base text-muted-foreground">{desc}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  desc,
  children,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border/70 bg-sand/60 py-8 sm:py-10">
      <div className="container-page">
        <div className="max-w-2xl">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1
            className={cn(
              "text-2xl font-bold leading-tight sm:text-4xl",
              eyebrow && "mt-2",
            )}
          >
            {title}
          </h1>
          {desc && <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-base">{desc}</p>}
        </div>
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

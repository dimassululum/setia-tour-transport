import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function BrandLogo({
  variant = "default",
  showSubtitle = true,
  className,
}: {
  variant?: "default" | "onInk" | "inverted";
  showSubtitle?: boolean;
  className?: string;
}) {
  const onInk = variant === "onInk";
  const inverted = variant === "inverted";

  return (
    <span className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]",
          inverted
            ? "bg-white text-[#0F2A44] shadow-xs"
            : onInk
              ? "border border-ink-foreground/20 bg-ink-foreground/10 text-ink-foreground"
              : "bg-navy text-white",
        )}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 17l6-10 4 6 3-4 5 8" />
          <path d="M3 20h18" />
        </svg>
      </span>
      <span className={cn("min-w-0", showSubtitle ? "leading-tight" : "leading-none")}>
        <span
          className={cn(
            "block truncate font-display text-base font-bold",
            inverted
              ? "text-white"
              : onInk
                ? "text-ink-foreground"
                : "text-foreground",
          )}
        >
          {site.name}
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "block truncate text-[10.5px] font-medium tracking-wide",
              inverted
                ? "text-slate-300"
                : onInk
                  ? "text-ink-foreground/65"
                  : "text-muted-foreground",
            )}
          >
            {site.legalEntity}
          </span>
        )}
      </span>
    </span>
  );
}

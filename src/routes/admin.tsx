import type { ComponentType } from "react";
import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, BriefcaseBusiness, Eye, FileText } from "lucide-react";

import { AdminShell } from "@/components/admin/AdminShell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Dashboard — ABM Trans CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminRoute,
});

type MetricDetail = {
  label: string;
  value: string;
  tone?: "positive" | "neutral";
};

type MetricCardProps = {
  label: string;
  value: string;
  change: string;
  comparison: string;
  icon: ComponentType<{ className?: string }>;
  details?: MetricDetail[];
};

const metrics: MetricCardProps[] = [
  {
    label: "Total Pengunjung",
    value: "4.280",
    change: "12,5%",
    comparison: "dibanding Agustus",
    icon: Eye,
  },
  {
    label: "Total Artikel",
    value: "12",
    change: "8,3%",
    comparison: "dibanding Agustus",
    icon: FileText,
    details: [
      { label: "Terbit", value: "9", tone: "positive" },
      { label: "Draf", value: "3" },
    ],
  },
  {
    label: "Produk / Layanan",
    value: "18",
    change: "16,7%",
    comparison: "dibanding Agustus",
    icon: BriefcaseBusiness,
    details: [
      { label: "Aktif", value: "15", tone: "positive" },
      { label: "Draf", value: "3" },
    ],
  },
];

function MetricCard({ label, value, change, comparison, icon: Icon, details = [] }: MetricCardProps) {
  return (
    <article className="flex min-h-[260px] flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal text-muted-foreground">
            {label}
          </h2>
          <p className="mt-3 font-display text-[2rem] font-bold leading-none tracking-[-0.04em] text-foreground sm:text-[2.25rem]">
            {value}
          </p>
        </div>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-muted text-foreground">
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>
      </div>

      <div
        className={cn(
          "mt-6 flex min-h-10 items-center gap-2",
          details.length > 0 && "border-b border-border/80 pb-5",
        )}
      >
        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">Naik</span>
          {change}
        </span>
        <span className="text-xs text-muted-foreground">{comparison}</span>
      </div>

      {details.length > 0 && (
        <dl className={cn("mt-auto grid gap-3 pt-5", details.length > 1 && "grid-cols-2")}>
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-[11px] font-medium text-muted-foreground">{detail.label}</dt>
              <dd
                className={cn(
                  "mt-1 text-sm font-bold text-foreground",
                  detail.tone === "positive" && "text-emerald-700",
                )}
              >
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

function AdminRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const normalizedPath = pathname.replace(/\/$/, "");

  return (
    <AdminShell>
      {normalizedPath === "/admin" ? <AdminDashboard /> : <Outlet />}
    </AdminShell>
  );
}

function AdminDashboard() {
  return (
    <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.13em] text-primary">
                Ringkasan bulanan
              </span>
              <span className="rounded-full border border-border bg-card px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                Data contoh
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              Selamat datang kembali.
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
              Pantau kondisi konten dan pertumbuhan website ABM Trans dalam satu ringkasan yang
              sederhana.
            </p>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="dashboard-period" className="mb-2 block text-xs font-semibold text-foreground">
              Periode
            </label>
            <select
              id="dashboard-period"
              defaultValue="2026-09"
              className="h-11 w-full min-w-[190px] cursor-pointer rounded-lg border border-input bg-card px-3 text-sm font-semibold text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 sm:w-auto"
            >
              <option value="2026-09">September 2026</option>
              <option value="2026-08">Agustus 2026</option>
              <option value="2026-07">Juli 2026</option>
            </select>
          </div>
        </div>

        <section aria-label="Statistik bulanan" className="pt-7">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </div>
        </section>
    </div>
  );
}

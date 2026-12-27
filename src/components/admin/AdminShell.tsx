import { useState, type ComponentType, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BusFront,
  CarFront,
  FileText,
  Images,
  LayoutDashboard,
  MapPinned,
  Menu,
  PanelsTopLeft,
  Settings,
} from "lucide-react";

import logoAbm from "@/assets/logo-abm.jpg";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type NavigationItem = {
  label: string;
  icon: ComponentType<{ className?: string }>;
  to?: "/admin" | "/admin/paket-wisata" | "/admin/pengaturan";
};

const contentNavigation: NavigationItem[] = [
  { label: "Paket Wisata", icon: MapPinned, to: "/admin/paket-wisata" },
  { label: "Armada & Sewa", icon: CarFront },
  { label: "Travel Reguler", icon: BusFront },
  { label: "Artikel", icon: FileText },
  { label: "Halaman", icon: PanelsTopLeft },
  { label: "Media", icon: Images },
];

function Brand() {
  return (
    <div className="flex h-[72px] items-center gap-3 border-b border-white/10 px-5">
      <img
        src={logoAbm}
        alt="Logo ABM Trans"
        width={72}
        height={72}
        className="h-9 w-9 rounded-lg bg-black object-cover ring-1 ring-white/15"
      />
      <div className="min-w-0">
        <p className="truncate font-display text-sm font-bold text-white">
          ABM Trans
        </p>
        <p className="mt-0.5 text-[11px] font-medium tracking-wide text-white/50">
          Content Manager
        </p>
      </div>
    </div>
  );
}

function NavigationButton({
  item,
  onNavigate,
}: {
  item: NavigationItem;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const active =
    item.to === "/admin"
      ? pathname === "/admin" || pathname === "/admin/"
      : Boolean(item.to && pathname.startsWith(item.to));

  if (item.to) {
    return (
      <Link
        to={item.to}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={
          active
            ? "flex min-h-11 items-center gap-3 rounded-lg bg-white px-3 text-sm font-semibold text-ink shadow-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            : "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-white/65 outline-none transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        }
      >
        <Icon
          className={
            active ? "h-[18px] w-[18px] text-primary" : "h-[18px] w-[18px]"
          }
          aria-hidden="true"
        />
        <span>{item.label}</span>
      </Link>
    );
  }

  return (
    <button
      type="button"
      disabled
      aria-label={`${item.label}, belum tersedia`}
      className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-white/40"
    >
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      <span>{item.label}</span>
    </button>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-ink text-ink-foreground">
      <Brand />
      <nav
        aria-label="Navigasi CMS"
        className="flex-1 overflow-y-auto px-3 py-5"
      >
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
          Overview
        </p>
        <div className="mt-2">
          <NavigationButton
            item={{ label: "Dashboard", icon: LayoutDashboard, to: "/admin" }}
            onNavigate={onNavigate}
          />
        </div>

        <p className="mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
          Kelola Konten
        </p>
        <div className="mt-2 space-y-1">
          {contentNavigation.map((item) => (
            <NavigationButton
              key={item.label}
              item={item}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        <p className="mt-7 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/35">
          Sistem
        </p>
        <div className="mt-2">
          <NavigationButton
            item={{
              label: "Pengaturan",
              icon: Settings,
              to: "/admin/pengaturan",
            }}
            onNavigate={onNavigate}
          />
        </div>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            AD
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              Administrator
            </p>
            <p className="mt-0.5 text-[11px] text-white/45">1 akun aktif</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const pageTitle = pathname.startsWith("/admin/paket-wisata")
    ? "Paket Wisata"
    : pathname.startsWith("/admin/pengaturan")
      ? "Pengaturan Sistem"
      : "Dashboard";

  return (
    <div className="min-h-svh bg-background lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-svh lg:block">
        <SidebarContent />
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-border/80 bg-background/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-11 w-11 lg:hidden"
                  aria-label="Buka navigasi CMS"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[86vw] max-w-[304px] border-0 bg-ink p-0"
              >
                <SheetTitle className="sr-only">
                  Navigasi CMS ABM Trans
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Pilih halaman pengelolaan konten ABM Trans.
                </SheetDescription>
                <SidebarContent onNavigate={() => setMobileOpen(false)} />
              </SheetContent>
            </Sheet>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground lg:hidden">
                ABM Trans CMS
              </p>
              <p className="font-display text-sm font-bold text-foreground sm:text-base">
                {pageTitle}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-10 bg-card px-3 sm:px-4"
          >
            <Link to="/" target="_blank" rel="noopener noreferrer">
              Lihat website
            </Link>
          </Button>
        </header>

        <main
          id="admin-main"
          className="px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-10"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

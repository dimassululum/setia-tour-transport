import { useMemo, useState } from "react";
import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Copy, Eye, MoreHorizontal, Pencil, Plus, Search, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { tourPackages, type TourPackage } from "@/data/tours";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/paket-wisata")({
  head: () => ({
    meta: [
      { title: "Paket Wisata — ABM Trans CMS" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: TourPackageRoute,
});

type TourRow = TourPackage & { status: "terbit" | "draf" };

function TourPackageRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const normalizedPath = pathname.replace(/\/$/, "");

  return normalizedPath === "/admin/paket-wisata" ? <TourPackageList /> : <Outlet />;
}

function TourPackageList() {
  const [rows, setRows] = useState<TourRow[]>(() =>
    tourPackages.map((tour) => ({ ...tour, status: tour.slug === "custom-trip" ? "draf" : "terbit" })),
  );
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("semua");
  const [sort, setSort] = useState("default");
  const [openActionSlug, setOpenActionSlug] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TourRow | null>(null);

  const filteredRows = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = rows.filter((tour) => {
      const matchesSearch = !query || tour.title.toLowerCase().includes(query) || tour.slug.toLowerCase().includes(query);
      const matchesStatus = status === "semua" || tour.status === status;
      return matchesSearch && matchesStatus;
    });

    if (sort === "az") return [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") return [...result].sort((a, b) => b.title.localeCompare(a.title));
    return result;
  }, [rows, search, status, sort]);

  function duplicateTour(tour: TourRow) {
    const duplicateNumber = rows.filter((item) => item.slug.startsWith(`${tour.slug}-copy`)).length + 1;
    setRows((current) => [
      ...current,
      {
        ...tour,
        title: `${tour.title} (Salinan)`,
        slug: `${tour.slug}-copy-${duplicateNumber}`,
        status: "draf",
      },
    ]);
  }

  return (
    <>
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.13em] text-primary">Kelola konten</p>
            <h1 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl">Paket Wisata</h1>
            <p className="mt-2 text-sm text-muted-foreground">Kelola paket wisata yang ditampilkan di website ABM Trans.</p>
          </div>
          <Button asChild className="h-11 self-start sm:self-auto">
            <Link to="/admin/paket-wisata/baru">
              <Plus className="h-4 w-4" /> Tambah Paket
            </Link>
          </Button>
        </div>

        <section aria-label="Daftar paket wisata" className="mt-7 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input value={search} onChange={(event) => setSearch(event.target.value)} className="h-11 pl-9" placeholder="Cari nama paket..." aria-label="Cari paket wisata" />
            </div>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-11 cursor-pointer rounded-md border border-input bg-background px-3 text-sm font-medium outline-none focus:ring-2 focus:ring-ring" aria-label="Filter status">
              <option value="semua">Semua status</option>
              <option value="terbit">Terbit</option>
              <option value="draf">Draf</option>
            </select>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 cursor-pointer rounded-md border border-input bg-background px-3 text-sm font-medium outline-none focus:ring-2 focus:ring-ring" aria-label="Urutkan paket">
              <option value="default">Urutan default</option>
              <option value="az">Nama A–Z</option>
              <option value="za">Nama Z–A</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <Table className="min-w-[900px]">
              <TableHeader>
                <TableRow className="bg-muted/50 hover:bg-muted/50">
                  <TableHead className="w-[88px] pl-5">Foto</TableHead>
                  <TableHead>Nama Paket</TableHead>
                  <TableHead>Harga</TableHead>
                  <TableHead>Durasi</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[88px] pr-5 text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRows.map((tour) => (
                  <TableRow key={tour.slug}>
                    <TableCell className="py-3 pl-5">
                      <img src={tour.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                    </TableCell>
                    <TableCell>
                      <p className="max-w-[280px] truncate font-semibold text-foreground">{tour.title}</p>
                      <p className="mt-1 max-w-[280px] truncate text-xs text-muted-foreground">/{tour.slug}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-semibold text-foreground">{tour.price}</p>
                      {tour.priceNote && <p className="mt-1 text-xs text-muted-foreground">{tour.priceNote}</p>}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{tour.duration}</TableCell>
                    <TableCell>
                      <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", tour.status === "terbit" ? "bg-emerald-50 text-emerald-700" : "bg-muted text-muted-foreground")}>
                        {tour.status === "terbit" ? "Terbit" : "Draf"}
                      </span>
                    </TableCell>
                    <TableCell className="pr-5">
                      <div className="flex justify-end">
                        <DropdownMenu
                          open={openActionSlug === tour.slug}
                          onOpenChange={(open) => setOpenActionSlug(open ? tour.slug : null)}
                        >
                          <DropdownMenuTrigger asChild>
                            <Button type="button" variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground" aria-label={`Buka aksi ${tour.title}`}>
                              <MoreHorizontal className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem asChild className="min-h-10 cursor-pointer">
                              <Link to="/paket-wisata-bromo/$slug" params={{ slug: tour.slug }} target="_blank" rel="noopener noreferrer">
                                <Eye /> Lihat di website
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild className="min-h-10 cursor-pointer">
                              <Link to="/admin/paket-wisata/$slug" params={{ slug: tour.slug }}>
                                <Pencil /> Edit paket
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="min-h-10 cursor-pointer" onSelect={() => duplicateTour(tour)}>
                              <Copy /> Duplikat
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="min-h-10 cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive" onSelect={() => setDeleteTarget(tour)}>
                              <Trash2 /> Hapus
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-36 text-center text-muted-foreground">Tidak ada paket yang sesuai.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col gap-3 border-t border-border px-5 py-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>Menampilkan {filteredRows.length} dari {rows.length} paket</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Sebelumnya</Button>
              <span className="grid h-8 w-8 place-items-center rounded-md bg-ink font-semibold text-ink-foreground">1</span>
              <Button variant="outline" size="sm" disabled>Berikutnya</Button>
            </div>
          </div>
        </section>
      </div>

      <AlertDialog open={Boolean(deleteTarget)} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus paket wisata?</AlertDialogTitle>
            <AlertDialogDescription>
              “{deleteTarget?.title}” akan dihapus dari daftar contoh lokal. Tindakan ini belum terhubung ke database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteTarget) setRows((current) => current.filter((item) => item.slug !== deleteTarget.slug));
                setDeleteTarget(null);
              }}
            >
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

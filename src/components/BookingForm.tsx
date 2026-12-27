import { useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { fleet } from "@/data/fleet";
import { tourPackages } from "@/data/tours";
import { openWhatsApp, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export type ServiceType = "wisata" | "sewa" | "corporate";

const tabs: { id: ServiceType; label: string }[] = [
  { id: "wisata", label: "Paket Wisata" },
  { id: "sewa", label: "Sewa Armada" },
  { id: "corporate", label: "Corporate & Custom" },
];

const routeScopes = [
  "Dalam Kota Malang / Batu",
  "Bromo – Malang – Batu",
  "Luar Kota / Jawa Timur",
  "Antar-Jemput Bandara / Stasiun",
];

function selectClass() {
  return "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";
}

export function BookingForm({
  defaultService = "wisata",
  defaultPackage,
  defaultUnit,
  lockService = false,
  className,
  title = "Konsultasi & Cek Ketersediaan",
  subtitle = "Gratis konsultasi rute & estimasi biaya langsung via WhatsApp.",
}: {
  defaultService?: ServiceType;
  defaultPackage?: string | undefined;
  defaultUnit?: string | undefined;
  lockService?: boolean;
  className?: string;
  title?: string;
  subtitle?: string | undefined;
}) {
  const [service, setService] = useState<ServiceType>(defaultService);

  // Paket Wisata
  const [guestName, setGuestName] = useState("");
  const [tripPackage, setTripPackage] = useState(
    defaultPackage ?? tourPackages[0]?.title ?? "Paket Wisata Bromo Midnight",
  );
  const [tripDate, setTripDate] = useState("");
  const [participants, setParticipants] = useState("4");
  const [tripNotes, setTripNotes] = useState("");

  // Sewa Armada
  const [renterName, setRenterName] = useState("");
  const [unit, setUnit] = useState(defaultUnit ?? fleet[0]?.name ?? "Mobil Keluarga / MPV");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [routeScope, setRouteScope] = useState(routeScopes[0]);
  const [fleetNotes, setFleetNotes] = useState("");

  // Corporate & Custom
  const [orgName, setOrgName] = useState("");
  const [picName, setPicName] = useState("");
  const [corpDate, setCorpDate] = useState("");
  const [corpPax, setCorpPax] = useState("30");
  const [corpNotes, setCorpNotes] = useState("");

  function buildMessage() {
    if (service === "sewa") {
      return `Halo ${site.name},

Saya ingin cek ketersediaan & estimasi sewa armada:
• Nama: ${renterName.trim() || "-"}
• Unit: ${unit} (termasuk sopir & kru)
• Tanggal: ${startDate || "-"} s/d ${endDate || "-"}
• Rute / Tujuan: ${routeScope}${fleetNotes.trim() ? `\n• Catatan: ${fleetNotes.trim()}` : ""}

Terima kasih.`;
    }

    if (service === "corporate") {
      return `Halo ${site.name},

Saya ingin meminta penawaran resmi (${site.legalEntity}) untuk Corporate / Dinas / Custom Trip:
• Instansi / Rombongan: ${orgName.trim() || "-"}
• Nama PIC: ${picName.trim() || "-"}
• Rencana Tanggal: ${corpDate || "-"}
• Perkiraan Peserta: ${corpPax} orang${corpNotes.trim() ? `\n• Catatan: ${corpNotes.trim()}` : ""}

Mohon info rekomendasi program & estimasi penawarannya. Terima kasih.`;
    }

    return `Halo ${site.name},

Saya ingin konsultasi rencana perjalanan wisata:
• Nama: ${guestName.trim() || "-"}
• Paket: ${tripPackage}
• Rencana Tanggal: ${tripDate || "-"}
• Jumlah Peserta: ${participants} orang${tripNotes.trim() ? `\n• Catatan: ${tripNotes.trim()}` : ""}

Mohon info rekomendasi rute & estimasi biayanya. Terima kasih.`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    openWhatsApp(buildMessage());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-3xl border border-border/80 bg-card p-5 shadow-lift sm:p-7",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-sunrise text-primary-foreground">
          <CalendarCheck className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>

      {!lockService && (
        <div className="mt-5 grid grid-cols-3 gap-1 rounded-xl bg-secondary p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setService(t.id)}
              className={cn(
                "rounded-lg px-2 py-2 text-xs font-semibold transition-colors sm:text-sm",
                service === t.id
                  ? "bg-card text-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {service === "wisata" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-guest-name">Nama Anda</Label>
              <Input
                id="bf-guest-name"
                className="mt-1.5"
                required
                placeholder="Contoh: Budi Santoso"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-trip">Pilihan paket</Label>
              <select
                id="bf-trip"
                className={cn(selectClass(), "mt-1.5")}
                value={tripPackage}
                onChange={(e) => setTripPackage(e.target.value)}
              >
                {tourPackages.map((tour) => {
                  const cleanDuration = tour.duration.replace(/\s*\([^)]*\)/g, "").trim();
                  return (
                    <option key={tour.slug} value={tour.title}>
                      {tour.title} — {cleanDuration}
                    </option>
                  );
                })}
                <option value="Paket Wisata Custom">Paket Wisata Custom</option>
              </select>
            </div>
            <div>
              <Label htmlFor="bf-tripdate">Rencana tanggal berangkat</Label>
              <Input
                id="bf-tripdate"
                type="date"
                className="mt-1.5"
                required
                value={tripDate}
                onChange={(e) => setTripDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bf-pax">Perkiraan jumlah peserta</Label>
              <Input
                id="bf-pax"
                type="number"
                min={1}
                max={200}
                className="mt-1.5"
                required
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-tripnotes">Catatan tambahan (opsional)</Label>
              <Textarea
                id="bf-tripnotes"
                rows={2}
                maxLength={300}
                className="mt-1.5"
                placeholder="Contoh: Jemput di Stasiun Malang, ingin ke Bromo & Museum Angkut"
                value={tripNotes}
                onChange={(e) => setTripNotes(e.target.value)}
              />
            </div>
          </>
        )}

        {service === "sewa" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-renter-name">Nama Anda</Label>
              <Input
                id="bf-renter-name"
                className="mt-1.5"
                required
                placeholder="Contoh: Budi Santoso"
                value={renterName}
                onChange={(e) => setRenterName(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-unit">Kategori armada (termasuk sopir &amp; kru)</Label>
              <select
                id="bf-unit"
                className={cn(selectClass(), "mt-1.5")}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                {fleet.map((v) => (
                  <option key={v.slug} value={v.name}>
                    {v.name} — {v.badge}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="bf-start">Tanggal mulai</Label>
              <Input
                id="bf-start"
                type="date"
                className="mt-1.5"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bf-end">Tanggal selesai</Label>
              <Input
                id="bf-end"
                type="date"
                className="mt-1.5"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-route-scope">Area / rute perjalanan</Label>
              <select
                id="bf-route-scope"
                className={cn(selectClass(), "mt-1.5")}
                value={routeScope}
                onChange={(e) => setRouteScope(e.target.value)}
              >
                {routeScopes.map((scope) => (
                  <option key={scope} value={scope}>
                    {scope}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-fleet-notes">Catatan penjemputan / rute (opsional)</Label>
              <Textarea
                id="bf-fleet-notes"
                rows={2}
                maxLength={300}
                className="mt-1.5"
                placeholder="Contoh: Jemput Bandara Juanda menuju hotel Kota Batu"
                value={fleetNotes}
                onChange={(e) => setFleetNotes(e.target.value)}
              />
            </div>
          </>
        )}

        {service === "corporate" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-org">Nama instansi / perusahaan / sekolah</Label>
              <Input
                id="bf-org"
                className="mt-1.5"
                required
                placeholder="Contoh: PT. Maju Bersama / Dinas / SMA"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bf-pic">Nama PIC / penanggung jawab</Label>
              <Input
                id="bf-pic"
                className="mt-1.5"
                required
                placeholder="Nama lengkap"
                value={picName}
                onChange={(e) => setPicName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bf-corp-pax">Perkiraan jumlah peserta</Label>
              <Input
                id="bf-corp-pax"
                type="number"
                min={1}
                max={1000}
                className="mt-1.5"
                required
                value={corpPax}
                onChange={(e) => setCorpPax(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-corp-date">Rencana tanggal kegiatan</Label>
              <Input
                id="bf-corp-date"
                type="date"
                className="mt-1.5"
                required
                value={corpDate}
                onChange={(e) => setCorpDate(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-corp-notes">Kebutuhan kegiatan (opsional)</Label>
              <Textarea
                id="bf-corp-notes"
                rows={2}
                maxLength={350}
                className="mt-1.5"
                placeholder="Contoh: Gathering 3H2M Bromo–Batu, butuh Bus Pariwisata & surat penawaran resmi PT"
                value={corpNotes}
                onChange={(e) => setCorpNotes(e.target.value)}
              />
            </div>
          </>
        )}
      </div>

      <Button type="submit" variant="hero" size="xl" className="mt-6 w-full">
        <MessageCircle /> Konsultasi via WhatsApp
      </Button>
      <p className="mt-2.5 text-center text-xs text-muted-foreground">
        Terhubung langsung ke WhatsApp resmi {site.name}.
      </p>
    </form>
  );
}

import { useState } from "react";
import { CalendarCheck, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { openWhatsApp } from "@/lib/site";
import { fleet } from "@/data/fleet";

export type ServiceType = "travel" | "sewa" | "wisata";

const tabs: { id: ServiceType; label: string }[] = [
  { id: "travel", label: "Travel" },
  { id: "sewa", label: "Sewa Mobil" },
  { id: "wisata", label: "Paket Wisata" },
];

const routes = ["Malang - Juanda", "Juanda - Malang", "Travel Jatim (rute lain)"];
const departureTimes = ["03.00", "06.00", "09.00", "12.00", "15.00", "18.00", "21.00"];

function selectClass() {
  return "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";
}

export function BookingForm({
  defaultService = "travel",
  lockService = false,
  className,
  title = "Cek Ketersediaan & Pesan",
  subtitle,
}: {
  defaultService?: ServiceType;
  lockService?: boolean;
  className?: string;
  title?: string;
  subtitle?: string;
}) {
  const [service, setService] = useState<ServiceType>(defaultService);

  // Travel
  const [route, setRoute] = useState(routes[0]);
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState(departureTimes[1]);
  const [seats, setSeats] = useState("2");
  const [pickup, setPickup] = useState("");

  // Sewa mobil
  const [unit, setUnit] = useState(fleet[0]?.name ?? "");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [driverOption, setDriverOption] = useState("Dengan Driver");
  const [destination, setDestination] = useState("");

  // Wisata
  const [tripType, setTripType] = useState("Open Trip Bromo");
  const [tripDate, setTripDate] = useState("");
  const [participants, setParticipants] = useState("2");

  function buildMessage() {
    if (service === "travel") {
      return `Halo Admin ABM Trans, saya mau cek ketersediaan Travel:
- Rute: ${route}
- Tgl: ${travelDate || "-"} jam ${travelTime}
- Jumlah: ${seats} Kursi
- Alamat Jemput: ${pickup || "-"}`;
    }
    if (service === "sewa") {
      return `Halo Admin ABM Trans, saya mau cek ketersediaan Sewa Mobil:
- Unit: ${unit}
- Tgl Sewa: ${startDate || "-"} s/d ${endDate || "-"}
- Layanan: ${driverOption}
- Tujuan: ${destination || "-"}`;
    }
    return `Halo Admin ABM Trans, saya mau tanya Paket Wisata:
- Jenis Paket: ${tripType}
- Tgl Trip: ${tripDate || "-"}
- Jumlah Peserta: ${participants} orang`;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    openWhatsApp(buildMessage());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-3xl border border-border/70 bg-card p-5 shadow-lift sm:p-7",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-sunrise text-primary-foreground">
          <CalendarCheck className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{title}</h3>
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
        {service === "travel" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-route">Rute</Label>
              <select
                id="bf-route"
                className={cn(selectClass(), "mt-1.5")}
                value={route}
                onChange={(e) => setRoute(e.target.value)}
              >
                {routes.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="bf-date">Tanggal keberangkatan</Label>
              <Input
                id="bf-date"
                type="date"
                className="mt-1.5"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="bf-time">Jam keberangkatan</Label>
              <select
                id="bf-time"
                className={cn(selectClass(), "mt-1.5")}
                value={travelTime}
                onChange={(e) => setTravelTime(e.target.value)}
              >
                {departureTimes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="bf-seats">Jumlah kursi</Label>
              <Input
                id="bf-seats"
                type="number"
                min={1}
                max={15}
                className="mt-1.5"
                required
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-pickup">Alamat penjemputan</Label>
              <Textarea
                id="bf-pickup"
                rows={2}
                maxLength={300}
                className="mt-1.5"
                placeholder="Contoh: Jl. Soekarno Hatta No. 10, Lowokwaru, Malang"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
              />
            </div>
          </>
        )}

        {service === "sewa" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-unit">Pilihan unit</Label>
              <select
                id="bf-unit"
                className={cn(selectClass(), "mt-1.5")}
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                {fleet.map((v) => (
                  <option key={v.slug}>{v.name}</option>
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
            <div>
              <Label htmlFor="bf-driver">Layanan</Label>
              <select
                id="bf-driver"
                className={cn(selectClass(), "mt-1.5")}
                value={driverOption}
                onChange={(e) => setDriverOption(e.target.value)}
              >
                <option>Dengan Driver</option>
                <option>Lepas Kunci</option>
                <option>Paket Lengkap (Driver + BBM)</option>
              </select>
            </div>
            <div>
              <Label htmlFor="bf-dest">Kota tujuan</Label>
              <Input
                id="bf-dest"
                className="mt-1.5"
                maxLength={120}
                placeholder="Contoh: Malang - Bromo - Batu"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
          </>
        )}

        {service === "wisata" && (
          <>
            <div className="sm:col-span-2">
              <Label htmlFor="bf-trip">Jenis paket</Label>
              <select
                id="bf-trip"
                className={cn(selectClass(), "mt-1.5")}
                value={tripType}
                onChange={(e) => setTripType(e.target.value)}
              >
                <option>Open Trip Bromo</option>
                <option>Private Trip Bromo</option>
                <option>Open Trip Pantai Sine</option>
                <option>Eksplor Wisata Malang 2H1M</option>
                <option>Private Trip Wisata Malang - Batu</option>
                <option>Custom Trip Jawa Timur</option>
              </select>
            </div>
            <div>
              <Label htmlFor="bf-tripdate">Tanggal trip</Label>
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
              <Label htmlFor="bf-pax">Jumlah peserta</Label>
              <Input
                id="bf-pax"
                type="number"
                min={1}
                max={60}
                className="mt-1.5"
                required
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
              />
            </div>
          </>
        )}
      </div>

      <Button type="submit" variant="whatsapp" size="xl" className="mt-6 w-full">
        <MessageCircle /> Cek Ketersediaan via WhatsApp
      </Button>
    </form>
  );
}

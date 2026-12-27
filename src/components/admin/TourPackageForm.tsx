import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, ChevronsUpDown, GripVertical, ImagePlus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import type { TourPackage } from "@/data/tours";
import { cn } from "@/lib/utils";

const defaultLabels = ["Paling Populer", "Open Trip", "Private Trip", "Open & Private Trip", "Custom"];

function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function LabelSelector({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [options, setOptions] = useState(() => Array.from(new Set([...defaultLabels, value].filter(Boolean))));
  const filteredOptions = options.filter((option) => option.toLowerCase().includes(query.toLowerCase()));
  const normalizedQuery = query.trim();
  const canCreate = normalizedQuery.length > 0 && !options.some((option) => option.toLowerCase() === normalizedQuery.toLowerCase());

  function selectLabel(label: string) {
    if (!options.includes(label)) setOptions((current) => [...current, label]);
    onChange(label);
    setQuery("");
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="h-11 w-full justify-between bg-background px-3 font-normal"
        >
          <span className={cn("truncate", !value && "text-muted-foreground")}>{value || "Pilih atau buat label"}</span>
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] p-0">
        <Command shouldFilter={false}>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder="Cari atau ketik label baru..."
            onKeyDown={(event) => {
              if (event.key === "Enter" && canCreate) {
                event.preventDefault();
                selectLabel(normalizedQuery);
              }
            }}
          />
          <CommandList>
            <CommandGroup>
              {filteredOptions.map((option) => (
                <CommandItem key={option} value={option} onSelect={() => selectLabel(option)}>
                  <Check className={cn("h-4 w-4", value === option ? "opacity-100" : "opacity-0")} />
                  {option}
                </CommandItem>
              ))}
              {canCreate && (
                <CommandItem value={`create-${normalizedQuery}`} onSelect={() => selectLabel(normalizedQuery)}>
                  <Plus className="h-4 w-4" />
                  Tambah “{normalizedQuery}”
                </CommandItem>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function StringListEditor({
  values,
  onChange,
  placeholder,
  addLabel,
}: {
  values: string[];
  onChange: (values: string[]) => void;
  placeholder: string;
  addLabel: string;
}) {
  return (
    <div className="space-y-3">
      {values.map((value, index) => (
        <div key={index} className="flex items-center gap-2">
          <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground/60" aria-hidden="true" />
          <Input
            value={value}
            onChange={(event) => onChange(values.map((item, itemIndex) => itemIndex === index ? event.target.value : item))}
            placeholder={placeholder}
            className="h-11"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11 shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
            aria-label={`Hapus baris ${index + 1}`}
            onClick={() => onChange(values.filter((_, itemIndex) => itemIndex !== index))}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" className="h-10" onClick={() => onChange([...values, ""])}>
        <Plus className="h-4 w-4" /> {addLabel}
      </Button>
    </div>
  );
}

export function TourPackageForm({ tour }: { tour?: TourPackage }) {
  const [title, setTitle] = useState(tour?.title ?? "");
  const [label, setLabel] = useState(tour?.eyebrow ?? "");
  const [summary, setSummary] = useState(tour?.summary ?? "");
  const [price, setPrice] = useState(tour?.price ?? "");
  const [priceNote, setPriceNote] = useState(tour?.priceNote ?? "");
  const [duration, setDuration] = useState(tour?.duration ?? "");
  const [imagePreview, setImagePreview] = useState(tour?.image ?? "");
  const [destinations, setDestinations] = useState(tour?.destinations ?? [""]);
  const [facilities, setFacilities] = useState(tour?.inclusions ?? [""]);
  const [itinerary, setItinerary] = useState(tour?.itinerary ?? [["", ""]]);
  const pageTitle = tour ? `Edit ${tour.title}` : "Tambah Paket Wisata";
  const subtitle = tour ? "Perbarui informasi paket yang tampil di website." : "Lengkapi informasi paket wisata baru.";

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const displayItinerary = useMemo(() => itinerary.length > 0 ? itinerary : [["", ""]], [itinerary]);

  return (
    <form className="mx-auto max-w-[1120px]" onSubmit={(event) => event.preventDefault()}>
      <div className="flex flex-col gap-5 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link to="/admin/paket-wisata" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Kembali
          </Link>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-foreground sm:text-3xl">{pageTitle}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" asChild>
            <Link to="/admin/paket-wisata">Batal</Link>
          </Button>
          <Button type="button" variant="secondary">Simpan Draf</Button>
          <Button type="submit">Terbitkan</Button>
        </div>
      </div>

      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div className="space-y-5">
          <FieldGroup title="Informasi Dasar">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label htmlFor="tour-title">Nama paket</Label>
                <Input id="tour-title" value={title} onChange={(event) => setTitle(event.target.value)} className="mt-2 h-11" placeholder="Contoh: Open Trip Bromo" />
              </div>
              <div className="sm:col-span-2">
                <Label>Label</Label>
                <div className="mt-2"><LabelSelector value={label} onChange={setLabel} /></div>
                <p className="mt-2 text-xs text-muted-foreground">Cari label yang tersedia atau ketik untuk membuat label baru.</p>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="tour-summary">Ringkasan</Label>
                <Textarea id="tour-summary" value={summary} onChange={(event) => setSummary(event.target.value)} className="mt-2 min-h-28" placeholder="Jelaskan paket secara singkat dan jelas." />
              </div>
            </div>
          </FieldGroup>

          <FieldGroup title="Harga & Durasi">
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <Label htmlFor="tour-price">Harga</Label>
                <Input id="tour-price" value={price} onChange={(event) => setPrice(event.target.value)} className="mt-2 h-11" placeholder="Rp325.000" />
              </div>
              <div>
                <Label htmlFor="tour-price-note">Catatan harga</Label>
                <Input id="tour-price-note" value={priceNote} onChange={(event) => setPriceNote(event.target.value)} className="mt-2 h-11" placeholder="/ orang" />
              </div>
              <div>
                <Label htmlFor="tour-duration">Durasi</Label>
                <Input id="tour-duration" value={duration} onChange={(event) => setDuration(event.target.value)} className="mt-2 h-11" placeholder="1 hari" />
              </div>
            </div>
          </FieldGroup>

          <FieldGroup title="Destinasi">
            <StringListEditor values={destinations} onChange={setDestinations} placeholder="Nama destinasi" addLabel="Tambah destinasi" />
          </FieldGroup>

          <FieldGroup title="Fasilitas">
            <StringListEditor values={facilities} onChange={setFacilities} placeholder="Fasilitas yang termasuk" addLabel="Tambah fasilitas" />
          </FieldGroup>

          <FieldGroup title="Itinerary">
            <div className="space-y-3">
              {displayItinerary.map(([time, activity], index) => (
                <div key={index} className="grid grid-cols-[minmax(0,0.38fr)_minmax(0,1fr)_44px] items-center gap-2">
                  <Input value={time} onChange={(event) => setItinerary(displayItinerary.map((item, itemIndex) => itemIndex === index ? [event.target.value, item[1]] : item))} placeholder="Waktu" className="h-11" />
                  <Input value={activity} onChange={(event) => setItinerary(displayItinerary.map((item, itemIndex) => itemIndex === index ? [item[0], event.target.value] : item))} placeholder="Aktivitas" className="h-11" />
                  <Button type="button" variant="ghost" size="icon" className="h-11 w-11 text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label={`Hapus agenda ${index + 1}`} onClick={() => setItinerary(displayItinerary.filter((_, itemIndex) => itemIndex !== index))}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" className="h-10" onClick={() => setItinerary([...displayItinerary, ["", ""]])}>
                <Plus className="h-4 w-4" /> Tambah agenda
              </Button>
            </div>
          </FieldGroup>
        </div>

        <FieldGroup title="Foto Utama">
          <div className="overflow-hidden rounded-xl border border-border bg-muted">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt={title.trim() ? `Foto paket wisata ${title} ABM Trans` : "Foto paket wisata ABM Trans"}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="grid aspect-[4/3] place-items-center text-muted-foreground">
                <ImagePlus className="h-8 w-8" aria-hidden="true" />
              </div>
            )}
          </div>
          <label className="mt-4 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-background px-4 text-sm font-medium transition-colors hover:bg-accent">
            <ImagePlus className="h-4 w-4" /> Pilih foto
            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) setImagePreview(URL.createObjectURL(file));
            }} />
          </label>
        </FieldGroup>
      </div>
    </form>
  );
}

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Check,
  ContactRound,
  ExternalLink,
  Globe2,
  ImageUp,
  LogOut,
  Palette,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";

import heroBromo from "@/assets/hero-bromo-hiace.jpg";
import logoAbm from "@/assets/logo-abm.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  defaultSiteTheme,
  getSavedSiteTheme,
  saveSiteTheme,
  siteThemes,
  type SiteThemeId,
} from "@/lib/site-theme";
import { cn } from "@/lib/utils";

const storageKeys = {
  brand: "abm-settings-brand",
  contact: "abm-settings-contact",
  seo: "abm-settings-seo",
  profile: "abm-settings-profile",
};

const initialBrand = {
  businessName: "ABM Trans",
  tagline: "Teman perjalanan terpercaya dari Malang",
};

const initialContact = {
  whatsapp: "+62 812-3456-7890",
  email: "halo@abmtrans.id",
  address: "Kota Malang, Jawa Timur",
  operationalHours: "Setiap hari, 06.00–22.00 WIB",
  instagram: "@abmtrans",
  tiktok: "@abmtrans",
};

const initialSeo = {
  titleFormat: "%s — ABM Trans",
  description:
    "ABM Trans menyediakan layanan travel Malang–Juanda, sewa mobil, dan paket wisata pilihan.",
  domain: "https://abmtrans.id",
  indexWebsite: true,
};

const initialProfile = {
  name: "Administrator",
  email: "admin@abmtrans.id",
};

function readStoredSettings<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;

  try {
    const storedValue = window.localStorage.getItem(key);
    return storedValue ? { ...fallback, ...JSON.parse(storedValue) } : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredSettings<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function useSavedFeedback() {
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const showSaved = (message: string) => {
    setSaved(true);
    toast.success(message);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSaved(false), 1800);
  };

  return { saved, showSaved };
}

function SettingsSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn("rounded-2xl border border-border bg-card", className)}
    >
      <div className="border-b border-border px-5 py-5 sm:px-6">
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function FormField({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <Label htmlFor={id} className="text-xs font-semibold text-foreground">
        {label}
      </Label>
      <div className="mt-2">{children}</div>
      {hint && (
        <p className="mt-2 text-xs leading-5 text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

function SaveButton({ saved, label }: { saved: boolean; label: string }) {
  return (
    <Button type="submit" className="h-11 min-w-[156px] px-5">
      {saved ? <Check aria-hidden="true" /> : <Save aria-hidden="true" />}
      {saved ? "Tersimpan" : label}
    </Button>
  );
}

function ThemeSwatches({ theme }: { theme: SiteThemeId }) {
  return (
    <span
      data-site-theme={theme}
      className="flex shrink-0 overflow-hidden rounded-full border border-border bg-background p-0.5"
      aria-hidden="true"
    >
      <span className="h-5 w-5 rounded-full bg-primary" />
      <span className="-ml-1 h-5 w-5 rounded-full border-2 border-background bg-ink" />
      <span className="-ml-1 h-5 w-5 rounded-full border-2 border-background bg-secondary" />
    </span>
  );
}

function WebsitePreview({
  theme,
  businessName,
  tagline,
  logo,
}: {
  theme: SiteThemeId;
  businessName: string;
  tagline: string;
  logo: string;
}) {
  return (
    <aside
      className="self-start lg:sticky lg:top-[96px]"
      aria-label="Preview website"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold text-foreground">Preview website</h2>
        <span className="text-xs text-muted-foreground">Beranda</span>
      </div>

      <div
        data-site-theme={theme}
        className="overflow-hidden rounded-2xl border border-border bg-background text-foreground shadow-soft"
      >
        <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={logo}
              alt=""
              className="h-7 w-7 shrink-0 rounded-md bg-black object-cover"
            />
            <span className="truncate font-display text-[11px] font-bold">
              {businessName || "Nama bisnis"}
            </span>
          </div>
          <span className="rounded-md bg-primary px-2 py-1 text-[8px] font-bold text-primary-foreground">
            Pesan Sekarang
          </span>
        </div>

        <div className="grid min-h-[260px] grid-rows-[1fr_auto]">
          <div className="relative isolate overflow-hidden px-5 py-8">
            <img
              src={heroBromo}
              alt=""
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 -z-10 bg-ink/80"
              aria-hidden="true"
            />
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-primary">
              Travel & wisata Malang
            </p>
            <h3 className="mt-2 max-w-[270px] text-xl font-bold leading-tight text-ink-foreground">
              Perjalanan nyaman, mulai dari sini.
            </h3>
            <p className="mt-2 max-w-[280px] text-[10px] leading-4 text-ink-foreground/75">
              {tagline || "Tagline bisnis akan tampil di area ini."}
            </p>
            <span className="mt-4 inline-flex rounded-md bg-primary px-3 py-2 text-[9px] font-bold text-primary-foreground">
              Lihat layanan
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 bg-background p-3">
            {["Travel", "Sewa Mobil", "Paket Wisata"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-border bg-card p-2.5"
              >
                <span className="mb-4 block h-1.5 w-8 rounded-full bg-primary" />
                <p className="text-[8px] font-bold text-foreground">{item}</p>
                <p className="mt-1 text-[7px] text-muted-foreground">
                  Lihat detail
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

function BrandAppearanceScreen() {
  const [brand, setBrand] = useState(initialBrand);
  const [theme, setTheme] = useState<SiteThemeId>(defaultSiteTheme);
  const [logoPreview, setLogoPreview] = useState<string>(logoAbm);
  const logoObjectUrl = useRef<string | null>(null);
  const { saved, showSaved } = useSavedFeedback();

  useEffect(() => {
    setBrand(readStoredSettings(storageKeys.brand, initialBrand));
    setTheme(getSavedSiteTheme());

    return () => {
      if (logoObjectUrl.current) URL.revokeObjectURL(logoObjectUrl.current);
    };
  }, []);

  const handleLogoChange = (file?: File) => {
    if (!file) return;
    if (logoObjectUrl.current) URL.revokeObjectURL(logoObjectUrl.current);
    logoObjectUrl.current = URL.createObjectURL(file);
    setLogoPreview(logoObjectUrl.current);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeStoredSettings(storageKeys.brand, brand);
    saveSiteTheme(theme);
    showSaved("Brand dan tampilan berhasil disimpan.");
  };

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
      <form onSubmit={handleSubmit} className="min-w-0 space-y-5">
        <SettingsSection
          title="Identitas brand"
          description="Informasi utama yang mewakili bisnis di seluruh website."
        >
          <div className="grid gap-5">
            <FormField id="business-name" label="Nama bisnis">
              <Input
                id="business-name"
                value={brand.businessName}
                onChange={(event) =>
                  setBrand((current) => ({
                    ...current,
                    businessName: event.target.value,
                  }))
                }
                className="h-11 bg-background"
              />
            </FormField>

            <FormField
              id="business-tagline"
              label="Tagline"
              hint="Gunakan satu kalimat pendek yang menjelaskan keunggulan bisnis."
            >
              <Input
                id="business-tagline"
                value={brand.tagline}
                onChange={(event) =>
                  setBrand((current) => ({
                    ...current,
                    tagline: event.target.value,
                  }))
                }
                className="h-11 bg-background"
              />
            </FormField>

            <div>
              <Label
                htmlFor="brand-logo"
                className="text-xs font-semibold text-foreground"
              >
                Logo utama
              </Label>
              <div className="mt-2 flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center">
                <img
                  src={logoPreview}
                  alt={`Logo ${brand.businessName || "bisnis"}`}
                  className="h-14 w-14 rounded-xl bg-black object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    Logo website
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    PNG, JPG, atau SVG. Maksimal 2 MB.
                  </p>
                </div>
                <Label
                  htmlFor="brand-logo"
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-card px-4 text-xs font-semibold shadow-sm transition-colors hover:bg-accent"
                >
                  <ImageUp className="h-4 w-4" aria-hidden="true" />
                  Ganti logo
                </Label>
                <Input
                  id="brand-logo"
                  type="file"
                  accept="image/png,image/jpeg,image/svg+xml"
                  className="sr-only"
                  onChange={(event) =>
                    handleLogoChange(event.target.files?.[0])
                  }
                />
              </div>
            </div>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Warna website"
          description="Pilih satu kombinasi warna yang paling sesuai dengan karakter brand."
        >
          <RadioGroup
            value={theme}
            onValueChange={(value) => setTheme(value as SiteThemeId)}
            className="grid gap-3 sm:grid-cols-2"
            aria-label="Pilihan warna website"
          >
            {siteThemes.map((item) => (
              <div
                key={item.id}
                data-site-theme={item.id}
                className={cn(
                  "flex min-h-[92px] items-start gap-3 rounded-xl border bg-card p-4 transition-colors",
                  theme === item.id
                    ? "border-primary ring-2 ring-primary/15"
                    : "border-border hover:border-primary/45",
                )}
              >
                <RadioGroupItem
                  id={`theme-${item.id}`}
                  value={item.id}
                  className="mt-1"
                />
                <Label
                  htmlFor={`theme-${item.id}`}
                  className="min-w-0 flex-1 cursor-pointer"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-foreground">
                      {item.name}
                    </span>
                    <ThemeSwatches theme={item.id} />
                  </span>
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    {item.description}
                  </span>
                  <span className="mt-2 block text-[11px] font-medium text-muted-foreground">
                    {item.colors}
                  </span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </SettingsSection>

        <div className="flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <Button
            type="button"
            variant="ghost"
            className="h-11 justify-center sm:justify-start"
            onClick={() => setTheme(defaultSiteTheme)}
          >
            <RotateCcw aria-hidden="true" />
            Reset ke default
          </Button>
          <SaveButton saved={saved} label="Simpan perubahan" />
        </div>
      </form>

      <WebsitePreview
        theme={theme}
        businessName={brand.businessName}
        tagline={brand.tagline}
        logo={logoPreview}
      />
    </div>
  );
}

function ContactScreen() {
  const [contact, setContact] = useState(initialContact);
  const { saved, showSaved } = useSavedFeedback();

  useEffect(() => {
    setContact(readStoredSettings(storageKeys.contact, initialContact));
  }, []);

  const updateContact = (field: keyof typeof initialContact, value: string) => {
    setContact((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeStoredSettings(storageKeys.contact, contact);
    showSaved("Informasi kontak berhasil disimpan.");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-[820px] space-y-5">
      <SettingsSection
        title="Kontak bisnis"
        description="Informasi yang digunakan pelanggan untuk menghubungi ABM Trans."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="contact-whatsapp" label="Nomor WhatsApp">
            <Input
              id="contact-whatsapp"
              value={contact.whatsapp}
              onChange={(event) =>
                updateContact("whatsapp", event.target.value)
              }
              className="h-11 bg-background"
            />
          </FormField>
          <FormField id="contact-email" label="Email bisnis">
            <Input
              id="contact-email"
              type="email"
              value={contact.email}
              onChange={(event) => updateContact("email", event.target.value)}
              className="h-11 bg-background"
            />
          </FormField>
          <FormField id="contact-address" label="Alamat">
            <Input
              id="contact-address"
              value={contact.address}
              onChange={(event) => updateContact("address", event.target.value)}
              className="h-11 bg-background"
            />
          </FormField>
          <FormField id="contact-hours" label="Jam operasional">
            <Input
              id="contact-hours"
              value={contact.operationalHours}
              onChange={(event) =>
                updateContact("operationalHours", event.target.value)
              }
              className="h-11 bg-background"
            />
          </FormField>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Media sosial"
        description="Tautkan kanal sosial yang aktif agar mudah ditemukan pelanggan."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField id="contact-instagram" label="Instagram">
            <Input
              id="contact-instagram"
              value={contact.instagram}
              onChange={(event) =>
                updateContact("instagram", event.target.value)
              }
              className="h-11 bg-background"
            />
          </FormField>
          <FormField id="contact-tiktok" label="TikTok">
            <Input
              id="contact-tiktok"
              value={contact.tiktok}
              onChange={(event) => updateContact("tiktok", event.target.value)}
              className="h-11 bg-background"
            />
          </FormField>
        </div>
      </SettingsSection>

      <div className="flex justify-end rounded-2xl border border-border bg-card p-4 sm:p-5">
        <SaveButton saved={saved} label="Simpan kontak" />
      </div>
    </form>
  );
}

function SeoScreen() {
  const [seo, setSeo] = useState(initialSeo);
  const [socialImageName, setSocialImageName] = useState("");
  const { saved, showSaved } = useSavedFeedback();

  useEffect(() => {
    setSeo(readStoredSettings(storageKeys.seo, initialSeo));
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeStoredSettings(storageKeys.seo, seo);
    showSaved("Pengaturan SEO berhasil disimpan.");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-[820px] space-y-5">
      <SettingsSection
        title="SEO default"
        description="Nilai bawaan yang digunakan ketika sebuah halaman tidak memiliki SEO khusus."
      >
        <div className="grid gap-5">
          <FormField
            id="seo-title"
            label="Format judul"
            hint="Gunakan %s sebagai pengganti judul halaman."
          >
            <Input
              id="seo-title"
              value={seo.titleFormat}
              onChange={(event) =>
                setSeo((current) => ({
                  ...current,
                  titleFormat: event.target.value,
                }))
              }
              className="h-11 bg-background"
            />
          </FormField>
          <FormField
            id="seo-description"
            label="Deskripsi default"
            hint={`${seo.description.length}/160 karakter`}
          >
            <Textarea
              id="seo-description"
              value={seo.description}
              maxLength={160}
              onChange={(event) =>
                setSeo((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
              className="min-h-[112px] resize-y bg-background"
            />
          </FormField>
          <FormField id="seo-domain" label="Domain website">
            <Input
              id="seo-domain"
              type="url"
              value={seo.domain}
              onChange={(event) =>
                setSeo((current) => ({
                  ...current,
                  domain: event.target.value,
                }))
              }
              className="h-11 bg-background"
            />
          </FormField>
        </div>
      </SettingsSection>

      <SettingsSection
        title="Tampilan saat dibagikan"
        description="Gambar ini menjadi fallback ketika tautan website dibagikan ke media sosial."
      >
        <div className="rounded-xl border border-dashed border-border bg-background p-5 text-center">
          <ImageUp
            className="mx-auto h-6 w-6 text-muted-foreground"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-semibold text-foreground">
            {socialImageName || "Unggah gambar sosial"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Rekomendasi 1200 × 630 px, maksimal 3 MB.
          </p>
          <Label
            htmlFor="seo-social-image"
            className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center rounded-md border border-input bg-card px-4 text-xs font-semibold shadow-sm transition-colors hover:bg-accent"
          >
            Pilih gambar
          </Label>
          <Input
            id="seo-social-image"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="sr-only"
            onChange={(event) =>
              setSocialImageName(event.target.files?.[0]?.name || "")
            }
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-5 rounded-xl border border-border bg-background p-4">
          <div>
            <Label
              htmlFor="seo-index"
              className="text-sm font-semibold text-foreground"
            >
              Izinkan mesin pencari
            </Label>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Website dapat diindeks oleh Google dan mesin pencari lainnya.
            </p>
          </div>
          <Switch
            id="seo-index"
            checked={seo.indexWebsite}
            onCheckedChange={(checked) =>
              setSeo((current) => ({ ...current, indexWebsite: checked }))
            }
            aria-label="Izinkan website diindeks mesin pencari"
          />
        </div>
      </SettingsSection>

      <div className="flex justify-end rounded-2xl border border-border bg-card p-4 sm:p-5">
        <SaveButton saved={saved} label="Simpan SEO" />
      </div>
    </form>
  );
}

function AdminAccountScreen() {
  const [profile, setProfile] = useState(initialProfile);
  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirmation: "",
  });
  const profileFeedback = useSavedFeedback();
  const passwordFeedback = useSavedFeedback();

  useEffect(() => {
    setProfile(readStoredSettings(storageKeys.profile, initialProfile));
  }, []);

  const saveProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    writeStoredSettings(storageKeys.profile, profile);
    profileFeedback.showSaved("Profil administrator berhasil disimpan.");
  };

  const updatePassword = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (passwords.next !== passwords.confirmation) {
      toast.error("Konfirmasi password baru belum sama.");
      return;
    }

    setPasswords({ current: "", next: "", confirmation: "" });
    passwordFeedback.showSaved("Password berhasil diperbarui.");
  };

  return (
    <div className="max-w-[820px] space-y-5">
      <form onSubmit={saveProfile}>
        <SettingsSection
          title="Profil administrator"
          description="Identitas akun yang sedang digunakan untuk mengelola website."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="admin-name" label="Nama">
              <Input
                id="admin-name"
                value={profile.name}
                onChange={(event) =>
                  setProfile((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
                className="h-11 bg-background"
              />
            </FormField>
            <FormField id="admin-email" label="Email">
              <Input
                id="admin-email"
                type="email"
                value={profile.email}
                onChange={(event) =>
                  setProfile((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
                className="h-11 bg-background"
              />
            </FormField>
          </div>
          <div className="mt-6 flex justify-end border-t border-border pt-5">
            <SaveButton saved={profileFeedback.saved} label="Simpan profil" />
          </div>
        </SettingsSection>
      </form>

      <form onSubmit={updatePassword}>
        <SettingsSection
          title="Keamanan akun"
          description="Gunakan password yang unik dan belum pernah dipakai di layanan lain."
        >
          <div className="grid gap-5">
            <FormField id="current-password" label="Password saat ini">
              <Input
                id="current-password"
                type="password"
                autoComplete="current-password"
                value={passwords.current}
                onChange={(event) =>
                  setPasswords((current) => ({
                    ...current,
                    current: event.target.value,
                  }))
                }
                className="h-11 bg-background"
                required
              />
            </FormField>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="new-password" label="Password baru">
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  value={passwords.next}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      next: event.target.value,
                    }))
                  }
                  className="h-11 bg-background"
                  required
                />
              </FormField>
              <FormField id="confirm-password" label="Konfirmasi password baru">
                <Input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  value={passwords.confirmation}
                  onChange={(event) =>
                    setPasswords((current) => ({
                      ...current,
                      confirmation: event.target.value,
                    }))
                  }
                  className="h-11 bg-background"
                  required
                />
              </FormField>
            </div>
          </div>
          <div className="mt-6 flex justify-end border-t border-border pt-5">
            <SaveButton
              saved={passwordFeedback.saved}
              label="Perbarui password"
            />
          </div>
        </SettingsSection>
      </form>

      <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-muted text-foreground">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-foreground">Sesi akun</h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              Keluar dari seluruh perangkat lain yang masih menggunakan akun
              ini.
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          className="h-10 shrink-0"
          onClick={() => toast.success("Semua sesi lain berhasil dikeluarkan.")}
        >
          <LogOut aria-hidden="true" />
          Keluar perangkat lain
        </Button>
      </section>
    </div>
  );
}

const settingsTabs = [
  { value: "brand", label: "Brand & Tampilan", icon: Palette },
  { value: "contact", label: "Kontak", icon: ContactRound },
  { value: "seo", label: "SEO Default", icon: Search },
  { value: "account", label: "Akun Admin", icon: UserRound },
] as const;

export function SystemSettings() {
  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="max-w-2xl">
        <div className="flex items-center gap-2">
          <Globe2 className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-[0.13em] text-primary">
            Pengaturan website
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
          Atur identitas dan preferensi website.
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Kelola brand, kontak, SEO, dan akun administrator dari satu tempat.
        </p>
      </div>

      <Tabs defaultValue="brand" className="mt-7">
        <div className="border-b border-border">
          <TabsList className="h-auto w-full justify-start gap-1 overflow-x-auto rounded-none bg-transparent p-0">
            {settingsTabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="h-11 shrink-0 gap-2 rounded-none border-b-2 border-transparent px-3 text-xs shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none sm:px-4 sm:text-sm"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {tab.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>

        <TabsContent value="brand" className="mt-7">
          <BrandAppearanceScreen />
        </TabsContent>
        <TabsContent value="contact" className="mt-7">
          <ContactScreen />
        </TabsContent>
        <TabsContent value="seo" className="mt-7">
          <SeoScreen />
        </TabsContent>
        <TabsContent value="account" className="mt-7">
          <AdminAccountScreen />
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        Perubahan tampilan diterapkan ke website setelah disimpan.
      </div>
    </div>
  );
}

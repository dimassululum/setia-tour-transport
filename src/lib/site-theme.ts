export type SiteThemeId =
  "sunrise" | "ocean" | "forest" | "burgundy" | "indigo";

export type SiteTheme = {
  id: SiteThemeId;
  name: string;
  description: string;
  colors: string;
};

export const defaultSiteTheme: SiteThemeId = "sunrise";
export const siteThemeStorageKey = "abm-site-theme";
export const siteThemeChangeEvent = "abm-site-theme-change";

export const siteThemes: SiteTheme[] = [
  {
    id: "sunrise",
    name: "Sunrise ABM",
    description: "Hangat dan energik",
    colors: "Oranye · Ink · Sand",
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    description: "Profesional dan terpercaya",
    colors: "Biru · Navy · Ice",
  },
  {
    id: "forest",
    name: "Forest Green",
    description: "Natural dan tenang",
    colors: "Hijau · Deep Green · Cream",
  },
  {
    id: "burgundy",
    name: "Burgundy",
    description: "Premium dan berkarakter",
    colors: "Wine · Dark Red · Soft Rose",
  },
  {
    id: "indigo",
    name: "Royal Indigo",
    description: "Modern dan berkelas",
    colors: "Indigo · Slate · Lavender",
  },
];

export function isSiteTheme(value: string | null): value is SiteThemeId {
  return siteThemes.some((theme) => theme.id === value);
}

export function getSavedSiteTheme(): SiteThemeId {
  if (typeof window === "undefined") return defaultSiteTheme;

  const savedTheme = window.localStorage.getItem(siteThemeStorageKey);
  return isSiteTheme(savedTheme) ? savedTheme : defaultSiteTheme;
}

export function saveSiteTheme(theme: SiteThemeId) {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(siteThemeStorageKey, theme);
  window.dispatchEvent(
    new CustomEvent<SiteThemeId>(siteThemeChangeEvent, { detail: theme }),
  );
}

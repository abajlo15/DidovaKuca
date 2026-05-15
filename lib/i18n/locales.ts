export type Locale = "hr" | "en" | "de" | "it" | "fr" | "es" | "pl";

export const DEFAULT_LOCALE: Locale = "hr";

export const LOCALES: {
  code: Locale;
  flag: string;
  label: string;
}[] = [
  { code: "hr", flag: "🇭🇷", label: "Hrvatski" },
  { code: "en", flag: "🇬🇧", label: "English" },
  { code: "de", flag: "🇩🇪", label: "Deutsch" },
  { code: "it", flag: "🇮🇹", label: "Italiano" },
  { code: "fr", flag: "🇫🇷", label: "Français" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "pl", flag: "🇵🇱", label: "Polski" },
];

export const LOCALE_STORAGE_KEY = "didova-kuca-locale";

export function isLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale.code === value);
}

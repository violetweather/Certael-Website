export const locales = ["en", "es", "fr", "de", "pt-br", "it", "pl", "ru"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const translatedLocales = locales.filter((locale) => locale !== defaultLocale);

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  "pt-br": "Português (Brasil)",
  it: "Italiano",
  pl: "Polski",
  ru: "Русский",
};

/** BCP 47 tags for the html lang attribute and hreflang links. */
export const htmlLang: Record<Locale, string> = {
  en: "en",
  es: "es",
  fr: "fr",
  de: "de",
  "pt-br": "pt-BR",
  it: "it",
  pl: "pl",
  ru: "ru",
};

export function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

/** Path of the localized homepage relative to the site base, for example "es/". */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? "" : `${locale}/`;
}

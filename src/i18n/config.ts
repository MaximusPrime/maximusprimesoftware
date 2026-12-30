export const locales = ["en", "tr"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const localeLabels: Record<Lang, string> = {
  en: "EN",
  tr: "TR",
};

export const localeNames: Record<Lang, string> = {
  en: "English",
  tr: "Türkçe",
};

export const htmlLang: Record<Lang, string> = {
  en: "en",
  tr: "tr",
};

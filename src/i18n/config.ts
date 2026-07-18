export const locales = ["en", "tr", "zh"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const localeLabels: Record<Lang, string> = {
  en: "EN",
  tr: "TR",
  zh: "中文",
};

export const localeNames: Record<Lang, string> = {
  en: "English",
  tr: "Türkçe",
  zh: "中文",
};

export const htmlLang: Record<Lang, string> = {
  en: "en",
  tr: "tr",
  zh: "zh-CN",
};

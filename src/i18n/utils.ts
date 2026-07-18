import { defaultLang, locales, type Lang } from "./config";
import { ui, type UIKey } from "./ui";

export function isLang(value: string | undefined): value is Lang {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Detect language from pathname: `/tr/...` → tr, `/zh/...` → zh, else en. */
export function getLangFromUrl(url: URL): Lang {
  const [, maybe] = url.pathname.split("/");
  if (isLang(maybe) && maybe !== defaultLang) return maybe;
  return defaultLang;
}

/** Strip locale prefix and return path without trailing issues. */
export function stripLangFromPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && isLang(parts[0]) && parts[0] !== defaultLang) {
    parts.shift();
  }
  const rest = parts.join("/");
  return rest ? `/${rest}` : "/";
}

/** Build a localized href for a site path (path should start with `/`). */
export function localePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return clean === "" ? "/" : clean;
  if (clean === "/") return `/${lang}/`;
  return `/${lang}${clean}`;
}

/** Switch current full pathname to another language. */
export function switchLangPath(pathname: string, to: Lang): string {
  const bare = stripLangFromPath(pathname);
  return localePath(bare, to);
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key] ?? key;
  };
}

export function getStaticLangPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

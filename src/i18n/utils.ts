import { defaultLang, locales, type Lang } from "./config";
import { ui, type UIKey } from "./ui";

const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function withBase(path: string): string {
  if (!path || path === "/") return BASE ? `${BASE}/` : "/";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("mailto:") ||
    path.startsWith("#")
  ) {
    return path;
  }
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (BASE && (clean === BASE || clean.startsWith(`${BASE}/`))) {
    return clean;
  }
  return `${BASE}${clean}`;
}

export function stripBase(pathname: string): string {
  if (BASE && pathname.startsWith(BASE)) {
    const rest = pathname.slice(BASE.length);
    return rest.startsWith("/") ? rest : `/${rest}`;
  }
  return pathname;
}

export function isLang(value: string | undefined): value is Lang {
  return !!value && (locales as readonly string[]).includes(value);
}

/** Detect language from pathname: `/tr/...` → tr, `/zh/...` → zh, else en. */
export function getLangFromUrl(url: URL): Lang {
  const [, maybe] = stripBase(url.pathname).split("/");
  if (isLang(maybe) && maybe !== defaultLang) return maybe;
  return defaultLang;
}

/** Strip base and locale prefix and return path without trailing issues. */
export function stripLangFromPath(pathname: string): string {
  const parts = stripBase(pathname).split("/").filter(Boolean);
  if (parts.length && isLang(parts[0]) && parts[0] !== defaultLang) {
    parts.shift();
  }
  const rest = parts.join("/");
  return rest ? `/${rest}` : "/";
}

/** Build a localized href for a site path (path should start with `/`). */
export function localePath(path: string, lang: Lang): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return withBase(clean === "" ? "/" : clean);
  if (clean === "/") return withBase(`/${lang}/`);
  return withBase(`/${lang}${clean}`);
}

/** Switch current full pathname to another language. */
export function switchLangPath(pathname: string, to: Lang): string {
  const bare = stripLangFromPath(pathname);
  // The Prime Vault guide and policies are available in Turkish only.
  if (to !== "tr" && bare.startsWith("/projects/primevault/")) return localePath("/projects/primevault", to);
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

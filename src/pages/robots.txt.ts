import type { APIRoute } from "astro";
import { withBase } from "../i18n/utils";

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL(
    withBase("/sitemap-index.xml"),
    site ?? "https://maximusprimesoftware.github.io",
  ).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};

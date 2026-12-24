# Maximus Prime Software — Studio Website

Professional English marketing site for **Maximus Prime Software**. Built for **Cloudflare Pages**.

## Flagship product — Prime Vault

Prime Vault is a local-first encrypted personal finance vault for Windows. It combines double-entry bookkeeping, multi-currency accounts, debt and recurring-payment tracking, rich reports, encrypted local storage, and optional client-side encrypted synchronization.

- [Product page](https://maximusprimesoftware.pages.dev/projects/primevault/)
- [Source code](https://github.com/MaximusPrime/PrimeVault)
- [Releases](https://github.com/MaximusPrime/PrimeVault/releases)

## Stack

- [Astro](https://astro.build) 7
- [Tailwind CSS](https://tailwindcss.com) 4
- TypeScript
- `@astrojs/sitemap`

## Products (flagship order)

1. Prime Vault
2. PrimeDock
3. PrimeMonitor
4. ClipBoardPrime
5. PrimeTranslate
6. PrimeLens
7. PrimeMix
8. PrimeTetris

Copy and links live in `src/data/projects.ts`.

### Link fields

| Field | Use |
|--------|-----|
| `downloadUrl` / `downloadLabel` | Primary download / releases CTA |
| `github` + `githubPublic: true` | Shows **View on GitHub** (public repos only) |
| `githubPublic: false` | Hides broken private repo buttons; shows **Studio on GitHub** |
| `website` / `demo` | Optional secondary links |
| `cover` / `logo` / `gallery` | Images under `public/products/<slug>/` |

When a repo goes public: set `githubPublic: true` and optionally `downloadUrl` to Releases.

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Output: `dist/`

## Cloudflare Workers (Static Assets) — deploy checklist

| Setting | Value |
|--------|--------|
| Worker name | `maximusprimesoftware` (matches `wrangler.jsonc`) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (repo root) |
| Optional build env var | `PUBLIC_SITE_URL=https://maximusprimesoftware.<subdomain>.workers.dev` (or custom domain) |

### First deploy

1. Repo: [`MaximusPrime/maximusprimesoftware`](https://github.com/MaximusPrime/maximusprimesoftware)
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Import a repository**
3. Select the repo; apply the table above
4. Smoke-test: home, product detail (opens at top), gallery carousel, About, Contact, 404
5. Optional later: **Custom domains** → your own domain (update `PUBLIC_SITE_URL` accordingly)

### Manual Wrangler deploy

```bash
npm run build
npx wrangler deploy
```

## Project structure

```
src/
  components/   Header, Footer, ProjectCard, ProductGallery, …
  data/         site.ts, projects.ts
  layouts/      BaseLayout
  pages/        /, /about, /contact, /projects, /projects/[slug], 404
  styles/       global.css (brand tokens)
public/
  products/     per-product webp gallery
  logo.png, logo.webp, og.png, favicon, robots.txt, _headers
```

## Brand assets

- Logo: `public/logo.png` / `logo.webp`
- Social OG (1200×630): `public/og.png`

## License

Site source: private to Maximus Prime Software unless stated otherwise.

# Maximus Prime Software — Studio Website

Professional English marketing site for **Maximus Prime Software**. Built for **Cloudflare Pages**.

<p align="center">
  <a href="https://maximusprimesoftware.pages.dev/projects/primevault/">
    <img src="public/products/primevault/mockup_windows_panel.png" alt="Prime Vault for Windows" width="760">
  </a>
</p>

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
2. PrimeMonitor  
3. ClipBoardPrime  
4. PrimeTranslate  
5. PrimeLens  
6. PrimeMix  
7. PrimeTetris  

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

## Cloudflare Pages — deploy checklist

| Setting | Value |
|--------|--------|
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (or repo root) |
| Node version | **22** (Environment variable `NODE_VERSION=22` if needed) |

### First deploy

1. Repo: [`MaximusPrime/maximusprimesoftware`](https://github.com/MaximusPrime/maximusprimesoftware)
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Connect to Git**
3. Select the repo; apply the table above
4. Live site: `https://maximusprimesoftware.pages.dev/`
5. Smoke-test: home, product detail (opens at top), gallery carousel, About, Contact, 404
6. Optional later: **Custom domains** → your own domain

### Optional Wrangler

```bash
npm run build
npx wrangler pages deploy dist --project-name=maximusprimesoftware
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

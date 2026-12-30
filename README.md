# Maximus Prime Software — Studio Website

Professional marketing site for **Maximus Prime Software**. Built with **Astro** and deployed to **GitHub Pages**.

## Flagship product — Prime Vault

Prime Vault is a local-first encrypted personal finance vault for Windows. It combines double-entry bookkeeping, multi-currency accounts, debt and recurring-payment tracking, rich reports, encrypted local storage, and optional client-side encrypted synchronization.

- [Product page](https://maximusprime.github.io/MaximusPrimeSoftware-Web/projects/primevault/)
- [Source code](https://github.com/MaximusPrime/PrimeVaultPersonalSafe)
- [Releases](https://github.com/MaximusPrime/PrimeVaultPersonalSafe/releases)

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

## GitHub Pages — deploy

Automatically built and deployed to GitHub Pages on every push to `main` via `.github/workflows/deploy.yml`:

- Repo: [`MaximusPrime/MaximusPrimeSoftware-Web`](https://github.com/MaximusPrime/MaximusPrimeSoftware-Web)
- Live site: `https://maximusprime.github.io/MaximusPrimeSoftware-Web/`
- Build command: `npm run build`
- Output directory: `dist`

### Cloudflare Pages (optional alternative)

| Setting | Value |
|--------|--------|
| Project name | `maximusprimesoftware-web` (matches `wrangler.jsonc`) |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (repo root) |

### Manual Wrangler deploy

```bash
PUBLIC_SITE_URL=https://maximusprimesoftware.pages.dev PUBLIC_BASE_PATH=/ npm run build
npx wrangler pages deploy dist --project-name=maximusprimesoftware-web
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

# Flagship Product Landing Pages Architecture & Design Document

**Date:** 2026-07-22  
**Status:** Approved  
**Target Repository:** `MaximusPrime/maximusprimesoftware`  
**Location:** `Maximus-Prime-Software-WebSite/maximusprimesoftware.pages.dev`  
**Deployment Target:** Cloudflare Pages (`maximusprimesoftware.pages.dev`)

---

## 1. Executive Summary

To elevate the user experience across **Maximus Prime Software**'s software ecosystem, every flagship application will feature a bespoke, high-impact product landing page integrated into the main studio site (`maximusprimesoftware.pages.dev`).

All 7 flagship products will receive custom landing page views matching the studio's dark gold & obsidian glassmorphic design system:
1. **ClipBoardPrime** (`/projects/clipboardprime`)
2. **PrimeVault** (`/projects/primevault` - with internal detail page + external website CTA to `https://primevault.pages.dev`)
3. **PrimeMonitor** (`/projects/primemonitor`)
4. **PrimeTranslate** (`/projects/primetranslate`)
5. **PrimeLens** (`/projects/primelens`)
6. **PrimeMix** (`/projects/primemix`)
7. **PrimeTetris** (`/projects/primetetris`)

---

## 2. Technical Stack & Infrastructure

- **Framework:** Astro 5.x
- **Styling:** Tailwind CSS + Custom Studio Utilities (`glass`, `gold-border`, `gold-text`, `navy-950`)
- **i18n:** Full localization support across English (`/projects/[slug]`), Turkish (`/tr/projects/[slug]`), and Simplified Chinese (`/zh/projects/[slug]`).
- **Routing:** Central router in `src/views/ProjectDetailPage.astro` delegating `slug` params to bespoke view components.

---

## 3. Directory & File Architecture

```text
maximusprimesoftware.pages.dev/
├── src/
│   ├── components/
│   │   ├── ProductGallery.astro
│   │   ├── ProjectCard.astro
│   │   └── ProductCarousel.astro
│   ├── data/
│   │   └── projects.ts               # Product definitions and metadata
│   ├── i18n/
│   │   ├── config.ts
│   │   ├── projects-i18n.ts          # Base localization strings
│   │   ├── primevault-i18n.ts
│   │   ├── primemonitor-i18n.ts
│   │   ├── clipboardprime-i18n.ts     # NEW: ClipBoardPrime i18n
│   │   ├── primetranslate-i18n.ts     # NEW: PrimeTranslate i18n
│   │   ├── primelens-i18n.ts          # NEW: PrimeLens i18n
│   │   ├── primemix-i18n.ts           # NEW: PrimeMix i18n
│   │   └── primetetris-i18n.ts        # NEW: PrimeTetris i18n
│   ├── views/
│   │   ├── ProjectDetailPage.astro   # Main router delegating to bespoke views
│   │   ├── PrimeVaultPage.astro       # PrimeVault bespoke view + external website link
│   │   ├── PrimeMonitorPage.astro     # PrimeMonitor bespoke view
│   │   ├── ClipBoardPrimePage.astro   # NEW: ClipBoardPrime bespoke view
│   │   ├── PrimeTranslatePage.astro   # NEW: PrimeTranslate bespoke view
│   │   ├── PrimeLensPage.astro        # NEW: PrimeLens bespoke view
│   │   ├── PrimeMixPage.astro         # NEW: PrimeMix bespoke view
│   │   └── PrimeTetrisPage.astro      # NEW: PrimeTetris bespoke view
│   └── pages/
│       ├── projects/
│       │   └── [slug].astro
│       ├── tr/projects/
│       │   └── [slug].astro
│       └── zh/projects/
│           └── [slug].astro
```

---

## 4. UI/UX Design System & Color Palette

- **Background:** Deep Obsidian & Navy (`#030712`, `#0b132b`, `bg-navy-950`)
- **Primary Text:** Crisp White (`#ffffff`) and Steel Blue (`#94a3b8`, `#cbd5e1`)
- **Accent Colors:** Warm Gold Gradient (`from-gold-400 via-gold-500 to-gold-600`), glowing gold aura (`bg-gold-500/10 blur-2xl`)
- **Card Aesthetics:** Glassmorphism (`backdrop-blur-xl`, `border border-white/10`, `bg-navy-900/60`)
- **Typography:** `Inter` for general copy, `JetBrains Mono` / `ui-monospace` for keybindings (`<kbd>`) and code badges.

---

## 5. Standardized Section Layout per Flagship Page

### 5.1 Sticky Sub-Navbar
- `< All Products` back link
- Section anchor links (`#features`, `#architecture`, `#shortcuts`, `#gallery`, `#download`)
- Direct download or external website action button (e.g. `🌐 Visit primevault.pages.dev` / `🌐 Visit github.io`)

### 5.2 Hero Section
- Central glowing product emblem
- Uppercase Gold Title + Category Tagline
- Hero Kicker headline + Subtitle description
- Primary CTA buttons (Windows Setup, Portable Edition, GitHub Releases, External Site)
- Frame mockup container showcasing compact application screenshot.

### 5.3 Core Capabilities Grid (4-6 Pillars)
- Custom vector icons + detailed technical breakdown of application capabilities.

### 5.4 Visual Shortcuts & Controls Matrix
- Product-specific control guide (Keyboard hotkeys, gamepad mapping, tray controls).

### 5.5 Architecture & Specs Table
- Detailed specifications (Engine, Local Database, Encryption, Platform, License, Quality metrics).

### 5.6 Screenshot Lightbox Gallery
- Interactive screenshot showcase with zoom modal and captions.

### 5.7 Distribution & System Requirements
- Installer vs Portable comparison matrix and Windows 10/11 system requirements.

### 5.8 Studio Footer
- Maximus Prime Software credits & contact/issue links.

---

## 6. Spec Self-Review Checklist

- [x] **Placeholder Scan:** No TBDs or missing details.
- [x] **Internal Consistency:** Technical stack matches Astro 5 + Tailwind + Cloudflare Pages.
- [x] **Scope Check:** Covers all 7 flagship products in `Maximus-Prime-Software-WebSite`.
- [x] **Ambiguity Check:** Explicit file paths, component structure, and routing rules defined.

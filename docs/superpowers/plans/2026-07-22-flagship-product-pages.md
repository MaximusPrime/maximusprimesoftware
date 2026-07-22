# Flagship Product Landing Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create bespoke, flagship-grade product landing pages for all 7 applications on `maximusprimesoftware.pages.dev` with studio gold & obsidian aesthetics, multi-language support (TR/EN/ZH), and external site CTAs for PrimeVault & ClipBoardPrime.

**Architecture:** Astro 5 static site generator with Tailwind CSS, custom bespoke view components in `src/views/`, localized i18n dictionaries in `src/i18n/`, and central routing in `ProjectDetailPage.astro`.

**Tech Stack:** Astro 5, Tailwind CSS, TypeScript, Cloudflare Pages.

## Global Constraints

- Must run inside `Maximus-Prime-Software-WebSite/maximusprimesoftware.pages.dev`.
- Aesthetic design system must strictly match studio standards (obsidian/navy `#030712`, warm gold accents, glassmorphic panels).
- Language support: English, Turkish, Simplified Chinese.
- PrimeVault internal detail page must feature a prominent external CTA button to `https://primevault.pages.dev`.
- ClipBoardPrime internal detail page must feature a prominent external CTA button to `https://MaximusPrime.github.io/ClipBoardPrime`.

---

### Task 1: Create i18n Localization Dictionaries

**Files:**
- Create: `src/i18n/clipboardprime-i18n.ts`
- Create: `src/i18n/primetranslate-i18n.ts`
- Create: `src/i18n/primelens-i18n.ts`
- Create: `src/i18n/primemix-i18n.ts`
- Create: `src/i18n/primetetris-i18n.ts`

**Interfaces:**
- Consumes: `Lang` type (`en` | `tr` | `zh`)
- Produces: `getClipBoardPrimeCopy`, `getPrimeTranslateCopy`, `getPrimeLensCopy`, `getPrimeMixCopy`, `getPrimeTetrisCopy` functions.

- [ ] **Step 1: Create `src/i18n/clipboardprime-i18n.ts`**

```typescript
import type { Lang } from "./config";

export interface ProductCopy {
  heroKicker: string;
  heroSub: string;
  windowsBtn: string;
  portableBtn: string;
  websiteBtn: string;
  githubBtn: string;
}

export function getClipBoardPrimeCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Windows İçin Hızlı, Güvenli ve Klavye Odaklı Pano Yöneticisi",
      heroSub: "Pano geçmişinizi yerel SQLite veritabanında saklayın, pencere değiştirmeden Win32 SendInput ile doğrudan yapıştırın ve içeriklerinizi kategorize notlara dönüştürün.",
      windowsBtn: "Windows Kurulumu (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Canlı Web Sitesi (github.io)",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "适用于 Windows 的快速、安全、键盘驱动的剪贴板管理器",
      heroSub: "在本地 SQLite 数据库中静默记录剪贴板历史，通过 Win32 SendInput 无缝粘贴，并将内容转换为分类笔记。",
      windowsBtn: "Windows 安装包 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "在线官方网站 (github.io)",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Fast, Private, Keyboard-Driven Clipboard Manager for Windows",
    heroSub: "Store clipboard history locally in SQLite, paste into active windows instantly via Win32 SendInput, and convert items into an organized notes workspace.",
    windowsBtn: "Windows Setup (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Official Web Site (github.io)",
    githubBtn: "GitHub Repository",
  };
}
```

- [ ] **Step 2: Create `src/i18n/primetranslate-i18n.ts`**

```typescript
import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeTranslateCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Anlık Pano Çevirisi, Win32 OCR ve Yapay Zeka Desteği",
      heroSub: "Kopyalanan metinleri ve ekrandan yakalanan görselleri yerel Win32 OCR ve OpenAI / Gemini API ile anında çevirin.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "实时剪贴板翻译、Win32 OCR 与 AI 支持",
      heroSub: "结合全局热键、实时剪贴板监控、本地 Windows Media OCR 以及高级 OpenAI / Gemini API 支持的轻量级翻译助手。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Real-time Clipboard Translation, Win32 OCR & AI Power",
    heroSub: "Lightweight translation companion integrating global hotkeys, real-time clipboard monitoring, local Windows Media OCR, and advanced OpenAI / Gemini API support.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}
```

- [ ] **Step 3: Create `src/i18n/primelens-i18n.ts`**

```typescript
import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeLensCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Masaüstü Ekran Bölgesi Yakalama ve Anlık Metin Tanıma (OCR)",
      heroSub: "Ekranın herhangi bir bölgesini seçin, metinleri anında okuyun ve panoya kopyalayın.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "桌面屏幕区域捕获与实时文本识别 (OCR)",
      heroSub: "选择屏幕的任意区域，立即提取并识别其中的文本并自动复制到剪贴板。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Desktop Screen Region Capture & Instant OCR",
    heroSub: "Select any screen area to instantly extract, recognize, and copy text directly to your clipboard.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}
```

- [ ] **Step 4: Create `src/i18n/primemix-i18n.ts`**

```typescript
import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeMixCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Masaüstü Ses Mikseri, Ortam Sesleri ve Medya Kontrolü",
      heroSub: "Sistem tepsisinden tek tıkla çalışan, ortam sesleri üreten ve medya tuşlarını yöneten ses asistanı.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "桌面音频混音器、环境音效与媒体控制",
      heroSub: "从系统托盘一键调出的轻量级音频伴侣，支持环境音合成与 Windows 媒体键集成。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Desktop Audio Mixer, Ambient Sounds & Media Control",
    heroSub: "Lightweight audio companion accessible from system tray featuring ambient sound synthesis and multimedia key integration.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}
```

- [ ] **Step 5: Create `src/i18n/primetetris-i18n.ts`**

```typescript
import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeTetrisCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Siber-Neon Cam Efektli ve Gamepad Destekli Klasik Arcade Tetris",
      heroSub: "Web Audio API prosedürel ses sentezleyici, retro neon tasarım ve Xbox / PlayStation kol desteği.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Canlı Oyunu Oyna",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "赛博霓虹玻璃拟物感 Arcade 俄罗斯方块与手柄支持",
      heroSub: "结合 Web Audio API 程序化音效合成、复古霓虹界面与 Xbox / PlayStation 手柄支持的现代 Tetris 游戏。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "在线试玩",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Retro-Futuristic Cyber-Neon Arcade Tetris with Gamepad Support",
    heroSub: "High-performance modern Tetris featuring procedural Web Audio API synthesis, cyber-neon glassmorphism, and plug-and-play gamepad support.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Play Online",
    githubBtn: "GitHub Repository",
  };
}
```

- [ ] **Step 6: Commit Task 1**

```bash
git add src/i18n/
git commit -m "feat(i18n): add product copy dictionaries for flagship applications"
```

---

### Task 2: Build `ClipBoardPrimePage.astro` Bespoke View

**Files:**
- Create: `src/views/ClipBoardPrimePage.astro`

**Interfaces:**
- Consumes: `Lang`, `getClipBoardPrimeCopy`, `getLocalizedProject`, `site`
- Produces: Flagship landing page view for ClipBoardPrime in `Maximus-Prime-Software-WebSite`.

- [ ] **Step 1: Create `src/views/ClipBoardPrimePage.astro`**

Build bespoke view component matching `PrimeVaultPage.astro` style with gold text, sticky navbar, capabilities grid, shortcuts matrix, security table, screenshot gallery, installer/portable cards, and prominent external CTA button to `https://MaximusPrime.github.io/ClipBoardPrime`.

- [ ] **Step 2: Commit Task 2**

```bash
git add src/views/ClipBoardPrimePage.astro
git commit -m "feat(views): add bespoke ClipBoardPrime flagship landing page"
```

---

### Task 3: Update `PrimeVaultPage.astro` with External Site CTA

**Files:**
- Modify: `src/views/PrimeVaultPage.astro`

**Interfaces:**
- Consumes: `Lang`, `getPrimeVaultCopy`, `getLocalizedProject`
- Produces: Flagship PrimeVault landing view with prominent external site CTA button to `https://primevault.pages.dev`.

- [ ] **Step 1: Update `src/views/PrimeVaultPage.astro`**

Add prominent gold-bordered CTA button linking to `https://primevault.pages.dev` in hero header and sticky navigation.

- [ ] **Step 2: Commit Task 3**

```bash
git add src/views/PrimeVaultPage.astro
git commit -m "feat(views): update PrimeVault landing view with external site CTA button"
```

---

### Task 4 to 7: Build `PrimeTranslatePage.astro`, `PrimeLensPage.astro`, `PrimeMixPage.astro`, `PrimeTetrisPage.astro`

**Files:**
- Create: `src/views/PrimeTranslatePage.astro`
- Create: `src/views/PrimeLensPage.astro`
- Create: `src/views/PrimeMixPage.astro`
- Create: `src/views/PrimeTetrisPage.astro`

- [ ] **Step 1: Create remaining 4 bespoke view components**
- [ ] **Step 2: Commit Tasks 4-7**

---

### Task 8: Central Router Integration & Production Build Verification

**Files:**
- Modify: `src/views/ProjectDetailPage.astro`
- Modify: `src/pages/projects/[slug].astro`
- Modify: `src/pages/tr/projects/[slug].astro`
- Modify: `src/pages/zh/projects/[slug].astro`

**Interfaces:**
- Consumes: All 7 view components (`PrimeVaultPage`, `PrimeMonitorPage`, `ClipBoardPrimePage`, `PrimeTranslatePage`, `PrimeLensPage`, `PrimeMixPage`, `PrimeTetrisPage`).
- Produces: Complete static route generation for all 7 products.

- [ ] **Step 1: Update `ProjectDetailPage.astro` to delegate all 7 slugs**
- [ ] **Step 2: Verify build with `npx astro build`**
- [ ] **Step 3: Commit and Push to GitHub**

```bash
git add .
git commit -m "feat(routes): integrate all 7 flagship product landing views"
git push origin main
```

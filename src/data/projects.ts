export type ProjectStatus = "available" | "coming-soon";

export type SpecRow = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  /** Deeper product capabilities shown in a second list / table */
  capabilities?: { title: string; description: string }[];
  highlights?: string[];
  stack: string[];
  techTable?: SpecRow[];
  requirements?: string[];
  languages?: string[];
  distribution?: string[];
  controls?: SpecRow[];
  category: string;
  status: ProjectStatus;
  version?: string;
  license?: string;
  platform?: string;
  publisher?: string;
  /** Public repository URL — only show "View on GitHub" when githubPublic is true. */
  github?: string;
  /** Set true only for public repos that resolve without 404. */
  githubPublic?: boolean;
  /** Direct download or releases page. Primary CTA when set. */
  downloadUrl?: string;
  downloadLabel?: string;
  demo?: string;
  website?: string;
  releaseNotes?: string;
  /** Optimized product cover (card + hero) */
  cover?: string;
  /** Product logo mark */
  logo?: string;
  /** Gallery screenshots for product detail */
  gallery?: string[];
  accent: string;
  icon: string;
  featured: boolean;
};

/** Flagship order: PrimeMonitor → ClipBoardPrime → PrimeTranslate → PrimeLens → PrimeMix → PrimeTetris */
export const projects: Project[] = [
  {
    slug: "primemonitor",
    name: "PrimeMonitor",
    tagline: "High-performance hardware monitoring for Windows.",
    description:
      "Glassmorphic desktop telemetry with professional FPS analytics, game overlays, remote web dashboard, speed test, and a visual theme editor — engineered for precision and efficiency.",
    longDescription:
      "PrimeMonitor is a high-performance hardware monitoring tool for Windows 10/11. Unlike generic monitors that rely on intrusive hooks or sluggish polling, it combines Ring-0 sensor access via LibreHardwareMonitorLib, RTSS Shared Memory V2 FPS analytics (without injecting into game processes), demand-driven multi-consumer architecture, and a hardened embedded HTTP/WebSocket server for remote dashboards. Desktop widgets, taskbar overlay, game HUDs, Lively Wallpaper integration, and 18 premium themes ship in a self-contained .NET 8 build.",
    features: [
      "Real-time CPU, GPU, RAM, storage, network, battery, and FPS monitoring",
      "Professional FPS analytics via RTSS Shared Memory V2 (FPS, frame time, 1% / 0.1% lows)",
      "Game overlays: Game One, Two, Three + transparent Emerald / Cyan / Amber HUDs",
      "7 radial widgets + dashboard and FPS dashboard widgets with sparklines",
      "Taskbar-aligned telemetry with multi-monitor placement and click-through",
      "Built-in internet speed test (MB/s and Mbps)",
      "Remote web dashboard with WebSocket live stream and password protection",
      "Lively Wallpaper integration for an animated desktop dashboard",
      "Visual theme editor with 18 premium built-in themes",
      "Smart hardware calibration with automatic peak learning",
      "Hardware history trends (1h / 24h / 7d) with CSV export",
      "System tools: sleep blocker, shutdown timer, Explorer restarter, junk cleaner",
      "Power-aware adaptive polling on battery",
      "Hardened web server: Slowloris protection, brute-force locking, CSP headers",
    ],
    capabilities: [
      {
        title: "Low-level sensors",
        description:
          "Queries MSRs, PCIe configuration, and Super I/O controllers through LibreHardwareMonitorLib for raw physical readings.",
      },
      {
        title: "Demand-driven architecture",
        description:
          "Panels, widgets, taskbar, and web clients declare only the metrics they need — closed surfaces release hardware polling.",
      },
      {
        title: "Zero-injection FPS",
        description:
          "Reads RTSS shared memory without injecting PrimeMonitor code into games; auto-detects and can launch RTSS when installed.",
      },
      {
        title: "Portable by design",
        description:
          "Self-contained .NET 8 build — extract and run, with an optional installer for conventional setups.",
      },
    ],
    highlights: [
      "Version 2.0.0 major architecture release",
      "Published by Maximus Prime Software",
      "GPL v3 license",
      "8 languages out of the box",
    ],
    stack: [".NET 8", "C#", "WinForms", "GDI+", "LibreHardwareMonitorLib", "RTSS", "WebSocket"],
    techTable: [
      { label: "Application core", value: ".NET 8.0 (C# / WinForms)" },
      { label: "Drawing engine", value: "GDI+ custom vector overlays, HSL color scaling" },
      { label: "Sensor access", value: "LibreHardwareMonitorLib (Ring-0)" },
      { label: "FPS monitoring", value: "RTSS Shared Memory V2 (zero injection)" },
      { label: "Remote server", value: "Embedded HTTP & WebSocket" },
      { label: "Web UI", value: "HTML5 / CSS3 / Vanilla JS" },
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "No separate runtime (self-contained .NET 8)",
      "Administrator elevation for kernel sensor driver (WinRing0.sys)",
      "RTSS recommended for FPS monitoring (auto-detected)",
    ],
    languages: [
      "English",
      "Turkish",
      "German",
      "French",
      "Portuguese (Brazil)",
      "Japanese",
      "Korean",
      "Simplified Chinese",
    ],
    distribution: [
      "Portable ZIP — extract and run PrimeMonitor.exe",
      "Optional Windows installer",
      "Remote dashboard via local network (http://PC-IP:port)",
    ],
    category: "System",
    status: "available",
    version: "2.0.0",
    license: "GPL-3.0",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/PrimeMonitor",
    githubPublic: false,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/PrimeMonitor/releases",
    downloadLabel: "Releases",
    website: "https://maximusprimesoftware.github.io/PrimeMonitor/",
    releaseNotes:
      "v2.0.0 delivers a full architectural overhaul, RTSS-based professional FPS analytics, redesigned widgets, built-in speed test, hardened remote dashboard, transparent game HUDs, and multi-language About branding.",
    cover: "/products/primemonitor/cover.webp",
    logo: "/products/primemonitor/logo.webp",
    gallery: Array.from({ length: 18 }, (_, i) => `/products/primemonitor/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-emerald-400/20 to-teal-600/5",
    icon: "monitor",
    featured: true,
  },
  {
    slug: "clipboardprime",
    name: "ClipBoardPrime",
    tagline: "Clipboard history and notes — in one polished workspace.",
    description:
      "A professional Windows clipboard manager with full history, smart filters, pinned favorites, an integrated notes panel, local SQLite storage, and EN / TR / ZH localization.",
    longDescription:
      "ClipBoardPrime is a professional clipboard manager and notes workspace for Windows, published by Maximus Prime Software. It captures what you copy, organizes history by type (text, image, URL, email, code), and pairs it with a full notes panel — categories, favorites, pin, search, import/export, and portable-friendly data handling. Built with Electron, better-sqlite3, and native helpers (koffi), it runs from the system tray with a refined multi-language UI.",
    features: [
      "Persistent clipboard history with instant search (Ctrl+F)",
      "Smart filters: text, image, URL, email, code, pinned, favorites",
      "Integrated notes panel with categories, pin, and favorites",
      "Save clipboard items as notes (text workflows)",
      "Import / export for backup and migration",
      "Configurable data location (portable-aware)",
      "System tray experience designed for daily use",
      "Multi-language UI: English, Turkish, Chinese",
      "Local SQLite database — data stays on your machine",
      "Onboarding flow for first-run setup",
    ],
    capabilities: [
      {
        title: "Clipboard + notes workspace",
        description:
          "Switch between clipboard history and notes without leaving the app — one product for capture and keep.",
      },
      {
        title: "Privacy-first storage",
        description:
          "History and notes live in a local SQLite database with optional portable data layout.",
      },
      {
        title: "Typed history",
        description:
          "Automatic categorization for text, images, URLs, email addresses, and code snippets.",
      },
      {
        title: "Auto-update channel",
        description:
          "Electron updater wired to the ClipBoardPrime GitHub repository for release delivery.",
      },
    ],
    highlights: [
      "Version 1.0.1",
      "GPL-3.0-only",
      "Electron desktop app",
      "Maximus Prime Software",
    ],
    stack: ["Electron", "JavaScript", "SQLite", "better-sqlite3", "koffi"],
    techTable: [
      { label: "Runtime", value: "Electron (Windows desktop)" },
      { label: "Database", value: "SQLite via better-sqlite3" },
      { label: "Native bridge", value: "koffi (Win32 helpers)" },
      { label: "Locales", value: "en · tr · zh" },
      { label: "License", value: "GPL-3.0-only" },
    ],
    requirements: [
      "Windows 10 / 11",
      "Standard desktop privileges",
      "Disk space for local SQLite history and assets",
    ],
    languages: ["English", "Turkish", "Chinese"],
    distribution: [
      "Windows installer (ClipBoardPrime)",
      "In-app auto-update from GitHub releases",
      "Portable-friendly data mode",
    ],
    category: "Productivity",
    status: "available",
    version: "1.0.1",
    license: "GPL-3.0",
    platform: "Windows",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/ClipBoardPrime",
    githubPublic: false,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/ClipBoardPrime/releases",
    downloadLabel: "Releases",
    cover: "/products/clipboardprime/cover.webp",
    logo: "/products/clipboardprime/logo.webp",
    gallery: Array.from({ length: 7 }, (_, i) => `/products/clipboardprime/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-amber-400/20 to-yellow-600/5",
    icon: "clipboard",
    featured: true,
  },
  {
    slug: "primetranslate",
    name: "PrimeTranslate",
    tagline: "Desktop translation with OCR, clipboard monitor, and tray speed.",
    description:
      "A focused Windows translation companion — input translate, clipboard monitoring, OCR recognize/translate, plugins, and global shortcuts without breaking your flow.",
    longDescription:
      "PrimeTranslate is a desktop translation utility from Maximus Prime Software (v3.1.0, GPLv3). Built as a modern Windows app with system tray, global shortcuts, and clipboard awareness, it supports input translation, clipboard monitoring, OCR recognize & translate (Windows Media OCR), history storage, and a plugin surface for extensibility. Designed for bilingual daily work: capture text, translate, copy, and move on.",
    features: [
      "Input translate for quick typed or pasted text",
      "Clipboard monitor with automatic copy workflows",
      "OCR Recognize and OCR Translate (Windows Media OCR)",
      "System tray app with global shortcuts",
      "Translation history backed by local database",
      "Plugin-ready architecture for extended workflows",
      "Configurable source / target language pairs",
      "Log viewer and restart controls from tray",
      "Lightweight always-available desktop UX",
    ],
    capabilities: [
      {
        title: "OCR pipeline",
        description:
          "Uses Windows.Media.Ocr and imaging APIs for on-screen text recognition and translation.",
      },
      {
        title: "Clipboard-aware",
        description:
          "Monitor clipboard changes and route text into translate/copy pipelines with minimal friction.",
      },
      {
        title: "Tray-first design",
        description:
          "Stays out of the way until a shortcut or tray action is needed — built for power users.",
      },
      {
        title: "Local history",
        description: "Keeps a local history database for recent translations and review.",
      },
    ],
    highlights: [
      "Version 3.1.0",
      "Licensed under GPLv3",
      "Windows desktop + tray",
      "OCR powered by Windows APIs",
    ],
    stack: ["Windows", "Desktop", "OCR", "Clipboard", "System Tray"],
    techTable: [
      { label: "Platform", value: "Windows desktop application" },
      { label: "OCR", value: "Windows.Media.Ocr / Graphics Imaging" },
      { label: "App identity", value: "com.primetranslate.desktop" },
      { label: "License", value: "GPLv3" },
      { label: "Publisher", value: "Maximus Prime Software" },
    ],
    requirements: [
      "Windows 10 / 11 with language/OCR packages as needed",
      "Clipboard access for monitor mode",
      "Optional language packs for OCR accuracy",
    ],
    languages: ["UI follows product localization; translation pairs user-configurable"],
    distribution: ["Windows desktop executable", "System tray resident workflow"],
    category: "Productivity",
    status: "available",
    version: "3.1.0",
    license: "GPL-3.0",
    platform: "Windows",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/PrimeTranslate",
    githubPublic: false,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/PrimeTranslate/releases",
    downloadLabel: "Releases",
    cover: "/products/primetranslate/cover.webp",
    logo: "/products/primetranslate/logo.webp",
    gallery: Array.from({ length: 5 }, (_, i) => `/products/primetranslate/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-cyan-400/20 to-indigo-600/5",
    icon: "translate",
    featured: true,
  },
  {
    slug: "primelens",
    name: "PrimeLens",
    tagline: "Precision screen toolkit for capture, inspect, and clarity.",
    description:
      "A polished Windows utility for screen-focused work — magnification, inspection, and clean capture workflows without bloat.",
    longDescription:
      "PrimeLens (v1.3.0) is a Maximus Prime Software desktop utility focused on visual clarity: magnify, inspect, and capture what is on screen with a premium, distraction-free interface. Built for designers reviewing pixels, developers debugging UI, support teams documenting issues, and anyone who needs a fast optical toolkit on Windows.",
    features: [
      "High-quality screen magnification and focus modes",
      "Clean region capture for docs, tickets, and support",
      "Lightweight overlay designed for daily use",
      "Keyboard-first shortcuts for speed",
      "Studio-grade visual polish, zero clutter",
      "Native Windows desktop experience",
    ],
    capabilities: [
      {
        title: "Clarity first",
        description:
          "Optical and capture tools organized around seeing more of the screen, not fighting the UI.",
      },
      {
        title: "Workflow-ready",
        description:
          "Built for repeatable capture and inspect loops in design, engineering, and support.",
      },
      {
        title: "Desktop native",
        description: "Self-contained Windows executable from Maximus Prime Software.",
      },
    ],
    highlights: [
      "Version 1.3.0",
      "Maximus Prime Software",
      "Windows desktop utility",
    ],
    stack: ["Windows", ".NET", "Desktop", "Capture"],
    techTable: [
      { label: "Platform", value: "Windows desktop" },
      { label: "Version", value: "1.3.0" },
      { label: "Publisher", value: "Maximus Prime Software" },
    ],
    requirements: ["Windows 10 / 11", "Display access for capture and magnification"],
    distribution: ["Windows portable / desktop executable"],
    category: "Utilities",
    status: "available",
    version: "1.3.0",
    license: "Proprietary / studio release",
    platform: "Windows",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/PrimeLens",
    githubPublic: false,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/PrimeLens/releases",
    downloadLabel: "Releases",
    cover: "/products/primelens/cover.webp",
    logo: "/products/primelens/logo.webp",
    gallery: Array.from({ length: 3 }, (_, i) => `/products/primelens/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-sky-400/20 to-blue-600/5",
    icon: "lens",
    featured: true,
  },
  {
    slug: "primemix",
    name: "PrimeMix",
    tagline: "Premium ambient sound mixer with tray, sleep timer, and Pomodoro.",
    description:
      "Layer ambient beds, save mixes, customize covers, run a sleep timer or focus Pomodoro — a calm audio studio for Windows with system tray support.",
    longDescription:
      "PrimeMix is a premium ambient sound mixer for Windows (v1.0.0, MIT). Mix nature, urban, animals, music, bells, instrumental, and noise categories; play up to three sounds at once; save and re-load custom mixes; personalize cover art; and wind down with a sleep timer or stay sharp with a Focus Pomodoro. Electron-based with full system tray support, startup option, import/export for mixes, and EN/TR localization — developed by Maximus Prime Software.",
    features: [
      "Multi-track ambient mixer (up to 3 simultaneous sounds)",
      "Categories: Nature, Urban, Animals, Music, Bells, Instrumental, Noise, Other",
      "Favorites, search, and custom sound import",
      "Save / load mixes with missing-file resilience",
      "Export and import mix libraries",
      "Custom cover images (JPG, PNG, WebP)",
      "Sleep timer: 15m → 2h presets",
      "Focus Pomodoro: 25m work / 5m break",
      "Sequential playlist mode",
      "System tray + run at Windows startup",
      "English and Turkish UI",
    ],
    capabilities: [
      {
        title: "Focus & rest",
        description:
          "Sleep timer and Pomodoro tools sit next to the mixer so focus and wind-down share one app.",
      },
      {
        title: "Personal library",
        description:
          "Add your own audio files, rename, recategorize, and set cover art per sound.",
      },
      {
        title: "Tray resident",
        description: "Keep the mix alive from the system tray without keeping a large window open.",
      },
    ],
    highlights: [
      "Version 1.0.0",
      "MIT License",
      "Electron + system tray",
      "EN / TR localization",
    ],
    stack: ["Electron", "JavaScript", "Web Audio", "System Tray"],
    techTable: [
      { label: "Runtime", value: "Electron (Windows)" },
      { label: "Audio", value: "Local media library + mixer engine" },
      { label: "Locales", value: "English · Turkish" },
      { label: "License", value: "MIT" },
      { label: "Repository", value: "github.com/MaximusPrimeSoftware/PrimeMix" },
    ],
    requirements: [
      "Windows 10 / 11",
      "Audio output device",
      "Optional custom sound files and cover images",
    ],
    languages: ["English", "Turkish"],
    distribution: [
      "Windows desktop app (PrimeMix.exe)",
      "System tray workflow",
      "User sound folder for custom libraries",
    ],
    category: "Audio",
    status: "available",
    version: "1.0.0",
    license: "MIT",
    platform: "Windows",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/PrimeMix",
    githubPublic: false,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/PrimeMix/releases",
    downloadLabel: "Releases",
    cover: "/products/primemix/cover.webp",
    logo: "/products/primemix/logo.webp",
    gallery: Array.from({ length: 3 }, (_, i) => `/products/primemix/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-rose-400/20 to-orange-600/5",
    icon: "mix",
    featured: true,
  },
  {
    slug: "primetetris",
    name: "PrimeTetris",
    tagline: "Retro-futuristic Tetris with neon glassmorphism energy.",
    description:
      "A modern Tetris experience built with Electron and Web Audio API — gamepad support, bilingual UI, and triple distribution (portable, installer, web).",
    longDescription:
      "PrimeTetris is a feature-packed retro-futuristic Tetris game by Maximus Prime Software. It pairs a neon glassmorphism UI with Web Audio API synthesized SFX, full gamepad plug-and-play (Xbox, PlayStation, generic), instant EN/TR localization, high-score management, and polished pause/game-over overlays. Ship it three ways: portable .exe, Windows installer, or pure static web app using localStorage.",
    features: [
      "Modern neon glassmorphism UI with animated glow",
      "Polished welcome screen — game starts on explicit action",
      "EN / TR multi-language with localized control cards",
      "Gamepad & keyboard with auto-detection",
      "Web Audio API retro sound effects (drop, clear, level-up, game over)",
      "Real-time score, level, next piece, and high-score tracking",
      "One-click high-score reset with smooth animations",
      "Interactive pause and game-over overlays",
      "Triple distribution: portable, installer, and web",
      "Localized About with brand and contact info",
    ],
    capabilities: [
      {
        title: "Triple distribution",
        description:
          "PrimeTetrisPortable-app, desktop Setup.exe, and PrimeTetrisWeb-app from one build pipeline.",
      },
      {
        title: "Controller-ready",
        description:
          "D-Pad / analog move, face-button rotate, Start pause, Select restart — keyboard WASD/arrows too.",
      },
      {
        title: "Open source",
        description: "MIT-licensed public repository with releases on GitHub.",
      },
    ],
    highlights: [
      "Version 1.0.0 official release",
      "MIT License",
      "5+ GitHub stars · public repo",
      "Electron + Web Audio API",
    ],
    stack: ["Electron", "JavaScript", "Web Audio API", "HTML", "CSS"],
    techTable: [
      { label: "Package", value: "prime-tetris @ 1.0.0" },
      { label: "Runtime", value: "Electron / static web" },
      { label: "Audio", value: "Web Audio API (synthesized SFX)" },
      { label: "Locales", value: "English · Turkish" },
      { label: "License", value: "MIT" },
    ],
    requirements: [
      "Windows for desktop builds",
      "Modern browser for web build",
      "Optional USB/Bluetooth gamepad",
    ],
    languages: ["English", "Turkish"],
    distribution: [
      "Portable .exe (scores in ./data/)",
      "Windows Setup installer with shortcuts",
      "Static web app (localStorage scores)",
    ],
    controls: [
      { label: "Move", value: "Arrows / WASD · D-Pad / Left stick" },
      { label: "Rotate", value: "Up / W · A / X buttons" },
      { label: "Soft drop", value: "Down / S · D-Pad down" },
      { label: "Pause / resume", value: "Space / P / Esc · Start" },
      { label: "Restart", value: "F · Select" },
    ],
    category: "Games",
    status: "available",
    version: "1.0.0",
    license: "MIT",
    platform: "Windows · Web",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrimeSoftware/PrimeTetris",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrimeSoftware/PrimeTetris/releases",
    downloadLabel: "Download",
    releaseNotes:
      "v1.0.0 Official Release — full neon arcade package with portable, installer, and web distributions.",
    cover: "/products/primetetris/cover.webp",
    logo: "/products/primetetris/logo.webp",
    gallery: Array.from({ length: 3 }, (_, i) => `/products/primetetris/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-fuchsia-400/20 to-violet-600/5",
    icon: "tetris",
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

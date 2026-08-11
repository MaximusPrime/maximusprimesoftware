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

/** PrimeDictate leads the global product carousel; locale sorting keeps Prime Vault in its dedicated flagship position. */
export const projects: Project[] = [
  {
    slug: "primedictate",
    name: "PrimeDictate",
    tagline: "Private, system-wide voice dictation accelerated by the hardware you already own.",
    description:
      "A private Windows dictation workspace with local CPU, NVIDIA CUDA and Vulkan transcription, optional cloud STT, independent text cleanup, global hotkeys, and safe paste.",
    longDescription:
      "PrimeDictate turns speech into polished text anywhere on Windows. Start recording with a global shortcut, transcribe locally through the bundled whisper.cpp Vulkan runtime, NVIDIA CUDA, or an efficient CPU engine, optionally refine the result with a separately selected AI model, and paste it back into the original application without disrupting the clipboard. Cloud transcription through Groq, OpenAI, or Gemini is explicit and optional; credentials remain protected by Windows Credential Manager.",
    features: [
      "Global shortcut: Configurable Push-to-Talk or Toggle dictation in any Windows application",
      "Local acceleration: SHA-256-verified whisper.cpp Vulkan runtime for compatible AMD, Intel, and NVIDIA GPUs",
      "Flexible engines: NVIDIA CUDA, local multi-core CPU, or optional Groq, OpenAI, and Gemini transcription",
      "Independent transcription and post-transcription cleanup providers and models",
      "Rule-based local cleanup plus optional Ollama, LM Studio, Gemini, Groq, OpenAI, and Grok processing",
      "Safe active-window paste with optional clipboard restoration",
      "Media workflow: Chunked, cancellable audio/video transcription with TXT, SRT, VTT, and JSON exports",
      "Local-first defaults with explicit permission required for cloud fallback",
      "API credentials protected by Windows Credential Manager",
      "Searchable local transcript history that can be disabled",
      "Desktop controls: Floating recording overlay, state-aware system tray menu, and startup integration",
      "Quality and diagnostics: Adaptive voice detection, redacted rotating logs, and privacy-safe diagnostic bundles",
    ],
    capabilities: [
      {
        title: "Verified Vulkan Acceleration",
        description:
          "Ships a pinned whisper.cpp v1.9.2 runtime, verifies every binary against a SHA-256 manifest, and confirms the Vulkan backend and detected GPU before use.",
      },
      {
        title: "Independent AI Pipeline",
        description:
          "Keeps speech recognition and text refinement separate so each stage can use the best local or cloud provider and model.",
      },
      {
        title: "Privacy by Default",
        description:
          "Processes audio locally unless cloud STT or an explicit cloud fallback is selected, while keeping API credentials out of plaintext configuration files.",
      },
      {
        title: "Safe Desktop Automation",
        description:
          "Tracks the original target window, avoids pasting when focus cannot be restored safely, and can restore the previous clipboard contents.",
      },
      {
        title: "Long-Form Media Workflow",
        description:
          "Decodes audio and video in overlapping bounded chunks, removes boundary duplicates, and exports timed SRT, VTT, and JSON results.",
      },
      {
        title: "Durable Windows Integration",
        description:
          "Includes single-instance behavior, system tray operation, optional Windows startup, protected settings, and portable or installer distribution.",
      },
    ],
    highlights: [
      "Version 1.0",
      "CPU · CUDA · Vulkan",
      "Local-first privacy",
      "GPL-3.0",
    ],
    stack: ["Python 3.12", "PySide6", "whisper.cpp", "Vulkan", "faster-whisper", "PyAV", "Windows API"],
    techTable: [
      { label: "Desktop interface", value: "Python 3.12 and PySide6" },
      { label: "AMD / cross-vendor GPU", value: "whisper.cpp v1.9.2 with GGML Vulkan" },
      { label: "NVIDIA GPU", value: "faster-whisper with CUDA / cuDNN" },
      { label: "Local CPU", value: "faster-whisper multi-core int8" },
      { label: "Cloud STT", value: "Groq, OpenAI Transcribe, and Google Gemini Audio" },
      { label: "Credential storage", value: "Windows Credential Manager" },
    ],
    requirements: [
      "Windows 10 or Windows 11 (64-bit)",
      "Microphone for live dictation",
      "Current compatible driver when using CUDA or Vulkan acceleration",
      "Internet connection only for model downloads or optional cloud providers",
    ],
    languages: ["Turkish", "English", "Automatic speech-language detection"],
    distribution: [
      "Windows installer with the verified Vulkan runtime included",
      "Single-file portable Windows executable",
      "Source code and release artifacts through GitHub",
    ],
    controls: [
      { label: "Start / stop dictation", value: "Ctrl + Alt + D (configurable)" },
      { label: "Recording behavior", value: "Toggle or hold-to-talk" },
      { label: "Paste result", value: "Automatic or manual clipboard workflow" },
      { label: "Open control center", value: "System tray menu" },
    ],
    category: "Productivity",
    status: "available",
    version: "1.0",
    license: "GPL-3.0",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeDictate",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeDictate/releases",
    downloadLabel: "Download for Windows",
    releaseNotes:
      "PrimeDictate 1.0 delivers local CPU/CUDA/Vulkan transcription, optional Groq/OpenAI/Gemini STT, independent cleanup, safe paste, timed media exports, protected credentials, diagnostics, and a refined responsive control center.",
    cover: "/products/primedictate/cover.webp",
    logo: "/products/primedictate/logo.webp",
    gallery: [
      "/products/primedictate/gallery-01.webp",
      "/products/primedictate/gallery-02.webp",
    ],
    accent: "from-violet-400/20 to-indigo-600/5",
    icon: "dictate",
    featured: true,
  },
  {
    slug: "primedock",
    name: "PrimeDock",
    tagline: "A modern, native Windows dock built for focus, speed, and control.",
    description:
      "A polished WinUI 3 desktop dock with AppBar workspace reservation, live localization, high-fidelity Shell icons, drag-and-drop organization, and multi-monitor awareness.",
    longDescription:
      "PrimeDock brings applications, folders, files, and Windows shortcuts together in a fast native dock for Windows 10 and 11. It can float freely or snap to any screen edge, automatically switching between horizontal and vertical layouts. Optional AppBar integration reserves the docked workspace for maximized windows, while fullscreen-aware behavior, per-monitor DPI handling, live language switching, and supported Windows Shell APIs keep the desktop experience stable and predictable.",
    features: [
      "Native WinUI 3 interface with Mica, Acrylic, light, dark, and system color modes",
      "Optional Windows AppBar workspace reservation on all four screen edges",
      "Automatic horizontal or vertical orientation based on the snapped edge",
      "Multi-monitor and per-monitor DPI-aware placement with safe display recovery",
      "Live Turkish, English, Simplified Chinese, and system-language switching",
      "High-fidelity Shell icons for Win32, Store, Steam, files, folders, .lnk, and .url targets",
      "Drag files and shortcuts into the dock, then reorder icons directly",
      "Launch-or-focus behavior with Shift-click support for a new application instance",
      "Fullscreen-aware topmost behavior for games, video, and presentation workflows",
      "Keyboard navigation with Tab, Enter, Space, screen-reader names, and reduced-motion support",
      "Twelve visual profiles, five icon sizes, opacity control, and maximum-length management",
      "Atomic settings persistence with backup recovery, logging, and single-instance lifecycle",
    ],
    capabilities: [
      {
        title: "Professional AppBar Integration",
        description:
          "Uses SHAppBarMessage to negotiate a real Windows work area instead of imitating one with window offsets.",
      },
      {
        title: "Desktop Layout Protection",
        description:
          "Preserves desktop icon positions during multi-monitor horizontal AppBar changes through supported Shell folder-view APIs.",
      },
      {
        title: "Dynamic Localization",
        description:
          "Centralized observable resources update open windows, menus, tooltips, titles, and runtime messages without restarting.",
      },
      {
        title: "Adaptive Shell Icons",
        description:
          "Requests the appropriate Windows icon representation for each target and dock size while retaining alpha quality.",
      },
      {
        title: "Reliable Placement",
        description:
          "Keeps dock geometry inside the active display and recovers gracefully when monitors or DPI settings change.",
      },
      {
        title: "Durable Local State",
        description:
          "Writes settings atomically, retains a known-good backup, and restores user state after interrupted writes.",
      },
    ],
    highlights: [
      "Version 1.1.0",
      "Native WinUI 3",
      "145 automated tests",
      "GPL-3.0-only",
    ],
    stack: [".NET 10", "C#", "WinUI 3", "Windows App SDK", "Win32", "Windows Shell"],
    techTable: [
      { label: "Application UI", value: "WinUI 3 and Windows App SDK 2.3" },
      { label: "Runtime", value: ".NET 10 / C#" },
      { label: "Workspace integration", value: "SHAppBarMessage and Win32 window management" },
      { label: "Desktop layout", value: "IFolderView::SelectAndPositionItems" },
      { label: "Icon pipeline", value: "Windows Shell extraction with size-aware caching" },
      { label: "Persistence", value: "Versioned JSON, atomic writes, and backup recovery" },
    ],
    requirements: [
      "Windows 10 version 1809 or later, or Windows 11",
      "x86, x64, or ARM64 Windows device",
      "No administrator privileges required for normal use",
    ],
    languages: ["English", "Turkish", "Simplified Chinese", "System default"],
    distribution: [
      "Windows x64 installer",
      "Portable self-contained build",
      "Source code and releases on GitHub",
    ],
    controls: [
      { label: "Move dock", value: "Drag the rocket handle" },
      { label: "Keyboard navigation", value: "Tab / Shift+Tab" },
      { label: "Launch", value: "Enter / Space / Left click" },
      { label: "New instance", value: "Shift + Left click" },
      { label: "Item actions", value: "Right click" },
      { label: "Reorder", value: "Drag an application icon" },
    ],
    category: "Productivity",
    status: "available",
    version: "1.1.0",
    license: "GPL-3.0-only",
    platform: "Windows 10 / 11",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeDock",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeDock/releases",
    downloadLabel: "Download for Windows",
    cover: "/products/primedock/cover.webp",
    logo: "/products/primedock/logo.webp",
    gallery: [
      "/products/primedock/gallery-02.webp",
      "/products/primedock/gallery-03.webp",
      "/products/primedock/gallery-04.webp",
      "/products/primedock/gallery-05.webp",
    ],
    accent: "from-sky-400/20 to-blue-600/5",
    icon: "dock",
    featured: true,
  },  {
    slug: "primemonitor",
    name: "PrimeMonitor",
    tagline: "High-performance hardware monitoring and FPS analytics for Windows.",
    description:
      "Glassmorphic hardware monitoring with repeatable benchmark sessions, hotkey workspace profiles, Prime HW Monitor diagnostics, game overlays, and secure remote access.",
    longDescription:
      "PrimeMonitor is a high-performance hardware monitoring tool for Windows 10/11. Unlike generic monitors that rely on intrusive hooks or sluggish polling, it combines Ring-0 sensor access via LibreHardwareMonitorLib, RTSS Shared Memory V2 FPS analytics (without injecting into game processes), demand-driven multi-consumer architecture, and a hardened embedded HTTP/WebSocket server for remote dashboards. Desktop widgets, taskbar overlay, game HUDs, Lively Wallpaper integration, and 18 premium themes ship in a self-contained .NET 10 LTS build.",
    features: [
      "Real-time CPU, GPU, RAM, storage, network, battery, and FPS monitoring",
      "Professional RTSS frame analytics: FPS, frame time, average, min, max, 1% low, and 0.1% low",
      "Named benchmark sessions with CPU/GPU temperature and power summaries, previous-run comparison, CSV, and report export",
      "Hotkey workspace profiles for monitor-aware panel, widget, Benchmark Sessions, and Prime HW Monitor arrangements",
      "Prime HW Monitor with searchable, expandable motherboard, CPU, GPU, storage, network, and cooling sensors",
      "Game overlays: Game One, Two, Three, responsive Game Four Compact + transparent Emerald / Cyan / Amber HUDs",
      "7 radial widgets + dashboard and FPS dashboard widgets with sparklines",
      "Taskbar-aligned metrics with multi-monitor placement and click-through",
      "Built-in internet speed test (MB/s and Mbps)",
      "Remote web dashboard with WebSocket live stream and password protection",
      "Lively Wallpaper integration for an animated desktop dashboard",
      "Visual theme editor with 18 premium built-in themes and settings-only 100% / 115% text scaling",
      "Smart hardware calibration with automatic peak learning",
      "Hardware history trends (1h / 24h / 7d) with CSV export",
      "System tools: sleep blocker, shutdown timer, Explorer restarter, junk cleaner",
      "Power-aware adaptive polling on battery",
      "Hardened web server: Slowloris protection, brute-force locking, CSP headers",
    ],
    capabilities: [
      {
        title: "Low-Level Sensor Access",
        description:
          "Queries MSRs, PCIe configuration, and Super I/O controllers through LibreHardwareMonitorLib for raw physical readings.",
      },
      {
        title: "Demand-Driven Architecture",
        description:
          "Panels, widgets, taskbar, and web clients declare only the metrics they need — closed surfaces release hardware polling.",
      },
      {
        title: "Zero-Injection FPS",
        description:
          "Reads RTSS shared memory without injecting PrimeMonitor code into games; auto-detects and can launch RTSS when installed.",
      },
      {
        title: "Allocation-Conscious Pipeline",
        description:
          "Uses ArrayPool<byte>, cached mappings, and reusable buffers on hot data and socket paths to reduce allocation pressure.",
      },
      {
        title: "Dynamic D3 Sleep Awareness",
        description:
          "Releases NVML/ADL handles completely when GPU widgets are closed, allowing modern graphic cards to enter low-power D3 sleep states.",
      },
      {
        title: "Hardened Embedded Server",
        description:
          "Features Slowloris protection, IP brute-force locking, strict CSP headers, and constant-time password comparisons.",
      },
    ],
    highlights: [
      "Version 2.1.0 Stable",
      "Published by Maximus Prime Software",
      "GPL v3 license",
      "8 languages out of the box",
    ],
    stack: [".NET 10 LTS", "C#", "WinForms", "GDI+", "LibreHardwareMonitorLib", "RTSS", "WebSocket"],
    techTable: [
      { label: "Application core", value: ".NET 10.0 LTS (C# / WinForms)" },
      { label: "Drawing engine", value: "GDI+ custom vector overlays, HSL color scaling" },
      { label: "Sensor access", value: "LibreHardwareMonitorLib (Ring-0)" },
      { label: "FPS monitoring", value: "RTSS Shared Memory V2 + Frametime Pipe" },
      { label: "Remote server", value: "Embedded HTTP & WebSocket" },
      { label: "Web UI", value: "HTML5 / CSS3 / Vanilla JS" },
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "No separate runtime (self-contained .NET 10 LTS)",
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
    version: "2.1.0",
    license: "GPL-3.0",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeMonitor",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeMonitor/releases",
    downloadLabel: "Download for Windows",
    releaseNotes:
      "v2.1.0 is PrimeMonitor’s public showcase: professional benchmark sessions, hotkey workspace profiles, RTSS frame statistics, Prime HW Monitor diagnostics, synchronized settings, dock-safe taskbar telemetry, themes, history, and secure remote access.",
    cover: "/products/primemonitor/cover.webp",
    logo: "/products/primemonitor/logo.webp",
    gallery: [
      "/products/primemonitor/benchmark-sessions.webp",
      "/products/primemonitor/workspace-profiles.webp",
      "/products/primemonitor/settings-panel.webp",
      ...Array.from({ length: 16 }, (_, i) => `/products/primemonitor/gallery-${String(i + 2).padStart(2, "0")}.webp`),
    ],
    accent: "from-emerald-400/20 to-teal-600/5",
    icon: "monitor",
    featured: true,
  },
  {
    slug: "clipboardprime",
    name: "ClipBoardPrime",
    tagline: "High-performance, secure, and keyboard-driven clipboard manager for Windows.",
    description:
      "A local-first, sandbox-secured clipboard manager and notes workspace. Combines persistence, smart categorization, color-coded notes, safe storage encryption, and native Windows paste automation.",
    longDescription:
      "ClipBoardPrime is a professional-grade clipboard manager and notes workspace engineered specifically for Windows workflows. It quietly monitors and records text, rich HTML, URLs, email addresses, code snippets, and images in a local SQLite database. With hover-to-focus cards, robust keyboard shortcuts, Space-bar quick previews, and native Win32 SendInput integration, it allows you to capture and paste elements instantly without breaking your creative flow. Its renderer is sandboxed and context-isolated; detected sensitive content is masked and encrypted with keys protected by the operating-system account.",
    features: [
      "Monitors text, rich HTML, URLs, emails, code snippets, and images",
      "Smart duplicate detection: moves recurring items to top to prevent heap bloat",
      "Native paste automation into the active window using the Win32 SendInput API",
      "Integrated notes workspace with custom color-coded categories and icon assignments",
      "Space-bar quick preview for selecting, copying, or editing full-length text and image entries",
      "Security-first architecture: Electron sandbox, strict context isolation, and allowlisted IPC preload boundaries",
      "Sensitive-data shielding: detects and masks payment cards, API keys, JWTs, and Turkish identity numbers",
      "OS-level local database encryption using AES-256-GCM via Electron's safeStorage API",
      "Password-protected encrypted backups (.cpbackup) using scrypt key derivation and AES-256-GCM",
      "Responsive, resizable glassmorphic interface that restores its position safely inside the active monitor",
      "Customizable global shortcut (default Ctrl+Shift+V) and deep keyboard-driven navigation support",
      "Quality-assured code base validated by a 54-test unit and E2E automation suite",
    ],
    capabilities: [
      {
        title: "Native Win32 Integration",
        description:
          "Utilizes the Win32 SendInput API via koffi to automate pasting directly into target windows, managing stuck modifier keys gracefully.",
      },
      {
        title: "OS-Level Encryption Wrapper",
        description:
          "Encrypts detected sensitive clipboard content with AES-256-GCM and protects the encryption key through Electron safeStorage backed by Windows DPAPI.",
      },
      {
        title: "Intelligent Notes Workspace",
        description:
          "Convert clipboard items to permanent notes, organize them with reorderable categories, colors, and search, all within a single unified view.",
      },
      {
        title: "Sensitive-Data Masking",
        description:
          "Built-in tokenizers identify private keys, card numbers, and tokens, automatically masking them in history lists to prevent shoulder-surfing.",
      },
    ],
    highlights: [
      "Version 1.0.1 Stable",
      "GPL-3.0 License",
      "Zero Telemetry & Cloud Dependency",
      "Sandboxed Desktop Runtime",
    ],
    stack: ["Electron", "JavaScript", "SQLite", "better-sqlite3", "koffi", "safeStorage"],
    techTable: [
      { label: "Application Core", value: "Electron Desktop Shell" },
      { label: "Storage Engine", value: "SQLite via better-sqlite3 with parameterized queries" },
      { label: "Native Bridge", value: "koffi (FFI bindings for Win32 SendInput API)" },
      { label: "Cryptography", value: "AES-256-GCM, safeStorage API (DPAPI), scrypt KDF" },
      { label: "Interface Layout", value: "Vanilla HTML5 / CSS3 / ES6, responsive CSS variables" },
      { label: "Quality Assurance", value: "54 regression tests, Electron E2E test runner" },
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "Standard user account (no Administrator elevation required)",
      "Local storage space for history logs and image assets",
    ],
    languages: ["English", "Turkish", "Chinese (Simplified)"],
    distribution: [
      "Windows Setup Installer (.exe)",
      "Portable Edition (stores database and images in local /data folder)",
      "Installer and portable builds distributed through GitHub Releases",
    ],
    controls: [
      { label: "Global toggle", value: "Ctrl + Shift + V (Customizable)" },
      { label: "View switch", value: "Ctrl + 1 (Clipboard) / Ctrl + 2 (Notes) / Ctrl+Shift+M (Toggle)" },
      { label: "Quick Search", value: "Ctrl + F" },
      { label: "Navigation", value: "Up / Down / Home / End" },
      { label: "Quick Preview", value: "Space" },
      { label: "Actions", value: "C (Copy) / P (Pin) / F (Favorite) / Delete (Remove) / N (Save to Notes)" },
      { label: "Paste text", value: "Enter / Double-click" },
    ],
    category: "Productivity",
    status: "available",
    version: "1.0.1",
    license: "GPL-3.0",
    platform: "Windows",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/ClipBoardPrime",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/ClipBoardPrime/releases",
    downloadLabel: "Releases",
    cover: "/products/clipboardprime/cover.webp",
    logo: "/products/clipboardprime/logo.webp",
    gallery: Array.from({ length: 6 }, (_, i) => `/products/clipboardprime/gallery-${String(i + 2).padStart(2, "0")}.webp`),
    accent: "from-amber-400/20 to-yellow-600/5",
    icon: "clipboard",
    featured: true,
  },
  {
    slug: "primetranslate",
    name: "PrimeTranslate",
    tagline: "High-performance desktop translation, high-accuracy screen OCR, and QR decoding.",
    description:
      "A lightweight React & Rust (Tauri) translation companion. Integrates global hotkeys, real-time clipboard monitoring, local Windows Media OCR, and advanced OpenAI / Gemini API support.",
    longDescription:
      "PrimeTranslate is a lightweight yet powerful desktop translation utility built with a hybrid Rust/Tauri core and a sleek React frontend. It brings translation, screen-based OCR text extraction, and QR code scanning together in one unified, unobtrusive workspace. It runs silently in the system tray, opening instantly via customizable global hotkeys. Whether using free, anonymous translation endpoints or connecting advanced OpenAI and Google Gemini APIs for context-aware, customized translations, PrimeTranslate is engineered for zero friction.",
    features: [
      "Instant translation panel activated by customizable global hotkeys",
      "Real-time clipboard monitoring: automatically routes copied text to translation",
      "High-accuracy screen OCR: extract text from any screen region in seconds",
      "Supports native Windows Media OCR and local WebAssembly fallback engines",
      "Built-in smart QR code scanner: scan, decode, and copy QR payloads from the screen",
      "AI-driven translations: integrate Google Gemini and OpenAI with customizable model names and prompts",
      "Out-of-the-box free engines: Google, Bing, Yandex, and DeepL Free support",
      "Persistent translation logs with local database storage and instant history lookups",
      "Lightweight desktop footprint: Rust & Tauri runtime ensures minimal RAM usage and instant loading",
      "Focus-aware dismiss: automatically hide or close the panel when clicking away",
    ],
    capabilities: [
      {
        title: "Tauri & Rust Runtime",
        description:
          "Leverages a native Rust backend for low-level OS hooks, global shortcut bindings, and fast image capture, leaving the UI to a lightweight React webview.",
      },
      {
        title: "Hybrid OCR Engine",
        description:
          "Combines the performance of Windows Media OCR APIs with WebAssembly-based image processing to handle multi-language text extraction seamlessly.",
      },
      {
        title: "AI API Orchestration",
        description:
          "Supports OpenAI-compatible and Gemini endpoints, enabling custom temperature settings, custom prompts, and model selection for context-aware translation.",
      },
      {
        title: "Tray-First UX Flow",
        description:
          "Lives in the system tray and supports a 'close on blur' workflow designed for keyboard-focused productivity.",
      },
    ],
    highlights: [
      "Version 3.1.0 Stable",
      "React + Rust (Tauri) Core",
      "Dual OCR (Native & WASM)",
      "OpenAI & Gemini Integrations",
    ],
    stack: ["Rust", "Tauri", "React", "NextUI", "Tailwind CSS", "Jotai", "Windows Media OCR"],
    techTable: [
      { label: "Core Runtime", value: "Tauri (Rust / HTML5 Webview)" },
      { label: "Frontend Library", value: "React with NextUI & Tailwind CSS" },
      { label: "State Management", value: "Jotai atom-based state model" },
      { label: "OCR Technology", value: "Windows.Media.Ocr API & WebAssembly fallback" },
      { label: "Persistence", value: "Tauri Store plugin for localized settings and history logs" },
      { label: "Translation Engines", value: "Google, Bing, Yandex, DeepL, OpenAI (GPT-4), Gemini" },
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "Standard user privileges (no Administrator rights needed)",
      "System language packs recommended for offline OCR accuracy",
    ],
    languages: ["English", "Turkish", "Simplified Chinese", "Traditional Chinese", "German", "Japanese", "Korean", "French", "Spanish", "Italian", "Portuguese (Portugal)", "Portuguese (Brazil)", "Russian", "Norwegian Bokmål", "Norwegian Nynorsk", "Persian", "Ukrainian", "Arabic", "Hebrew"],
    distribution: [
      "Self-contained executable (runs instantly without installation)",
      "System tray resident setup",
    ],
    category: "Productivity",
    status: "available",
    version: "3.1.0",
    license: "GPL-3.0",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeTranslate",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeTranslate/releases",
    downloadLabel: "Releases",
    cover: "/products/primetranslate/cover.webp",
    logo: "/products/primetranslate/logo.webp",
    gallery: Array.from({ length: 3 }, (_, i) => `/products/primetranslate/gallery-${String(i + 2).padStart(2, "0")}.webp`),
    accent: "from-indigo-400/20 to-purple-600/5",
    icon: "translate",
    featured: true,
  },
  {
    slug: "primelens",
    name: "PrimeLens",
    tagline: "Privacy-first Windows screen translator with in-place overlay and offline models.",
    description:
      "A DPI-aware screen translation overlay utility. Runs local OCR, translates text in place, and overlays it back onto the original layout using free web services or fully offline neural models.",
    longDescription:
      "PrimeLens is a professional-grade Windows screen translator designed with privacy and workflow speed in mind. Instead of uploading entire screenshots to remote clouds, it captures selected monitors or windows, extracts text locally using Windows OCR, routes it through translation, and overlays the translated results directly over the original screen layout. It supports free web translation fallbacks (Google GTX / MyMemory) as well as a fully offline mode using local Bergamot neural translation models (English ↔ Turkish). Lives in the system tray with global hotkey support.",
    features: [
      "Translates text directly on your screen, overlaying results back onto the original layout",
      "Performs high-speed local OCR with automatic multi-script script detection",
      "Fully offline translation mode powered by embedded Bergamot neural translation engine",
      "English ↔ Turkish offline translation packs with SHA-256 integrity verification on install",
      "Free web translation fallback using Google GTX and MyMemory API wrappers (no API keys required)",
      "Screen capture flexibility: capture a complete monitor or target the active window",
      "DPI-aware, multi-monitor support for consistent overlay placement across high-resolution displays",
      "Privacy-first: web mode is designed to send extracted text without uploading screenshots or telemetry",
      "System tray experience: single-click menus, double-click capture triggers, and background execution",
      "Visual toolbar stays top-center of the active screen with controls for scaling and font styling",
    ],
    capabilities: [
      {
        title: "In-Place Overlay Render",
        description:
          "Draws translation text blocks directly over the original screen coordinate system, adjusting scale, alignment, and bounds based on display DPI.",
      },
      {
        title: "Local Neural Process Host",
        description:
          "Runs the Bergamot translator engine locally as a dedicated backend process, performing neural translation completely offline.",
      },
      {
        title: "Privacy-Centric Routing",
        description:
          "Excludes screenshot uploads. Extracted text is either translated on-device in offline mode or sent over HTTPS in free web mode.",
      },
      {
        title: "Multi-Script OCR",
        description:
          "Leverages native Windows OCR packages to identify and merge multi-script text blocks across complex UI layouts.",
      },
    ],
    highlights: [
      "Version 1.3.0 Stable",
      "WPF / .NET 10.0 Core",
      "Local Bergamot Neural Engine",
      "DPI-Aware In-Place Overlay",
    ],
    stack: [".NET 10.0", "C#", "WPF", "Windows OCR", "Bergamot Neural Engine", "Windows API"],
    techTable: [
      { label: "Application Core", value: ".NET 10.0 (C# / WPF)" },
      { label: "OCR Technology", value: "Native Windows OCR (WinRT APIs)" },
      { label: "Offline Translation", value: "Bergamot Neural Machine Translation Engine (Local Host)" },
      { label: "Online Translation", value: "Google GTX (Web translation API) / MyMemory API" },
      { label: "Window Management", value: "DPI-aware overlay windows, raw screen capture hook" },
      { label: "License", value: "GPL-3.0" },
    ],
    requirements: [
      "Windows 10 (Build 19041+) / 11",
      "Windows OCR language packs installed (for non-English OCR)",
      "Disk space under %LOCALAPPDATA% for offline neural models (SHA-256 verified)",
    ],
    languages: ["English UI", "Turkish UI (Switchable via Settings)"],
    distribution: [
      "Self-contained executable (run PrimeLens.exe directly)",
      "Portable publication (contains self-extracting native library bundles)",
    ],
    controls: [
      { label: "Area / Monitor Capture", value: "Ctrl + Alt + T (Customizable)" },
      { label: "Active Window Capture", value: "Ctrl + Alt + W (Customizable)" },
      { label: "Close Translation Overlay", value: "Escape" },
      { label: "Tray Left-Click", value: "Open / Close tray menu" },
      { label: "Tray Double-Click", value: "Start screen capture" },
    ],
    category: "Utilities",
    status: "available",
    version: "1.3.0",
    license: "GPL-3.0",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeLens",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeLens/releases",
    downloadLabel: "Releases",
    cover: "/products/primelens/cover.webp",
    logo: "/products/primelens/logo.webp",
    gallery: Array.from({ length: 2 }, (_, i) => `/products/primelens/gallery-${String(i + 2).padStart(2, "0")}.webp`),
    accent: "from-sky-400/20 to-blue-600/5",
    icon: "lens",
    featured: true,
  },
  {
    slug: "primemix",
    name: "PrimeMix",
    tagline: "High-performance ambient sound mixer, custom audio importer, and focus timer.",
    description:
      "A local-first, distraction-free ambient mixer. Play up to three tracks simultaneously, organize your own audio library with editable titles, categories, and cover art, and work or relax with integrated Pomodoro and sleep timers.",
    longDescription:
      "PrimeMix is a premium desktop ambient mixer designed to enhance focus, relaxation, and sleep. Unlike streaming services, it runs entirely on-device, offering zero telemetry and full privacy. It allows you to import and catalog custom audio files (MP3, WAV, OGG, FLAC, M4A), mixing up to three ambient beds simultaneously with independent volume sliders and smooth fading. Complete with a mini player mode, customizable covers, a 25/5 Pomodoro focus timer, a sleep timer, and seamless Windows tray integration, PrimeMix is the ultimate workspace audio engine.",
    features: [
      "Bring Your Own Audio: import custom MP3, WAV, OGG, FLAC, or M4A files directly",
      "Layer and play up to three ambient sounds simultaneously with real-time mixing",
      "Smooth fading automation: independent track volume controls with fade-in/fade-out",
      "Flexible playlist workflows: filter by category or run live-text search across sound lists",
      "Custom mix management: save, load, and catalog custom soundscapes",
      "JSON library portability: import and export saved mixes as standardized configurations",
      "Integrated productivity timers: customizable 25/5 Pomodoro and 15m to 2h sleep timer presets",
      "Compact desktop space: switch to a persistent, always-on-top mini player mode",
      "Metadata personalization: edit track titles, category assignments, and cover art",
      "Tray-first desktop hooks: minimize to system tray, run on startup, and trigger via global media controls",
      "Security-first sandbox: strict context isolation, disabled Node integration in renderer, and localized media paths",
    ],
    capabilities: [
      {
        title: "Web Audio Engine",
        description:
          "Utilizes the browser-native Web Audio API within Electron for low-latency mixing, audio decoding, and real-time gain/fade curves.",
      },
      {
        title: "Zero-Telemetry Privacy",
        description:
          "Runs 100% locally. Does not require login, cloud connections, or external asset streaming — your files stay yours.",
      },
      {
        title: "Non-Blocking Disk Sync",
        description:
          "Synchronizes changes to your sound directory in real-time, matching local folders with UI catalog cards dynamically.",
      },
      {
        title: "Electron Security Model",
        description:
          "Enforces isolated renderers, strict CSP headers, IPC-only boundaries, and validated path limits for local file queries.",
      },
    ],
    highlights: [
      "Version 1.0.0 Stable",
      "MIT License Open Source",
      "Offline Ambient soundboard",
      "Local Audio Engine",
    ],
    stack: ["Electron", "JavaScript", "HTML5", "Vanilla CSS", "Web Audio API", "IPC Bridge"],
    techTable: [
      { label: "Runtime", value: "Electron Desktop Shell" },
      { label: "Audio Core", value: "HTML5 Web Audio API (gain nodes, panning, audio context)" },
      { label: "Audio Decoding", value: "Native browser decoders (MP3, WAV, Ogg, FLAC, M4A)" },
      { label: "State & IPC", value: "ContextIsolated preload bridge with allowed IPC channels" },
      { label: "License", value: "MIT License" },
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "Audio output device (headphones or speakers)",
      "Disk space for personal audio library files",
    ],
    languages: ["English", "Turkish"],
    distribution: [
      "Windows Portable Folder (ZIP archive, extract and run)",
      "Single-file portable executable (.exe)",
    ],
    controls: [
      { label: "Mini player toggle", value: "Dedicated UI button" },
      { label: "System Tray Click", value: "Open / Close tray menu" },
      { label: "System Tray Double", value: "Start / Stop audio playback" },
      { label: "Global media key", value: "Integrates with Windows multimedia keys" },
    ],
    category: "Audio",
    status: "available",
    version: "1.0.0",
    license: "MIT",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeMix",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeMix/releases",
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
    tagline: "Retro-futuristic arcade Tetris featuring neon glassmorphism and gamepad support.",
    description:
      "A high-performance modern take on classic Tetris. Features customized Web Audio API synthesized SFX, dynamic cyber-neon glassmorphic visuals, plug-and-play gamepad support, and flexible native/web distribution.",
    longDescription:
      "PrimeTetris is a feature-packed retro-futuristic recreation of the classic arcade puzzle game. Engineered for smooth frame pacing and responsive play, it wraps a pure web-tech rendering engine inside an Electron runtime for desktop play, or compiles to a client-side static web application. It features a cyber-retro neon glassmorphism interface, high-fidelity Web Audio API sound synthesis, plug-and-play gamepad auto-detection (Xbox, PlayStation, generic USB/Bluetooth), real-time high score persistence, and a multi-language (English/Turkish) layout.",
    features: [
      "Modern neon glassmorphic interface with dynamic glowing borders and retro typography",
      "Plug-and-play gamepad support with runtime auto-detection for Xbox and PlayStation controllers",
      "Low-latency Web Audio API sound generator synthesizing retro drop, clear, and level-up SFX",
      "Polished welcome and transition overlays waiting for explicit user start actions",
      "Dynamic high-score scoreboard with real-time tracking and a one-click local reset option",
      "Responsive layout adjusting instantly between widescreen and compact window sizes",
      "Integrated 'About' details and localization controls available directly from the pause overlay",
      "Seamless input scaling across keyboard (WASD & Arrows) and analog gamepad interfaces",
      "Robust state control: clean pause, resume, and game over overlays with instant restarts",
      "Dual language UI (English & Turkish) with live control reference updates",
    ],
    capabilities: [
      {
        title: "Web Audio Sound Synthesis",
        description:
          "Synthesizes sound effects procedurally in the browser/Electron runtime using oscillators and gain nodes — no bulky static WAV files required.",
      },
      {
        title: "Gamepad API Mapping",
        description:
          "Polls and maps standard gamepad inputs dynamically, auto-binding D-Pad, Left Analog, face buttons (A/X), Start, and Select buttons.",
      },
      {
        title: "Triple Distribution Target",
        description:
          "Build pipeline outputs a standalone portable EXE (scoped data folder), a Windows Installer wizard, or a static SPA using localStorage.",
      },
    ],
    highlights: [
      "Version 1.0.0 Stable",
      "MIT License Open Source",
      "Triple Distribution Mode",
      "Procedural Sound Synthesis",
    ],
    stack: ["Electron", "JavaScript", "HTML5 Canvas", "Web Audio API", "Gamepad API", "CSS Grid"],
    techTable: [
      { label: "Game Engine Core", value: "HTML5 Canvas 2D / ES6 Game Loop" },
      { label: "Desktop Shell", value: "Electron Desktop App wrapper" },
      { label: "Audio Engine", value: "Web Audio API procedural sound synthesis" },
      { label: "Input Mapping", value: "W3C Gamepad API (Xbox / DualShock / Generic)" },
      { label: "Score Storage", value: "localStorage (Web) & JSON File (Portable/Installer)" },
      { label: "License", value: "MIT License" },
    ],
    requirements: [
      "Windows 10 / 11 for desktop versions",
      "Modern web browser (Chrome, Edge, Firefox, Safari) for web version",
      "Optional USB/Bluetooth gamepad controller",
    ],
    languages: ["English", "Turkish"],
    distribution: [
      "Portable Windows Executive (stores high scores in local ./data/ directory)",
      "Desktop Installer wizard (Setup.exe) with shortcuts",
      "Static Web Application (pure client-side, loads from browser)",
    ],
    controls: [
      { label: "Move Block", value: "Arrows / WASD · D-Pad / Left stick" },
      { label: "Rotate Block", value: "Up / W · A / X buttons" },
      { label: "Soft drop", value: "Down / S · D-Pad down / Analog down" },
      { label: "Pause / Resume", value: "Space / P / Esc · Start button" },
      { label: "Instant Restart", value: "F · Select button" },
    ],
    category: "Games",
    status: "available",
    version: "1.0.0",
    license: "MIT",
    platform: "Windows 10 / 11 · Web",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeTetris",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeTetris/releases",
    downloadLabel: "Releases",
    releaseNotes:
      "v1.0.0 — Launch of portable, installer, and web editions with gamepad auto-detection, neon glassmorphism UI, and procedural SFX.",
    cover: "/products/primetetris/cover.webp",
    logo: "/products/primetetris/logo.webp",
    gallery: Array.from({ length: 3 }, (_, i) => `/products/primetetris/gallery-${String(i + 1).padStart(2, "0")}.webp`),
    accent: "from-fuchsia-400/20 to-violet-600/5",
    icon: "tetris",
    featured: false,
  },
  {
    slug: "primevault",
    name: "Prime Vault",
    tagline: "Your Personal Safe for Double-Entry Bookkeeping and Privacy.",
    description:
      "A local-first encrypted personal finance vault for Windows with double-entry accounting, multi-currency support, debt tracking, recurring transactions, and rich reports.",
    longDescription:
      "Prime Vault is a local-first personal finance ledger built around double-entry bookkeeping and client-side encryption. It tracks income, expenses, bank accounts, cash, credit cards, investments, debts, installments, and recurring transactions across multiple currencies. Optional Supabase synchronization stores encrypted data protected by account-level access controls, while the encrypted local database remains the primary workspace.",
    features: [
      "Double-entry bookkeeping automatically mapping every transaction",
      "Multi-account management: cash, bank, credit cards, investments, and debts",
      "Multi-currency accounts for TRY, USD, EUR, GBP, and gold representations",
      "Debt and credit tracking with interest, partial payments, and FX conversion",
      "Advanced visual reports: monthly summaries, category analysis, and trend charts",
      "Recurring transaction scheduling with smart alerts and offline execution",
      "PDF and Excel reporting for portable personal records",
      "Optional encrypted multi-device synchronization through Supabase",
      "Zero-knowledge security: client-side AES-256 encryption & offline-first data",
      "Clean UI: elegant gold and navy dark mode optimized for readability",
      "Export reports to professional PDF and Excel formats",
      "Privacy view for hiding sensitive financial amounts on screen"
    ],
    capabilities: [
      {
        title: "Double-Entry Accounting",
        description:
          "Enforces accounting standards where every transaction affects both an account and a category (e.g., spending 100 TL decreases Cash and increases Food category)."
      },
      {
        title: "Zero-Knowledge Encryption",
        description:
          "Encrypts all financial data client-side using AES-256 before synchronization. Server only acts as a carrier without knowledge of keys or data."
      },
      {
        title: "Local-First Data Model",
        description:
          "Keeps the encrypted local database as the primary workspace while making cloud synchronization an optional user-controlled capability."
      },
      {
        title: "Immutable History Logs",
        description:
          "Stores records without destructive edits; mistakes are corrected via reversal/adjustment entries, preserving audit trails and financial truth."
      }
    ],
    highlights: [
      "Version 2.5.0 Platinum",
      "Local-First Primary Workspace",
      "End-to-End Encryption",
      "Double-Entry Architecture"
    ],
    stack: ["Electron", "React", "TypeScript", "Supabase", "SQLite / SQLCipher", "AES-256-GCM", "Zod"],
    techTable: [
      { label: "Client Engine", value: "React, TypeScript & Electron Desktop" },
      { label: "Local Database", value: "SQLite with SQLCipher encryption" },
      { label: "Cloud Synchronization", value: "Supabase PostgreSQL with Row Level Security (RLS)" },
      { label: "Cryptography", value: "AES-256-GCM client-side, PBKDF2 key derivation" },
      { label: "Validation", value: "Zod-validated IPC boundaries" },
      { label: "License", value: "GPL-3.0-or-later" }
    ],
    requirements: [
      "Windows 10 / 11 (64-bit)",
      "Active internet connection only for real-time cloud sync",
      "Standard user account (no admin elevation required)"
    ],
    languages: ["Turkish"],
    distribution: [
      "Windows Portable Edition & Setup Installer",
      "Source code and release artifacts through GitHub",
      "Optional encrypted synchronization through Supabase"
    ],
    controls: [
      { label: "Main Navigation", value: "Sidebar click / Tab switcher" },
      { label: "Quick Entry", value: "Double tap / Keyboard shortcut" },
      { label: "Sync Trigger", value: "Automatic on app launch / pull to refresh" }
    ],
    category: "Finance",
    status: "available",
    version: "2.5.0",
    license: "GPL-3.0-or-later",
    platform: "Windows 10 / 11 (x64)",
    publisher: "Maximus Prime Software",
    github: "https://github.com/MaximusPrime/PrimeVaultPersonalSafe",
    githubPublic: true,
    downloadUrl: "https://github.com/MaximusPrime/PrimeVaultPersonalSafe/releases",
    downloadLabel: "Releases",
    cover: "/products/primevault/cover.webp",
    logo: "/products/primevault/logo.webp",
    gallery: [

      "/products/primevault/gallery-02.webp",
      "/products/primevault/gallery-03.webp",
      "/products/primevault/gallery-04.webp"
    ],
    accent: "from-gold-500/20 to-gold-600/5",
    icon: "vault",
    featured: true,
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

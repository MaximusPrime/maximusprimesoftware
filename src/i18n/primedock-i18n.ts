import type { Lang } from "./config";

type PrimeDockCopy = {
  nav: { overview: string; features: string; workspace: string; gallery: string; architecture: string };
  eyebrow: string;
  heroTitle: string;
  heroSub: string;
  previewAlt: string;
  download: string;
  github: string;
  stats: { value: string; label: string }[];
  featureKicker: string;
  featureTitle: string;
  featureBody: string;
  workspaceKicker: string;
  workspaceTitle: string;
  workspaceBody: string;
  workspaceCards: { title: string; body: string }[];
  supportedApis: string;
  experienceKicker: string;
  experienceTitle: string;
  experienceBody: string;
  architectureKicker: string;
  architectureTitle: string;
  architectureBody: string;
  requirementsTitle: string;
  galleryTitle: string;
  galleryBody: string;
  otherProducts: string;
  viewAll: string;
};

const en: PrimeDockCopy = {
  nav: { overview: "Overview", features: "Features", workspace: "AppBar", gallery: "Gallery", architecture: "Architecture" },
  eyebrow: "Native Windows desktop experience",
  heroTitle: "Your workspace, one dock away.",
  heroSub: "A fast, polished WinUI 3 dock that keeps apps, files, and folders close — with real Windows workspace reservation, live localization, and reliable multi-monitor behavior.",
  previewAlt: "PrimeDock horizontal desktop dock preview",
  download: "Download for Windows",
  github: "View on GitHub",
  stats: [
    { value: "12", label: "Visual profiles" },
    { value: "5", label: "Icon sizes" },
    { value: "4", label: "Screen edges" },
    { value: "145", label: "Automated tests" },
  ],
  featureKicker: "Designed around your desktop",
  featureTitle: "Native speed. Thoughtful control.",
  featureBody: "Every interaction is built to feel at home on Windows, from Shell icons and keyboard focus to fullscreen-aware placement.",
  workspaceKicker: "Professional workspace integration",
  workspaceTitle: "A dock that Windows understands.",
  workspaceBody: "PrimeDock negotiates the real work area through the Windows AppBar API. Maximized windows stop at the dock, fullscreen apps retain priority, and floating mode remains completely free.",
  workspaceCards: [
    { title: "Real AppBar reservation", body: "Uses SHAppBarMessage for a system-managed work area on the selected monitor and edge." },
    { title: "Multi-monitor protection", body: "Preserves desktop icon placement when Explorer reacts to horizontal work-area changes." },
    { title: "Fullscreen awareness", body: "Games, videos, and presentations can use the complete display without fighting the dock." },
  ],
  supportedApis: "Windows-supported APIs",
  experienceKicker: "Live personalization",
  experienceTitle: "Change the experience without restarting.",
  experienceBody: "Themes, opacity, icon size, orientation, and language update while PrimeDock stays open. Turkish, English, Simplified Chinese, and the Windows system language are supported.",
  architectureKicker: "Engineering",
  architectureTitle: "Built as a dependable Windows application.",
  architectureBody: "A clean Core/App separation keeps geometry and state testable while Windows integration remains isolated behind focused services.",
  requirementsTitle: "System requirements",
  galleryTitle: "PrimeDock in action",
  galleryBody: "Horizontal and vertical layouts, compact surfaces, and the complete settings experience.",
  otherProducts: "Explore more from the studio",
  viewAll: "View all products",
};

const tr: PrimeDockCopy = {
  nav: { overview: "Genel Bakış", features: "Özellikler", workspace: "AppBar", gallery: "Galeri", architecture: "Mimari" },
  eyebrow: "Yerel Windows masaüstü deneyimi",
  heroTitle: "Çalışma alanınız, tek dock uzağınızda.",
  heroSub: "Uygulama, dosya ve klasörlerinizi elinizin altında tutan hızlı ve özenli WinUI 3 dock; gerçek Windows çalışma alanı rezervasyonu, canlı dil değişimi ve güvenilir çoklu monitör davranışıyla.",
  previewAlt: "PrimeDock yatay masaüstü dock önizlemesi",
  download: "Windows için indir",
  github: "GitHub'da görüntüle",
  stats: [
    { value: "12", label: "Görünüm profili" },
    { value: "5", label: "İkon boyutu" },
    { value: "4", label: "Ekran kenarı" },
    { value: "145", label: "Otomatik test" },
  ],
  featureKicker: "Masaüstünüz için tasarlandı",
  featureTitle: "Yerel hız. İncelikli kontrol.",
  featureBody: "Shell ikonlarından klavye odağına ve tam ekran farkındalığına kadar her etkileşim Windows'un doğal bir parçası gibi çalışır.",
  workspaceKicker: "Profesyonel çalışma alanı entegrasyonu",
  workspaceTitle: "Windows'un anlayabildiği bir dock.",
  workspaceBody: "PrimeDock gerçek çalışma alanını Windows AppBar API'siyle anlaşarak belirler. Büyütülen pencereler dock sınırında durur, tam ekran uygulamalar önceliğini korur ve yüzen mod tamamen serbest kalır.",
  workspaceCards: [
    { title: "Gerçek AppBar rezervasyonu", body: "Seçilen monitör ve kenarda sistem tarafından yönetilen çalışma alanı için SHAppBarMessage kullanır." },
    { title: "Çoklu monitör koruması", body: "Explorer yatay çalışma alanı değişimine tepki verdiğinde masaüstü ikon yerleşimini korur." },
    { title: "Tam ekran farkındalığı", body: "Oyunlar, videolar ve sunumlar dock ile yarışmadan ekranın tamamını kullanabilir." },
  ],
  supportedApis: "Windows tarafından desteklenen API'ler",
  experienceKicker: "Canlı kişiselleştirme",
  experienceTitle: "Deneyimi yeniden başlatmadan değiştirin.",
  experienceBody: "Tema, opaklık, ikon boyutu, yön ve dil PrimeDock açık kalırken yenilenir. Türkçe, English, 简体中文 ve Windows sistem dili desteklenir.",
  architectureKicker: "Mühendislik",
  architectureTitle: "Güvenilir bir Windows uygulaması olarak geliştirildi.",
  architectureBody: "Temiz Core/App ayrımı, geometri ve durum kurallarını test edilebilir tutarken Windows entegrasyonunu odaklı hizmetlerde izole eder.",
  requirementsTitle: "Sistem gereksinimleri",
  galleryTitle: "PrimeDock iş başında",
  galleryBody: "Yatay ve dikey yerleşimler, kompakt yüzeyler ve eksiksiz ayar deneyimi.",
  otherProducts: "Stüdyonun diğer ürünlerini keşfedin",
  viewAll: "Tüm ürünleri görüntüle",
};

const zh: PrimeDockCopy = {
  nav: { overview: "概览", features: "功能", workspace: "AppBar", gallery: "图库", architecture: "架构" },
  eyebrow: "原生 Windows 桌面体验",
  heroTitle: "让工作空间触手可及。",
  heroSub: "快速精致的 WinUI 3 桌面 Dock，将应用、文件和文件夹集中在身边，并提供真正的 Windows 工作区预留、实时语言切换和可靠的多显示器体验。",
  previewAlt: "PrimeDock 横向桌面 Dock 预览",
  download: "下载 Windows 版",
  github: "在 GitHub 查看",
  stats: [
    { value: "12", label: "视觉主题" },
    { value: "5", label: "图标尺寸" },
    { value: "4", label: "屏幕边缘" },
    { value: "145", label: "自动化测试" },
  ],
  featureKicker: "围绕桌面而设计",
  featureTitle: "原生速度，细致掌控。",
  featureBody: "从 Shell 图标、键盘焦点到全屏感知定位，每个交互都像 Windows 的自然组成部分。",
  workspaceKicker: "专业工作区集成",
  workspaceTitle: "Windows 真正理解的 Dock。",
  workspaceBody: "PrimeDock 通过 Windows AppBar API 协商真实工作区。最大化窗口会停在 Dock 边界，全屏应用保持优先，浮动模式仍可完全自由移动。",
  workspaceCards: [
    { title: "真实 AppBar 预留", body: "使用 SHAppBarMessage 在所选显示器和边缘创建由系统管理的工作区。" },
    { title: "多显示器保护", body: "当 Explorer 响应水平工作区变化时，保护桌面图标原有位置。" },
    { title: "全屏感知", body: "游戏、视频和演示可以使用完整显示区域，不与 Dock 争夺前景。" },
  ],
  supportedApis: "Windows 支持的 API",
  experienceKicker: "实时个性化",
  experienceTitle: "无需重启即可改变体验。",
  experienceBody: "主题、透明度、图标尺寸、方向和语言都能在 PrimeDock 保持运行时更新。支持土耳其语、英语、简体中文和 Windows 系统语言。",
  architectureKicker: "工程设计",
  architectureTitle: "以可靠 Windows 应用为标准构建。",
  architectureBody: "清晰的 Core/App 分层让几何与状态规则可测试，同时将 Windows 集成隔离在职责明确的服务中。",
  requirementsTitle: "系统要求",
  galleryTitle: "PrimeDock 实际界面",
  galleryBody: "横向与纵向布局、紧凑表面和完整设置体验。",
  otherProducts: "探索工作室更多产品",
  viewAll: "查看全部产品",
};

const copies: Record<Lang, PrimeDockCopy> = { en, tr, zh };

export function getPrimeDockCopy(lang: Lang): PrimeDockCopy {
  return copies[lang] ?? en;
}

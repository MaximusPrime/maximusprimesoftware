import type { Lang } from "./config";

export type PrimeMonitorCopy = {
  navAria: string;
  navFeatures: string;
  navHud: string;
  navGallery: string;
  navStart: string;
  navFaq: string;
  download: string;
  downloadWindows: string;
  viewSource: string;
  badge: string;
  heroLine1: string;
  heroLine2: string;
  heroBody: string;
  trustGpl: string;
  trustPortable: string;
  trustPlatform: string;
  heroShotAlt: string;
  heroCard1Title: string;
  heroCard1Body: string;
  heroCard2Title: string;
  heroCard2Body: string;
  highlightsAria: string;
  highlights: { title: string; body: string }[];
  featuresEyebrow: string;
  featuresTitle: string;
  featuresBody: string;
  surfaces: { title: string; body: string }[];
  hudEyebrow: string;
  hudTitle: string;
  hudBody: string;
  hud1Caption: string;
  hud2Caption: string;
  hud4Title: string;
  hud4Body: string;
  hud4Badge: string;
  hud4Tags: string[];
  hud4WideCaption: string;
  hud4NarrowCaption: string;
  hudPoints: { title: string; body: string }[];
  archEyebrow: string;
  archTitle: string;
  archBody: string;
  archSteps: { title: string; body: string }[];
  galleryEyebrow: string;
  galleryTitle: string;
  galleryBody: string;
  filterAll: string;
  filterPanels: string;
  filterWidgets: string;
  filterSettings: string;
  filterWeb: string;
  galleryCaptions: Record<string, string>;
  startEyebrow: string;
  startTitle: string;
  requirementsTitle: string;
  requirements: string[];
  requirementsNote: string;
  quickStartTitle: string;
  quickStart: { title: string; body: string }[];
  latestRelease: string;
  userGuide: string;
  releaseNotes: string;
  securityEyebrow: string;
  securityTitle: string;
  securityBody: string;
  securityTags: string[];
  faqEyebrow: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaBody: string;
  ctaDownload: string;
  close: string;
};

const en: PrimeMonitorCopy = {
  navAria: "PrimeMonitor sections",
  navFeatures: "Features",
  navHud: "Game HUDs",
  navGallery: "Gallery",
  navStart: "Get started",
  navFaq: "FAQ",
  download: "Download",
  downloadWindows: "Download for Windows",
  viewSource: "View source",
  heroLine1: "Precision monitoring.",
  heroLine2: "Beautifully presented.",
  heroBody:
    "Hardware readings, repeatable benchmark sessions, hotkey workspace profiles, taskbar metrics, game overlays, desktop widgets, history, and secure remote access — in one portable Windows application.",
  trustGpl: "GPL v3",
  trustPortable: "Portable",
  trustPlatform: "Windows 10/11 x64",
  heroShotAlt: "PrimeMonitor vertical main hardware panel",
  heroCard1Title: "Efficient monitoring",
  heroCard1Body: "Reads only the sensors required by visible views",
  heroCard2Title: "RTSS Shared Memory V2",
  heroCard2Body: "No game-process code injection",
  highlightsAria: "Key advantages",
  highlights: [
    {
      title: "Reliable measurements",
      body: "Standard units, range checks, and transient-value filtering keep readings consistent and easier to trust.",
    },
    {
      title: "Serious FPS analysis",
      body: "Read FPS and frame pacing through RTSS without game injection, then save repeatable sessions with average, min, 1% low, 0.1% low, hardware peaks, comparisons, and exports.",
    },
    {
      title: "Secure remote dashboard",
      body: "View selected metrics from phones, tablets, and browsers on your local network through password-protected remote access.",
    },
  ],
  featuresEyebrow: "One app, many views",
  featuresTitle: "Built around the way you monitor",
  featuresBody:
    "From compact taskbar readings to detailed history charts, every view uses the same consistent measurements and visual system.",
  surfaces: [
    {
      title: "Main panel & taskbar",
      body: "Vertical or horizontal panel layouts, compact taskbar-aligned metrics, multi-monitor placement, separate label/value typography, hover details, click-through, and configurable double-click actions.",
    },
    {
      title: "Desktop & game widgets",
      body: "Responsive load, temperature, power, memory, and FPS analytics — including the large-value Game Four RTSS-style HUD, seven radial widgets, saved sizing, snapping, topmost, opacity, and clickability.",
    },
    {
      title: "Benchmark sessions & reports",
      body: "Run a named, validated gameplay segment; capture frame statistics and hardware summaries; compare it with the previous session; then export CSV or a concise report.",
    },
    {
      title: "Hotkey workspace profiles",
      body: "Open a saved combination of panels, widgets, Benchmark Sessions, and Prime HW Monitor with one hotkey, including monitor-aware positions and behavior overrides.",
    },
    {
      title: "18 themes & live editor",
      body: "Edit colors, typography, sizing, spacing, borders, opacity, and taskbar presentation with live preview. Theme-aware panels and web surfaces stay coordinated.",
    },
    {
      title: "History & diagnostics",
      body: "Review load, temperature, power, clock, FPS, network, and storage trends over 1 hour, 24 hours, or 7 days, then export history to CSV.",
    },
    {
      title: "Network tools & web UI",
      body: "Upload/download speed tests, daily traffic, and a responsive live dashboard for another device or Lively Wallpaper.",
    },
    {
      title: "Auditable data sources",
      body: "A multilingual Data Sources page explains each metric’s source, unit, aggregation, validation, freshness, and RTSS behavior.",
    },
    {
      title: "Prime HW Monitor",
      body: "Search, expand, and inspect the complete motherboard, CPU, GPU, memory, storage, network, cooling, controller, and battery sensor catalog in a safe live diagnostic view.",
    },
  ],
  hudEyebrow: "Game widgets",
  hudTitle: "Complete game metrics in one compact view",
  hudBody:
    "Game 1 and Game 3 combine processor, graphics, memory, and performance readings in clear layouts designed for quick in-game scanning.",
  hud1Caption: "Game 1 widget",
  hud2Caption: "Game 3 widget",
  hud4Title: "Game Four · Compact",
  hud4Body: "Large FPS and frame-time values sit beside aligned GPU, CPU, RAM, and VRAM readings. Resize once: the same HUD automatically shifts from a wide row layout to a compact stacked view.",
  hud4Badge: "RTSS-style responsive HUD",
  hud4Tags: ["FPS · Frame time", "CPU · GPU", "RAM · VRAM"],
  hud4WideCaption: "Wide layout",
  hud4NarrowCaption: "Compact layout",
  hudPoints: [
    {
      title: "Clean, fitted typography",
      body: "Labels adapt to available width and stay inside the HUD at every supported scale.",
    },
    {
      title: "Interaction when you want it",
      body: "Clickable or click-through, topmost, saved positions. Always-on-top works with windowed and borderless fullscreen.",
    },
    {
      title: "Independent visual identity",
      body: "Transparent HUD palettes stay stable while the rest of the app follows your theme.",
    },
  ],
  archEyebrow: "Accuracy & idle efficiency",
  archTitle: "Consistent readings across every view",
  archBody:
    "Panels, widgets, taskbar metrics, and the web dashboard all use the same validated measurement data.",
  archSteps: [
    {
      title: "Visible views request what they need",
      body: "Panels, widgets, taskbar metrics, and web sessions request only the measurements they display.",
    },
    {
      title: "Check and standardize readings",
      body: "PrimeMonitor selects suitable sensors, converts values to standard units, and filters temporary invalid readings.",
    },
    {
      title: "Share one consistent data set",
      body: "Local views and authorized web connections receive the same readings, while unused sensors remain idle.",
    },
  ],
  galleryEyebrow: "Real application screenshots",
  galleryTitle: "Explore PrimeMonitor",
  galleryBody: "Filter the gallery and open any image for a closer look.",
  filterAll: "All",
  filterPanels: "Panels",
  filterWidgets: "Widgets",
  filterSettings: "Settings",
  filterWeb: "Web & tools",
  badge: "High-Performance Hardware & System Telemetry",
  galleryCaptions: {
    g01: "Main hardware panel",
    g02: "Two-row taskbar metrics",
    g03: "Transparent taskbar metrics",
    g04: "Tray menu and widget controls",
    g05: "Dashboard widget",
    g06: "CPU radial widget",
    g07: "GPU radial widget",
    g08: "Multi-metric radial widget",
    g09: "FPS analytics widget",
    g10: "Radial FPS widget",
    g11: "Game 1 widget",
    g12: "Game 3 widget",
    g13: "Theme and color editor",
    g14: "Monitor item settings",
    g15: "Sensor threshold settings",
    g16: "Taskbar settings",
    g17: "Monitor history and performance graph",
    g18: "Remote web dashboard",
    g19: "Prime HW Monitor — searchable detailed sensor catalog",
    g20: "System summary and top-process telemetry widget",
    g21: "Minimal clock widget",
    g22: "Monthly calendar widget",
    g23: "Classic analog clock widget",
    g24: "Digital clock widget",
    g25: "Network and latency quality widget",
    g26: "Game Four — wide layout",
    g27: "Game Four — narrow responsive layout",
    g28: "Unified context menus and widget controls",
    g29: "Benchmark Sessions — guided measurement, history, comparison, and exports",
    g30: "Workspace Profiles — hotkeys, selected surfaces, behavior, and multi-monitor layout editing",
    g31: "System settings — RTSS readiness, Benchmark Sessions, Prime HW Monitor, and accessible scaling",
  },
  startEyebrow: "Ready in minutes",
  startTitle: "Requirements & quick start",
  requirementsTitle: "Requirements",
  requirements: [
    "Windows 10 or Windows 11, 64-bit",
    "No separate .NET install for self-contained releases",
    "RTSS optional — only required for FPS metrics",
    "Administrator approval may be needed for low-level sensors",
  ],
  requirementsNote:
    "Core hardware monitoring, widgets, history, taskbar metrics, and network tools work without RTSS.",
  quickStartTitle: "Quick start",
  quickStart: [
    { title: "Download", body: "Get the latest package from GitHub Releases." },
    { title: "Extract and run", body: "Portable builds need no traditional installation." },
    { title: "Choose your surfaces", body: "Enable the panel, widgets, taskbar, or remote dashboard." },
    { title: "Optional: connect RTSS", body: "Install RTSS when you want FPS and frame-time metrics." },
  ],
  latestRelease: "Latest release",
  userGuide: "User guide",
  releaseNotes: "Release notes",
  securityEyebrow: "Local-first & open",
  securityTitle: "You control what is exposed",
  securityBody:
    "PrimeMonitor is GPL v3 open-source software. Desktop monitoring remains local. Remote access is optional and configurable; external-interface listening requires password protection.",
  securityTags: [
    "Password-gated remote access",
    "Protection against abusive access",
    "Auditable source code",
    "Local hardware monitoring",
  ],
  faqEyebrow: "Common questions",
  faqTitle: "FAQ",
  faq: [
    {
      q: "Is PrimeMonitor free?",
      a: "Yes. PrimeMonitor is free and open-source software distributed under the GNU GPL v3 license.",
    },
    {
      q: "Do I need RTSS?",
      a: "Only for FPS and frame-time statistics. Hardware sensors, widgets, taskbar metrics, history, speed test, and other tools do not depend on RTSS.",
    },
    {
      q: "Does FPS monitoring inject code into games?",
      a: "No. PrimeMonitor reads the data that RTSS publishes through Shared Memory V2. Compatibility still depends on the game, RTSS, and anti-cheat environment.",
    },
    {
      q: "Can I use PrimeMonitor with MSI Afterburner?",
      a: "Yes. Both can read the same RTSS shared-memory FPS feed. Afterburner can continue overclocking and fan control; PrimeMonitor does not modify those settings.",
    },
    {
      q: "Why does a widget disappear in fullscreen games?",
      a: "Widgets are standard Windows desktop windows. Always-on-top works in windowed and borderless fullscreen; exclusive fullscreen cannot show a standard widget above the game.",
    },
    {
      q: "Can I monitor from my phone?",
      a: "Yes. Enable the optional web server and open the local address from a phone or tablet on the network. Configure a password before exposing it beyond localhost.",
    },
  ],
  ctaTitle: "See the machine behind the experience.",
  ctaBody: "Download PrimeMonitor, choose the views you need, and tailor the monitoring experience to your desktop.",
  ctaDownload: "Download latest release",
  close: "Close",
};

const tr: PrimeMonitorCopy = {
  navAria: "PrimeMonitor bölümleri",
  navFeatures: "Özellikler",
  navHud: "Oyun HUD",
  navGallery: "Galeri",
  navStart: "Başlangıç",
  navFaq: "SSS",
  download: "İndir",
  downloadWindows: "Windows için indir",
  viewSource: "Kaynağı gör",
  badge: "Donanım ve Sistem İzleme",
  heroLine1: "Hassas izleme.",
  heroLine2: "Zarif sunum.",
  heroBody:
    "Donanım ölçümleri, tekrarlanabilir benchmark oturumları, kısayollu çalışma alanı profilleri, görev çubuğu bilgileri, oyun performansı ekranları, masaüstü bileşenleri, geçmiş ve güvenli uzaktan erişim — tek taşınabilir Windows uygulamasında.",
  trustGpl: "GPL v3",
  trustPortable: "Taşınabilir",
  trustPlatform: "Windows 10/11 x64",
  heroShotAlt: "PrimeMonitor dikey ana donanım paneli",
  heroCard1Title: "Düşük kaynak kullanımı",
  heroCard1Body: "Yalnızca açık ekranların ihtiyaç duyduğu sensörleri izler",
  heroCard2Title: "RTSS Shared Memory V2",
  heroCard2Body: "Oyun sürecine kod enjeksiyonu yok",
  highlightsAria: "Öne çıkan avantajlar",
  highlights: [
    {
      title: "Güvenilir ölçümler",
      body: "Sensör değerlerini standart birimlere dönüştürür, olağan dışı geçici okumaları ayıklar ve ekranda tutarlı sonuçlar gösterir.",
    },
    {
      title: "Ciddi FPS analizi",
      body: "Oyuna kod eklemeden RTSS üzerinden FPS ve kare sürelerini izler; ortalama, minimum, %1/%0,1 düşük, donanım özetleri, karşılaştırma ve dışa aktarmayla tekrarlanabilir oturumlar kaydeder.",
    },
    {
      title: "Güvenli uzak pano",
      body: "Seçtiğiniz ölçümleri yerel ağdaki telefon, tablet ve tarayıcılarda parola korumasıyla güvenli biçimde görüntüler.",
    },
  ],
  featuresEyebrow: "Tek uygulama, birçok görünüm",
  featuresTitle: "İzleme biçiminize göre tasarlandı",
  featuresBody:
    "Görev çubuğundaki kısa bilgilerden ayrıntılı geçmiş grafiklerine kadar bütün görünümler aynı tutarlı ölçümleri kullanır.",
  surfaces: [
    {
      title: "Ana panel ve görev çubuğu",
      body: "Dikey veya yatay panel, kompakt görev çubuğu ölçümleri, çoklu monitör yerleşimi, ayrı etiket/değer tipografisi, hover detayları, tıklama geçişi ve yapılandırılabilir çift tıklama.",
    },
    {
      title: "Masaüstü ve oyun widget’ları",
      body: "Yük, sıcaklık, güç, bellek ve FPS analitiği — büyük değerli RTSS tarzı Game Four HUD, yedi radyal widget, kayıtlı boyut, yapışma, en üstte, opaklık ve tıklanabilirlik.",
    },
    {
      title: "Benchmark oturumları ve raporlar",
      body: "Adlandırılmış ve doğrulanan bir oyun bölümünü ölçün; FPS ile donanım özetlerini kaydedin, önceki oturumla karşılaştırın ve CSV veya sade rapor dışa aktarın.",
    },
    {
      title: "Kısayollu çalışma alanı profilleri",
      body: "Panel, widget, Benchmark Oturumları ve Prime HW Monitor kombinasyonunu; monitöre duyarlı konumlar ve davranış tercihleriyle tek kısayoldan açın.",
    },
    {
      title: "18 tema ve canlı editör",
      body: "Renkleri, yazı tiplerini, boyutları, boşlukları, kenarlıkları ve saydamlığı canlı önizlemeyle düzenleyin. Paneller ve web görünümü seçtiğiniz temayla uyumlu kalır.",
    },
    {
      title: "Geçmiş ve tanılama",
      body: "Yük, sıcaklık, güç, frekans, FPS, ağ ve depolama eğilimlerini 1 saat, 24 saat veya 7 günde incele; geçmişi CSV olarak dışa aktar.",
    },
    {
      title: "Ağ araçları ve web arayüzü",
      body: "Yükleme/indirme hız testleri, günlük trafik ve başka bir cihaz veya Lively Wallpaper için canlı pano.",
    },
    {
      title: "Denetlenebilir veri kaynakları",
      body: "Çok dilli Veri Kaynakları sayfası her metriğin kaynağını, birimini, birleştirmesini, doğrulamasını, tazeliğini ve RTSS davranışını açıklar.",
    },
    {
      title: "Prime HW Monitor",
      body: "Anakart, CPU, GPU, bellek, depolama, ağ, soğutma, kontrolcü ve pil sensörlerinin tamamını güvenli canlı tanılama görünümünde arayın, genişletin ve inceleyin.",
    },
  ],
  hudEyebrow: "Oyun widgetleri",
  hudTitle: "Tüm oyun metrikleri tek kompakt görünümde",
  hudBody:
    "Game 1 ve Game 3; işlemci, ekran kartı, bellek ve performans değerlerini oyun sırasında hızla okunabilen net düzenlerde birleştirir.",
  hud1Caption: "Game 1 widget",
  hud2Caption: "Game 3 widget",
  hud4Title: "Game Four · Compact",
  hud4Body: "Büyük FPS ve kare süresi değerleri; hizalı GPU, CPU, RAM ve VRAM okumalarıyla yan yana durur. Widget yeniden boyutlandırıldığında aynı HUD geniş satır görünümünden kompakt dikey düzene otomatik geçer.",
  hud4Badge: "RTSS tarzı responsive HUD",
  hud4Tags: ["FPS · Kare süresi", "CPU · GPU", "RAM · VRAM"],
  hud4WideCaption: "Geniş düzen",
  hud4NarrowCaption: "Kompakt düzen",
  hudPoints: [
    {
      title: "Temiz, uyumlu tipografi",
      body: "Etiketler mevcut genişliğe uyum sağlar ve desteklenen her ölçekte HUD içinde kalır.",
    },
    {
      title: "İstediğinizde etkileşim",
      body: "Tıklanabilir veya tıklama geçişli kullanım, en üstte tutma ve kayıtlı konum desteği. Pencereli ve kenarlıksız tam ekran modlarında çalışır.",
    },
    {
      title: "Bağımsız görsel kimlik",
      body: "Şeffaf HUD paletleri sabit kalır; uygulamanın geri kalanı temanızı izler.",
    },
  ],
  archEyebrow: "Doğruluk ve boşta verimlilik",
  archTitle: "Her görünümde tutarlı ölçümler",
  archBody:
    "Paneller, masaüstü bileşenleri, görev çubuğu ve web görünümü aynı doğrulanmış ölçüm verilerini kullanır.",
  archSteps: [
    {
      title: "Açık görünümler ihtiyaçlarını bildirir",
      body: "Paneller, masaüstü bileşenleri, görev çubuğu ve web oturumları yalnızca gösterdikleri ölçümleri ister.",
    },
    {
      title: "Ölçümleri denetle",
      body: "Uygun sensörleri seçer, değerleri standart birimlere çevirir ve geçici hatalı okumaları ayıklar.",
    },
    {
      title: "Tutarlı veriyi paylaş",
      body: "Yerel görünümler ve yetkili web bağlantıları aynı ölçümleri kullanır; ihtiyaç duyulmayan sensörler boşuna çalıştırılmaz.",
    },
  ],
  galleryEyebrow: "Gerçek uygulama ekran görüntüleri",
  galleryTitle: "PrimeMonitor’u keşfedin",
  galleryBody: "Galeriyi filtreleyin ve herhangi bir görseli yakından açın.",
  filterAll: "Tümü",
  filterPanels: "Paneller",
  filterWidgets: "Widget’lar",
  filterSettings: "Ayarlar",
  filterWeb: "Web ve araçlar",
  galleryCaptions: {
    g01: "Ana donanım paneli",
    g02: "İki satırlı görev çubuğu metrikleri",
    g03: "Şeffaf görev çubuğu metrikleri",
    g04: "Sistem tepsisi menüsü ve widget kontrolleri",
    g05: "Gösterge paneli widget’ı",
    g06: "CPU radyal widget’ı",
    g07: "GPU radyal widget’ı",
    g08: "Çoklu metrik radyal widget’ı",
    g09: "FPS analiz widget’ı",
    g10: "Radyal FPS widget’ı",
    g11: "Game 1 widget",
    g12: "Game 3 widget",
    g13: "Tema ve renk editörü",
    g14: "İzleme öğeleri ayarları",
    g15: "Sensör eşik ayarları",
    g16: "Görev çubuğu ayarları",
    g17: "İzleme geçmişi ve performans grafiği",
    g18: "Uzaktan web gösterge paneli",
    g19: "Prime HW Monitor — aranabilir ayrıntılı sensör kataloğu",
    g20: "Sistem özeti ve en çok kaynak kullanan işlemler widget’ı",
    g21: "Minimal saat widget’ı",
    g22: "Aylık takvim widget’ı",
    g23: "Klasik analog saat widget’ı",
    g24: "Dijital saat widget’ı",
    g25: "Ağ ve gecikme kalitesi widget’ı",
    g26: "Game Four — geniş düzen",
    g27: "Game Four — dar responsive düzen",
    g28: "Birleşik sağ tık menüleri ve widget kontrolleri",
    g29: "Benchmark Oturumları — yönlendirmeli ölçüm, geçmiş, karşılaştırma ve dışa aktarma",
    g30: "Çalışma Alanı Profilleri — kısayollar, seçili yüzeyler, davranış ve çoklu monitör yerleşimi",
    g31: "Sistem ayarları — RTSS, Benchmark Oturumları, Prime HW Monitor ve erişilebilir ölçeklendirme",
  },
  startEyebrow: "Dakikalar içinde hazır",
  startTitle: "Gereksinimler ve hızlı başlangıç",
  requirementsTitle: "Gereksinimler",
  requirements: [
    "Windows 10 veya Windows 11, 64-bit",
    "Bağımsız sürümler için ayrı .NET kurulumu gerekmez",
    "RTSS isteğe bağlı — yalnızca FPS metrikleri için gerekir",
    "Düşük seviye sensörler için yönetici onayı gerekebilir",
  ],
  requirementsNote:
    "Temel donanım izleme, widget’lar, geçmiş, görev çubuğu ölçümleri ve ağ araçları RTSS olmadan çalışır.",
  quickStartTitle: "Hızlı başlangıç",
  quickStart: [
    { title: "İndir", body: "En son paketi GitHub Releases’ten alın." },
    { title: "Çıkar ve çalıştır", body: "Taşınabilir sürümler klasik kurulum gerektirmez." },
    { title: "Yüzeylerinizi seçin", body: "Panel, widget, görev çubuğu veya uzak panoyu etkinleştirin." },
    { title: "İsteğe bağlı: RTSS bağla", body: "FPS ve kare süresi metrikleri için RTSS kurun." },
  ],
  latestRelease: "Son sürüm",
  userGuide: "Kullanıcı kılavuzu",
  releaseNotes: "Sürüm notları",
  securityEyebrow: "Yerel öncelikli ve açık",
  securityTitle: "Ne açığa çıkacağını siz kontrol edersiniz",
  securityBody:
    "PrimeMonitor GPL v3 açık kaynak yazılımdır. Masaüstü izleme yerel kalır. Uzak erişim isteğe bağlı ve yapılandırılabilirdir; dış arayüz dinleme parola koruması gerektirir.",
  securityTags: [
    "Parola korumalı uzak erişim",
    "Kötüye kullanıma karşı erişim koruması",
    "Denetlenebilir kaynak kod",
    "Yerel donanım izleme",
  ],
  faqEyebrow: "Sık sorulanlar",
  faqTitle: "SSS",
  faq: [
    {
      q: "PrimeMonitor ücretsiz mi?",
      a: "Evet. PrimeMonitor, GNU GPL v3 lisansı altında dağıtılan ücretsiz ve açık kaynak bir yazılımdır.",
    },
    {
      q: "RTSS gerekli mi?",
      a: "Yalnızca FPS ve kare süresi istatistikleri için. Donanım sensörleri, widget’lar, görev çubuğu, geçmiş, hız testi ve diğer araçlar RTSS’ye bağlı değildir.",
    },
    {
      q: "FPS izleme oyunlara kod enjekte eder mi?",
      a: "Hayır. PrimeMonitor, RTSS’nin Shared Memory V2 üzerinden yayınladığı veriyi okur. Uyumluluk yine de oyun, RTSS ve anti-hile ortamına bağlıdır.",
    },
    {
      q: "MSI Afterburner ile birlikte kullanılabilir mi?",
      a: "Evet. İkisi de aynı RTSS paylaşılan bellek FPS akışını okuyabilir. Afterburner overclock ve fan kontrolüne devam edebilir; PrimeMonitor bu ayarları değiştirmez.",
    },
    {
      q: "Tam ekran oyunlarda widget neden kaybolur?",
      a: "Widget’lar standart Windows masaüstü pencereleridir. En üstte tutma özelliği pencereli ve kenarlıksız tam ekranda çalışır; özel tam ekran modunda standart bir pencere oyunun üzerinde gösterilemez.",
    },
    {
      q: "Telefondan izleyebilir miyim?",
      a: "Evet. İsteğe bağlı web sunucusunu açın ve ağdaki telefon veya tabletle yerel adresi açın. Localhost dışına açmadan önce parola yapılandırın.",
    },
  ],
  ctaTitle: "Deneyimin arkasındaki makineyi görün.",
  ctaBody: "PrimeMonitor’u indirin, ihtiyacınız olan görünümleri seçin ve izleme ekranınızı kendinize göre ayarlayın.",
  ctaDownload: "Son sürümü indir",
  close: "Kapat",
};

const zh: PrimeMonitorCopy = {
  navAria: "PrimeMonitor 章节",
  navFeatures: "功能",
  navHud: "游戏 HUD",
  navGallery: "图库",
  navStart: "开始使用",
  navFaq: "常见问题",
  download: "下载",
  downloadWindows: "下载 Windows 版",
  viewSource: "查看源码",
  badge: "免费开源",
  heroLine1: "精密监控。",
  heroLine2: "优雅呈现。",
  heroBody:
    "经过校验的硬件读数、可重复的基准测试会话、快捷键工作区配置、任务栏指标、游戏 HUD、小组件、历史记录与安全远程面板——都在一个便携的 Windows 应用中。",
  trustGpl: "GPL v3",
  trustPortable: "便携",
  trustPlatform: "Windows 10/11 x64",
  heroShotAlt: "PrimeMonitor 纵向主硬件面板",
  heroCard1Title: "按需传感器",
  heroCard1Body: "仅轮询活动界面所需的指标",
  heroCard2Title: "RTSS Shared Memory V2",
  heroCard2Body: "不向游戏进程注入代码",
  highlightsAria: "核心优势",
  highlights: [
    {
      title: "校验过的测量",
      body: "语义化传感器选择、标准单位、物理范围检查与最后有效值保护，避免短暂驱动噪声变成误导性界面读数。",
    },
    {
      title: "专业 FPS 分析",
      body: "通过 RTSS 读取 FPS 与帧节奏且不注入游戏，并保存包含平均、最小、1%/0.1% low、硬件摘要、对比和导出的可重复会话。",
    },
    {
      title: "安全远程面板",
      body: "在局域网将选定指标流式传输到手机、平板与浏览器，支持密码保护、限流、CSP 头与恒定时间密码比较。",
    },
  ],
  featuresEyebrow: "一个应用，多种界面",
  featuresTitle: "围绕你的监控方式构建",
  featuresBody: "从始终可见的任务栏条带到深度历史分析，每个界面共享同一高效的硬件生产者与视觉系统。",
  surfaces: [
    {
      title: "主面板与任务栏",
      body: "纵向或横向面板、紧凑任务栏指标、多显示器放置、独立标签/数值字体、悬停详情、点击穿透与可配置双击操作。",
    },
    {
      title: "桌面与游戏小组件",
      body: "负载、温度、频率、功耗、内存与 FPS 分析——七个径向组件、专用 FPS 显示、迷你走势、保存尺寸、吸附、置顶、透明度与可点击性。",
    },
    {
      title: "基准测试会话与报告",
      body: "运行命名且经过校验的游戏片段，记录帧统计与硬件摘要，与上一会话比较，并导出 CSV 或简明报告。",
    },
    {
      title: "快捷键工作区配置",
      body: "通过一个快捷键打开保存的面板、小组件、基准测试会话和 Prime HW Monitor 组合，并恢复显示器感知位置与行为。",
    },
    {
      title: "18 套主题与实时编辑器",
      body: "实时预览下编辑颜色、字体、尺寸、间距、边框、透明度与任务栏呈现。主题感知的面板与 Web 界面保持一致。",
    },
    {
      title: "历史与诊断",
      body: "查看 1 小时、24 小时或 7 天的负载、温度、功耗、频率、FPS、网络与存储趋势，并导出 CSV。",
    },
    {
      title: "网络工具与 Web 界面",
      body: "上传/下载测速、每日流量，以及供另一设备或 Lively Wallpaper 使用的实时面板。",
    },
    {
      title: "可审计的数据来源",
      body: "多语言数据来源页说明每个指标的来源、单位、聚合、校验、新鲜度与 RTSS 行为。",
    },
    {
      title: "Prime HW Monitor",
      body: "在安全的实时诊断视图中搜索、展开并检查主板、CPU、GPU、内存、存储、网络、散热、控制器与电池传感器目录。",
    },
  ],
  hudEyebrow: "游戏小组件",
  hudTitle: "在一个紧凑视图中查看完整游戏指标",
  hudBody: "Game 1 和 Game 3 将处理器、显卡、内存和性能读数整合到清晰布局中，便于在游戏中快速查看。",
  hud1Caption: "Game 1 小组件",
  hud2Caption: "Game 3 小组件",
  hud4Title: "Game Four · Compact",
  hud4Body: "大号 FPS 与帧时间数值和对齐的 GPU、CPU、内存及显存读数并列显示。调整窗口大小时，同一个 HUD 会自动从宽行布局切换为紧凑堆叠视图。",
  hud4Badge: "RTSS 风格响应式 HUD",
  hud4Tags: ["FPS · 帧时间", "CPU · GPU", "内存 · 显存"],
  hud4WideCaption: "宽屏布局",
  hud4NarrowCaption: "紧凑布局",
  hudPoints: [
    {
      title: "干净贴合的排版",
      body: "标签会适应可用宽度，并在所有支持缩放级别保持在 HUD 内。",
    },
    {
      title: "需要时再交互",
      body: "支持点击、点击穿透、窗口置顶和位置记忆；适用于窗口化与无边框全屏模式。",
    },
    {
      title: "独立视觉身份",
      body: "透明 HUD 配色保持稳定，应用其余部分跟随你的主题。",
    },
  ],
  archEyebrow: "精度与空闲效率",
  archTitle: "一条校验过的按需流水线",
  archBody: "每个界面消费同一套标准化测量状态，而不是各自创建轮询或换算逻辑。",
  archSteps: [
    {
      title: "活动界面声明需求",
      body: "面板、小组件、任务栏与 Web 会话请求确切的指标键。",
    },
    {
      title: "选择、规范化、校验",
      body: "按语义选择可信传感器，转换到标准单位，做范围检查，并保护免受无效瞬态影响。",
    },
    {
      title: "一份快照向外分发",
      body: "本地界面与授权 WebSocket 客户端使用同一校验状态；未使用的源组保持休眠。",
    },
  ],
  galleryEyebrow: "真实应用截图",
  galleryTitle: "探索 PrimeMonitor",
  galleryBody: "筛选图库并打开任意图片查看细节。",
  filterAll: "全部",
  filterPanels: "面板",
  filterWidgets: "小组件",
  filterSettings: "设置",
  filterWeb: "Web 与工具",
  galleryCaptions: {
    g01: "主硬件面板",
    g02: "双行任务栏指标",
    g03: "透明任务栏指标",
    g04: "托盘菜单与小组件控制",
    g05: "仪表盘小组件",
    g06: "CPU 环形小组件",
    g07: "GPU 环形小组件",
    g08: "多指标环形小组件",
    g09: "FPS 分析小组件",
    g10: "环形 FPS 小组件",
    g11: "Game 1 小组件",
    g12: "Game 3 小组件",
    g13: "主题与颜色编辑器",
    g14: "监控项目设置",
    g15: "传感器阈值设置",
    g16: "任务栏设置",
    g17: "监控历史与性能图表",
    g18: "远程 Web 仪表盘",
    g19: "Prime HW Monitor — 可搜索的详细传感器目录",
    g20: "系统摘要与高资源占用进程小组件",
    g21: "极简时钟小组件",
    g22: "月历小组件",
    g23: "经典模拟时钟小组件",
    g24: "数字时钟小组件",
    g25: "网络与延迟质量小组件",
    g26: "Game Four — 宽屏布局",
    g27: "Game Four — 窄屏响应式布局",
    g28: "统一右键菜单与小组件控制",
    g29: "基准测试会话——引导式测量、历史、对比与导出",
    g30: "工作区配置——快捷键、所选界面、行为与多显示器布局编辑",
    g31: "系统设置——RTSS、基准测试会话、Prime HW Monitor 与无障碍缩放",
  },
  startEyebrow: "几分钟即可就绪",
  startTitle: "系统要求与快速开始",
  requirementsTitle: "系统要求",
  requirements: [
    "Windows 10 或 Windows 11，64 位",
    "自包含版本无需单独安装 .NET",
    "RTSS 可选——仅 FPS 指标需要",
    "底层传感器可能需要管理员授权",
  ],
  requirementsNote: "核心硬件监控、小组件、历史、任务栏指标与网络工具无需 RTSS 即可工作。",
  quickStartTitle: "快速开始",
  quickStart: [
    { title: "下载", body: "从 GitHub Releases 获取最新包。" },
    { title: "解压并运行", body: "便携版无需传统安装。" },
    { title: "选择界面", body: "启用面板、小组件、任务栏或远程面板。" },
    { title: "可选：连接 RTSS", body: "需要 FPS 与帧时间指标时安装 RTSS。" },
  ],
  latestRelease: "最新版本",
  userGuide: "用户指南",
  releaseNotes: "发布说明",
  securityEyebrow: "本地优先且开放",
  securityTitle: "由你控制暴露内容",
  securityBody:
    "PrimeMonitor 是 GPL v3 开源软件。桌面监控保持本地。远程访问可选且可配置；监听外部接口需要密码保护。",
  securityTags: ["密码保护的远程访问", "限流与 CSP", "可审计源码", "本地硬件监控"],
  faqEyebrow: "常见问题",
  faqTitle: "FAQ",
  faq: [
    {
      q: "PrimeMonitor 免费吗？",
      a: "是。PrimeMonitor 是在 GNU GPL v3 许可下分发的免费开源软件。",
    },
    {
      q: "必须安装 RTSS 吗？",
      a: "仅 FPS 与帧时间统计需要。硬件传感器、小组件、任务栏、历史、测速等工具不依赖 RTSS。",
    },
    {
      q: "FPS 监控会向游戏注入代码吗？",
      a: "不会。PrimeMonitor 读取 RTSS 通过 Shared Memory V2 发布的数据。兼容性仍取决于游戏、RTSS 与反作弊环境。",
    },
    {
      q: "能与 MSI Afterburner 一起用吗？",
      a: "可以。两者可同时读取同一 RTSS 共享内存 FPS 流。Afterburner 可继续超频与风扇控制；PrimeMonitor 不会修改这些设置。",
    },
    {
      q: "全屏游戏时小组件为什么消失？",
      a: "小组件是标准 Windows 桌面窗口。窗口化与无边框全屏支持置顶；独占全屏无法在游戏上方显示标准小组件。",
    },
    {
      q: "能用手机监控吗？",
      a: "可以。启用可选 Web 服务器，用局域网内手机或平板打开本地地址。在暴露到 localhost 之外前请配置密码。",
    },
  ],
  ctaTitle: "看见体验背后的机器。",
  ctaBody: "下载 PrimeMonitor，选择你需要的界面，让监控为你所用。",
  ctaDownload: "下载最新版本",
  close: "关闭",
};

const byLang: Record<Lang, PrimeMonitorCopy> = { en, tr, zh };

export function getPrimeMonitorCopy(lang: Lang): PrimeMonitorCopy {
  return byLang[lang] ?? en;
}

import type { PrimeMonitorShot } from "../data/primeMonitorGallery";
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
  benefits: [string, string][];
  guideTitle: string;
  steps: [string, string][];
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
  previewNote: string;
  hudTitle: string;
  hudBody: string;
  hud1Caption: string;
  hud2Caption: string;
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
  filterMenus: string;
  updateTitle: string;
  updates: string[];
  galleryCaptions: Record<PrimeMonitorShot, string>;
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
  benefits: [
    ["Watch temperatures", "Keep CPU and GPU temperatures in sight on your Windows taskbar."],
    ["Spot stutters", "Check FPS and frame-time graphs to see when your game slowed down."],
    ["Compare settings", "Compare sessions before and after changing your graphics settings."],
    ["Check your phone", "Follow live readings on a phone or tablet on the same network without minimizing your game."],
  ],
  guideTitle: "Choose what appears on your taskbar",
  steps: [
    ["Pick your readings", "Open Settings → Monitor Items and choose the taskbar tab. Select readings such as CPU temperature and memory usage."],
    ["Set the order", "Move your most useful readings to the top. The main panel and web dashboard can each show a different set."],
    ["Position your panel", "In Settings → Taskbar, choose a monitor and position. The background is on by default at 70% opacity. Keep it on for better contrast on light taskbars."],
  ],
  navAria: "PrimeMonitor sections",
  navFeatures: "Features",
  navHud: "Game HUDs",
  navGallery: "Gallery",
  navStart: "Get started",
  navFaq: "FAQ",
  download: "Download",
  downloadWindows: "Download for Windows",
  viewSource: "View source",
  heroLine1: "Your hardware at a glance.",
  heroLine2: "Every frame in detail.",
  heroBody: "Keep temperatures on the taskbar, track frame times while you play and compare runs after the game. Switch between desktop layouts with one hotkey.",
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
      title: "Password-protected web dashboard",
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
      body: "Choose a vertical or horizontal main panel. Place the taskbar panel on your preferred monitor, adjust its background opacity and set separate colors for each label and value.",
    },
    {
      title: "Desktop & game widgets",
      body: "Nine widgets cover System Activity, Network & Ping, CPU and GPU gauges, two clocks, a calendar and two game overlays.",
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
      body: "Compare temperature, load, power, clock speed and FPS over one hour, 24 hours or seven days. Export the readings to CSV.",
    },
    {
      title: "Network tools & web UI",
      body: "Track daily uploads and downloads separately. Counters reset at local midnight or from Traffic History without losing the full day’s totals.",
    },
    {
      title: "Auditable data sources",
      body: "A multilingual Data Sources page explains each metric’s source, unit, aggregation, validation, freshness, and RTSS behavior.",
    },
    {
      title: "Prime HW Monitor",
      body: "Find a sensor, compare two readings with the same unit on one chart, or pin a reading to your panel. Record samples to CSV.",
    },
  ],
  hudEyebrow: "Game widgets",
  previewNote: "Screenshots show the current development build. The released menus may look different.",
  hudTitle: "Two ways to track game performance",
  hudBody: "Use Game 1 to compare session statistics or Game 2 to see how FPS changes alongside hardware load. The examples use sample readings.",
  hud1Caption: "Game 1 · Session statistics",
  hud2Caption: "Game 2 · FPS history and frame time",
  hudPoints: [
    { title: "Game 1", body: "Compare current FPS with the average, minimum, maximum, 1% low and 0.1% low." },
    { title: "Game 2", body: "Four hardware rows show CPU, GPU, RAM and VRAM. The graph tracks the last 60 FPS samples." },
    { title: "RTSS on demand", body: "RTSS activates when FPS data is requested. Live readings clear after the game exits." },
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
  galleryBody: "Select a category, then open an image for a closer look. Sensor readings, benchmark results and network speeds include sample data.",
  filterAll: "All",
  filterPanels: "Panels",
  filterWidgets: "Widgets",
  filterSettings: "Settings",
  filterWeb: "Web & tools",
  badge: "High-Performance Hardware & System Telemetry",
  filterMenus: "Menus",
  updateTitle: "PrimeMonitor 2.2.2",
  updates: [
    "Choose which readings appear on your taskbar and set separate colors for labels and values.",
    "Turn the panel background on or off in Settings or from the right-click menu. With the background on, choose an opacity from 70% to 100%.",
    "Enable daily update checks in About. Before installing an update, PrimeMonitor checks the download size and SHA-256 checksum.",
  ],
  galleryCaptions: {
    g34: "Main panel and tray menu",
    g35: "More · Benchmark Sessions and system tools",
    g36: "Taskbar menu · Panel background and item colors",
    g37: "Taskbar settings · Position, monitor and background opacity",
    g38: "Notifications, fullscreen exceptions and quiet hours",
    g03: "Hardware readings on the Windows taskbar",
    g06: "CPU radial widget",
    g07: "GPU radial widget",
    g11: "Game 1 · Session statistics",
    g12: "Game 2 · FPS history and frame time",
    g32: "Internet speed test",
    g33: "Lively Wallpaper integration",
    g13: "Theme and color editor",
    g14: "Monitor item settings",
    g17: "Monitor history and performance graph",
    g18: "Remote web dashboard",
    g19: "Prime HW Monitor — searchable detailed sensor catalog",
    g20: "System summary and top-process telemetry widget",
    g25: "Network & Ping · Upload and download charts",
    g21: "Minimal clock widget",
    g22: "Monthly calendar widget",
    g24: "Digital clock widget",
    g29: "Benchmark Sessions — guided measurement, history, comparison, and exports",
    g30: "Workspace Profiles — hotkeys, selected surfaces, behavior, and multi-monitor layout editing",
    g31: "System settings — RTSS readiness, Benchmark Sessions, Prime HW Monitor, and accessible scaling",
  },
  startEyebrow: "Ready in minutes",
  startTitle: "Requirements & quick start",
  requirementsTitle: "Requirements",
  requirements: [
    "Windows 10 version 1809 or later, or Windows 11 (64-bit)",
    "No separate .NET install for self-contained releases",
    "RTSS optional — only required for FPS metrics",
    "Administrator approval at startup",
  ],
  requirementsNote:
    "Core hardware monitoring, widgets, history, taskbar metrics, and network tools work without RTSS.",
  quickStartTitle: "Quick start",
  quickStart: [
    { title: "Download", body: "Choose the installer or portable ZIP from GitHub Releases." },
    { title: "Install or run from the ZIP", body: "Run Setup or extract the entire ZIP to a writable folder and open PrimeMonitor.exe." },
    { title: "Choose your readings", body: "Right-click the panel or tray icon. Open Settings → Monitor Items to choose readings separately for the panel, taskbar and web dashboard." },
    { title: "Optional: connect RTSS", body: "Install RTSS when you want FPS and frame-time metrics." },
  ],
  latestRelease: "Latest release",
  userGuide: "User guide (English)",
  releaseNotes: "Release notes",
  securityEyebrow: "Local-first & open",
  securityTitle: "You control what is exposed",
  securityBody: "Monitoring runs locally. For phone access, set a password and use a trusted private network. HTTP traffic is unencrypted.",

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
      q: "Where are the right-click shortcuts?",
      a: "Right-click the main panel or tray icon to open Monitor Items, Workspaces or Settings. Choose More → Benchmark Sessions to compare runs. Right-click the taskbar panel to turn its background on or off, adjust opacity or change item colors.",
    },
    {
      q: "How do I keep alerts active during a game?",
      a: "Open Settings → Notifications. Enable hardware alerts and allow critical alerts in fullscreen. You can mute routine messages or schedule quiet hours separately.",
    },
    { q: "Can I move my settings?", a: "Export a .pmsettings file from Settings → System and import it on the other PC. Save custom themes and history separately. The destination keeps its own web password." },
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
      a: "In Settings → Web Display, set a password, enable Listen on all interfaces and select Apply. Open the displayed address on your phone. Use a trusted private network because the connection is unencrypted.",
    },
  ],
  ctaTitle: "See the machine behind the experience.",
  ctaBody: "Download PrimeMonitor, choose the views you need, and tailor the monitoring experience to your desktop.",
  ctaDownload: "Download latest release",
  close: "Close",
};

const tr: PrimeMonitorCopy = {
  benefits: [
    ["Sıcaklıkları izleyin", "İşlemci ve ekran kartı sıcaklıklarını görev çubuğundan takip edin."],
    ["Takılmaları inceleyin", "FPS ve kare süresi grafiklerinde oyunun hangi anlarda yavaşladığını görün."],
    ["Ayarları karşılaştırın", "Grafik ayarlarını değiştirmeden önceki ve sonraki oyun oturumlarını karşılaştırın."],
    ["Telefondan takip edin", "Oyunu küçültmeden canlı değerleri aynı ağdaki telefon veya tabletinizden izleyin."],
  ],
  guideTitle: "Görev çubuğunuzda hangi değerleri görmek istersiniz?",
  steps: [
    ["Ölçümleri seçin", "Ayarlar → İzleme Öğeleri bölümünde görev çubuğu sekmesini açın. İşlemci sıcaklığı ve bellek kullanımı gibi değerleri seçin."],
    ["Sırayı belirleyin", "En sık baktığınız değerleri başa taşıyın. Ana panelde ve web ekranında farklı ölçümler gösterebilirsiniz."],
    ["Paneli yerleştirin", "Ayarlar → Görev Çubuğu bölümünde monitörü ve konumu seçin. Arka plan varsayılan olarak %70 opaklıkla açıktır. Açık renkli zeminlerde yazıları daha rahat okumak için arka planı açık bırakın."],
  ],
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
  heroLine1: "Donanımınızı izleyin.",
  heroLine2: "Kare sürelerini ölçün.",
  heroBody: "Sıcaklıkları görev çubuğundan takip edin, oyun sırasında kare sürelerini görün ve oyun sonrasında sonuçları karşılaştırın. Tek kısayolla masaüstü düzeninizi değiştirin.",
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
      title: "Parola korumalı web ekranı",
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
      body: "Ana paneli dikey veya yatay kullanın. Görev çubuğu panelini istediğiniz monitöre yerleştirin, arka plan opaklığını ayarlayın ve her ölçümün başlığıyla değerine ayrı renkler verin.",
    },
    {
      title: "Masaüstü ve oyun widget’ları",
      body: "Dokuz widget arasından seçin. Sistem Aktivitesi, Ağ ve Ping, CPU ve GPU göstergeleri, iki saat, takvim ve iki oyun görünümüyle kendi düzeninizi kurun.",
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
      body: "Sıcaklık, yük, güç, frekans ve FPS değerlerini son bir saat, 24 saat veya yedi gün için karşılaştırın. Verileri CSV olarak kaydedin.",
    },
    {
      title: "Ağ araçları ve web arayüzü",
      body: "Günlük yükleme ve indirmeyi ayrı izleyin. Sayaçlar gece yarısında sıfırlanır. Trafik Geçmişi menüsünden gün içinde sıfırlasanız da günün toplamı korunur.",
    },
    {
      title: "Denetlenebilir veri kaynakları",
      body: "Çok dilli Veri Kaynakları sayfası her metriğin kaynağını, birimini, birleştirmesini, doğrulamasını, tazeliğini ve RTSS davranışını açıklar.",
    },
    {
      title: "Prime HW Monitor",
      body: "Sensör arayın, aynı birimi kullanan iki ölçümü tek grafikte karşılaştırın veya bir değeri panele sabitleyin. Ölçümleri CSV olarak kaydedin.",
    },
  ],
  hudEyebrow: "Oyun widget’ları",
  previewNote: "Görseller güncel geliştirme sürümünden alındı. Yayındaki sürümün menüleri farklı görünebilir.",
  hudTitle: "Oyun performansı için iki görünüm",
  hudBody: "Game 1 ile oturum istatistiklerini karşılaştırın. Game 2 ile donanım yükünü ve FPS değişimini birlikte izleyin. Görsellerde örnek veriler kullanılmıştır.",
  hud1Caption: "Game 1 · Oturum istatistikleri",
  hud2Caption: "Game 2 · FPS grafiği ve kare süresi",
  hudPoints: [
    { title: "Game 1", body: "Anlık FPS’yi ortalama, en düşük, en yüksek, %1 ve %0,1 düşük FPS değerleriyle karşılaştırın." },
    { title: "Game 2", body: "CPU, GPU, RAM ve VRAM değerlerini dört satırda görün. Alttaki grafik son 60 FPS ölçümünü gösterir." },
    { title: "İhtiyaç halinde RTSS", body: "FPS verisi gerektiğinde RTSS devreye girer. Oyun kapandığında canlı FPS ve kare süresi temizlenir." },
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
  galleryBody: "Görseli büyütmek için bir kategori seçip ekran görüntüsüne tıklayın. Sensör değerleri, hız testi ve benchmark sonuçları örnek veriler içerir.",
  filterAll: "Tümü",
  filterPanels: "Paneller",
  filterWidgets: "Widgetler",
  filterSettings: "Ayarlar",
  filterWeb: "Web ve araçlar",
  filterMenus: "Menüler",
  updateTitle: "PrimeMonitor 2.2.2",
  updates: [
    "Görev çubuğunda görmek istediğiniz ölçümleri seçin. Her ölçümün başlığını ve değerini ayrı ayrı renklendirin.",
    "Panel arka planını Ayarlar’dan veya sağ tık menüsünden açıp kapatın. Arka plan açıkken opaklığı %70 ile %100 arasında ayarlayabilirsiniz.",
    "Hakkında bölümünden günlük güncelleme denetimini açabilirsiniz. PrimeMonitor kurulumdan önce indirilen dosyanın boyutunu ve SHA-256 değerini doğrular.",
  ],
  galleryCaptions: {
    g34: "Ana panel ve sistem tepsisi menüsü",
    g35: "Daha Fazla · Benchmark oturumları ve sistem araçları",
    g36: "Görev çubuğu menüsü · Panel arka planı ve öğe renkleri",
    g37: "Görev çubuğu ayarları · Konum, monitör ve arka plan opaklığı",
    g38: "Bildirimler, tam ekran istisnaları ve sessiz saatler",
    g03: "Windows görev çubuğunda donanım değerleri",
    g06: "CPU radyal widget’ı",
    g07: "GPU radyal widget’ı",
    g11: "Game 1 · Oturum istatistikleri",
    g12: "Game 2 · FPS grafiği ve kare süresi",
    g32: "İnternet hız testi",
    g33: "Lively Wallpaper entegrasyonu",
    g13: "Tema ve renk editörü",
    g14: "İzleme öğeleri ayarları",
    g17: "İzleme geçmişi ve performans grafiği",
    g18: "Uzaktan web gösterge paneli",
    g19: "Prime HW Monitor — aranabilir ayrıntılı sensör kataloğu",
    g20: "Sistem özeti ve en çok kaynak kullanan işlemler widget’ı",
    g25: "Ağ ve Ping · Yükleme ve indirme grafikleri",
    g21: "Minimal saat widget’ı",
    g22: "Aylık takvim widget’ı",
    g24: "Dijital saat widget’ı",
    g29: "Benchmark Oturumları — yönlendirmeli ölçüm, geçmiş, karşılaştırma ve dışa aktarma",
    g30: "Çalışma Alanı Profilleri — kısayollar, seçili yüzeyler, davranış ve çoklu monitör yerleşimi",
    g31: "Sistem ayarları — RTSS, Benchmark Oturumları, Prime HW Monitor ve erişilebilir ölçeklendirme",
  },
  startEyebrow: "Dakikalar içinde hazır",
  startTitle: "Gereksinimler ve hızlı başlangıç",
  requirementsTitle: "Gereksinimler",
  requirements: [
    "Windows 10 sürüm 1809 veya üzeri ya da Windows 11 (64 bit)",
    "Bağımsız sürümler için ayrı .NET kurulumu gerekmez",
    "RTSS isteğe bağlı — yalnızca FPS metrikleri için gerekir",
    "Başlangıçta yönetici onayı",
  ],
  requirementsNote:
    "Temel donanım izleme, widget’lar, geçmiş, görev çubuğu ölçümleri ve ağ araçları RTSS olmadan çalışır.",
  quickStartTitle: "Hızlı başlangıç",
  quickStart: [
    { title: "İndir", body: "GitHub Releases üzerinden kurulum dosyasını veya taşınabilir ZIP paketini seçin." },
    { title: "Kurun veya ZIP’ten çalıştırın", body: "Kurulumu çalıştırın veya ZIP dosyasının tamamını yazma izniniz olan bir klasöre çıkarıp PrimeMonitor.exe dosyasını açın." },
    { title: "İzlenecek öğeleri seçin", body: "Panele veya sistem tepsisi simgesine sağ tıklayın. Ayarlar → İzleme Öğeleri bölümünden panel, görev çubuğu ve web ekranı için ayrı ölçümler seçin." },
    { title: "İsteğe bağlı: RTSS bağla", body: "FPS ve kare süresi metrikleri için RTSS kurun." },
  ],
  latestRelease: "Son sürüm",
  userGuide: "Kullanıcı kılavuzu (İngilizce)",
  releaseNotes: "Sürüm notları",
  securityEyebrow: "Yerel öncelikli ve açık",
  securityTitle: "Ne açığa çıkacağını siz kontrol edersiniz",
  securityBody: "İzleme bilgisayarınızda çalışır. Telefondan erişmek için parola belirleyin ve güvendiğiniz özel bir ağ kullanın. HTTP trafiği şifrelenmez.",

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
      q: "Sağ tık menüsünden neler yapabilirim?",
      a: "Ana panele veya sistem tepsisi simgesine sağ tıklayıp İzleme Öğeleri, Çalışma Alanları ya da Ayarlar’ı açın. Oyun sonuçlarını karşılaştırmak için Daha Fazla → Benchmark Oturumları’nı seçin. Görev çubuğu paneline sağ tıklayarak arka planı açıp kapatabilir, opaklığı ve öğe renklerini ayarlayabilirsiniz.",
    },
    {
      q: "Oyun sırasında kritik uyarıları nasıl açık tutarım?",
      a: "Ayarlar → Bildirimler bölümünde donanım uyarılarını açın ve tam ekranda kritik uyarılara izin verin. Diğer bildirimleri sessize alabilir veya sessiz saatleri ayrıca belirleyebilirsiniz.",
    },
    { q: "Ayarlarımı başka bir bilgisayara taşıyabilir miyim?", a: "Ayarlar → Sistem bölümünden .pmsettings yedeği alın ve diğer bilgisayarda içe aktarın. Özel temaları ve geçmişi ayrıca saklayın. Hedef bilgisayarın web parolası korunur." },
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
      a: "Web ekranı ayarlarında parola belirleyin, tüm ağ arayüzlerinde dinlemeyi etkinleştirin ve değişiklikleri uygulayın. Gösterilen adresi telefonunuzda açın. Bağlantı şifrelenmediği için bu özelliği yalnızca güvendiğiniz özel ağlarda kullanın.",
    },
  ],
  ctaTitle: "Deneyimin arkasındaki makineyi görün.",
  ctaBody: "PrimeMonitor’u indirin, ihtiyacınız olan görünümleri seçin ve izleme ekranınızı kendinize göre ayarlayın.",
  ctaDownload: "Son sürümü indir",
  close: "Kapat",
};


const byLang: Record<Lang, PrimeMonitorCopy> = { en, tr };

export function getPrimeMonitorCopy(lang: Lang): PrimeMonitorCopy {
  return byLang[lang] ?? en;
}

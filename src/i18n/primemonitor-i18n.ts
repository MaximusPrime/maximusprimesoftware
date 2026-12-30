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
      body: "Choose a vertical or horizontal panel. Set label and value colors separately for each taskbar metric and choose which display shows it.",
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
  updateTitle: "What’s new in 2.2.2",
  updates: [
    "Adaptive brightness samples the visible taskbar background on dark Windows themes with separate thresholds to prevent flicker and pauses when hidden or fullscreen.",
    "Taskbar panel background toggles cleanly from the menu or Settings, activates automatically on light or bright taskbars, and supports 0% opacity with crisp opaque text.",
    "In-app Update and restart downloads the matching release, verifies size and SHA-256 digest before installing, and supports optional daily update checks in About.",
  ],
  galleryCaptions: {
    g34: "Main panel and tray menu",
    g35: "More · Benchmark Sessions and system tools",
    g36: "Taskbar menu · Light Theme Mode and Item colors",
    g37: "Taskbar layout, display and colors",
    g38: "Notifications, fullscreen exceptions and quiet hours",
    g01: "Main hardware panel",
    g03: "Transparent taskbar metrics",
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
      a: "Right-click the main panel or tray icon to open Monitor Items, Workspaces or Settings. Choose More → Benchmark Sessions to compare runs. Right-click the taskbar overlay for Light Theme Mode and Item colors.",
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
      body: "Dikey veya yatay paneli seçin. Görev çubuğundaki her öğenin başlığını ve değerini ayrı renklendirin, paneli istediğiniz monitöre yerleştirin.",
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
  filterWidgets: "Widget’lar",
  filterSettings: "Ayarlar",
  filterWeb: "Web ve araçlar",
  filterMenus: "Menüler",
  updateTitle: "2.2.2 ile gelen yenilikler",
  updates: [
    "Uyarlanabilir parlaklık, koyu Windows temalarında görev çubuğunun arka planını ayrı bir iş parçacığında örnekler; titremeyi önler ve tam ekranda otomatik duraklar.",
    "Görev çubuğu paneli arka planı menüden veya Ayarlardan açılıp kapatılabilir; açık temalarda otomatik etkinleşir ve %0 opaklıkta bile net metin sunar.",
    "Uygulama içi Güncelle ve yeniden başlat özelliği eşleşen paketi indirir, kurulumdan önce boyut ve SHA-256 doğrulaması yapar; Hakkında bölümünde isteğe bağlı günlük kontrol sunar.",
  ],
  galleryCaptions: {
    g34: "Ana panel ve sistem tepsisi menüsü",
    g35: "Daha Fazla · Benchmark oturumları ve sistem araçları",
    g36: "Görev çubuğu menüsü · Açık tema ve öğe renkleri",
    g37: "Görev çubuğu düzeni, ekran seçimi ve renkler",
    g38: "Bildirimler, tam ekran istisnaları ve sessiz saatler",
    g01: "Ana donanım paneli",
    g03: "Şeffaf görev çubuğu metrikleri",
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
      a: "Ana panele veya sistem tepsisi simgesine sağ tıklayıp İzleme Öğeleri, Çalışma Alanları ya da Ayarlar’ı açın. Oyun sonuçlarını karşılaştırmak için Daha Fazla → Benchmark Oturumları’nı seçin. Görev çubuğundaki ölçümlere sağ tıklayarak açık temayı ve öğe renklerini ayarlayabilirsiniz.",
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
  heroLine1: "硬件状态一目了然。",
  heroLine2: "每帧表现清晰可见。",
  heroBody: "在任务栏查看温度，在游戏中跟踪帧时间，结束后对比多次测试结果。使用快捷键即可切换桌面布局。",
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
      title: "受密码保护的网页面板",
      body: "在局域网将选定指标流式传输到手机、平板与浏览器，支持密码保护、限流、CSP 头与恒定时间密码比较。",
    },
  ],
  featuresEyebrow: "一个应用，多种界面",
  featuresTitle: "围绕你的监控方式构建",
  featuresBody: "从始终可见的任务栏条带到深度历史分析，每个界面共享同一高效的硬件生产者与视觉系统。",
  surfaces: [
    {
      title: "主面板与任务栏",
      body: "选择横向或纵向面板，指定显示器，并为任务栏中每个指标的标签和数值单独配色。",
    },
    {
      title: "桌面与游戏小组件",
      body: "九款小组件包括系统活动、网络与延迟、CPU 和 GPU 仪表、两款时钟、日历以及两款游戏浮窗。",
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
      body: "对比过去 1 小时、24 小时或 7 天的温度、负载、功耗、频率和帧率数据，并导出 CSV。",
    },
    {
      title: "网络工具与 Web 界面",
      body: "分别查看每日上传和下载量。计数器在本地午夜归零，也可从流量历史菜单手动重置，全天记录仍会保留。",
    },
    {
      title: "可审计的数据来源",
      body: "多语言数据来源页说明每个指标的来源、单位、聚合、校验、新鲜度与 RTSS 行为。",
    },
    {
      title: "Prime HW Monitor",
      body: "搜索传感器，在同一图表中对比两个相同单位的读数，或将读数固定到面板。支持 CSV 记录。",
    },
  ],
  hudEyebrow: "游戏小组件",
  previewNote: "截图来自当前开发版本，已发布版本的菜单可能略有不同。",
  hudTitle: "两种游戏性能视图",
  hudBody: "使用 Game 1 对比本次游戏的各项统计，或用 Game 2 同时查看硬件负载和 FPS 变化。截图使用示例数据。",
  hud1Caption: "Game 1 · 会话统计",
  hud2Caption: "Game 2 · FPS 曲线与帧时间",
  hudPoints: [
    { title: "Game 1", body: "对比当前 FPS、平均值、最低值、最高值、1% Low 和 0.1% Low。" },
    { title: "Game 2", body: "四行显示 CPU、GPU、内存和显存，底部曲线记录最近 60 次 FPS 采样。" },
    { title: "按需启动 RTSS", body: "需要 FPS 数据时会启动 RTSS。退出游戏后，实时帧率和帧时间会清空。" },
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
  galleryBody: "选择分类并点击截图放大。传感器读数、网速和基准测试结果包含示例数据。",
  filterAll: "全部",
  filterPanels: "面板",
  filterWidgets: "小组件",
  filterSettings: "设置",
  filterWeb: "Web 与工具",
  filterMenus: "菜单",
  updateTitle: "2.2.2 版本更新",
  updates: [
    "自适应亮度在深色 Windows 主题下于后台线程采样任务栏背景，采用独立阈值防止闪烁，并在隐藏或全屏时自动暂停。",
    "任务栏面板背景可在菜单或设置中切换，在浅色或明亮任务栏上自动启用，并支持 0% 不透明度与清晰文字。",
    "应用内“更新并重启”会下载匹配的安装包，安装前校验文件大小与 SHA-256，并在“关于”页面支持可选每日检查。",
  ],
  galleryCaptions: {
    g34: "主面板和系统托盘菜单",
    g35: "更多 · 基准测试和系统工具",
    g36: "任务栏菜单 · 浅色模式和指标颜色",
    g37: "任务栏布局、显示器和颜色",
    g38: "通知、全屏例外和静默时段",
    g01: "主硬件面板",
    g03: "透明任务栏指标",
    g06: "CPU 环形小组件",
    g07: "GPU 环形小组件",
    g11: "Game 1 · 会话统计",
    g12: "Game 2 · FPS 曲线与帧时间",
    g32: "网络测速",
    g33: "Lively Wallpaper 集成",
    g13: "主题与颜色编辑器",
    g14: "监控项目设置",
    g17: "监控历史与性能图表",
    g18: "远程 Web 仪表盘",
    g19: "Prime HW Monitor — 可搜索的详细传感器目录",
    g20: "系统摘要与高资源占用进程小组件",
    g25: "网络与延迟 · 上传和下载曲线",
    g21: "极简时钟小组件",
    g22: "月历小组件",
    g24: "数字时钟小组件",
    g29: "基准测试会话——引导式测量、历史、对比与导出",
    g30: "工作区配置——快捷键、所选界面、行为与多显示器布局编辑",
    g31: "系统设置——RTSS、基准测试会话、Prime HW Monitor 与无障碍缩放",
  },
  startEyebrow: "几分钟即可就绪",
  startTitle: "系统要求与快速开始",
  requirementsTitle: "系统要求",
  requirements: [
    "Windows 10 1809 或更高版本，或 Windows 11（64 位）",
    "自包含版本无需单独安装 .NET",
    "RTSS 可选——仅 FPS 指标需要",
    "启动时需授予管理员权限",
  ],
  requirementsNote: "核心硬件监控、小组件、历史、任务栏指标与网络工具无需 RTSS 即可工作。",
  quickStartTitle: "快速开始",
  quickStart: [
    { title: "下载", body: "从 GitHub Releases 选择安装程序或便携版 ZIP。" },
    { title: "安装或解压运行", body: "运行安装程序，或将 ZIP 完整解压到可写文件夹，再运行 PrimeMonitor.exe。" },
    { title: "选择界面", body: "右键点击面板或托盘图标，在设置 → 监控项目中分别选择面板、任务栏和网页的指标。" },
    { title: "可选：连接 RTSS", body: "需要 FPS 与帧时间指标时安装 RTSS。" },
  ],
  latestRelease: "最新版本",
  userGuide: "用户指南（英文）",
  releaseNotes: "发布说明",
  securityEyebrow: "本地优先且开放",
  securityTitle: "由你控制暴露内容",
  securityBody: "监控在本机运行。如需用手机访问，请设置密码并使用可信的专用网络。HTTP 流量未经加密。",

  securityTags: ["密码保护的远程访问", "限流与 CSP", "可审计源码", "本地硬件监控"],
  faqEyebrow: "常见问题",
  faqTitle: "FAQ",
  faq: [
    {
      q: "右键菜单有哪些快捷操作？",
      a: "右键点击主面板或托盘图标即可打开监控项目、工作区或设置。在更多 → 基准测试会话中对比测试结果。右键点击任务栏上的读数可调整浅色模式和指标颜色。",
    },
    {
      q: "如何在游戏中保留关键警报？",
      a: "在设置 → 通知中启用硬件警报，并允许全屏时显示关键警报。还可单独关闭普通通知或设置静默时段。",
    },
    { q: "可以迁移设置吗？", a: "在设置 → 系统中导出 .pmsettings 文件，再在另一台电脑上导入。请单独保存自定义主题和历史记录。目标设备的网页密码保持不变。" },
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

import type { Lang } from "./config";
import type { Project, SpecRow } from "../data/projects";
import { projects } from "../data/projects";

type ProjectCopy = {
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
  features?: string[];
  capabilities?: { title: string; description: string }[];
  highlights?: string[];
  techTable?: SpecRow[];
  requirements?: string[];
  distribution?: string[];
  controls?: SpecRow[];
};

const copy: Record<string, Record<Exclude<Lang, "en">, ProjectCopy>> = {
  primemonitor: {
    tr: {
      category: "Sistem",
      tagline: "Windows için yüksek performanslı donanım izleme ve profesyonel FPS analitiği.",
      description:
        "Cam efektli masaüstü panelleri, sıfır enjeksiyonlu oyun içi FPS HUD'ları, güvenli uzak web arayüzü, yerleşik internet hız testi ve tema editörü ile zenginleştirilmiş donanım izleme aracı.",
      longDescription:
        "PrimeMonitor, Windows 10/11 için geliştirilmiş, yüksek performanslı ve güç tüketimi duyarlı bir donanım izleme aracıdır. LibreHardwareMonitorLib ile Ring-0 düzeyinde kernel sensör erişimi, oyun süreçlerine müdahale etmeyen RTSS Shared Memory V2 FPS analitiği, talep odaklı çoklu tüketici mimarisi ve gömülü, güvenliği artırılmış HTTP/WebSocket sunucusu sunar. Bellek stutters'larını engelleyen ArrayPool ve GPU'ların D3 uyku moduna geçmesini sağlayan dinamik sürücü yönetimi gibi gelişmiş bellek ve güç optimizasyonlarına sahiptir.",
      features: [
        "Gerçek zamanlı CPU, GPU, RAM, depolama, ağ, pil ve FPS izleme",
        "RTSS Shared Memory V2 ile profesyonel FPS analitiği (FPS, kare süresi, %1 / %0.1 low)",
        "Oyun katmanları: Game One, Two, Three + şeffaf Zümrüt / Camgöbeği / Kehribar HUD'lar",
        "7 radyal widget + sparklines içeren FPS ve gösterge paneli widget'ları",
        "Çoklu monitör desteğine ve tıklama geçişine sahip görev çubuğu ölçümleri",
        "Yerleşik internet hız testi (MB/s ve Mbps)",
        "WebSocket canlı akışına ve parola korumasına sahip uzaktan web paneli",
        "Hareketli masaüstü paneli için Lively Wallpaper entegrasyonu",
        "18 hazır temaya sahip görsel tema editörü",
        "Otomatik zirve öğrenimli akıllı donanım kalibrasyonu",
        "CSV dışa aktarımlı donanım geçmişi eğilimleri (1s / 24s / 7g)",
        "Sistem araçları: uyku engelleyici, kapatma zamanlayıcısı, Explorer başlatıcı, gereksiz dosya temizleyici",
        "Pilde güç duyarlı uyarlanabilir yoklama",
        "Güvenliği artırılmış web sunucusu: Slowloris koruması, brute-force kilitleme, CSP başlıkları",
      ],
      capabilities: [
        {
          title: "Düşük Seviye Sensör Erişimi",
          description:
            "Ham fiziksel okumalar için LibreHardwareMonitorLib aracılığıyla MSR'leri, PCIe yapılandırmasını ve Super I/O denetleyicilerini sorgular.",
        },
        {
          title: "Talep Odaklı Mimari",
          description:
            "Paneller, widget'lar, görev çubuğu ve web istemcileri yalnızca ihtiyaç duydukları metrikleri talep eder; kapalı yüzeyler donanım yoklamasını serbest bırakır.",
        },
        {
          title: "Sıfır Enjeksiyonlu FPS",
          description:
            "PrimeMonitor kodunu oyunlara enjekte etmeden RTSS paylaşılan belleğini okur; kurulu olduğunda RTSS'yi otomatik algılar.",
        },
        {
          title: "Bellek Dostu Hat",
          description:
            "GC bellek sıçramalarını ve UI takılmalarını önlemek için sıcak kod yollarında ArrayPool<byte> ve önbelleğe alınmış arabellekler kullanır.",
        },
      ],
      highlights: [
        "Sürüm 2.0.0 Kararlı",
        "Maximus Prime Software tarafından yayınlandı",
        "GPL v3 lisansı",
        "Kutudan çıktığı haliyle 8 dil desteği",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: ".NET 8.0 (C# / WinForms)" },
        { label: "Çizim Motoru", value: "GDI+ özel vektör katmanları, HSL renk ölçekleme" },
        { label: "Sensör Erişimi", value: "LibreHardwareMonitorLib (Ring-0)" },
        { label: "FPS İzleme", value: "RTSS Shared Memory V2 (Sıfır enjeksiyon)" },
        { label: "Uzak Sunucu", value: "Gömülü HTTP & WebSocket" },
        { label: "Web Arayüzü", value: "HTML5 / CSS3 / Vanilla JS" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Ayrı bir runtime gerekmez (bağımsız .NET 8)",
        "Kernel sensör sürücüsü için yönetici yetkisi",
        "FPS izleme için RTSS önerilir (otomatik algılanır)",
      ],
      distribution: [
        "Taşınabilir ZIP — ayıklayın ve PrimeMonitor.exe çalıştırın",
        "İsteğe bağlı Windows kurulum sihirbazı",
        "Yerel ağ üzerinden uzak kontrol paneli (http://PC-IP:port)",
      ],
    },
    zh: {
      category: "系统",
      tagline: "面向 Windows 的高性能硬件监控与专业 FPS 分析。",
      description:
        "玻璃拟态桌面监控，配备零注入游戏 FPS HUD、安全远程 Web 面板、内置测速工具与可视化主题编辑器。",
      longDescription:
        "PrimeMonitor 是一款专为 Windows 10/11 设计的高性能、功耗感知型硬件监控工具。通过 LibreHardwareMonitorLib 实现 Ring-0 级内核传感器访问，集成不注入游戏进程的 RTSS Shared Memory V2 FPS 分析，采用按需驱动的多消费者架构以及加固的嵌入式 HTTP/WebSocket 服务器。具备创新的内存优化（ArrayPool）以消除垃圾回收卡顿，以及动态驱动管理以允许 GPU 进入低功耗 D3 睡眠状态。",
      features: [
        "实时 CPU、GPU、RAM、存储、网络、电池和 FPS 监控",
        "通过 RTSS Shared Memory V2 进行专业 FPS 分析（FPS、帧时间、1% / 0.1% lows）",
        "游戏覆盖层：Game One、Two、Three + 透明翡翠/青色/琥珀色 HUD",
        "7 个径向组件 + 带有走势图的仪表板和 FPS 组件",
        "支持多显示器放置和点击穿透的任务栏指标",
        "内置网络测速工具（MB/s 和 Mbps）",
        "带有 WebSocket 实时流和密码保护的远程 Web 仪表板",
        "支持 Lively Wallpaper 动态桌面仪表板",
        "具有 18 种内置高级主题的可视化主题编辑器",
        "具有自动峰值学习功能的智能硬件校准",
        "带 CSV 导出的硬件历史趋势（1小时 / 24小时 / 7天）",
        "系统工具：睡眠阻止器、关机定时器、Explorer 重启器、垃圾清理器",
        "使用电池时的功耗感知自适应轮询",
        "加固的 Web 服务器：Slowloris 防护、IP 暴力破解锁定、CSP 标头",
      ],
      capabilities: [
        {
          title: "底层传感器访问",
          description:
            "通过 LibreHardwareMonitorLib 查询 MSR、PCIe 配置和 Super I/O 控制器以获取原始物理读数。",
        },
        {
          title: "按需驱动架构",
          description:
            "面板、组件、任务栏和 Web 客户端仅声明它们所需的指标——关闭的表面会释放硬件轮询。",
        },
        {
          title: "零注入 FPS",
          description:
            "在不将 PrimeMonitor 代码注入游戏的情况下读取 RTSS 共享内存；并在安装时自动检测和启动 RTSS。",
        },
      ],
      highlights: [
        "版本 2.0.0 稳定版",
        "由 Maximus Prime Software 发行",
        "GPL v3 开源许可",
        "开箱即用支持 8 种语言",
      ],
      techTable: [
        { label: "应用核心", value: ".NET 8.0 (C# / WinForms)" },
        { label: "绘图引擎", value: "GDI+ 自定义矢量覆盖，HSL 颜色缩放" },
        { label: "传感器访问", value: "LibreHardwareMonitorLib (Ring-0)" },
        { label: "FPS 监控", value: "RTSS Shared Memory V2（零注入）" },
        { label: "远程服务器", value: "嵌入式 HTTP & WebSocket" },
        { label: "Web 界面", value: "HTML5 / CSS3 / Vanilla JS" },
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "无需单独运行库（独立 .NET 8）",
        "内核传感器驱动程序需要管理员权限",
        "建议安装 RTSS 用于 FPS 监控（自动检测）",
      ],
      distribution: [
        "便携式 ZIP — 解压并运行 PrimeMonitor.exe",
        "可选的 Windows 安装向导",
        "通过局域网的远程仪表板 (http://PC-IP:port)",
      ],
    },
  },
  clipboardprime: {
    tr: {
      category: "Verimlilik",
      tagline: "Windows için yüksek performanslı, güvenli ve klavye odaklı pano yöneticisi.",
      description:
        "Yerel depolamalı, korumalı pano yöneticisi ve not çalışma alanı. Kalıcı pano geçmişini, akıllı kategorizasyonu, şifreli veri güvenliğini ve yerel Windows yapıştırma otomasyonunu bir araya getirir.",
      longDescription:
        "ClipBoardPrime, Windows iş akışları için özel olarak tasarlanmış, profesyonel düzeyde bir pano yöneticisi ve not çalışma alanıdır. Kopyalanan metinleri, zengin HTML içeriklerini, URL'leri, e-posta adreslerini, kod bloklarını ve görselleri yerel bir veritabanında güvenle saklar. Klavye kısayolları, Space tuşuyla hızlı önizleme ve yerel Win32 SendInput API entegrasyonu sayesinde arayüzler arası geçiş yapmadan verilerinizi doğrudan hedef uygulamaya yapıştırabilirsiniz. Tüm veriler donanım destekli işletim sistemi kimlik doğrulaması (safeStorage) ile AES-256-GCM algoritması kullanılarak yerel olarak şifrelenir ve korunur.",
      features: [
        "Metin, zengin HTML, URL'ler, e-postalar, kod parçacıkları ve görselleri izler",
        "Akıllı kopya algılama: yığın şişmesini önlemek için yinelenen öğeleri en üste taşır",
        "Win32 SendInput API'sini kullanarak aktif pencereye yerel yapıştırma otomasyonu",
        "Özel renk kodlu kategorilere ve ikon atamalarına sahip entegre not çalışma alanı",
        "Tam uzunluktaki metinleri ve görselleri seçmek, kopyalamak veya düzenlemek için Space tuşuyla hızlı önizleme",
        "Güvenlik öncelikli mimari: Electron sandboksu, katı bağlam izolasyonu (context isolation) ve izin verilmiş IPC preload sınırları",
        "Hassas veri maskeleme: ödeme kartlarını, API anahtarlarını, JWT'leri ve TC Kimlik Numaralarını otomatik olarak algılar ve maskeler",
        "Electron safeStorage API'si aracılığıyla AES-256-GCM kullanan işletim sistemi düzeyinde yerel veritabanı şifrelemesi",
        "scrypt anahtar türetme ve AES-256-GCM kullanan şifre korumalı yedekler (.cpbackup)",
        "Aktif monitörün içinde konumunu güvenli bir şekilde hatırlayan ve geri yükleyen duyarlı, cam efektli arayüz",
        "Özelleştirilebilir global kısayol (varsayılan Ctrl+Shift+V) ve derin klavye navigasyon desteği",
        "54 adet birim ve E2E otomasyon testiyle doğrulanmış, kalite garantili kod tabanı",
      ],
      capabilities: [
        {
          title: "Yerel Win32 Entegrasyonu",
          description:
            "Hedef pencerelere doğrudan yapıştırmayı otomatikleştirmek için koffi aracılığıyla Win32 SendInput API'sini kullanır ve kilitli değiştirici tuşları güvenle yönetir.",
        },
        {
          title: "İşletim Sistemi Seviyesinde Şifreleme",
          description:
            "Yerel pano verilerini AES-256-GCM ile korur ve şifreleme anahtarlarını Electron safeStorage (Windows DPAPI) aracılığıyla işletim sistemi kimlik bilgileriyle sarar.",
        },
        {
          title: "Akıllı Not Çalışma Alanı",
          description:
            "Pano öğelerini kalıcı notlara dönüştürün; bunları tek bir birleşik görünümde yeniden sıralanabilir kategoriler, renkler ve arama ile düzenleyin.",
        },
        {
          title: "Hassas Veri Maskeleme",
          description:
            "Yerleşik ayrıştırıcılar özel anahtarları, kart numaralarını ve tokenları tanımlayarak omuz dikizlemeyi (shoulder-surfing) önlemek için geçmiş listelerinde otomatik olarak maskeler.",
        },
      ],
      highlights: [
        "Sürüm 1.0.1 Kararlı",
        "GPL-3.0 Lisansı",
        "Sıfır Telemetri ve Bulut Bağımlılığı",
        "Sandboks Masaüstü Çalışma Zamanı",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: "Electron Masaüstü Kabuğu" },
        { label: "Veritabanı Motoru", value: "Parametrelendirilmiş sorgularla better-sqlite3 üzerinden SQLite" },
        { label: "Yerel Köprü", value: "koffi (Win32 SendInput API için FFI bağlamaları)" },
        { label: "Kriptografi", value: "AES-256-GCM, safeStorage API (DPAPI), scrypt KDF" },
        { label: "Arayüz Tasarımı", value: "Vanilla HTML5 / CSS3 / ES6, duyarlı CSS değişkenleri" },
        { label: "Kalite Güvencesi", value: "54 regresyon testi, Electron E2E test çalıştırıcısı" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Standart kullanıcı hesabı (Yönetici yetkisi gerektirmez)",
        "Yerel geçmiş günlükleri ve görsel varlıklar için disk alanı",
      ],
      distribution: [
        "Windows Kurulum Sihirbazı (.exe)",
        "Taşınabilir Sürüm (veritabanını ve görselleri yerel /data klasöründe saklar)",
        "GitHub sürümleri entegrasyonu ile otomatik güncellemeler",
      ],
      controls: [
        { label: "Global Pencere", value: "Ctrl + Shift + V (Özelleştirilebilir)" },
        { label: "Görünüm Değiştir", value: "Ctrl + 1 (Pano) / Ctrl + 2 (Notlar) / Ctrl+Shift+M (Geçiş)" },
        { label: "Hızlı Arama", value: "Ctrl + F" },
        { label: "Navigasyon", value: "Yukarı / Aşağı / Home / End" },
        { label: "Hızlı Önizleme", value: "Space" },
        { label: "Eylemler", value: "C (Kopyala) / P (Sabitle) / F (Favori) / Delete (Sil) / N (Nota Kaydet)" },
        { label: "Metin Yapıştır", value: "Enter / Çift Tıklama" },
      ],
    },
    zh: {
      category: "效率",
      tagline: "面向 Windows 的高性能、安全且键盘驱动的剪贴板管理器。",
      description:
        "本地优先、沙盒安全的剪贴板管理器与个人笔记空间。集成了历史持久化、智能分类、加密数据安全保护以及原生 Windows 粘贴自动化。",
      longDescription:
        "ClipBoardPrime 是一款专为 Windows 工作流设计的专业级剪贴板管理器和笔记工作区。它在本地安全数据库中默默监控并记录文本、富 HTML、URL、邮箱地址、代码片段和图像。借助悬停聚焦卡片、丰富的键盘快捷键、空格键快速预览以及原生 Win32 SendInput 粘贴自动化，您无需切换窗口即可立即捕获和粘贴内容。所有数据均经过沙盒隔离与上下文保护，并使用硬件支持的操作系统凭据（safeStorage DPAPI）在本地进行 AES-256-GCM 加密。",
      features: [
        "监控文本、富 HTML、URL、邮箱地址、代码片段和图像",
        "智能重复检测：将常用项目移至顶部以防止堆内存膨胀",
        "使用 Win32 SendInput API 自动安全粘贴到前台活动窗口",
        "集成的个人笔记空间，支持自定义颜色分类和图标分配",
        "使用空格键快速预览以选择、复制或编辑全文文本和图像条目",
        "安全优先架构：Electron 沙盒、严格的上下文隔离以及白名单 IPC 预加载边界",
        "敏感数据防护：自动检测并遮蔽信用卡号、API 密钥、JWT 和土耳其身份证号",
        "使用 Electron safeStorage API 通过 AES-256-GCM 算法进行操作系统级本地数据库加密",
        "使用 scrypt 密钥派生和 AES-256-GCM 的受密码保护加密备份 (.cpbackup)",
        "自适应、响应式的玻璃拟态界面，可安全地在活动显示器内恢复其位置与大小",
        "自定义全局快捷键（默认 Ctrl+Shift+V）与深度键盘驱动导航支持",
        "通过 54 个单元和端到端自动测试套件验证的、质量保证的代码库",
      ],
      capabilities: [
        {
          title: "原生 Win32 集成",
          description:
            "通过 koffi 调用 Win32 SendInput API 自动直接粘贴到目标窗口，并优雅地释放卡住的修饰键。",
        },
        {
          title: "系统级加密外壳",
          description:
            "使用 AES-256-GCM 算法保护本地剪贴板 data，并使用 Windows DPAPI 通过 Electron safeStorage 加密包装密钥。",
        },
        {
          title: "智能笔记工作区",
          description:
            "将剪贴板历史快速转换为永久笔记，并在单个视图中使用可重排的分类、自定义色彩和全文搜索进行管理。",
        },
        {
          title: "敏感数据遮蔽",
          description:
            "内置的分词器识别私钥、卡号和访问令牌，并在历史列表中自动遮蔽它们，以防止旁观窥视。",
        },
      ],
      highlights: [
        "版本 1.0.1 稳定版",
        "GPL-3.0 开源许可",
        "零遥测与云端依赖",
        "沙盒桌面运行环境",
      ],
      techTable: [
        { label: "应用核心", value: "Electron 桌面外壳" },
        { label: "存储引擎", value: "基于 better-sqlite3 的 SQLite（参数化预处理查询）" },
        { label: "原生网桥", value: "koffi（用于 Win32 SendInput API 的 FFI 绑定）" },
        { label: "密码学", value: "AES-256-GCM、safeStorage API (DPAPI)、scrypt KDF" },
        { label: "界面布局", value: "原生 HTML5 / CSS3 / ES6，响应式 CSS 变量" },
        { label: "质量保证", value: "54 个回归测试，Electron E2E 测试运行器" },
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "标准用户账户（无需管理员权限）",
        "用于存储历史日志和图像资源的本地磁盘空间",
      ],
      distribution: [
        "Windows 安装向导 (.exe)",
        "便携版（在本地 /data 文件夹中存储数据库和图像）",
        "通过 GitHub Releases 集成的自动更新",
      ],
      controls: [
        { label: "全局切换", value: "Ctrl + Shift + V（可自定义）" },
        { label: "视图切换", value: "Ctrl + 1（剪贴板）/ Ctrl + 2（笔记）/ Ctrl+Shift+M（切换）" },
        { label: "快速搜索", value: "Ctrl + F" },
        { label: "列表导航", value: "Up / Down / Home / End" },
        { label: "快速预览", value: "空格键 (Space)" },
        { label: "快捷操作", value: "C (复制) / P (固定) / F (收藏) / Delete (删除) / N (保存为笔记)" },
        { label: "粘贴文本", value: "Enter / 双击" },
      ],
    },
  },
  primetranslate: {
    tr: {
      category: "Verimlilik",
      tagline: "Yüksek performanslı masaüstü çeviri, hassas ekran OCR ve QR kod çözme.",
      description:
        "React ve Rust (Tauri) tabanlı hafif çeviri yardımcısı. Global kısayollar, gerçek zamanlı pano izleme, yerel Windows Media OCR ve gelişmiş OpenAI / Gemini API desteği.",
      longDescription:
        "PrimeTranslate, hibrit Rust/Tauri mimarisi ve şık React arayüzü ile güçlendirilmiş, yüksek performanslı ve hafif bir masaüstü çeviri ve ekran araç setidir. Çeviri, ekran üzerinden OCR (metin okuma) ve QR kod tarama özelliklerini masaüstünüzde yer kaplamayan tek bir çalışma alanında birleştirir. Sistem tepsisinde arka planda çalışarak özelleştirilebilir kısayollarla anında çağrılabilir. Ücretsiz ve kayıt gerektirmeyen çeviri servislerinin yanı sıra, bağlama duyarlı profesyonel çeviriler için OpenAI ve Google Gemini API anahtarlarınızı da doğrudan destekler.",
      features: [
        "Özelleştirilebilir global kısayollarla anında çağrılan çeviri paneli",
        "Gerçek zamanlı pano izleme: kopyalanan metinleri otomatik olarak çeviriye yönlendirir",
        "Yüksek hassasiyetli ekran OCR: herhangi bir ekran bölgesindeki metni saniyeler içinde çıkarır",
        "Yerel Windows Media OCR ve WebAssembly tabanlı yerel yedek motorları destekler",
        "Yerleşik akıllı QR kod tarayıcı: ekrandaki QR kodlarını tarar, çözer ve kopyalar",
        "Yapay zeka tabanlı çeviriler: özelleştirilebilir model adları ve promptlar ile OpenAI ve Gemini entegrasyonu",
        "Kayıt gerektirmeyen ücretsiz motorlar: Google, Bing, Yandex ve DeepL Free desteği",
        "Yerel veritabanında saklanan kalıcı çeviri günlükleri ve anlık geçmiş araması",
        "Hafif masaüstü mimarisi: Rust ve Tauri sayesinde son derece düşük RAM kullanımı ve anında açılış",
        "Odak kaybında otomatik gizleme: panel dışına tıklandığında ekranı otomatik kapatma seçeneği",
      ],
      capabilities: [
        {
          title: "Tauri ve Rust Çalışma Zamanı",
          description:
            "İşletim sistemi düzeyinde kısayollar ve hızlı ekran görüntüsü yakalama için Rust arka ucunu kullanırken, arayüzü hafif bir React webview'e bırakır.",
        },
        {
          title: "Hibrit OCR Motoru",
          description:
            "Çok dilli metin çıkarmayı sorunsuz yönetmek için Windows Media OCR API'leri ile WebAssembly tabanlı görüntü işlemeyi birleştirir.",
        },
        {
          title: "Yapay Zeka API Yönetimi",
          description:
            "Bağlama duyarlı çeviriler için OpenAI uyumlu ve Gemini uç noktalarını, özel sıcaklık (temperature) ayarlarını ve promptları destekler.",
        },
        {
          title: "Sistem Tepsisi Odaklı Akış",
          description:
            "Sistem tepsisinde sessizce çalışır ve sadece çağrıldığında ortaya çıkan odak kaybında kapanma akışıyla güç kullanıcılarının verimliliğini artırır.",
        },
      ],
      highlights: [
        "Sürüm 3.1.0 Kararlı",
        "React + Rust (Tauri) Çekirdeği",
        "Çift OCR (Yerel ve WASM)",
        "OpenAI ve Gemini Entegrasyonları",
      ],
      techTable: [
        { label: "Ana Çalışma Zamanı", value: "Tauri (Rust / HTML5 Webview)" },
        { label: "Arayüz Kütüphanesi", value: "React with NextUI & Tailwind CSS" },
        { label: "Durum Yönetimi", value: "Jotai atom tabanlı durum modeli" },
        { label: "OCR Teknolojisi", value: "Windows.Media.Ocr API & WebAssembly fallback" },
        { label: "Kalıcılık", value: "Tauri Store plugin for localized settings and history logs" },
        { label: "Çeviri Motorları", value: "Google, Bing, Yandex, DeepL, OpenAI (GPT-4), Gemini" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Standart kullanıcı yetkileri (Yönetici izni gerektirmez)",
        "Çevrimdışı OCR doğruluğu için Windows dil paketleri önerilir",
      ],
      distribution: [
        "Kurulum gerektirmeyen bağımsız yürütülebilir dosya (.exe)",
        "Sistem tepsisi yerleşik iş akışı",
      ],
      controls: [
        { label: "Paneli Göster / Gizle", value: "Özelleştirilebilir Global Kısayol" },
        { label: "Ekran OCR / Çeviri", value: "Arayüz butonu veya kısayol" },
        { label: "QR Kod Tara", value: "Arayüz butonu" },
        { label: "Odak Kapatma", value: "Panel dışına tıklama (Ayarlanabilir)" },
      ],
    },
    zh: {
      category: "效率",
      tagline: "高性能桌面翻译、高精度屏幕 OCR 与智能 QR 码解码工具。",
      description:
        "基于 React 和 Rust (Tauri) 的轻量级桌面翻译助手。集成了全局快捷键、实时剪贴板监控、本地 Windows Media OCR 以及先进的 OpenAI / Gemini API 访问支持。",
      longDescription:
        "PrimeTranslate 是一款结合了 Rust/Tauri 高性能后端与 React 精致前端的轻量级桌面翻译与屏幕工具包。它将翻译、屏幕 OCR 文本提取与 QR 码扫描无缝融合在免打扰的统一工作区中。应用常驻系统托盘，支持通过自定义全局快捷键瞬间呼出。它不仅支持快速免注册的免费翻译服务（如 Google、Bing、DeepL），还支持配置您自己的 OpenAI 和 Google Gemini API 凭据，以实现高度可定制的、结合上下文的智能翻译。",
      features: [
        "通过自定义全局快捷键瞬间开启翻译面板",
        "实时剪贴板监控：自动将复制的内容导入翻译管道",
        "高精度屏幕 OCR：几秒钟内提取任意屏幕区域的文本",
        "支持原生 Windows Media OCR 和本地 WebAssembly 备用引擎",
        "内置智能 QR 码扫描器：扫描、解码并复制屏幕上的二维码",
        "AI 驱动翻译：支持配置 OpenAI 和 Google Gemini，具有自定义模型名和 Prompt",
        "开箱即用免注册引擎：支持 Google、Bing、Yandex 和 DeepL Free",
        "本地数据库存储的持久翻译日志和即时历史查询",
        "轻量级桌面占用：Rust 和 Tauri 运行时确保极低内存占用与瞬间加载",
        "失去焦点自动隐藏：点击面板外区域时自动关闭面板",
      ],
      capabilities: [
        {
          title: "Tauri 和 Rust 运行时",
          description:
            "利用原生 Rust 后端处理底层 OS 钩子、全局快捷键绑定和快速图像捕获，将 UI 留给轻量级 React webview。",
        },
        {
          title: "混合 OCR 引擎",
          description:
            "结合 Windows Media OCR API 的性能与基于 WebAssembly 的图像处理，无缝处理多语言文本提取。",
        },
        {
          title: "AI API 编排",
          description:
            "支持 OpenAI 兼容和 Gemini 端点，允许自定义温度设置、自定义 prompt 和模型选择以实现上下文翻译。",
        },
        {
          title: "托盘优先 UX 工作流",
          description:
            "常驻系统托盘，并支持“失去焦点关闭”工作流，在需要前保持免打扰，非常适合高效工作。",
        },
      ],
      highlights: [
        "版本 3.1.0 稳定版",
        "React + Rust (Tauri) 核心",
        "双 OCR（原生与 WASM）",
        "OpenAI 和 Gemini 集成",
      ],
      techTable: [
        { label: "核心运行时", value: "Tauri (Rust / HTML5 Webview)" },
        { label: "前端库", value: "React 结合 NextUI & Tailwind CSS" },
        { label: "状态管理", value: "Jotai 原子状态模型" },
        { label: "OCR 技术", value: "Windows.Media.Ocr API 与 WebAssembly 备用" },
        { label: "数据持久化", value: "Tauri Store 插件用于本地设置和历史日志" },
        { label: "翻译引擎", value: "Google, Bing, Yandex, DeepL, OpenAI (GPT-4), Gemini" },
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "标准用户权限（不需要管理员权限）",
        "建议安装系统语言包以提高离线 OCR 准确度",
      ],
      distribution: [
        "独立可执行文件（无需安装即可立即运行）",
        "系统托盘常驻工作流",
      ],
    },
  },
  primelens: {
    tr: {
      category: "Yardımcı Araçlar",
      tagline: "Ekran üzerinde yerinde çeviri sunan gizlilik odaklı Windows ekran çevirmeni.",
      description:
        "DPI uyumlu ekran çevirisi ve kaplama aracı. Yerel OCR çalıştırır, metni yerinde çevirir ve ücretsiz web servisleri veya tamamen çevrimdışı yapay zeka modelleriyle orijinal arayüzün üzerine yerleştirir.",
      longDescription:
        "PrimeLens, gizlilik ve kullanım hızını ön planda tutan profesyonel bir Windows ekran çevirisi aracıdır. Ekran görüntülerini uzak bulut sunucularına yüklemek yerine, seçilen monitör veya aktif pencereyi yakalar, metni Windows OCR ile yerel olarak işler ve çeviri sonuçlarını doğrudan orijinal ekran düzeninin üzerine çizer. Sistem tepsisi ve global kısayollarla desteklenen uygulama, ücretsiz web servislerinin (Google GTX / MyMemory) yanı sıra Bergamot yapay zeka motoru ile tamamen çevrimdışı (İngilizce ↔ Türkçe) çeviri desteği de sunar.",
      features: [
        "Metni doğrudan ekranınızda çevirir ve sonuçları orijinal düzenin üzerine yerleştirir",
        "Otomatik çoklu alfabe algılama özelliğiyle yüksek hızlı yerel OCR gerçekleştirir",
        "Yerleşik Bergamot yapay zeka çeviri motoruyla çalışan tamamen çevrimdışı çeviri modu",
        "Kurulum sırasında SHA-256 bütünlük doğrulaması yapılan İngilizce ↔ Türkçe çevrimdışı çeviri paketleri",
        "Google GTX ve MyMemory API köprülerini kullanan ücretsiz web çevirisi (API anahtarı gerektirmez)",
        "Ekran yakalama esnekliği: tam monitörü yakalama veya hedef aktif pencereyi seçme",
        "DPI uyumlu, çoklu monitör desteği: yüksek çözünürlüklü ekranlarda kaplama mükemmel şekilde konumlanır",
        "Önce gizlilik: web modunda yalnızca ayıklanan metni gönderir, asla ekran görüntüsü veya telemetri yüklemez",
        "Sistem tepsisi deneyimi: tek tıklamayla menüler, çift tıklamayla yakalama tetikleyicileri ve arka planda çalışma",
        "Aktif ekranın üst-ortasında yer alan, ölçeklendirme ve yazı tipi ayarlarını barındıran görsel araç çtoolbarı",
      ],
      capabilities: [
        {
          title: "Yerinde Kaplama Çizimi",
          description:
            "Ekran koordinat sistemi üzerinde çeviri metin bloklarını doğrudan çizer; yazı boyutu, hizalama ve sınırları ekran DPI değerine göre ayarlar.",
        },
        {
          title: "Yerel Yapay Zeka Süreç Sunucusu",
          description:
            "Bergamot çevirmen motorunu arka planda yerel bir işlem olarak çalıştırarak yapay zeka çevirisini tamamen çevrimdışı gerçekleştirir.",
        },
        {
          title: "Gizlilik Odaklı Yönlendirme",
          description:
            "Ekran görüntüsü yüklemelerini tamamen dışlar. Çıkarılan metin ya cihaz üzerinde çevrilir (çevrimdışı mod) ya da HTTPS üzerinden gönderilir (web modu).",
        },
        {
          title: "Çoklu Alfabe OCR Desteği",
          description:
            "Karmaşık arayüz düzenlerinde farklı yazı sistemlerine sahip metin bloklarını tanımlamak ve birleştirmek için yerleşik Windows OCR API'lerini kullanır.",
        },
      ],
      highlights: [
        "Sürüm 1.3.0 Kararlı",
        "WPF / .NET 10.0 Çekirdeği",
        "Yerel Bergamot Yapay Zeka Motoru",
        "DPI Uyumlu Yerinde Kaplama",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: ".NET 10.0 (C# / WPF)" },
        { label: "OCR Teknolojisi", value: "Yerel Windows OCR (WinRT API'leri)" },
        { label: "Çevrimdışı Çeviri", value: "Bergamot Yerel Yapay Zeka Çeviri Motoru (Local Process)" },
        { label: "Çevrimiçi Çeviri", value: "Google GTX (Web çeviri API'si) / MyMemory API" },
        { label: "Pencere Yönetimi", value: "DPI uyumlu kaplama pencereleri, ham ekran yakalama kancası" },
        { label: "Lisans", value: "GPL-3.0" },
      ],
      requirements: [
        "Windows 10 (Derleme 19041+) / 11",
        "Algılamak istediğiniz diller için Windows OCR dil paketleri",
        "Yerel yapay zeka modelleri için %LOCALAPPDATA% altında disk alanı",
      ],
      distribution: [
        "Bağımsız çalıştırılabilir dosya (PrimeLens.exe'yi doğrudan çalıştırın)",
        "Taşınabilir yayın (kendi kendini açan yerel kütüphane paketlerini içerir)",
      ],
      controls: [
        { label: "Alan / Ekran Yakala", value: "Ctrl + Alt + T (Özelleştirilebilir)" },
        { label: "Aktif Pencereyi Yakala", value: "Ctrl + Alt + W (Özelleştirilebilir)" },
        { label: "Kaplamayı Kapat", value: "Escape" },
        { label: "Tepsi Sol Tıklama", value: "Tepsi menüsünü aç / kapat" },
        { label: "Tepsi Çift Tıklama", value: "Ekran yakalamayı başlat" },
      ],
    },
    zh: {
      category: "实用工具",
      tagline: "支持屏幕原位覆盖和离线模型的隐私首选 Windows 屏幕翻译器。",
      description:
        "DPI 敏感的屏幕翻译覆盖工具。在本地执行 OCR，将翻译结果直接原位覆盖在原始屏幕布局上，支持免费 Web 服务或完全离线的神经网络模型。",
      longDescription:
        "PrimeLens 是一款将隐私与效率放在首位的专业 Windows 屏幕翻译工具。无需将屏幕截图上传到远程云端，它能够捕获指定监视器或活动窗口，通过本地 Windows OCR 提取文本，并使用 DPI 自适应层将翻译结果直接原位绘制覆盖在屏幕原始版式上。它不仅支持免 API 密钥的 Web 翻译（Google GTX / MyMemory），还支持通过 Bergamot 神经网络翻译引擎进行完全离线的本地翻译（目前支持英土互译），全部由系统托盘与全局快捷键静默驱动。",
      features: [
        "直接在屏幕上翻译文本，并将结果原位覆盖在原始布局之上",
        "执行高速度本地 OCR，并具备自动多脚本字符识别功能",
        "基于嵌入式 Bergamot 神经网络翻译引擎的完全离线翻译模式",
        "英土互译离线包，安装时通过 SHA-256 算法进行完整性校验",
        "使用 Google GTX 和 MyMemory API 的免费 Web 翻译（无需 API 密钥）",
        "灵活的屏幕捕获：捕获完整监视器或聚焦于当前前台窗口",
        "DPI 自适应、多显示器支持：覆盖层完美契合高分辨率显示器布局",
        "隐私首选：Web 模式下仅发送提取出的文本，从不上传截图或遥测数据",
        "系统托盘体验：单键托盘菜单、双击捕获触发器以及后台运行",
        "视觉工具栏停靠于活动屏幕顶部中央，提供缩放和字体样式控制",
      ],
      capabilities: [
        {
          title: "原位覆盖渲染",
          description:
            "直接在原始屏幕坐标系上绘制翻译文本块，根据显示器 DPI 自动调整比例、对齐方式和边界。",
        },
        {
          title: "本地神经网络进程托管",
          description:
            "在本地作为专用后端进程运行 Bergamot 翻译器引擎，完全离线执行神经网络翻译。",
        },
        {
          title: "以隐私为中心的路由",
          description:
            "排除截图上传。提取的文本要么在设备上本地翻译（离线模式），要么通过 HTTPS 发送（免费模式）。",
        },
        {
          title: "多脚本 OCR",
          description:
            "利用原生 Windows OCR 语言包来识别和合并复杂 UI 布局中的多脚本文本块。",
        },
      ],
      highlights: [
        "版本 1.3.0 稳定版",
        "WPF / .NET 10.0 核心",
        "本地 Bergamot 神经网络引擎",
        "DPI 自适应原位覆盖",
      ],
      techTable: [
        { label: "应用核心", value: ".NET 10.0 (C# / WPF)" },
        { label: "OCR 技术", value: "原生 Windows OCR (WinRT API)" },
        { label: "离线翻译", value: "Bergamot 神经网络机器翻译引擎（本地托管）" },
        { label: "在线翻译", value: "Google GTX 接口 / MyMemory API" },
        { label: "窗口管理", value: "DPI 自适应覆盖窗口，原生屏幕截图钩子" },
        { label: "开源协议", value: "GPL-3.0" },
      ],
      requirements: [
        "Windows 10 (Build 19041+) / 11",
        "安装对应的 Windows OCR 语言包",
        "磁盘空间用于存放 %LOCALAPPDATA% 下的离线神经网络模型",
      ],
      distribution: [
        "自包含可执行文件（直接运行 PrimeLens.exe）",
        "便携式发布（包含自解压的原生库文件）",
      ],
      controls: [
        { label: "区域/屏幕捕获", value: "Ctrl + Alt + T（可自定义）" },
        { label: "活动窗口捕获", value: "Ctrl + Alt + W（可自定义）" },
        { label: "关闭覆盖层", value: "Escape" },
        { label: "托盘单键", value: "打开 / 关闭托盘菜单" },
        { label: "托盘双击", value: "开始屏幕捕获" },
      ],
    },
  },
  primemix: {
    tr: {
      category: "Ses",
      tagline: "Gelişmiş ambient ses karıştırıcı, özel ses kitaplığı ve odak zamanlayıcıları.",
      description:
        "Yerel çalışan, dikkat dağıtmayan ses stüdyosu. Doğal sesleri, beyaz gürültüyü ve müzikleri karıştırın, kendi ses dosyalarınızı ekleyin ve Pomodoro & uyku zamanlayıcılarıyla odaklanın.",
      longDescription:
        "PrimeMix, odaklanma, rahatlama ve uyku süreçlerinizi desteklemek için tasarlanmış premium bir Windows ambient ses karıştırıcı uygulamasıdır. Çevrimiçi ses akış servislerinin aksine tamamen yerel (on-device) çalışır; veri takibi yapmaz ve internet gerektirmez. Kendi ses dosyalarınızı (MP3, WAV, OGG, FLAC, M4A) uygulamaya aktararak kişisel kütüphanenizi oluşturabilir, aynı anda üç farklı sesi bağımsız ses düzeyleriyle karıştırabilirsiniz. Focus Pomodoro (25/5 odaklanma), uyku zamanlayıcısı, mini oynatıcı modu ve sistem tepsisi entegrasyonu ile kusursuz bir ses deneyimi sunar.",
      features: [
        "Kendi Sesini Getir: uygulamaya doğrudan kendi MP3, WAV, OGG, FLAC veya M4A dosyalarınızı aktarın",
        "Gerçek zamanlı miksajla aynı anda en fazla üç ambient sesi çalın",
        "Yumuşak geçiş otomasyonu: bağımsız parça ses seviyesi kontrolleri ve fade-in/fade-out",
        "Esnek oynatma listesi iş akışları: ses listelerinde kategoriye göre filtreleyin veya canlı arama yapın",
        "Özel miks yönetimi: favori ambient kombinasyonlarınızı kaydedin, yükleyin ve kataloglayın",
        "JSON kütüphane taşınabilirliği: kaydedilen miksleri standart konfigürasyonlar olarak dışa/içe aktarın",
        "Entegre verimlilik zamanlayıcıları: özelleştirilebilir 25/5 Pomodoro ve 15 dakikadan 2 saate kadar uyku zamanlayıcıları",
        "Kompakt masaüstü alanı: her zaman en üstte duran mini oynatıcı moduna geçiş",
        "Meta veri kişiselleştirme: parça başlıklarını, kategori atamalarını ve kapak resimlerini düzenleyin",
        "Tepsi odaklı masaüstü kancaları: sistem tepsisine küçülme, başlangıçta çalışma ve global medya tuşları entegrasyonu",
        "Güvenlik odaklı sandboks: katı bağlam izolasyonu, renderer sürecinde devre dışı bırakılmış Node ve yerel medya yolları",
      ],
      capabilities: [
        {
          title: "Web Audio Ses Motoru",
          description:
            "Düşük gecikmeli miksaj, ses kod çözme ve gerçek zamanlı kazanç/geçiş eğrileri için Electron içinde Web Audio API'sini kullanır.",
        },
        {
          title: "Sıfır Telemetri Gizliliği",
          description:
            "Tamamen yerel çalışır. Kayıt, bulut bağlantısı veya harici ses akışı gerektirmez — dosyalarınız tamamen cihazınızda kalır.",
        },
        {
          title: "Kesintisiz Disk Senkronizasyonu",
          description:
            "Ses dizininizdeki değişiklikleri gerçek zamanlı olarak senkronize ederek yerel klasörleri dinamik arayüz kartlarıyla eşleştirir.",
        },
        {
          title: "Electron Güvenlik Modeli",
          description:
            "İzole edilmiş renderers, CSP başlıkları, yalnızca IPC köprüleri ve yerel dosya sorguları için doğrulanmış yol sınırlarını uygular.",
        },
      ],
      highlights: [
        "Sürüm 1.0.0 Kararlı",
        "MIT Lisansı",
        "Çevrimdışı Ambient Karıştırıcı",
        "Yerel Ses Motoru",
      ],
      techTable: [
        { label: "Çalışma Zamanı", value: "Electron Masaüstü Kabuğu" },
        { label: "Ses Çekirdeği", value: "HTML5 Web Audio API (kazanç düğümleri, konumlandırma, ses bağlamı)" },
        { label: "Ses Çözme", value: "Yerleşik tarayıcı kod çözücüleri (MP3, WAV, Ogg, FLAC, M4A)" },
        { label: "Durum ve IPC", value: "İzin verilmiş IPC kanallarıyla ContextIsolated preload köprüsü" },
        { label: "Lisans", value: "MIT Lisansı" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Ses çıkış cihazı (kulaklık veya hoparlör)",
        "Kişisel ses kütüphanesi dosyaları için boş disk alanı",
      ],
      distribution: [
        "Taşınabilir Windows Klasörü (ZIP arşivi, çıkarın ve çalıştırın)",
        "Tek dosyalı taşınabilir yürütülebilir dosya (.exe)",
      ],
      controls: [
        { label: "Mini Oynatıcı", value: "Özel arayüz butonu" },
        { label: "Tepsi Tıklama", value: "Tepsi menüsünü aç / kapat" },
        { label: "Tepsi Çift Tıklama", value: "Ses oynatmayı başlat / durdur" },
        { label: "Medya Tuşları", value: "Windows multimedya tuşları entegrasyonu" },
      ],
    },
    zh: {
      category: "音频",
      tagline: "高级环境音混音器、自定义音频导入器与专注时间管理器。",
      description:
        "本地运行、免打扰的个人环境音工作室。混合自然、白噪音与音乐，支持自动提取元数据导入自定义曲目，并通过集成的 Pomodoro 和睡眠定时器优化工作效率。",
      longDescription:
        "PrimeMix 是一款旨在提高专注力、放松身心和改善睡眠的 premium Windows 桌面环境音混音器。与在线流媒体服务不同，它完全在本地运行，零数据采集且完全保护隐私。它允许您导入并分类您自己的音频文件（支持 MP3, WAV, OGG, FLAC, M4A），混合多达三路环境声音并进行独立音量与渐入渐出控制。集成了迷你播放器模式、自定义封面图设计、25/5 番茄工作法专注钟 and 系统托盘深度联动，为您构建纯净的工作环境。",
      features: [
        "自带音频导入：直接从界面添加个人录音、授权音乐或环境音",
        "支持同时播放和混合最多三路环境声音",
        "平滑淡入淡出自动化：独立的轨道音量控制和淡入淡出效果",
        "灵活的播放列表工作流：按类别筛选或在声音列表中运行实时文本搜索",
        "自定义混音管理：保存、加载和编目自定义环境音效组合",
        "JSON 库便携性：将保存的混音导出和导入为标准化的配置文件",
        "集成效率计时器：可自定义的 25/5 番茄钟和 15 分钟至 2 小时睡眠定时器预设",
        "紧凑的桌面空间：切换到持久、置顶的迷你播放器模式",
        "元数据个性化：编辑音轨标题、类别分配和封面艺术图",
        "托盘制造者桌面钩子：最小化到系统托盘、开机启动并与全局媒体键集成",
        "安全沙盒架构：严格的上下文隔离、渲染器中禁用 Node 整合以及局部媒体路径验证",
      ],
      capabilities: [
        {
          title: "Web Audio 音频引擎",
          description:
            "在 Electron 中利用浏览器原生的 Web Audio API 进行低延迟混音、音频解码和实时增益/淡入淡出曲线控制。",
        },
        {
          title: "零遥测隐私",
          description:
            "完全本地运行。不需要登录、云端连接或外部资源流式传输——您的文件完全保留在您自己的设备上。",
        },
        {
          title: "无阻塞磁盘同步",
          description:
            "实时同步声音目录的变化，动态将本地文件夹文件与 UI 编目卡片匹配。",
        },
        {
          title: "Electron 安全模型",
          description:
            "实施隔离渲染器、严格的 CSP 标头、仅限 IPC 边界以及验证的本地文件查询路径限制。",
        },
      ],
      highlights: [
        "版本 1.0.0 稳定版",
        "MIT 开源许可",
        "离线环境音混音",
        "本地音频引擎",
      ],
      techTable: [
        { label: "核心运行时", value: "Electron 桌面外壳" },
        { label: "音频核心", value: "HTML5 Web Audio API（增益节点、声像、音频上下文）" },
        { label: "音频解码", value: "原生浏览器解码器（MP3、WAV、Ogg、FLAC、M4A）" },
        { label: "状态与 IPC", value: "具有允许 IPC 通道的 ContextIsolated 预加载桥接" },
        { label: "开源许可", value: "MIT License" },
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "音频输出设备（耳机或扬声器）",
        "用于存放个人音频文件所需的本地磁盘空间",
      ],
      distribution: [
        "Windows 便携文件夹（ZIP 归档，解压即用）",
        "单文件便携式可执行文件 (.exe)",
      ],
    },
  },
  primetetris: {
    tr: {
      category: "Oyunlar",
      tagline: "Neon görseller ve tam gamepad desteğine sahip retro-fütüristik Tetris.",
      description:
        "Klasik Tetris'in yüksek performanslı ve modern yorumu. Prosedürel Web Audio API ses sentezleyici, dinamik siber-neon arayüz ve tak-çalıştır gamepad desteği.",
      longDescription:
        "PrimeTetris, klasik arcade bulmaca deneyimini modern teknolojilerle yeniden yorumlayan retro-fütüristik bir Tetris oyunudur. Masaüstü performansı için Electron çekirdeğiyle veya doğrudan tarayıcı üzerinden oynanabilen statik web uygulaması olarak derlenir. Siber-retro neon cam arayüzü, procedürel Web Audio API ses sentezleyici (ses dosyası gerektirmeden kodla üretilen efektler), tak-çalıştır gamepad otomatik algılama sistemi (Xbox, PlayStation ve genel kontrolcüler) ve anlık skor tablosu barındırır.",
      features: [
        "Dinamik parlayan kenarlıklar ve neon-arcade tipografisi ile neon cam arayüzü",
        "Xbox ve PlayStation kontrolcüleri için çalışma zamanı otomatik algılamalı tak-çalıştır gamepad desteği",
        "Retro drop, line-clear ve level-up efektlerini sentezleyen düşük gecikmeli Web Audio API ses üreteci",
        "Oyuncunun açıkça başlatma eylemini bekleyen, cilalanmış karşılama ve geçiş ekranları",
        "Gerçek zamanlı izleme ve tek tıklamayla sıfırlama seçeneğine sahip dinamik yüksek skor paneli",
        "Geniş ekran ile kompakt pencere boyutları arasında anında ayarlanan duyarlı düzen",
        "Doğrudan duraklatma ekranı üzerinden erişilebilen entegre stüdyo iletişim detayları",
        "Klavye (WASD ve Yön Tuşları) ile analog gamepad arayüzleri arasında sorunsuz giriş ölçeklendirmesi",
        "Güçlü durum kontrolü: anlık yeniden başlatma ile temiz duraklatma, devam etme ve oyun bitti ekranları",
        "Çevrimiçi kontrol kılavuzlarıyla anında güncellenen çift dilli arayüz (İngilizce ve Türkçe)",
      ],
      capabilities: [
        {
          title: "Web Audio Ses Sentezleme",
          description:
            "Büyük ses dosyalarına ihtiyaç duymadan, osilatörler ve kazanç düğümleri kullanarak ses efektlerini çalışma zamanında prosedürel olarak üretir.",
        },
        {
          title: "Gamepad API Eşleşmesi",
          description:
            "Gamepad girişlerini dinamik olarak tarar; D-Pad, Sol Analog, face butonları (A/X), Start ve Select düğmelerini otomatik bağlar.",
        },
        {
          title: "Üçlü Dağıtım Hedefi",
          description:
            "Derleme boru hattı tek bir taşınabilir EXE (yerel veri klasörü), Windows Kurulum Sihirbazı veya localStorage kullanan statik bir SPA çıktısı verir.",
        },
      ],
      highlights: [
        "Sürüm 1.0.0 Kararlı",
        "MIT Lisansı",
        "Üçlü Dağıtım Modu",
        "Prosedürel Ses Sentezleme",
      ],
      techTable: [
        { label: "Oyun Motoru Çekirdeği", value: "HTML5 Canvas 2D / ES6 Oyun Döngüsü" },
        { label: "Masaüstü Kabuğu", value: "Electron Masaüstü Uygulama sarmalayıcısı" },
        { label: "Ses Motoru", value: "Web Audio API prosedürel ses sentezleme" },
        { label: "Giriş Eşleme", value: "W3C Gamepad API (Xbox / DualShock / Genel)" },
        { label: "Skor Depolama", value: "localStorage (Web) & JSON Dosyası (Taşınabilir/Kurulum)" },
        { label: "Lisans", value: "MIT Lisansı" },
      ],
      requirements: [
        "Masaüstü sürümleri için Windows 10 / 11",
        "Web sürümü için modern bir web tarayıcısı",
        "İsteğe bağlı kablolu veya Bluetooth gamepad denetleyicisi",
      ],
      distribution: [
        "Taşınabilir Windows Çalıştırılabilir Dosyası (skorları yerel ./data/ klasöründe saklar)",
        "Masaüstü kısayollarıyla Windows Kurulum Sihirbazı (Setup.exe)",
        "Statik Web Uygulaması (pure client-side, tarayıcıdan yüklenir)",
      ],
      controls: [
        { label: "Bloğu Taşı", value: "Yön Tuşları / WASD · D-Pad / Sol stick" },
        { label: "Bloğu Döndür", value: "Yukarı / W · A / X butonları" },
        { label: "Hızlı Düşüş", value: "Aşağı / S · D-Pad aşağı / Analog aşağı" },
        { label: "Duraklat / Devam Et", value: "Space / P / Esc · Start butonu" },
        { label: "Yeniden Başlat", value: "F · Select butonu" },
      ],
    },
    zh: {
      category: "游戏",
      tagline: "具有霓虹拟态视觉和手柄支持的复古未来风街机俄罗斯方块。",
      description:
        "经典俄罗斯方块的高性能现代重塑。具备由 Web Audio API 驱动的程序化声音合成效果、动态赛博霓虹玻璃拟态 UI 以及即插即用手柄自动识别支持。",
      longDescription:
        "PrimeTetris 是一款融合了复古街机风格与现代前端技术的俄罗斯方块游戏。为流畅的帧率和极低的输入延迟而设计，采用 Electron 桌面外壳与浏览器 Canvas 2D 渲染引擎。游戏配备了霓虹偏好的玻璃拟态艺术界面、高保真 Web Audio API 声音合成（无音频文件，纯代码实时计算生成音效）、即插即用手柄识别（Xbox、PlayStation 及通用 USB/蓝牙手柄）和实时高分持久化存储，支持英土双语一键切换。",
      features: [
        "带有动态发光边框和复古街机排版的现代霓虹玻璃拟态艺术界面",
        "即插即用手柄支持，运行自动检测 Xbox 和 PlayStation 控制器",
        "低延迟 Web Audio API 声音生成器，实时合成复古下落、消行与升级音效",
        "精致的欢迎和过渡覆盖层，等待玩家显式的开始操作",
        "动态高分计分板，支持实时跟踪与一键本地重置选项",
        "自适应布局，可在宽屏和紧凑窗口大小之间瞬间调节",
        "集成“关于”细节和本地化控制，可直接从暂停覆盖层呼出",
        "键盘（WASD & 方向键）与模拟手柄摇杆之间的无缝输入映射",
        "稳健的状态控制：清晰的暂停、继续和游戏结束覆盖层，支持即时重新开始",
        "支持双语界面（英文和土耳其文），带有实时控制指南更新",
      ],
      capabilities: [
        {
          title: "Web Audio 声音合成",
          description:
            "在浏览器/Electron 运行时中使用振荡器和增益节点以程序化方式合成音效——无需庞大的静态音频文件。",
        },
        {
          title: "Gamepad API 映射",
          description:
            "动态轮询和映射标准手柄输入，自动绑定方向键、左模拟摇杆、操作键 (A/X)、Start 和 Select 按钮。",
        },
        {
          title: "三重分发目标",
          description:
            "构建管道可输出单文件便携式 EXE（本地数据文件夹）、Windows 安装向导程序或使用 localStorage 的静态网页版。",
        },
      ],
      highlights: [
        "版本 1.0.0 稳定版",
        "MIT 开源许可",
        "三重分发模式",
        "程序化音频合成",
      ],
      techTable: [
        { label: "游戏引擎核心", value: "HTML5 Canvas 2D / ES6 游戏循环" },
        { label: "桌面外壳", value: "Electron 桌面应用包装器" },
        { label: "音频引擎", value: "Web Audio API 程序化声音合成" },
        { label: "输入映射", value: "W3C Gamepad API (Xbox / DualShock / 通用)" },
        { label: "分数存储", value: "localStorage（网页版）或 JSON 文件（便携版/安装版）" },
        { label: "开源许可", value: "MIT License" },
      ],
      requirements: [
        "Windows 10 / 11 操作系统（用于桌面版）",
        "现代网页浏览器（Chrome, Edge, Firefox, Safari 等，用于网页版）",
        "可选的有线或蓝牙手柄控制器",
      ],
      distribution: [
        "便携式 Windows 可执行程序（本地 ./data/ 目录中存储高分）",
        "带桌面快捷方式的 Windows 安装程序 (Setup.exe)",
        "静态 Web 应用程序（纯客户端，从浏览器加载）",
      ],
    },
  },
  primevault: {
    tr: {
      category: "Finans",
      tagline: "Çift taraflı kayıt ve gizlilik odaklı kişisel finans kasanız.",
      description: "Windows için yerel öncelikli şifreli kişisel finans defteri. Çift taraflı muhasebe, çoklu para birimi, borç takibi ve detaylı raporlar sunar.",
      longDescription: "PrimeVault, çift taraflı muhasebe ve istemci tarafı şifreleme etrafında inşa edilmiş yerel öncelikli bir kişisel finans kasanızdır. Gelir, gider, banka hesapları, nakit, kredi kartları, yatırımlar, borçlar ve tekrarlayan işlemleri çoklu para birimiyle takip eder.",
      features: [
        "Her işlemi otomatik eşleyen çift taraflı muhasebe prensibi",
        "Çoklu hesap yönetimi: nakit, banka, kredi kartı, yatırım ve borçlar",
        "TL, USD ve EUR için canlı kurlarla çoklu para birimi desteği",
        "Faiz, kısmi ödemeler ve FX dönüşümlü borç ve alacak takibi",
        "Aylık özetler, kategori analizi ve trend grafiklerini barındıran gelişmiş raporlar",
        "Akıllı hatırlatıcılar ve offline çalışma ile tekrarlayan işlem planlaması",
        "Taşınabilir kişisel kayıtlar için PDF ve Excel raporlaması",
        "Supabase altyapısı üzerinden isteğe bağlı şifreli çoklu cihaz senkronizasyonu",
        "Sıfır bilgi güvenliği: istemci tarafı AES-256 şifreleme ve yerel öncelikli veri",
      ],
      capabilities: [
        {
          title: "Çift Taraflı Muhasebe",
          description: "Her işlemin hem hesabı hem kategoriyi etkilediği profesyonel muhasebe standartlarını uygular."
        },
        {
          title: "Sıfır Bilgi Şifreleme",
          description: "Tüm finansal verileri senkronizasyon öncesinde istemci tarafında AES-256 ile şifreler."
        },
        {
          title: "Yerel Öncelikli Veri Modeli",
          description: "Şifreli yerel veritabanını birincil çalışma alanı olarak tutarken bulut senkronizasyonunu isteğe bağlı sunar."
        },
      ],
      highlights: [
        "Sürüm 2.5.0 Platinum",
        "Sıfır Telemetri ve Bulut Siloları",
        "Uçtan Uca Şifreleme",
        "Çift Taraflı Muhasebe Mimarisi",
      ],
      techTable: [
        { label: "İstemci Motoru", value: "React, TypeScript & Electron Masaüstü" },
        { label: "Yerel Veritabanı", value: "SQLCipher şifrelemeli SQLite" },
        { label: "Bulut Senkronizasyonu", value: "Supabase PostgreSQL (Row Level Security)" },
        { label: "Kriptografi", value: "İstemci tarafı AES-256-GCM, PBKDF2" },
        { label: "Lisans", value: "GPL-3.0-or-later" }
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Yalnızca canlı senkronizasyon için aktif internet bağlantısı",
        "Standart kullanıcı hesabı (Yönetici yetkisi gerektirmez)"
      ],
      distribution: [
        "Windows Taşınabilir Sürüm & Kurulum Sihirbazı",
        "GitHub üzerinden kaynak kod ve sürüm varlıkları",
      ],
      controls: [
        { label: "Ana Navigasyon", value: "Yan menü / Tab değiştirici" },
        { label: "Hızlı Giriş", value: "Çift dokunuş / Klavye kısayolu" },
        { label: "Senkronizasyon", value: "Uygulama açılışında otomatik" }
      ]
    },
    zh: {
      category: "财务",
      tagline: "注重隐私与复式记账的个人财务保险库。",
      description: "面向 Windows 的本地优先加密个人财务账本，具备复式记账、多币种支持、债务跟踪与丰富报表。",
      longDescription: "PrimeVault 是一款围绕复式记账和客户端加密构建的本地优先个人财务账本。它跨多种货币跟踪收入、支出、银行账户、现金、信用卡、投资、债务和定期交易。",
      features: [
        "自动映射每笔交易的复式记账原理",
        "多账户管理：现金、银行、信用卡、投资与债务",
        "支持 TL、USD 和 EUR 的多币种实时汇率",
        "带利息、部分还款和外汇转换的债务与债权跟踪",
        "包含月度摘要、类别分析与趋势图的高级可视化报表",
        "带有智能提醒与离线执行的定期交易调度",
        "导出 PDF 和 Excel 报表",
        "通过 Supabase 提供的可选加密多设备同步",
        "零知识安全：客户端 AES-256 加密与本地优先数据",
      ],
      capabilities: [
        {
          title: "复式记账法",
          description: "遵循专业会计标准，每笔交易同时影响账户与分类。"
        },
        {
          title: "零知识加密",
          description: "在同步前在客户端使用 AES-256 加密所有财务数据。"
        },
        {
          title: "本地优先数据模型",
          description: "保持加密的本地数据库作为主要工作区，云端同步完全可选。"
        },
      ],
      highlights: [
        "版本 2.5.0 白金版",
        "零遥测与云端数据孤岛",
        "端到端加密",
        "复式记账架构",
      ],
      techTable: [
        { label: "客户端引擎", value: "React, TypeScript & Electron 桌面" },
        { label: "本地数据库", value: "带 SQLCipher 加密的 SQLite" },
        { label: "云端同步", value: "Supabase PostgreSQL (Row Level Security)" },
        { label: "密码学", value: "客户端 AES-256-GCM, PBKDF2" },
        { label: "开源许可", value: "GPL-3.0-or-later" }
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "仅在实时云同步时需要网络连接",
        "标准用户账户（无需管理员权限）"
      ],
      distribution: [
        "Windows 便携版与安装程序",
        "GitHub 源代码与发布资源",
      ],
      controls: [
        { label: "主导航", value: "侧边栏 / 标签切换" },
        { label: "快速录入", value: "双击 / 快捷键" },
        { label: "同步触发", value: "启动时自动 / 手动刷新" }
      ]
    }
  },
};

export function localizeProject(project: Project, lang: Lang): Project {
  if (lang === "en") return project;
  const localized = copy[project.slug]?.[lang];
  if (!localized) return project;
  return {
    ...project,
    tagline: localized.tagline,
    description: localized.description,
    longDescription: localized.longDescription,
    category: localized.category,
    features: localized.features ?? project.features,
    capabilities: localized.capabilities ?? project.capabilities,
    highlights: localized.highlights ?? project.highlights,
    techTable: localized.techTable ?? project.techTable,
    requirements: localized.requirements ?? project.requirements,
    distribution: localized.distribution ?? project.distribution,
    controls: localized.controls ?? project.controls,
  };
}

export function getLocalizedProjects(lang: Lang): Project[] {
  const productOrder = [
    "primevault",
    "primemonitor",
    "clipboardprime",
    "primetranslate",
    "primelens",
    "primemix",
    "primetetris",
  ];

  return projects
    .map((p) => localizeProject(p, lang))
    .sort((a, b) => {
      const aIndex = productOrder.indexOf(a.slug);
      const bIndex = productOrder.indexOf(b.slug);
      return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex)
        - (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
    });
}

export function getLocalizedFeatured(lang: Lang): Project[] {
  return getLocalizedProjects(lang).filter((p) => p.featured);
}

export function getLocalizedProject(slug: string, lang: Lang): Project | undefined {
  const base = projects.find((p) => p.slug === slug);
  return base ? localizeProject(base, lang) : undefined;
}

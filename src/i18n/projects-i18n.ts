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
  primedictate: {
    tr: {
      category: "Verimlilik",
      tagline: "Sahip olduğunuz donanımla hızlanan, gizlilik odaklı sistem geneli sesli dikte.",
      description:
        "Yerel CPU, NVIDIA CUDA ve Vulkan transkripsiyonu; isteğe bağlı bulut STT, bağımsız metin düzenleme, global kısayol ve güvenli yapıştırma sunan gizlilik odaklı Windows dikte çalışma alanı.",
      longDescription:
        "PrimeDictate, konuşmayı Windows üzerindeki her uygulamada düzenli metne dönüştürür. Global kısayolla kaydı başlatın; sesi dahili whisper.cpp Vulkan motoru, NVIDIA CUDA veya verimli CPU motoruyla yerelde yazıya çevirin; sonucu ayrı seçilen bir AI modeliyle isteğe bağlı olarak düzenleyin ve panonuzu bozmadan asıl uygulamaya geri yapıştırın. Groq, OpenAI veya Gemini bulut transkripsiyonu açık kullanıcı seçimine bağlıdır; API anahtarları Windows Kimlik Bilgisi Yöneticisi tarafından korunur.",
      features: [
        "Global kısayol: Her Windows uygulamasında yapılandırılabilir Bas-Konuş veya Aç/Kapat dikte",
        "Yerel hızlandırma: Uyumlu AMD, Intel ve NVIDIA GPU'lar için SHA-256 doğrulamalı whisper.cpp Vulkan motoru",
        "Esnek motorlar: NVIDIA CUDA, yerel çok çekirdekli CPU veya isteğe bağlı Groq, OpenAI ve Gemini transkripsiyonu",
        "Birbirinden bağımsız STT ve transkripsiyon sonrası düzenleme sağlayıcısı/modeli",
        "Yerel kural tabanlı düzenleme ile isteğe bağlı Ollama, LM Studio, Gemini, Groq, OpenAI ve Grok",
        "Eski panoyu geri yükleyebilen güvenli aktif pencere yapıştırması",
        "Medya iş akışı: TXT, SRT, VTT ve JSON çıktılı parçalı ve iptal edilebilir ses/video transkripsiyonu",
        "Bulut fallback için açık izin gerektiren yerel öncelikli yapı",
        "Windows Kimlik Bilgisi Yöneticisi ile korunan API anahtarları",
        "Devre dışı bırakılabilen aranabilir yerel transkript geçmişi",
        "Masaüstü kontrolleri: Yüzen kayıt kutusu, duruma duyarlı sistem tepsisi ve Windows başlangıç entegrasyonu",
        "Kalite ve tanılama: Uyarlanabilir ses algılama, sansürlenmiş dönen loglar ve gizlilik güvenli tanılama paketleri",
      ],
      capabilities: [
        { title: "Doğrulanmış Vulkan Hızlandırması", description: "Sabitlenmiş whisper.cpp v1.9.2 motorunu içerir, her binary dosyasını SHA-256 manifestiyle doğrular ve kullanımdan önce Vulkan backend ile ekran kartını denetler." },
        { title: "Bağımsız AI İşlem Hattı", description: "Ses tanıma ve metin düzenleme katmanlarını ayırarak her aşamada en uygun yerel veya bulut sağlayıcı/modelin seçilmesini sağlar." },
        { title: "Varsayılan Olarak Gizli", description: "Bulut STT ya da açık bulut fallback seçilmedikçe sesi cihazda işler; API anahtarlarını düz metin ayar dosyalarından uzak tutar." },
        { title: "Güvenli Masaüstü Otomasyonu", description: "Asıl hedef pencereyi izler, odak güvenle geri getirilemezse yapıştırmayı iptal eder ve eski pano içeriğini geri yükleyebilir." },
        { title: "Uzun Medya İş Akışı", description: "Ses ve videoyu örtüşen sınırlı parçalar halinde işler, sınır tekrarlarını kaldırır ve zaman kodlu SRT, VTT ve JSON çıktıları üretir." },
        { title: "Dayanıklı Windows Entegrasyonu", description: "Tek örnek davranışı, sistem tepsisi, isteğe bağlı otomatik başlangıç, korumalı ayarlar ve portable/installer dağıtımı sunar." },
      ],
      highlights: ["Sürüm 1.0", "CPU · CUDA · Vulkan", "Yerel öncelikli gizlilik", "GPL-3.0"],
      techTable: [
        { label: "Masaüstü arayüzü", value: "Python 3.12 ve PySide6" },
        { label: "AMD / çapraz üretici GPU", value: "GGML Vulkan destekli whisper.cpp v1.9.2" },
        { label: "NVIDIA GPU", value: "CUDA / cuDNN destekli faster-whisper" },
        { label: "Yerel CPU", value: "Çok çekirdekli int8 faster-whisper" },
        { label: "Bulut STT", value: "Groq, OpenAI Transcribe ve Google Gemini Audio" },
        { label: "Kimlik bilgisi saklama", value: "Windows Kimlik Bilgisi Yöneticisi" },
      ],
      requirements: ["Windows 10 veya Windows 11 (64-bit)", "Canlı dikte için mikrofon", "CUDA veya Vulkan hızlandırması için güncel uyumlu ekran kartı sürücüsü", "Yalnız model indirme veya isteğe bağlı bulut sağlayıcıları için internet"],
      distribution: ["Doğrulanmış Vulkan motorunu içeren Windows installer", "Tek dosyalı portable Windows sürümü", "GitHub üzerinden kaynak kodu ve sürüm dosyaları"],
      controls: [
        { label: "Dikteyi başlat / durdur", value: "Ctrl + Alt + D (değiştirilebilir)" },
        { label: "Kayıt davranışı", value: "Aç/kapat veya basılı tutarak konuş" },
        { label: "Sonucu yapıştır", value: "Otomatik veya manuel pano akışı" },
        { label: "Kontrol merkezini aç", value: "Sistem tepsisi menüsü" },
      ],
    },
    zh: {
      category: "效率工具",
      tagline: "利用现有硬件加速、注重隐私的 Windows 全局语音听写。",
      description: "注重隐私的 Windows 听写工作区，支持本地 CPU、NVIDIA CUDA 与 Vulkan 转录，可选云端 STT、独立文本处理、全局快捷键和安全粘贴。",
      longDescription: "PrimeDictate 可在 Windows 的任何应用中将语音转换为精炼文本。使用全局快捷键开始录音，通过内置 whisper.cpp Vulkan、NVIDIA CUDA 或高效 CPU 引擎在本地转录，再按需使用独立选择的 AI 模型润色，并在不破坏剪贴板的情况下粘贴回原应用。Groq、OpenAI 或 Gemini 云转录完全由用户选择，API 密钥由 Windows 凭据管理器保护。",
      features: [
        "全局快捷键：在任意 Windows 应用中使用可配置的切换式或按住说话式听写",
        "本地加速：适用于兼容 AMD、Intel 和 NVIDIA GPU 的 SHA-256 验证 whisper.cpp Vulkan 运行时",
        "灵活引擎：NVIDIA CUDA、本地多核 CPU，或可选的 Groq、OpenAI 与 Gemini 转录",
        "转录与转录后润色的服务商和模型完全独立",
        "本地规则润色，以及可选 Ollama、LM Studio、Gemini、Groq、OpenAI 与 Grok",
        "安全恢复目标窗口，并可在粘贴后恢复原剪贴板",
        "媒体工作流：支持分块、取消以及 TXT、SRT、VTT 和 JSON 导出的音视频转录",
        "默认本地处理，云端回退必须获得明确许可",
        "API 密钥由 Windows 凭据管理器保护",
        "可关闭的本地可搜索转录历史",
        "桌面控制：浮动录音控件、状态感知系统托盘菜单与开机启动集成",
        "质量与诊断：自适应语音检测、脱敏轮转日志和隐私安全诊断包",
      ],
      capabilities: [
        { title: "经过验证的 Vulkan 加速", description: "内置固定版本 whisper.cpp v1.9.2，对所有二进制文件执行 SHA-256 校验，并在使用前确认 Vulkan 后端与检测到的 GPU。" },
        { title: "独立 AI 流水线", description: "将语音识别与文本润色分离，使每个阶段都可选用最合适的本地或云端服务与模型。" },
        { title: "默认保护隐私", description: "除非用户选择云端 STT 或明确启用云端回退，否则音频始终在设备本地处理。" },
        { title: "安全桌面自动化", description: "跟踪原始目标窗口；无法安全恢复焦点时不会粘贴，并可恢复先前剪贴板内容。" },
        { title: "长媒体工作流", description: "通过重叠有界分块处理音视频，消除边界重复，并导出带时间轴的 SRT、VTT 与 JSON。" },
        { title: "可靠 Windows 集成", description: "提供单实例、系统托盘、可选开机启动、安全设置以及便携版和安装版。" },
      ],
      highlights: ["版本 1.0", "CPU · CUDA · Vulkan", "本地优先隐私", "GPL-3.0"],
      techTable: [
        { label: "桌面界面", value: "Python 3.12 与 PySide6" },
        { label: "AMD / 跨厂商 GPU", value: "whisper.cpp v1.9.2 + GGML Vulkan" },
        { label: "NVIDIA GPU", value: "faster-whisper + CUDA / cuDNN" },
        { label: "本地 CPU", value: "多核 int8 faster-whisper" },
        { label: "云端 STT", value: "Groq、OpenAI Transcribe 与 Google Gemini Audio" },
        { label: "凭据存储", value: "Windows 凭据管理器" },
      ],
      requirements: ["Windows 10 或 Windows 11（64 位）", "实时听写所需麦克风", "使用 CUDA 或 Vulkan 加速时需要最新兼容显卡驱动", "仅模型下载或可选云服务需要网络连接"],
      distribution: ["包含已验证 Vulkan 运行时的 Windows 安装程序", "单文件 Windows 便携版", "通过 GitHub 提供源代码与发行文件"],
      controls: [
        { label: "开始 / 停止听写", value: "Ctrl + Alt + D（可配置）" },
        { label: "录音方式", value: "切换或按住说话" },
        { label: "粘贴结果", value: "自动或手动剪贴板流程" },
        { label: "打开控制中心", value: "系统托盘菜单" },
      ],
    },
  },
  primedock: {
    tr: {
      category: "Verimlilik",
      tagline: "Odak, hız ve kontrol için geliştirilmiş modern, yerel Windows dock'u.",
      description: "AppBar alan rezervasyonu, canlı yerelleştirme, yüksek kaliteli Shell ikonları, sürükle-bırak düzenleme ve çoklu monitör farkındalığı sunan WinUI 3 masaüstü dock'u.",
      longDescription: "PrimeDock; uygulamaları, klasörleri, dosyaları ve Windows kısayollarını hızlı, yerel bir dock'ta bir araya getirir. Dört ekran kenarına sabitlenebilir veya serbestçe yüzebilir.",
      features: [
        "Mica, Acrylic, açık, koyu ve sistem renk modlarına sahip yerel WinUI 3 arayüzü",
        "Dört ekran kenarında isteğe bağlı Windows AppBar çalışma alanı rezervasyonu",
        "Sabitlenen kenara göre otomatik yatay veya dikey yönlendirme",
        "Çoklu monitör ve monitör başına DPI desteği",
        "Türkçe, English, 简体中文 ve sistem dili arasında anında geçiş",
        "Win32, Store, Steam, dosya, klasör ve kısayollar için yüksek kaliteli Shell ikonları",
        "Dosya ve kısayolları dock'a bırakma ve ikonları sürükleyerek yeniden sıralama",
        "Shift+tıklamayla yeni örnek desteğine sahip çalıştır veya odakla davranışı",
        "Oyun, video ve sunumlar için tam ekran farkındalığı",
        "Klavye, ekran okuyucu ve azaltılmış hareket desteği",
        "On iki görünüm profili, beş ikon boyutu, opaklık ve uzunluk yönetimi",
        "Yedek kurtarma, günlükleme ve tek örnek yaşam döngüsüne sahip atomik ayarlar",
      ],
      capabilities: [
        { title: "Profesyonel AppBar Entegrasyonu", description: "SHAppBarMessage ile gerçek Windows çalışma alanını belirler." },
        { title: "Masaüstü Düzeni Koruması", description: "Desteklenen Shell API'leriyle masaüstü ikon konumlarını korur." },
        { title: "Dinamik Yerelleştirme", description: "Açık arayüzü yeniden başlatmadan günceller." },
        { title: "Uyarlanabilir Shell İkonları", description: "Her hedef ve dock boyutu için uygun Windows ikonunu kullanır." },
        { title: "Güvenilir Konumlandırma", description: "Monitör veya DPI değişiminde dock'u güvenle ekranda tutar." },
        { title: "Dayanıklı Yerel Durum", description: "Ayarları atomik yazar ve sağlam yedekten kurtarır." },
      ],
      techTable: [
        { label: "Arayüz", value: "WinUI 3 ve Windows App SDK 2.3" },
        { label: "Çalışma Zamanı", value: ".NET 10 / C#" },
        { label: "Çalışma Alanı", value: "SHAppBarMessage ve Win32 pencere yönetimi" },
        { label: "Masaüstü Düzeni", value: "IFolderView::SelectAndPositionItems" },
        { label: "İkon Hattı", value: "Boyuta duyarlı Windows Shell çıkarımı" },
        { label: "Kalıcılık", value: "Sürümlü JSON, atomik yazma ve yedek kurtarma" },
      ],
      requirements: ["Windows 10 1809 veya üzeri ya da Windows 11", "x86, x64 veya ARM64 Windows cihazı", "Normal kullanım için yönetici yetkisi gerekmez"],
    },
    zh: {
      category: "效率工具",
      tagline: "为专注、速度与掌控而打造的现代原生 Windows Dock。",
      description: "精致的 WinUI 3 桌面 Dock，提供 AppBar 工作区预留、实时本地化、高保真 Shell 图标、拖放整理和多显示器感知。",
      longDescription: "PrimeDock 将应用、文件夹、文件和 Windows 快捷方式集中到快速原生 Dock 中。它可以吸附到四个屏幕边缘，也可以自由浮动。",
      features: [
        "支持 Mica、Acrylic、浅色、深色与系统色彩模式的原生 WinUI 3 界面",
        "在四个屏幕边缘提供可选的 Windows AppBar 工作区预留",
        "根据吸附边缘自动切换横向或纵向布局",
        "支持多显示器和每显示器 DPI",
        "土耳其语、英语、简体中文和系统语言实时切换",
        "为 Win32、Store、Steam、文件、文件夹和快捷方式提供高保真 Shell 图标",
        "将文件和快捷方式拖入 Dock，并直接拖动图标重新排序",
        "点击启动或聚焦，支持 Shift+点击新建实例",
        "面向游戏、视频与演示的全屏感知",
        "支持键盘、屏幕阅读器与减少动画",
        "十二种主题、五种图标尺寸、透明度和长度控制",
        "具备备份恢复、日志和单实例生命周期的原子化设置",
      ],
      capabilities: [
        { title: "专业 AppBar 集成", description: "使用 SHAppBarMessage 协商真实 Windows 工作区。" },
        { title: "桌面布局保护", description: "通过受支持的 Shell API 保护桌面图标位置。" },
        { title: "动态本地化", description: "无需重启即可更新打开的界面。" },
        { title: "自适应 Shell 图标", description: "针对每种目标和 Dock 尺寸使用合适的 Windows 图标。" },
        { title: "可靠定位", description: "在显示器或 DPI 变化后安全保持在屏幕内。" },
        { title: "可靠本地状态", description: "原子化写入设置并从有效备份恢复。" },
      ],
      techTable: [
        { label: "界面", value: "WinUI 3 与 Windows App SDK 2.3" },
        { label: "运行时", value: ".NET 10 / C#" },
        { label: "工作区", value: "SHAppBarMessage 与 Win32 窗口管理" },
        { label: "桌面布局", value: "IFolderView::SelectAndPositionItems" },
        { label: "图标管线", value: "尺寸感知的 Windows Shell 提取" },
        { label: "持久化", value: "版本化 JSON、原子写入与备份恢复" },
      ],
      requirements: ["Windows 10 1809 或更高版本，或 Windows 11", "x86、x64 或 ARM64 Windows 设备", "正常使用无需管理员权限"],
    },
  },
  primemonitor: {
    tr: {
      category: "Sistem",
      tagline: "Windows için akıcı donanım izleme ve ayrıntılı FPS analizi.",
      description:
        "CPU ve GPU kullanımını izleyin, oyun oturumlarını karşılaştırın ve tek kısayolla düzen değiştirin. Dokuz widget arasından seçim yapın, görev çubuğundaki her öğeyi ayrı renklendirin.",
      longDescription:
        "PrimeMonitor, Windows 10/11 bilgisayarınızın işlemci, ekran kartı, bellek, depolama, ağ ve oyun performansını tek yerde izlemenizi sağlar. Yalnızca açık ekranların ihtiyaç duyduğu sensörleri okuyarak kaynak kullanımını düşük tutar. RTSS desteğiyle oyuna kod eklemeden FPS ve kare süresi verilerini gösterir; masaüstü bileşenleri, görev çubuğu ölçümleri ve parola korumalı web paneliyle bilgilerinize istediğiniz ekrandan ulaşmanızı sağlar.",
      features: [
        "Gerçek zamanlı CPU, GPU, RAM, depolama, ağ, pil ve FPS izleme",
        "RTSS ile FPS, kare süresi, ortalama, min, max, %1 düşük ve %0,1 düşük analizi",
        "Donanım özetleri, önceki oturum karşılaştırması, CSV ve rapor dışa aktarmalı adlandırılmış benchmark oturumları",
        "Panel, widget, Benchmark Oturumları ve Prime HW Monitor için monitöre duyarlı kısayol profilleri",
        "Anakarttan soğutmaya ayrıntılı, aranabilir ve genişletilebilir Prime HW Monitor sensör kataloğu",
        "Game 1 ile oturum istatistikleri, Game 2 ile FPS grafiği ve kare süresi",
        "Sistem Aktivitesi, Ağ ve Ping, CPU ve GPU göstergeleri, saatler ve takvim dahil dokuz widget",
        "Görev çubuğunda her öğe için ayrı başlık ve değer renkleri, çoklu monitör desteği ve tıklama geçirgenliği",
        "Yerleşik internet hız testi (MB/s ve Mbps)",
        "Telefon ve tabletlerden açılabilen parola korumalı web paneli",
        "Hareketli masaüstü paneli için Lively Wallpaper entegrasyonu",
        "18 hazır temaya ve ayarlara özel %100 / %115 metin ölçeğine sahip görsel tema editörü",
        "Donanımınıza göre uyarlanan otomatik ölçüm aralıkları",
        "CSV olarak dışa aktarılabilen 1 saatlik, 24 saatlik ve 7 günlük geçmiş",
        "Sistem araçları: uyku engelleyici, kapatma zamanlayıcısı, Explorer başlatıcı, gereksiz dosya temizleyici",
        "Pil kullanımında kaynak tüketimini azaltan uyarlanabilir izleme",
        "Hız sınırlaması ve hatalı giriş kilidiyle korunan web erişimi",
      ],
      capabilities: [
        {
          title: "Geniş Donanım Desteği",
          description:
            "İşlemci, ekran kartı, anakart, bellek ve depolama sensörlerini güvenilir bir donanım kitaplığı üzerinden okur.",
        },
        {
          title: "İhtiyaca Göre İzleme",
          description:
            "Paneller ve masaüstü bileşenleri yalnızca gösterdikleri ölçümleri ister; kullanılmayan sensörler gereksiz yere sorgulanmaz.",
        },
        {
          title: "Oyuna Müdahale Etmeyen FPS İzleme",
          description:
            "PrimeMonitor kodunu oyunlara enjekte etmeden RTSS paylaşılan belleğini okur; kurulu olduğunda RTSS'yi otomatik algılar.",
        },
        {
          title: "Düşük Kaynak Kullanımı",
          description:
            "Bellek kullanımını dengeli tutan ve arayüz takılmalarını azaltan yeniden kullanılabilir veri arabelleklerinden yararlanır.",
        },
      ],
      highlights: [
        "Sürüm 2.1.0 Kararlı",
        "Maximus Prime Software tarafından yayınlandı",
        "GPL v3 lisansı",
        "Hazır 8 dil desteği",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: ".NET 10.0 LTS (C# / WinForms)" },
        { label: "Çizim Motoru", value: "GDI+ özel vektör katmanları, HSL renk ölçekleme" },
        { label: "Sensör Erişimi", value: "LibreHardwareMonitorLib (Ring-0)" },
        { label: "FPS İzleme", value: "RTSS Shared Memory V2 + Frametime Pipe" },
        { label: "Uzak Sunucu", value: "Gömülü HTTP & WebSocket" },
        { label: "Web Arayüzü", value: "HTML5 / CSS3 / Vanilla JS" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Ayrı bir .NET kurulumu gerekmez (self-contained .NET 10 LTS)",
        "Bazı düşük seviye sensörler için yönetici izni",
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
        "监控 CPU 和 GPU 使用率，对比游戏表现，用快捷键切换布局。可选九款小组件，还能为每个任务栏指标单独配色。",
      longDescription:
        "PrimeMonitor 是一款专为 Windows 10/11 设计的高性能、功耗感知型硬件监控工具。通过 LibreHardwareMonitorLib 实现 Ring-0 级内核传感器访问，集成不注入游戏进程的 RTSS Shared Memory V2 FPS 分析，采用按需驱动的多消费者架构以及加固的嵌入式 HTTP/WebSocket 服务器。具备创新的内存优化（ArrayPool）以消除垃圾回收卡顿，以及动态驱动管理以允许 GPU 进入低功耗 D3 睡眠状态。",
      features: [
        "实时 CPU、GPU、RAM、存储、网络、电池和 FPS 监控",
        "通过 RTSS 分析 FPS、帧时间、平均、最小、最大、1% low 与 0.1% low",
        "带硬件摘要、上次会话对比、CSV 与报告导出的命名基准测试会话",
        "面向面板、小组件、基准测试会话与 Prime HW Monitor 的显示器感知快捷键配置",
        "可搜索、可展开的 Prime HW Monitor，覆盖主板、CPU、GPU、存储、网络与散热传感器",
        "Game 1 显示会话统计，Game 2 显示 FPS 曲线和帧时间",
        "九款小组件，包括系统活动、网络延迟、CPU 和 GPU 仪表、时钟及日历",
        "任务栏支持为每个指标的标签和数值单独配色，支持多显示器和点击穿透",
        "内置网络测速工具（MB/s 和 Mbps）",
        "带有 WebSocket 实时流和密码保护的远程 Web 仪表板",
        "支持 Lively Wallpaper 动态桌面仪表板",
        "具有 18 种内置高级主题及仅设置窗口使用的 100% / 115% 文本缩放",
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
        "版本 2.1.0 稳定版",
        "由 Maximus Prime Software 发行",
        "GPL v3 开源许可",
        "开箱即用支持 8 种语言",
      ],
      techTable: [
        { label: "应用核心", value: ".NET 10.0 LTS (C# / WinForms)" },
        { label: "绘图引擎", value: "GDI+ 自定义矢量覆盖，HSL 颜色缩放" },
        { label: "传感器访问", value: "LibreHardwareMonitorLib (Ring-0)" },
        { label: "FPS 监控", value: "RTSS Shared Memory V2 + Frametime Pipe" },
        { label: "远程服务器", value: "嵌入式 HTTP & WebSocket" },
        { label: "Web 界面", value: "HTML5 / CSS3 / Vanilla JS" },
      ],
      requirements: [
        "Windows 10 / 11 (64位)",
        "无需单独运行库（独立 .NET 10 LTS）",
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
        "Yerel depolamalı, korumalı pano yöneticisi ve not çalışma alanı. Kalıcı pano geçmişini, akıllı kategorizasyonu, hassas içerik korumasını ve yerel Windows yapıştırma otomasyonunu bir araya getirir.",
      longDescription:
        "ClipBoardPrime, Windows için pano geçmişi ve not çalışma alanıdır. Kopyaladığınız metinleri, biçimlendirilmiş içerikleri, bağlantıları, e-posta adreslerini, kod parçalarını ve görselleri cihazınızdaki veritabanında saklar. Klavye kısayolları ve hızlı önizleme sayesinde kayıtlarınıza ulaşabilir, seçtiğiniz içeriği doğrudan açık uygulamaya yapıştırabilirsiniz. Hassas içerikler işletim sisteminin korumalı anahtarlarıyla cihazınızda şifrelenir.",
      features: [
        "Metin, zengin HTML, URL'ler, e-postalar, kod parçacıkları ve görselleri izler",
        "Akıllı kopya algılama: yığın şişmesini önlemek için yinelenen öğeleri en üste taşır",
        "Win32 SendInput API'sini kullanarak aktif pencereye yerel yapıştırma otomasyonu",
        "Özel renk kodlu kategorilere ve ikon atamalarına sahip entegre not çalışma alanı",
        "Tam uzunluktaki metinleri ve görselleri seçmek, kopyalamak veya düzenlemek için Space tuşuyla hızlı önizleme",
        "Uygulama bölümlerini ayıran ve yalnızca izin verilen işlemlere erişim sağlayan güvenli çalışma yapısı",
        "Hassas veri maskeleme: ödeme kartlarını, API anahtarlarını, JWT'leri ve TC Kimlik Numaralarını otomatik olarak algılar ve maskeler",
        "Algılanan hassas içerikleri AES-256-GCM ile şifreleyen ve anahtarı Electron safeStorage ile koruyan güvenlik katmanı",
        "scrypt anahtar türetme ve AES-256-GCM kullanan şifre korumalı yedekler (.cpbackup)",
        "Aktif monitörün içinde konumunu güvenli bir şekilde hatırlayan ve geri yükleyen duyarlı, cam efektli arayüz",
        "Özelleştirilebilir global kısayol (varsayılan Ctrl+Shift+V) ve derin klavye navigasyon desteği",
        "54 birim ve uçtan uca otomasyon testiyle düzenli olarak doğrulanan kod tabanı",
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
            "Algılanan hassas pano içeriklerini AES-256-GCM ile şifreler ve anahtarı Electron safeStorage (Windows DPAPI) aracılığıyla korur.",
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
        "Kurulum ve taşınabilir paketlerin GitHub Releases üzerinden dağıtımı",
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
        "本地优先、沙盒安全的剪贴板管理器与个人笔记空间，集成历史记录、智能分类、敏感内容保护与原生 Windows 粘贴自动化。",
      longDescription:
        "ClipBoardPrime 是一款专为 Windows 工作流设计的剪贴板管理器和笔记工作区。它在本地 SQLite 数据库中记录文本、富 HTML、URL、邮箱地址、代码片段和图像。借助键盘快捷键、快速预览和原生 Win32 SendInput，可将历史内容直接粘贴到活动应用。渲染器采用沙盒与上下文隔离；检测到的敏感内容会使用 AES-256-GCM 加密，密钥由 Windows DPAPI 支持的 safeStorage 保护。",
      features: [
        "监控文本、富 HTML、URL、邮箱地址、代码片段和图像",
        "智能重复检测：将常用项目移至顶部以防止堆内存膨胀",
        "使用 Win32 SendInput API 自动安全粘贴到前台活动窗口",
        "集成的个人笔记空间，支持自定义颜色分类和图标分配",
        "使用空格键快速预览以选择、复制或编辑全文文本和图像条目",
        "安全优先架构：Electron 沙盒、严格的上下文隔离以及白名单 IPC 预加载边界",
        "敏感数据防护：自动检测并遮蔽信用卡号、API 密钥、JWT 和土耳其身份证号",
        "使用 AES-256-GCM 加密检测到的敏感内容，并通过 Electron safeStorage 保护密钥",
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
            "使用 AES-256-GCM 加密检测到的敏感剪贴板内容，并通过 Windows DPAPI 支持的 Electron safeStorage 保护密钥。",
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
        "安装版与便携版通过 GitHub Releases 分发",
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
        "PrimeTranslate; metin çevirisi, ekrandan metin okuma ve QR kod taramayı tek, hafif bir Windows uygulamasında birleştirir. Sistem tepsisinde arka planda çalışır ve özelleştirilebilir kısayollarla hızla açılır. Kayıt gerektirmeyen ücretsiz çeviri servislerini kullanabilir veya daha bağlama duyarlı sonuçlar için kendi OpenAI ya da Google Gemini API anahtarınızı ekleyebilirsiniz.",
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
        { label: "Yerel Kayıt", value: "Ayarlar ve geçmiş için Tauri Store eklentisi" },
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
        "PrimeLens, ekrandaki metni yerinde çevirmek için tasarlanmış bir Windows aracıdır. Seçtiğiniz monitör veya açık penceredeki metni Windows OCR ile cihazınızda okur ve çeviriyi özgün düzenin üzerine yerleştirir. Ücretsiz web servislerinin yanı sıra İngilizce ve Türkçe arasında tamamen çevrimdışı çalışan Bergamot çeviri motorunu destekler. Sistem tepsisi ve genel klavye kısayollarıyla hızlıca kullanılabilir.",
      features: [
        "Metni doğrudan ekranınızda çevirir ve sonuçları orijinal düzenin üzerine yerleştirir",
        "Otomatik çoklu alfabe algılama özelliğiyle yüksek hızlı yerel OCR gerçekleştirir",
        "Yerleşik Bergamot yapay zeka çeviri motoruyla çalışan tamamen çevrimdışı çeviri modu",
        "Kurulum sırasında SHA-256 bütünlük doğrulaması yapılan İngilizce ↔ Türkçe çevrimdışı çeviri paketleri",
        "Google GTX ve MyMemory API köprülerini kullanan ücretsiz web çevirisi (API anahtarı gerektirmez)",
        "Ekran yakalama esnekliği: tam monitörü yakalama veya hedef aktif pencereyi seçme",
        "DPI uyumlu çoklu monitör desteğiyle yüksek çözünürlüklü ekranlarda doğru yerleşim",
        "Gizlilik odaklı web modu: ayıklanan metni gönderirken ekran görüntüsü veya telemetri yüklemeyecek şekilde tasarlanmıştır",
        "Sistem tepsisi deneyimi: tek tıklamayla menüler, çift tıklamayla yakalama tetikleyicileri ve arka planda çalışma",
        "Aktif ekranın üst bölümünde yer alan ölçeklendirme ve yazı tipi araç çubuğu",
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
      tagline: "Ortam seslerini karıştırın, kendi kitaplığınızı oluşturun ve odak sürenizi yönetin.",
      description:
        "Cihazınızda çalışan kişisel ses stüdyosu. Doğa seslerini, beyaz gürültüyü ve müzikleri karıştırın; Pomodoro ve uyku zamanlayıcılarıyla çalışma ortamınızı düzenleyin.",
      longDescription:
        "PrimeMix; odaklanma, dinlenme ve uyku için ortam sesleri hazırlamanızı sağlayan bir Windows uygulamasıdır. Tamamen cihazınızda çalışır, kullanım verisi toplamaz ve internet bağlantısı gerektirmez. MP3, WAV, OGG, FLAC ve M4A dosyalarınızı içe aktarabilir, aynı anda üç sesi ayrı ses düzeyleriyle karıştırabilirsiniz. Pomodoro sayacı, uyku zamanlayıcısı, mini oynatıcı ve sistem tepsisi desteği günlük kullanımı kolaylaştırır.",
      features: [
        "Kendi Sesini Getir: uygulamaya doğrudan kendi MP3, WAV, OGG, FLAC veya M4A dosyalarınızı aktarın",
        "Aynı anda en fazla üç ortam sesini karıştırın",
        "Her parça için ayrı ses düzeyi ve yumuşak giriş/çıkış ayarları",
        "Esnek oynatma listesi iş akışları: ses listelerinde kategoriye göre filtreleyin veya canlı arama yapın",
        "Sevdiğiniz ortam sesi karışımlarını kaydedin ve yeniden açın",
        "Kaydedilen karışımları JSON dosyası olarak dışa veya içe aktarın",
        "Entegre verimlilik zamanlayıcıları: özelleştirilebilir 25/5 Pomodoro ve 15 dakikadan 2 saate kadar uyku zamanlayıcıları",
        "Kompakt masaüstü alanı: her zaman en üstte duran mini oynatıcı moduna geçiş",
        "Meta veri kişiselleştirme: parça başlıklarını, kategori atamalarını ve kapak resimlerini düzenleyin",
        "Sistem tepsisine küçülme, Windows ile başlama ve genel medya tuşları desteği",
        "Yerel dosyalara yalnızca izin verilen uygulama kanalları üzerinden erişen güvenli çalışma modeli",
      ],
      capabilities: [
        {
          title: "Web Audio Ses Motoru",
          description:
            "Düşük gecikmeli miksaj, ses kod çözme ve gerçek zamanlı kazanç/geçiş eğrileri için Electron içinde Web Audio API'sini kullanır.",
        },
        {
          title: "Veri Toplamadan Yerel Çalışma",
          description:
            "Tamamen yerel çalışır. Kayıt, bulut bağlantısı veya harici ses akışı gerektirmez — dosyalarınız tamamen cihazınızda kalır.",
        },
        {
          title: "Otomatik Kitaplık Güncelleme",
          description:
            "Ses dizininizdeki değişiklikleri gerçek zamanlı olarak senkronize ederek yerel klasörleri dinamik arayüz kartlarıyla eşleştirir.",
        },
        {
          title: "Güvenli Uygulama Yapısı",
          description:
            "Uygulama bölümlerini birbirinden ayırır ve yerel dosya erişimini izin verilen klasörlerle sınırlar.",
        },
      ],
      highlights: [
        "Sürüm 1.0.0 Kararlı",
        "MIT Lisansı",
        "Çevrimdışı Ortam Sesi Karıştırıcısı",
        "Yerel Ses Motoru",
      ],
      techTable: [
        { label: "Çalışma Zamanı", value: "Electron Masaüstü Kabuğu" },
        { label: "Ses Çekirdeği", value: "HTML5 Web Audio API (kazanç düğümleri, konumlandırma, ses bağlamı)" },
        { label: "Ses Çözme", value: "Yerleşik tarayıcı kod çözücüleri (MP3, WAV, Ogg, FLAC, M4A)" },
        { label: "Uygulama İletişimi", value: "İzin verilen kanallarla sınırlandırılmış güvenli köprü" },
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
        "本地运行、免打扰的个人环境音工作室。最多同时混合三路声音，使用可编辑标题、分类和封面整理个人音频库，并通过 Pomodoro 与睡眠定时器辅助专注和休息。",
      longDescription:
        "PrimeMix 是一款帮助您专注、放松和改善睡眠的 Windows 环境音混音器。它完全在本地运行，不收集使用数据，也不需要网络连接。您可以导入并整理自己的 MP3、WAV、OGG、FLAC 或 M4A 音频文件，同时混合最多三路声音并分别调整音量与淡入淡出效果。迷你播放器、封面设置、25/5 番茄钟、睡眠定时器和系统托盘控制让日常使用更方便。",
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
        "PrimeTetris, klasik blok bulmaca deneyimini modern neon görsellerle yeniden yorumlar. Windows uygulaması veya doğrudan tarayıcıda çalışan web sürümü olarak oynanabilir. Ses efektlerini ek dosya gerektirmeden çalışma sırasında üretir; Xbox, PlayStation ve genel oyun kumandalarını otomatik algılar ve yüksek skorunuzu cihazınızda saklar.",
      features: [
        "Parlayan kenarlıklar ve retro oyun tipografisiyle neon arayüz",
        "Xbox ve PlayStation kumandalarını otomatik algılayan tak-çalıştır desteği",
        "Parça düşürme, satır temizleme ve seviye atlama için düşük gecikmeli ses efektleri",
        "Açık ve akıcı karşılama ile geçiş ekranları",
        "Gerçek zamanlı izleme ve tek tıklamayla sıfırlama seçeneğine sahip dinamik yüksek skor paneli",
        "Geniş ekran ile kompakt pencere boyutları arasında anında ayarlanan duyarlı düzen",
        "Doğrudan duraklatma ekranı üzerinden erişilebilen entegre stüdyo iletişim detayları",
        "Klavye, yön tuşları ve oyun kumandası arasında tutarlı kontroller",
        "Duraklatma, devam etme, yeniden başlatma ve oyun sonu ekranları",
        "Çevrimiçi kontrol kılavuzlarıyla anında güncellenen çift dilli arayüz (İngilizce ve Türkçe)",
      ],
      capabilities: [
        {
          title: "Web Audio Ses Sentezleme",
          description:
            "Büyük ses dosyalarına ihtiyaç duymadan, osilatörler ve kazanç düğümleri kullanarak ses efektlerini çalışma zamanında prosedürel olarak üretir.",
        },
        {
          title: "Oyun Kumandası Desteği",
          description:
            "Yön pedi, sol analog çubuk, A/X, Start ve Select düğmelerini otomatik olarak eşler.",
        },
        {
          title: "Üç Farklı Sürüm",
          description:
            "Taşınabilir Windows uygulaması, kurulum paketi ve tarayıcıda çalışan web sürümü sunar.",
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
        "Tamamen tarayıcıda çalışan statik web uygulaması",
      ],
      controls: [
        { label: "Bloğu Taşı", value: "Yön Tuşları / WASD · Yön pedi / Sol analog çubuk" },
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
      longDescription: "Prime Vault, çift taraflı muhasebe ve cihaz üzerinde şifreleme temeline dayanan kişisel finans defteridir. Gelir, gider, banka hesapları, nakit, kredi kartları, yatırımlar, borçlar ve tekrarlayan işlemleri birden fazla para birimiyle takip eder.",
      features: [
        "Her işlemi otomatik eşleyen çift taraflı muhasebe prensibi",
        "Çoklu hesap yönetimi: nakit, banka, kredi kartı, yatırım ve borçlar",
        "TRY, USD, EUR, GBP ve altın temsilleri için çoklu para birimi hesapları",
        "Faiz, kısmi ödemeler ve FX dönüşümlü borç ve alacak takibi",
        "Aylık özetler, kategori analizi ve trend grafiklerini barındıran gelişmiş raporlar",
        "Akıllı hatırlatıcılar ve çevrimdışı çalışma ile tekrarlayan işlem planlaması",
        "Taşınabilir kişisel kayıtlar için PDF ve Excel raporlaması",
        "Supabase altyapısı üzerinden isteğe bağlı şifreli çoklu cihaz senkronizasyonu",
        "Sıfır bilgi güvenliği: istemci tarafı AES-256 şifreleme ve yerel öncelikli veri",
      ],
      capabilities: [
        {
          title: "Çift Taraflı Muhasebe",
          description: "Her işlemin hem hesabı hem kategoriyi etkilediği çift taraflı kayıt düzenini kullanır."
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
        "Sürüm 2.5.0",
        "Yerel öncelikli birincil çalışma alanı",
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
        { label: "Ana Gezinme", value: "Yan menü / Sekme değiştirici" },
        { label: "Hızlı Giriş", value: "Çift dokunuş / Klavye kısayolu" },
        { label: "Senkronizasyon", value: "Uygulama açılışında otomatik" }
      ]
    },
    zh: {
      category: "财务",
      tagline: "注重隐私与复式记账的个人财务保险库。",
      description: "面向 Windows 的本地优先加密个人财务账本，具备复式记账、多币种支持、债务跟踪与丰富报表。",
      longDescription: "Prime Vault 是一款以复式记账和设备端加密为基础的本地优先个人财务账本。它支持以多种货币跟踪收入、支出、银行账户、现金、信用卡、投资、债务和定期交易。",
      features: [
        "自动映射每笔交易的复式记账原理",
        "多账户管理：现金、银行、信用卡、投资与债务",
        "支持 TRY、USD、EUR、GBP 及黄金计价的多币种账户",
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
        "本地优先的主要工作空间",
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
    "primedictate",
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

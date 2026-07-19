import type { Lang } from "./config";
import type { Project } from "../data/projects";
import { projects } from "../data/projects";

type ProjectCopy = {
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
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
    },
    zh: {
      category: "系统",
      tagline: "面向 Windows 的高性能硬件监控与专业 FPS 分析。",
      description:
        "玻璃拟态桌面监控，配备零注入游戏 FPS HUD、安全远程 Web 面板、内置测速工具与可视化主题编辑器。",
      longDescription:
        "PrimeMonitor 是一款专为 Windows 10/11 设计的高性能、功耗感知型硬件监控工具。通过 LibreHardwareMonitorLib 实现 Ring-0 级内核传感器访问，集成不注入游戏进程的 RTSS Shared Memory V2 FPS 分析，采用按需驱动的多消费者架构以及加固的嵌入式 HTTP/WebSocket 服务器。具备创新的内存优化（ArrayPool）以消除垃圾回收卡顿，以及动态驱动管理以允许 GPU 进入低功耗 D3 睡眠状态。",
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
    },
    zh: {
      category: "效率",
      tagline: "面向 Windows 的高性能、安全且键盘驱动的剪贴板管理器。",
      description:
        "本地优先、沙盒安全的剪贴板管理器与个人笔记空间。集成了历史持久化、智能分类、加密数据安全保护以及原生 Windows 粘贴自动化。",
      longDescription:
        "ClipBoardPrime 是一款专为 Windows 工作流设计的专业级剪贴板管理器和笔记工作区。它在本地安全数据库中默默监控并记录文本、富 HTML、URL、邮箱地址、代码片段和图像。借助悬停聚焦卡片、丰富的键盘快捷键、空格键快速预览以及原生 Win32 SendInput 粘贴自动化，您无需切换窗口即可立即捕获和粘贴内容。所有数据均经过沙盒隔离与上下文保护，并使用硬件支持的操作系统凭据（safeStorage DPAPI）在本地进行 AES-256-GCM 加密。",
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
    },
    zh: {
      category: "效率",
      tagline: "高性能桌面翻译、高精度屏幕 OCR 与智能 QR 码解码工具。",
      description:
        "基于 React 和 Rust (Tauri) 的轻量级桌面翻译助手。集成了全局快捷键、实时剪贴板监控、本地 Windows Media OCR 以及先进的 OpenAI / Gemini API 访问支持。",
      longDescription:
        "PrimeTranslate 是一款结合了 Rust/Tauri 高性能后端与 React 精致前端的轻量级桌面翻译与屏幕工具包。它将翻译、屏幕 OCR 文本提取与 QR 码扫描无缝融合在免打扰的统一工作区中。应用常驻系统托盘，支持通过自定义全局快捷键瞬间呼出。它不仅支持快速免注册的免费翻译服务（如 Google、Bing、DeepL），还支持配置您自己的 OpenAI 和 Google Gemini API 凭据，以实现高度可定制的、结合上下文的智能翻译。",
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
    },
    zh: {
      category: "实用工具",
      tagline: "支持屏幕原位覆盖和离线模型的隐私首选 Windows 屏幕翻译器。",
      description:
        "DPI 敏感的屏幕翻译覆盖工具。在本地执行 OCR，将翻译结果直接原位覆盖在原始屏幕布局上，支持免费 Web 服务或完全离线的神经网络模型。",
      longDescription:
        "PrimeLens 是一款将隐私与效率放在首位的专业 Windows 屏幕翻译工具。无需将屏幕截图上传到远程云端，它能够捕获指定监视器或活动窗口，通过本地 Windows OCR 提取文本，并使用 DPI 自适应层将翻译结果直接原位绘制覆盖在屏幕原始版式上。它不仅支持免 API 密钥的 Web 翻译（Google GTX / MyMemory），还支持通过 Bergamot 神经网络翻译引擎进行完全离线的本地翻译（目前支持英土互译），全部由系统托盘与全局快捷键静默驱动。",
    },
  },
  primemix: {
    tr: {
      category: "Ses",
      tagline: "Gelişmiş ambient ses karıştırıcı, özel ses kitaplığı ve odak zamanlayıcıları.",
      description:
        "Yerel çalışan, dikkat dağıtmayan ses stüdyosu. Doğal sesleri, beyaz gürültüyü ve müzikleri karıştırın, kendi ses dosyalarınızı ekleyin ve Pomodoro & uyku zamanlayıcılarıyla odaklanın.",
      longDescription:
        "PrimeMix, odaklanma, rahatlama ve uyku süreçlerinizi desteklemek için tasarlanmış premium bir Windows ambient ses karıştırıcı uygulamasıdır. Çevrimiçi ses akış servislerinin aksine tamamen yerel (on-device) çalışır; veri takibi yapmaz ve internet gerektirmez. Kendi ses dosyalarınızı (MP3, WAV, OGG, FLAC, M4A) uygulamaya aktararak kişisel kütüphanenizi oluşturabilir, aynı anda üç farklı sesi bağımsız ses düzeyleriyle karıştırebilirsiniz. Focus Pomodoro (25/5 odaklanma), uyku zamanlayıcısı, mini oynatıcı modu ve sistem tepsisi entegrasyonu ile kusursuz bir ses deneyimi sunar.",
    },
    zh: {
      category: "音频",
      tagline: "高级环境音混音器、自定义音频导入器与专注时间管理器。",
      description:
        "本地运行、免打扰的个人环境音工作室。混合自然、白噪音与音乐，支持自动提取元数据导入自定义曲目，并通过集成的 Pomodoro 和睡眠定时器优化工作效率。",
      longDescription:
        "PrimeMix 是一款旨在提高专注力、放松身心和改善睡眠的 premium Windows 桌面环境音混音器。与在线流媒体服务不同，它完全在本地运行，零数据采集且完全保护隐私。它允许您导入并分类您自己的音频文件（支持 MP3, WAV, OGG, FLAC, M4A），混合多达三路环境声音并进行独立音量与渐入渐出控制。集成了迷你播放器模式、自定义封面图设计、25/5 番茄工作法专注钟和系统托盘深度联动，为您构建纯净的工作环境。",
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
    },
    zh: {
      category: "游戏",
      tagline: "具有霓虹拟态视觉和手柄支持的复古未来风街机俄罗斯方块。",
      description:
        "经典俄罗斯方块的高性能现代重塑。具备由 Web Audio API 驱动的程序化声音合成效果、动态赛博霓虹玻璃拟态 UI 以及即插即用手柄自动识别支持。",
      longDescription:
        "PrimeTetris 是一款融合了复古街机风格与现代前端技术的俄罗斯方块游戏。为流畅的帧率和极低的输入延迟而设计，采用 Electron 桌面外壳与浏览器 Canvas 2D 渲染引擎。游戏配备了霓虹偏好的玻璃拟态艺术界面、高保真 Web Audio API 声音合成（无音频文件，纯代码实时计算生成音效）、即插即用手柄识别（Xbox、PlayStation 及通用 USB/蓝牙手柄）和实时高分持久化存储，支持英土双语一键切换。",
    },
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
  };
}

export function getLocalizedProjects(lang: Lang): Project[] {
  return projects.map((p) => localizeProject(p, lang));
}

export function getLocalizedFeatured(lang: Lang): Project[] {
  return getLocalizedProjects(lang).filter((p) => p.featured);
}

export function getLocalizedProject(slug: string, lang: Lang): Project | undefined {
  const base = projects.find((p) => p.slug === slug);
  return base ? localizeProject(base, lang) : undefined;
}

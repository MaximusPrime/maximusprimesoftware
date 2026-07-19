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
      tagline: "Windows için yüksek performanslı donanım izleme.",
      description:
        "Profesyonel FPS analitiği, oyun kaplamaları, uzak web panosu, hız testi ve görsel tema editörü ile cam efektli masaüstü izleme — hassasiyet ve verimlilik için tasarlandı.",
      longDescription:
        "PrimeMonitor, Windows 10/11 için yüksek performanslı bir donanım izleme aracıdır. LibreHardwareMonitorLib ile Ring-0 sensör erişimi, oyun süreçlerine enjekte etmeden RTSS Shared Memory V2 FPS analitiği, talep odaklı çok tüketicili mimari ve uzak panolar için güçlendirilmiş gömülü HTTP/WebSocket sunucusu sunar. Masaüstü widget’ları, görev çubuğu katmanı, oyun HUD’ları, Lively Wallpaper entegrasyonu ve 18 premium tema, bağımsız .NET 8 derlemesinde bir arada gelir.",
    },
    zh: {
      category: "系统",
      tagline: "面向 Windows 的高性能硬件监控。",
      description:
        "玻璃拟态桌面监控，专业 FPS 分析、游戏覆盖层、远程 Web 面板、测速与可视化主题编辑器——为精度与效率而设计。",
      longDescription:
        "PrimeMonitor 是面向 Windows 10/11 的高性能硬件监控工具。它结合 LibreHardwareMonitorLib 的 Ring-0 传感器访问、无需注入游戏进程的 RTSS Shared Memory V2 FPS 分析、按需驱动的多消费者架构，以及用于远程面板的加固嵌入式 HTTP/WebSocket 服务器。桌面小组件、任务栏叠加、游戏 HUD、Lively Wallpaper 集成与 18 套高级主题，以自包含 .NET 8 构建交付。",
    },
  },
  clipboardprime: {
    tr: {
      category: "Verimlilik",
      tagline: "Pano geçmişi ve notlar — tek çalışma alanında.",
      description:
        "Tam geçmiş, akıllı filtreler, sabit favoriler, entegre not paneli, yerel SQLite depolama ve EN / TR / ZH yerelleştirme sunan profesyonel bir Windows pano yöneticisi.",
      longDescription:
        "ClipBoardPrime, Maximus Prime Software tarafından yayınlanan profesyonel bir Windows pano yöneticisi ve not çalışma alanıdır. Kopyaladıklarınızı yakalar; metin, görsel, URL, e-posta ve kod türlerine göre düzenler; kategoriler, favoriler, sabitleme, arama, içe/dışa aktarma ve taşınabilir veri düzeni ile tam bir not paneli sunar. Electron, better-sqlite3 ve koffi ile sistem tepsisinde çalışır.",
    },
    zh: {
      category: "效率",
      tagline: "剪贴板历史与笔记——同一精致工作区。",
      description:
        "专业 Windows 剪贴板管理器：完整历史、智能筛选、固定收藏、集成笔记面板、本地 SQLite 存储，以及 EN / TR / ZH 本地化。",
      longDescription:
        "ClipBoardPrime 是 Maximus Prime Software 出品的专业 Windows 剪贴板与笔记工作区。自动捕获复制内容，按文本、图片、URL、邮箱与代码分类，并提供分类、收藏、固定、搜索、导入/导出与便携数据布局。基于 Electron、better-sqlite3 与 koffi，驻留系统托盘，界面支持多语言。",
    },
  },
  primetranslate: {
    tr: {
      category: "Verimlilik",
      tagline: "OCR, pano izleme ve tepsi hızıyla masaüstü çeviri.",
      description:
        "Odaklı bir Windows çeviri yardımcısı — girdi çevirisi, pano izleme, OCR tanı/çevir, eklentiler ve akışı bozmayan global kısayollar.",
      longDescription:
        "PrimeTranslate, Maximus Prime Software’in masaüstü çeviri aracıdır (v3.1.0, GPLv3). Sistem tepsisi, global kısayollar ve pano farkındalığı ile girdi çevirisi, pano izleme, Windows Media OCR ile tanı/çevir, yerel geçmiş ve eklenti yüzeyi sunar. İki dilli günlük iş için: metni yakala, çevir, kopyala, devam et.",
    },
    zh: {
      category: "效率",
      tagline: "带 OCR、剪贴板监控与托盘效率的桌面翻译。",
      description:
        "专注的 Windows 翻译伴侣——输入翻译、剪贴板监控、OCR 识别/翻译、插件与不打断节奏的全局快捷键。",
      longDescription:
        "PrimeTranslate 是 Maximus Prime Software 的桌面翻译工具（v3.1.0，GPLv3）。具备系统托盘、全局快捷键与剪贴板感知，支持输入翻译、剪贴板监控、Windows Media OCR 识别与翻译、本地历史与插件扩展。适合双语日常工作：捕获文本、翻译、复制、继续。",
    },
  },
  primelens: {
    tr: {
      category: "Yardımcı araçlar",
      tagline: "Yakalama, inceleme ve netlik için hassas ekran araç seti.",
      description:
        "Büyüteç, inceleme ve temiz yakalama iş akışları sunan sade bir Windows yardımcısı.",
      longDescription:
        "PrimeLens (v1.3.0), ekrandaki netliğe odaklanan Maximus Prime Software masaüstü aracıdır: büyüt, incele ve ekranı premium, dikkat dağıtmayan bir arayüzle yakala. Piksel inceleyen tasarımcılar, arayüz hata ayıklayan geliştiriciler ve destek ekipleri için.",
    },
    zh: {
      category: "实用工具",
      tagline: "面向捕获、检视与清晰度的精密屏幕工具包。",
      description: "精致的 Windows 工具：放大、检视与干净的截取流程，无臃肿。",
      longDescription:
        "PrimeLens（v1.3.0）是 Maximus Prime Software 的桌面视觉清晰度工具：以高级、无干扰界面放大、检视并捕获屏幕。适合像素审阅的设计师、调试 UI 的开发者与需要快速光学工具的支持团队。",
    },
  },
  primemix: {
    tr: {
      category: "Ses",
      tagline: "Tepsi, uyku zamanlayıcısı ve Pomodoro’lu premium ambient karıştırıcı.",
      description:
        "Ambient katmanları karıştırın, mix kaydedin, kapak özelleştirin, uyku zamanlayıcısı veya odak Pomodoro çalıştırın — Windows için sakin bir ses stüdyosu.",
      longDescription:
        "PrimeMix, Windows için premium ambient ses karıştırıcısıdır (v1.0.0, MIT). Doğa, şehir, hayvanlar, müzik ve daha fazlasını karıştırın; en fazla üç sesi aynı anda çalın; özel mix’leri kaydedin; kapak sanatı ekleyin; uyku zamanlayıcısı veya Focus Pomodoro kullanın. Electron tabanlı, sistem tepsisi, başlangıçta çalıştırma ve EN/TR yerelleştirme ile gelir.",
    },
    zh: {
      category: "音频",
      tagline: "带托盘、睡眠定时与番茄钟的高级环境音混音器。",
      description:
        "叠加环境音、保存混音、自定义封面，使用睡眠定时或专注番茄钟——Windows 上的安静音频工作室。",
      longDescription:
        "PrimeMix 是面向 Windows 的高级环境音混音器（v1.0.0，MIT）。混合自然、城市、动物、音乐等类别；最多同时播放三路声音；保存/加载混音；自定义封面；睡眠定时与专注番茄钟。基于 Electron，支持系统托盘、开机启动与 EN/TR 本地化。",
    },
  },
  primetetris: {
    tr: {
      category: "Oyunlar",
      tagline: "Neon arayüzlü modern Tetris, tam gamepad desteğiyle.",
      description:
        "Electron ve Web Audio API ile modern Tetris — gamepad desteği, iki dilli arayüz ve üç dağıtım seçeneği (taşınabilir, kurulum, web).",
      longDescription:
        "PrimeTetris, Maximus Prime Software’in modern Tetris oyunudur. Neon arayüz, Web Audio API ses efektleri, gamepad tak-çalıştır (Xbox, PlayStation ve genel kontrolcüler), İngilizce ve Türkçe yerelleştirme, yüksek skor takibi ve net duraklatma / oyun bitti ekranları sunar. Taşınabilir .exe, Windows kurulum programı veya statik web uygulaması olarak kullanılabilir.",
    },
    zh: {
      category: "游戏",
      tagline: "霓虹界面的现代俄罗斯方块，完整手柄支持。",
      description:
        "基于 Electron 与 Web Audio API 的现代俄罗斯方块——手柄支持、双语界面与三种分发（便携、安装包、网页）。",
      longDescription:
        "PrimeTetris 是 Maximus Prime Software 的现代俄罗斯方块游戏。霓虹界面、Web Audio API 音效、手柄即插即用（Xbox、PlayStation 与通用手柄）、英/土本地化、高分记录以及清晰的暂停与结束界面。支持便携 exe、Windows 安装包或静态网页版。",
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

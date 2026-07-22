import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeMixCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Masaüstü Ses Mikseri, Ortam Sesleri ve Medya Kontrolü",
      heroSub: "Sistem tepsisinden tek tıkla çalışan, ortam sesleri üreten ve medya tuşlarını yöneten ses asistanı.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "桌面音频混音器、环境音效与媒体控制",
      heroSub: "从系统托盘一键调出的轻量级音频伴侣，支持环境音合成与 Windows 媒体键集成。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Desktop Audio Mixer, Ambient Sounds & Media Control",
    heroSub: "Lightweight audio companion accessible from system tray featuring ambient sound synthesis and multimedia key integration.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}

import type { Lang } from "./config";

export interface ProductCopy {
  heroKicker: string;
  heroSub: string;
  windowsBtn: string;
  portableBtn: string;
  websiteBtn: string;
  githubBtn: string;
}

export function getClipBoardPrimeCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Windows İçin Hızlı, Güvenli ve Klavye Odaklı Pano Yöneticisi",
      heroSub: "Pano geçmişinizi yerel SQLite veritabanında saklayın, pencere değiştirmeden Win32 SendInput ile doğrudan yapıştırın ve içeriklerinizi kategorize notlara dönüştürün.",
      windowsBtn: "Windows Kurulumu (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Official Web Site (github.io)",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "适用于 Windows 的快速、安全、键盘驱动的剪贴板管理器",
      heroSub: "在本地 SQLite 数据库中静默记录剪贴板历史，通过 Win32 SendInput 无缝粘贴，并将内容转换为分类笔记。",
      windowsBtn: "Windows 安装包 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "在线官方网站 (github.io)",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Fast, Private, Keyboard-Driven Clipboard Manager for Windows",
    heroSub: "Store clipboard history locally in SQLite, paste into active windows instantly via Win32 SendInput, and convert items into an organized notes workspace.",
    windowsBtn: "Windows Setup (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Official Web Site (github.io)",
    githubBtn: "GitHub Repository",
  };
}

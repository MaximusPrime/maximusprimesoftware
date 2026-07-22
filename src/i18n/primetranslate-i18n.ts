import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeTranslateCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Anlık Pano Çevirisi, Win32 OCR ve Yapay Zeka Desteği",
      heroSub: "Kopyalanan metinleri ve ekrandan yakalanan görselleri yerel Win32 OCR ve OpenAI / Gemini API ile anında çevirin.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "实时剪贴板翻译、Win32 OCR 与 AI 支持",
      heroSub: "结合全局热键、实时剪贴板监控、本地 Windows Media OCR 以及高级 OpenAI / Gemini API 支持的轻量级翻译助手。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Real-time Clipboard Translation, Win32 OCR & AI Power",
    heroSub: "Lightweight translation companion integrating global hotkeys, real-time clipboard monitoring, local Windows Media OCR, and advanced OpenAI / Gemini API support.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}

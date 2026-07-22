import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeLensCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Masaüstü Ekran Bölgesi Yakalama ve Anlık Metin Tanıma (OCR)",
      heroSub: "Ekranın herhangi bir bölgesini seçin, metinleri anında okuyun ve panoya kopyalayın.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "桌面屏幕区域捕获与实时文本识别 (OCR)",
      heroSub: "选择屏幕的任意区域，立即提取并识别其中的文本并自动复制到剪贴板。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Desktop Screen Region Capture & Instant OCR",
    heroSub: "Select any screen area to instantly extract, recognize, and copy text directly to your clipboard.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}

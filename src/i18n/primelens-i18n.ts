import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeLensCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Ekrandaki Metinleri Yerinde Çevirin",
      heroSub: "Monitörünüzdeki veya aktif penceredeki metni yerel OCR ile algılayın; çeviriyi özgün ekran düzeninin üzerinde, tam yerinde görüntüleyin.",
      windowsBtn: "Windows",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Deposu",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "直接在屏幕原位翻译文本",
      heroSub: "使用本地 OCR 识别显示器或活动窗口中的文字，并将译文直接覆盖在原始屏幕布局的对应位置。",
      windowsBtn: "Windows",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Translate On-Screen Text In Place",
    heroSub: "Detect text on a monitor or active window with local OCR, then display the translation directly over its original position and layout.",
    windowsBtn: "Windows",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}

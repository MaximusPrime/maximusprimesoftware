import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeMixCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Odaklanma, Dinlenme ve Uyku İçin Ortam Sesi Mikseri",
      heroSub: "Kendi ses dosyalarınızı içe aktarın, üç sesi aynı anda bağımsız olarak miksleyin; Pomodoro, uyku zamanlayıcısı ve mini oynatıcıyla kişisel atmosferinizi oluşturun.",
      windowsBtn: "Windows",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Ürün Dokümanları",
      githubBtn: "GitHub Deposu",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "用于专注、放松与睡眠的环境音混音器",
      heroSub: "导入自己的音频文件，独立控制并同时混合最多三路声音，搭配番茄钟、睡眠定时器和迷你播放器打造个人氛围。",
      windowsBtn: "Windows",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "产品文档",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Ambient Sound Mixer for Focus, Relaxation & Sleep",
    heroSub: "Import your own audio, independently mix up to three sounds, and shape a personal atmosphere with Pomodoro and sleep timers plus an always-on-top mini player.",
    windowsBtn: "Windows",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Product Docs",
    githubBtn: "GitHub Repository",
  };
}

import type { Lang } from "./config";
import type { ProductCopy } from "./clipboardprime-i18n";

export function getPrimeTetrisCopy(lang: Lang): ProductCopy {
  if (lang === "tr") {
    return {
      heroKicker: "Siber-Neon Cam Efektli ve Gamepad Destekli Klasik Arcade Tetris",
      heroSub: "Web Audio API prosedürel ses sentezleyici, retro neon tasarım ve Xbox / PlayStation kol desteği.",
      windowsBtn: "Windows İndir (.exe)",
      portableBtn: "Taşınabilir Sürüm (.exe)",
      websiteBtn: "Canlı Oyunu Oyna",
      githubBtn: "GitHub Repository",
    };
  }
  if (lang === "zh") {
    return {
      heroKicker: "赛博霓虹玻璃拟物感 Arcade 俄罗斯方块与手柄支持",
      heroSub: "结合 Web Audio API 程序化音效合成、复古霓虹界面与 Xbox / PlayStation 手柄支持的现代 Tetris 游戏。",
      windowsBtn: "Windows 下载 (.exe)",
      portableBtn: "便携版 (.exe)",
      websiteBtn: "在线试玩",
      githubBtn: "GitHub 源代码",
    };
  }
  return {
    heroKicker: "Retro-Futuristic Cyber-Neon Arcade Tetris with Gamepad Support",
    heroSub: "High-performance modern Tetris featuring procedural Web Audio API synthesis, cyber-neon glassmorphism, and plug-and-play gamepad support.",
    windowsBtn: "Download for Windows (.exe)",
    portableBtn: "Portable Edition (.exe)",
    websiteBtn: "Play Online",
    githubBtn: "GitHub Repository",
  };
}

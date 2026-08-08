import type { Lang } from "./config";

type EngineCopy = {
  name: string;
  badge: string;
  description: string;
};

type PipelineStep = {
  number: string;
  title: string;
  description: string;
};

export type PrimeDictateCopy = {
  navOverview: string;
  navPipeline: string;
  navEngines: string;
  navWorkflow: string;
  navPrivacy: string;
  navGallery: string;
  download: string;
  repository: string;
  badge: string;
  heroTitle: string;
  heroBody: string;
  metricPrivacy: string;
  metricPrivacyValue: string;
  metricHardware: string;
  metricHardwareValue: string;
  metricProviders: string;
  metricProvidersValue: string;
  metricWorkflow: string;
  metricWorkflowValue: string;
  workflowKicker: string;
  workflowTitle: string;
  workflowBody: string;
  workflowPoints: string[];
  overlayAlt: string;
  pipelineKicker: string;
  pipelineTitle: string;
  pipelineBody: string;
  pipeline: PipelineStep[];
  enginesKicker: string;
  enginesTitle: string;
  enginesBody: string;
  engines: EngineCopy[];
  featuresTitle: string;
  privacyKicker: string;
  privacyTitle: string;
  privacyBody: string;
  privacyPoints: string[];
  architectureTitle: string;
  requirementsTitle: string;
};

const copy: Record<Lang, PrimeDictateCopy> = {
  en: {
    navOverview: "Overview",
    navPipeline: "Pipeline",
    navEngines: "Engines",
    navWorkflow: "Workflow",
    navPrivacy: "Privacy",
    navGallery: "Gallery",
    download: "Windows releases",
    repository: "GitHub Repository",
    badge: "Private Windows Dictation",
    heroTitle: "Speak naturally. Write anywhere.",
    heroBody: "A system-wide voice workspace that turns speech into polished text with verified local GPU acceleration and an optional, independently configured AI refinement stage.",
    metricPrivacy: "Default mode",
    metricPrivacyValue: "Local-first",
    metricHardware: "Local engines",
    metricHardwareValue: "CPU · CUDA · Vulkan",
    metricProviders: "Cloud STT",
    metricProvidersValue: "3 providers",
    metricWorkflow: "Access",
    metricWorkflowValue: "Global hotkey",
    workflowKicker: "Built for daily flow",
    workflowTitle: "Dictate quickly without losing context",
    workflowBody: "Choose Toggle or Push-to-Talk, watch the unobtrusive floating control, and keep working while transcription finalizes safely in the background.",
    workflowPoints: [
      "Live hotkey validation and state-aware tray controls",
      "Adaptive voice detection for quiet and short speech",
      "Timed TXT, SRT, VTT, and JSON media exports",
      "Searchable local history and privacy-safe diagnostics",
    ],
    overlayAlt: "PrimeDictate floating dictation control",
    pipelineKicker: "Two-stage architecture",
    pipelineTitle: "Transcription and refinement stay independent",
    pipelineBody: "PrimeDictate does not lock speech recognition and text processing to one vendor. Choose the best engine for each stage—or keep the complete workflow on your device.",
    pipeline: [
      { number: "01", title: "Capture", description: "Start from any Windows application with a configurable toggle or hold-to-talk shortcut." },
      { number: "02", title: "Transcribe", description: "Use verified Vulkan, NVIDIA CUDA, local CPU, or an explicitly selected cloud STT model." },
      { number: "03", title: "Refine & deliver", description: "Apply local rules or a separate AI model, then safely return the text to the original window." },
    ],
    enginesKicker: "Flexible inference",
    enginesTitle: "Use the hardware and provider that fit the moment",
    enginesBody: "Local engines prioritize privacy and predictable cost. Cloud engines remain available when portability or model capability matters more.",
    engines: [
      { name: "AMD / Vulkan", badge: "Verified", description: "Bundled whisper.cpp v1.9.2 runtime with SHA-256 integrity checks and runtime GPU detection." },
      { name: "NVIDIA CUDA", badge: "Local GPU", description: "faster-whisper acceleration through CUDA and cuDNN for supported NVIDIA hardware." },
      { name: "Multi-core CPU", badge: "Private", description: "Local int8 inference for Windows systems without a compatible discrete GPU." },
      { name: "Cloud STT", badge: "Optional", description: "Explicit Groq, OpenAI Transcribe, or Gemini Audio selection with no silent upload path." },
    ],
    featuresTitle: "A complete dictation workspace",
    privacyKicker: "Privacy boundary",
    privacyTitle: "Your microphone is local unless you decide otherwise",
    privacyBody: "Local processing is the default. Cloud services are visible choices, credentials remain protected by Windows, and fallback uploads require explicit permission.",
    privacyPoints: [
      "API keys are stored in Windows Credential Manager—not plaintext JSON.",
      "Cloud fallback is disabled until the user explicitly enables it.",
      "History can be disabled and remains under the current Windows profile.",
      "Safe paste aborts when the original target window cannot be restored.",
    ],
    architectureTitle: "Technology and architecture",
    requirementsTitle: "System requirements",
  },
  tr: {
    navOverview: "Genel Bakış",
    navPipeline: "İşlem Hattı",
    navEngines: "Motorlar",
    navWorkflow: "İş Akışı",
    navPrivacy: "Gizlilik",
    navGallery: "Galeri",
    download: "Windows sürümleri",
    repository: "GitHub Deposu",
    badge: "Gizlilik Odaklı Windows Dikte",
    heroTitle: "Doğal konuşun. Her yerde yazın.",
    heroBody: "Konuşmayı doğrulanmış yerel GPU hızlandırmasıyla düzenli metne dönüştüren; isteğe bağlı ve bağımsız yapılandırılan AI düzenleme aşamasına sahip sistem geneli ses çalışma alanı.",
    metricPrivacy: "Varsayılan mod",
    metricPrivacyValue: "Yerel öncelikli",
    metricHardware: "Yerel motorlar",
    metricHardwareValue: "CPU · CUDA · Vulkan",
    metricProviders: "Bulut STT",
    metricProvidersValue: "3 sağlayıcı",
    metricWorkflow: "Erişim",
    metricWorkflowValue: "Global kısayol",
    workflowKicker: "Günlük akış için tasarlandı",
    workflowTitle: "Bağlamınızı kaybetmeden hızla dikte edin",
    workflowBody: "Aç/Kapat veya Bas-Konuş modunu seçin, sade yüzen kontrolü izleyin ve transkripsiyon arka planda güvenle tamamlanırken çalışmayı sürdürün.",
    workflowPoints: [
      "Canlı kısayol doğrulama ve duruma duyarlı tepsi kontrolleri",
      "Sessiz ve kısa konuşmalar için uyarlanabilir ses algılama",
      "Zaman kodlu TXT, SRT, VTT ve JSON medya çıktıları",
      "Aranabilir yerel geçmiş ve gizlilik güvenli tanılama",
    ],
    overlayAlt: "PrimeDictate yüzen dikte kontrolü",
    pipelineKicker: "İki aşamalı mimari",
    pipelineTitle: "Transkripsiyon ve düzenleme birbirinden bağımsız",
    pipelineBody: "PrimeDictate ses tanıma ile metin işlemeyi tek sağlayıcıya kilitlemez. Her aşama için en uygun motoru seçebilir veya tüm iş akışını cihazınızda tutabilirsiniz.",
    pipeline: [
      { number: "01", title: "Kaydet", description: "Yapılandırılabilir aç/kapat veya bas-konuş kısayoluyla herhangi bir Windows uygulamasından başlayın." },
      { number: "02", title: "Yazıya çevir", description: "Doğrulanmış Vulkan, NVIDIA CUDA, yerel CPU veya açıkça seçilmiş bulut STT modelini kullanın." },
      { number: "03", title: "Düzenle ve ilet", description: "Yerel kuralları ya da ayrı bir AI modelini uygulayın; metni asıl pencereye güvenle geri gönderin." },
    ],
    enginesKicker: "Esnek çıkarım",
    enginesTitle: "O ana uygun donanımı ve sağlayıcıyı kullanın",
    enginesBody: "Yerel motorlar gizliliği ve öngörülebilir maliyeti önceler. Taşınabilirlik veya model yeteneği gerektiğinde bulut seçenekleri görünür biçimde kullanılabilir.",
    engines: [
      { name: "AMD / Vulkan", badge: "Doğrulandı", description: "SHA-256 bütünlük kontrolü ve çalışma anında GPU algılaması sunan dahili whisper.cpp v1.9.2 motoru." },
      { name: "NVIDIA CUDA", badge: "Yerel GPU", description: "Desteklenen NVIDIA donanımında CUDA ve cuDNN üzerinden faster-whisper hızlandırması." },
      { name: "Çok çekirdekli CPU", badge: "Gizli", description: "Uyumlu ayrık GPU bulunmayan Windows sistemleri için yerel int8 çıkarım." },
      { name: "Bulut STT", badge: "İsteğe bağlı", description: "Gizli yükleme yolu olmadan açık Groq, OpenAI Transcribe veya Gemini Audio seçimi." },
    ],
    featuresTitle: "Eksiksiz bir dikte çalışma alanı",
    privacyKicker: "Gizlilik sınırı",
    privacyTitle: "Siz aksini seçmedikçe mikrofonunuz yerelde kalır",
    privacyBody: "Yerel işleme varsayılandır. Bulut servisleri görünür seçimlerdir, kimlik bilgileri Windows tarafından korunur ve fallback yüklemeleri açık izin gerektirir.",
    privacyPoints: [
      "API anahtarları düz JSON yerine Windows Kimlik Bilgisi Yöneticisi'nde saklanır.",
      "Kullanıcı açıkça etkinleştirene kadar bulut fallback kapalıdır.",
      "Geçmiş kapatılabilir ve mevcut Windows profilinin altında kalır.",
      "Asıl hedef pencere geri getirilemezse güvenli yapıştırma iptal edilir.",
    ],
    architectureTitle: "Teknoloji ve mimari",
    requirementsTitle: "Sistem gereksinimleri",
  },
  zh: {
    navOverview: "概览",
    navPipeline: "流程",
    navEngines: "引擎",
    navWorkflow: "工作流",
    navPrivacy: "隐私",
    navGallery: "图库",
    download: "Windows 版本",
    repository: "GitHub 仓库",
    badge: "隐私优先的 Windows 听写",
    heroTitle: "自然说话，随处输入。",
    heroBody: "系统级语音工作区，借助经过验证的本地 GPU 加速将语音转换为精炼文本，并可选用独立配置的 AI 润色阶段。",
    metricPrivacy: "默认模式",
    metricPrivacyValue: "本地优先",
    metricHardware: "本地引擎",
    metricHardwareValue: "CPU · CUDA · Vulkan",
    metricProviders: "云端 STT",
    metricProvidersValue: "3 个服务商",
    metricWorkflow: "访问方式",
    metricWorkflowValue: "全局快捷键",
    workflowKicker: "为日常工作而设计",
    workflowTitle: "快速听写，不打断当前工作",
    workflowBody: "可选择切换模式或按住说话，通过简洁的浮动控件掌握状态，并在转录安全地于后台完成时继续工作。",
    workflowPoints: [
      "实时快捷键验证与状态感知托盘控制",
      "适合轻声和短语音的自适应语音检测",
      "带时间轴的 TXT、SRT、VTT 与 JSON 导出",
      "可搜索本地历史与隐私安全诊断",
    ],
    overlayAlt: "PrimeDictate 浮动听写控件",
    pipelineKicker: "两阶段架构",
    pipelineTitle: "转录与润色彼此独立",
    pipelineBody: "PrimeDictate 不会将语音识别和文本处理锁定到同一家服务商。可为每个阶段选择最佳引擎，也可将整个流程保留在设备本地。",
    pipeline: [
      { number: "01", title: "采集", description: "使用可配置的切换或按住说话快捷键，从任何 Windows 应用开始。" },
      { number: "02", title: "转录", description: "使用经过验证的 Vulkan、NVIDIA CUDA、本地 CPU 或明确选择的云端 STT 模型。" },
      { number: "03", title: "润色并送达", description: "应用本地规则或独立 AI 模型，再将文本安全送回原窗口。" },
    ],
    enginesKicker: "灵活推理",
    enginesTitle: "根据场景选择合适的硬件和服务",
    enginesBody: "本地引擎优先保护隐私并控制成本；需要便携性或更强模型能力时，可明确选择云端引擎。",
    engines: [
      { name: "AMD / Vulkan", badge: "已验证", description: "内置 whisper.cpp v1.9.2，提供 SHA-256 完整性校验与运行时 GPU 检测。" },
      { name: "NVIDIA CUDA", badge: "本地 GPU", description: "在支持的 NVIDIA 硬件上通过 CUDA 和 cuDNN 加速 faster-whisper。" },
      { name: "多核 CPU", badge: "私密", description: "适用于无兼容独立 GPU 的 Windows 设备的本地 int8 推理。" },
      { name: "云端 STT", badge: "可选", description: "明确选择 Groq、OpenAI Transcribe 或 Gemini Audio，不存在静默上传路径。" },
    ],
    featuresTitle: "完整的听写工作区",
    privacyKicker: "隐私边界",
    privacyTitle: "除非您主动选择，否则麦克风数据始终留在本地",
    privacyBody: "默认使用本地处理。云服务是可见选项，凭据由 Windows 保护，云端回退上传需要明确授权。",
    privacyPoints: [
      "API 密钥存储于 Windows 凭据管理器，而不是明文 JSON。",
      "在用户明确启用前，云端回退始终关闭。",
      "历史记录可关闭，并保留在当前 Windows 用户配置中。",
      "无法恢复原目标窗口时，安全粘贴会自动取消。",
    ],
    architectureTitle: "技术与架构",
    requirementsTitle: "系统要求",
  },
};

export function getPrimeDictateCopy(lang: Lang): PrimeDictateCopy {
  return copy[lang];
}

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
  benefits: [string, string][];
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
    navPipeline: "How it works",
    navEngines: "Engines",
    navWorkflow: "Quick guide",
    navPrivacy: "Privacy",
    navGallery: "Gallery",
    download: "Windows releases",
    repository: "GitHub Repository",
    badge: "Private Windows Dictation",
    heroTitle: "Write with your voice.",
    heroBody: "Press a shortcut and speak. PrimeDictate types your words where you were working. Keep speech recognition and editing on your PC or choose a cloud service for either step.",
    metricPrivacy: "Default mode",
    metricPrivacyValue: "Local first",
    metricHardware: "Local engines",
    metricHardwareValue: "CPU · CUDA · Vulkan",
    metricProviders: "Cloud transcription",
    metricProvidersValue: "3 providers",
    metricWorkflow: "Access",
    metricWorkflowValue: "Keyboard shortcut",
    workflowKicker: "Quick guide",
    workflowTitle: "Your first dictation",
    workflowBody: "Start with a local model to keep your audio on your PC.",
    workflowPoints: [
      "Select a microphone and download a local speech model.",
      "Choose a shortcut and save your settings with Ctrl+S.",
      "Place the cursor in a text field. Hold your shortcut to speak in Push-to-Talk mode, then release it to finish.",
      "If the active window changes, check your local history for the transcript.",
    ],
    overlayAlt: "PrimeDictate floating dictation control",
    pipelineKicker: "Two-stage architecture",
    pipelineTitle: "Choose where each step runs",
    pipelineBody: "Transcribe locally and send only the resulting text for cloud editing, or keep both steps on your computer.",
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
    featuresTitle: "What can you do with PrimeDictate?",
    benefits: [
      ["Dictate anywhere", "Write with your voice without leaving the app you’re using."],
      ["Smart editing", "Turn spoken thoughts into clear, polished text."],
      ["Audio and video", "Create transcripts or subtitles from your recordings."],
      ["Dictation history", "Search past dictations and reuse your text."],
    ],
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
    navPipeline: "Nasıl çalışır?",
    navEngines: "Motorlar",
    navWorkflow: "Kullanım rehberi",
    navPrivacy: "Gizlilik",
    navGallery: "Galeri",
    download: "Windows sürümleri",
    repository: "GitHub Deposu",
    badge: "Gizlilik Odaklı Windows Dikte",
    heroTitle: "Sesinizle yazın.",
    heroBody: "Kısayola basın ve konuşun. PrimeDictate söylediklerinizi açık belgenize, e-postanıza veya mesajınıza yazar. Ses tanıma ve metin düzenleme işlemlerini tamamen bilgisayarınızda yapabilirsiniz.",
    metricPrivacy: "Varsayılan mod",
    metricPrivacyValue: "Yerel işlem",
    metricHardware: "Yerel motorlar",
    metricHardwareValue: "CPU · CUDA · Vulkan",
    metricProviders: "Bulutta ses tanıma",
    metricProvidersValue: "3 sağlayıcı",
    metricWorkflow: "Erişim",
    metricWorkflowValue: "Klavye kısayolu",
    workflowKicker: "Kullanım rehberi",
    workflowTitle: "İlk metninizi yazdırın",
    workflowBody: "Ses kaydının bilgisayarınızda kalması için yerel bir modelle başlayın.",
    workflowPoints: [
      "Mikrofonunuzu seçin ve yerel bir ses tanıma modeli indirin.",
      "Bas-Konuş için bir kısayol belirleyin. Ayarları Ctrl+S ile kaydedin.",
      "İmleci yazı alanına getirin. Kısayolu basılı tutarak konuşun ve bitirdiğinizde tuşu bırakın.",
      "Bu sırada başka bir pencereye geçtiyseniz metni yerel geçmişte bulabilirsiniz.",
    ],
    overlayAlt: "PrimeDictate yüzen dikte kontrolü",
    pipelineKicker: "İki aşamalı mimari",
    pipelineTitle: "Ses ve metin için ayrı seçim yapın",
    pipelineBody: "Sesi bilgisayarınızda yazıya çevirip yalnızca metni düzenleme için buluta gönderebilirsiniz. İsterseniz her iki işlemi de cihazınızda yapabilirsiniz.",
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
    featuresTitle: "PrimeDictate ile neler yapabilirsiniz?",
    benefits: [
      ["Her yerde dikte", "Kullandığınız uygulamadan ayrılmadan konuşarak yazın."],
      ["Akıllı metin düzenleme", "Konuşmanızı daha akıcı ve düzenli bir metne dönüştürün."],
      ["Ses ve video kayıtları", "Kayıtlarınızdan metin veya altyazı oluşturun."],
      ["Dikte geçmişi", "Önceki metinlerinizi arayın ve yeniden kullanın."],
    ],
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
};

export function getPrimeDictateCopy(lang: Lang): PrimeDictateCopy {
  return copy[lang];
}

import type { Lang } from "./config";

export function getPrimeLensCopy(lang: Lang) {
  return lang === "tr" ? {
    heroKicker: "Çeviriyi metnin olduğu yerde okuyun.",
    heroSub: "Bir uygulama menüsünü, hata mesajını veya belgedeki bir paragrafı seçin. PrimeLens çeviriyi doğrudan seçtiğiniz metnin üzerinde gösterir. Kopyalayıp başka bir pencereye geçmeniz gerekmez.",
    websiteBtn: "Kullanım rehberi",
    steps: [
      ["Alanı seçin", "Ctrl + Alt + T ile çevirmek istediğiniz alanı çizin veya bir monitör seçin. Açık pencerenin tamamı için Ctrl + Alt + W tuşlarına basın."],
      ["Orijinaliyle karşılaştırın", "Çeviriyi okurken boşluk tuşunu basılı tutun. Orijinal metni görürsünüz. Tuşu bıraktığınızda çeviri geri gelir."],
      ["İstediğiniz kısmı alın", "Bir bölümü seçip Ctrl + C ile kopyalayın. Seçim yapmazsanız çevirinin tamamı kopyalanır. Esc ile ekranınıza dönün."],
    ],
    privacy: "PrimeLens yazıyı bilgisayarınızda tanır. Web çevirisinde tanınan metin ve dil bilgileri çeviri hizmetine gönderilir. Otomatik mod da yerel çeviri mümkün olmadığında web’e geçebilir. Özel belgeler için İngilizce ve Türkçe arasında çevrimdışı çeviriyi seçebilirsiniz.",
    offline: "Tepsi simgesine çift tıklayarak ayarları açın. Hedef dili seçin, ardından gelişmiş ayarlarda OCR dilini ekrandaki metnin diline ayarlayın. Çevrimdışı modeller bölümünden İngilizce–Türkçe paketini indirip Bergamot çevrimdışı modunu seçin. İlk indirme için internet gerekir. Bu modda çeviri yapılamazsa metin web’e gönderilmez.",
  } : {
    heroKicker: "Read translations right where the text appears.",
    heroSub: "Select a menu, an error message or a paragraph in a document. PrimeLens places the translation over the original text so you can keep reading without switching windows.",
    websiteBtn: "Quick guide",
    steps: [
      ["Choose an area", "Press Ctrl + Alt + T to draw a rectangle or choose a monitor. Press Ctrl + Alt + W to translate the active window."],
      ["Compare the original", "Hold the space bar to see the original text. Release it to return to the translation."],
      ["Keep what you need", "Select a passage and press Ctrl + C to copy it. With nothing selected, you’ll copy the entire translation. Press Esc to close it."],
    ],
    privacy: "PrimeLens reads text on your computer. Web translation sends the extracted text and language settings to the translation service. Automatic mode can also use the web when local translation is unavailable. For private documents, choose offline translation between English and Turkish.",
    offline: "Double-click the tray icon to open Settings. Choose the target language, then set the OCR language under Advanced settings to match the original. Install the English–Turkish pack under Offline models and select Bergamot · Offline. The initial download requires internet access. In this mode, failed translations never fall back to the web.",
  };
}

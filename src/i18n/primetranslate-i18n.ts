import type { Lang } from "./config";

export function getPrimeTranslateCopy(lang: Lang) {
  return lang === "tr" ? {
    heroKicker: "Farklı çevirileri tek bakışta karşılaştırın.",
    heroSub: "Bir e-postadaki cümleyi seçin veya ekrandaki yazıyı yakalayın. PrimeTranslate farklı çevirileri aynı panelde gösterir. Size en doğal gelen ifadeyi dinleyin ya da kopyalayın.",
    websiteBtn: "Kullanım rehberi",
    benefits: [
      ["Seçili metni çevirin", "Kendi kısayolunuzla bir kelimeyi veya paragrafı çeviri paneline taşıyın."],
      ["Görseldeki yazıyı alın", "Kopyalayamadığınız bir metni ekranda işaretleyip yazıya dönüştürün."],
      ["Telaffuzu dinleyin", "Orijinal metni ve çeviriyi Windows sesleriyle istediğiniz hızda dinleyin."],
      ["QR kodu okuyun", "Ekrandaki QR kodun içeriğini telefonunuza gerek kalmadan kopyalayın."],
    ],
    guideTitle: "İki dil arasında kolayca geçiş yapın.",
    steps: [
      ["Dillerinizi seçin", "Tepsi simgesine çift tıklayın. Çeviri ayarlarında kaynak dili otomatik, hedef dili Türkçe, ikinci hedef dili İngilizce seçin."],
      ["Bir kısayol belirleyin", "Kısayol ayarlarında seçili metni çevirme işlemini seçin. Kullanmak istediğiniz tuşlara birlikte basıp kaydedin."],
      ["İki yönde de deneyin", "İngilizce bir cümleyi seçip kısayolunuza basın. Türkçe karşılıkları görürsünüz. Türkçe bir cümle seçtiğinizde ise sonuçlar İngilizce gelir."],
    ],
    questions: [
      ["Tek bir kelime yanlış dile çevriliyor. Ne yapabilirim?","Otomatik dil algılama kısa metinlerde yanılabilir. Kaynak dili elle seçin veya kelimeyi cümlesiyle birlikte çevirin. Hedef ve ikinci hedef dil ayarlarını kontrol edin."],
      ["Hangi çeviri servislerini kullanabilirim?", "Yeni kurulumlarda Google ve Yandex açıktır. İkisi için de API anahtarı gerekmez. Servis ayarlarından sıralamayı değiştirebilir, Bing, DeepL, Gemini veya OpenAI ekleyebilirsiniz. Ek servisler anahtar ya da ücretli hesap gerektirebilir."],
      ["İnternet bağlantısı ne zaman gerekir?", "Ekrandaki yazıyı okuma ve seslendirme, gerekli dil paketleri yüklüyse bilgisayarınızda çalışır. Çeviri için internet gerekir. Çevirdiğiniz metin etkin çeviri servislerinin her birine gönderilir."],
      ["Çevirilerimi tekrar görebilir miyim?", "Eski çevirilerinizi Geçmiş bölümünde bulabilirsiniz. Yeni çevirilerin kaydedilmesini istemiyorsanız çeviri ayarlarından geçmişi kapatın."],
    ],
  } : {
    heroKicker: "Compare translations at a glance.",
    heroSub: "Select a sentence in an email or capture text on your screen. PrimeTranslate shows different translations in one panel. Listen to the results or copy the phrasing that feels right.",
    websiteBtn: "Quick guide",
    benefits: [
      ["Translate selected text", "Bring a word or a paragraph into the translation panel with a shortcut you choose."],
      ["Read text in images", "Select an area of your screen to extract text you can’t copy."],
      ["Hear the pronunciation", "Listen to the original and the translation at your own pace with Windows voices."],
      ["Scan QR codes", "Read and copy the contents of an on-screen QR code without reaching for your phone."],
    ],
    guideTitle: "Switch between two languages automatically.",
    steps: [
      ["Choose your languages", "Double-click the tray icon. Under Translate, set the source to Auto Detect, the target to English and the secondary target to Turkish."],
      ["Set a shortcut", "Under Hotkey, choose Selection Translation. Press your preferred key combination and save it."],
      ["Try both directions", "Select a Turkish sentence and press your shortcut to see English translations. Select an English sentence and the results appear in Turkish."],
    ],
    questions: [
      ["Why does a single word translate into the wrong language?","Short samples can confuse language detection. Set the source language manually or select the whole sentence. Check both the primary and secondary target languages."],
      ["Which translation services can I use?", "Google and Yandex are enabled by default and require no API key. Under Service, reorder providers or add Bing, DeepL, Gemini or OpenAI. Additional services may require a key or paid account."],
      ["When do I need an internet connection?", "Screen recognition and speech work on your PC with the appropriate language packs installed. Translation needs an internet connection. Each enabled translation service receives the text you translate."],
      ["Can I revisit earlier translations?", "Open History to find previous translations. To stop saving new translations, enable Disable History under Translate."],
    ],
  };
}

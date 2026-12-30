import type { Lang } from "./config";

export function getClipBoardPrimeCopy(lang: Lang) {
  return lang === "tr" ? {
    heroKicker: "Tekrar bulun.",
    heroAccent: "Hızla yapıştırın.",
    heroSub: "Ctrl + Shift + V ile pano geçmişinizi açın. Daha önce kopyaladığınız bir adresi, bağlantıyı veya yanıtı bulup yapıştırın ya da not olarak saklayın.",
    guideLabel: "Kullanım rehberi",
    benefits: [
      ["Geçmişte arayın", "Metinleri, bağlantıları ve görselleri türe göre filtreleyin."],
      ["Sık kullandıklarınızı sabitleyin", "Önemli kayıtlarınız otomatik temizlikten etkilenmesin."],
      ["Metni nota dönüştürün", "Web sayfalarındaki listeleri not olarak kaydedin. Tümü görünümünde notları sürükleyerek sıralayın."],
      ["Yerel olarak saklayın", "Pano geçmişinizi hesap açmadan bilgisayarınızda tutun."],
    ],
    guideTitle: "Bir adresi üç adımda yeniden kullanın.",
    steps: [
      ["Ctrl + Shift + V", "Panoyu açın", "Önceki kopyalarınız en yeniden en eskiye sıralanır."],
      ["Ctrl + F", "Adresi bulun", "Aramaya “sokak” yazın ve eşleşen metni seçin."],
      ["Enter", "Metni yapıştırın", "Seçtiğiniz adres daha önce çalıştığınız pencereye eklenir."],
    ],
    questions: [
      ["Ctrl + Shift + V başka bir işlem yapıyor. Nasıl değiştiririm?","Ayarlar’da panoyu açma kısayoluna kullanılmayan bir tuş birleşimi atayın. Bir metin kopyalayın, yeni kısayolla listeyi açın ve Ctrl + F ile metni arayın."],
      ["Görselleri nasıl tekrar kullanırım?", "Geçmişi görsellere göre filtreleyin. İstediğiniz görseli yeniden panoya kopyalayın ve belgenize yapıştırın."],
      ["ClipBoardPrime’ı nasıl güncellerim?", "v1.0.7 ve üzeri sürümlerde Ayarlar → Hakkında bölümünden güncellemeleri kontrol edin. Yeni sürüm varsa “Güncelle ve yeniden başlat” düğmesine basın. Daha eski bir sürüm kullanıyorsanız uygulamayı sistem tepsisinden kapatıp kullandığınız paketi indirin. Taşınabilir sürümde yalnızca EXE dosyasını değiştirin ve data klasörünü koruyun."],
      ["Tümünü Sil hangi kayıtları siler?", "Pano veya Notlar’da geçerli arama ve filtrelerle eşleşen tüm sayfalardaki kayıtları siler. Sabitlenenler de dahildir. Onaylamadan önce kayıt sayısını kontrol edin."],
      ["Uygulama hangi dilleri destekliyor?", "Türkçe, İngilizce, Brezilya Portekizcesi ve Basitleştirilmiş Çince."],
      ["Bir metni nasıl nota dönüştürürüm?", "Pano geçmişinde metni seçip N tuşuna basın. Kategoriyi seçip kaydedin. Notlarınızı açmak için Ctrl + Shift + N kısayolunu kullanın."],
      ["Hassas bilgiler nasıl korunur?", "Geçmişiniz bilgisayarınızda saklanır. İsteğe bağlı koruma açıkken uygulama hassas olarak algıladığı metinleri maskeler ve şifreler. Algılanmayan metinler, görseller ve notlar uygulama tarafından şifrelenmez."],
      ["Geçmişimi başka bir bilgisayara taşıyabilir miyim?", "Parola korumalı bir yedek oluşturun. Yedek dosyasını yeni bilgisayara taşıyıp ClipBoardPrime üzerinden geri yükleyin."],
    ],
  } : {
    heroKicker: "Find it again.",
    heroAccent: "Paste it faster.",
    heroSub: "A link from yesterday, a delivery address or a reply you use often. Search your clipboard history, paste into the window you were using or save the text as a note.",
    guideLabel: "Quick guide",
    benefits: [
      ["Search your history", "Filter copied items by type to find text, links and images."],
      ["Pin important items", "Keep useful clips safe from automatic cleanup."],
      ["Turn text into notes", "Save lists from web pages as notes. Drag notes in All to arrange them independently of their categories."],
      ["Keep history local", "Store your clipboard on your PC without creating an account."],
    ],
    guideTitle: "Reuse a delivery address in three steps.",
    steps: [
      ["Ctrl + Shift + V", "Open your clipboard", "Your most recent copies appear first."],
      ["Ctrl + F", "Find the address", "Search for “street” and select the matching text."],
      ["Enter", "Paste the text", "The address appears in the window you were using."],
    ],
    questions: [
      ["What if Ctrl + Shift + V already does something else?","Assign an unused combination to the clipboard in Settings. Copy a sentence, open the list with the new shortcut and use Ctrl + F to find it."],
      ["How do I reuse images?", "Filter your history by image, copy the image back to your clipboard and paste it into your document."],
      ["How do I update ClipBoardPrime?", "On v1.0.7 or later, open Settings → About and check for updates. Choose Update and restart when a new version is available. For earlier versions, exit from the system tray and download your current edition. For Portable, replace only the EXE and keep the data folder."],
      ["What does Delete All remove?", "In Clipboard or Notes, it removes items matching the current search and filters across all pages, including pinned items. Check the count before confirming."],
      ["Which languages are available?", "English, Turkish, Brazilian Portuguese and Simplified Chinese."],
      ["How do I turn text into a note?", "Select the text in your history and press N. Choose a category and save. Press Ctrl + Shift + N to open Notes."],
      ["How is sensitive information protected?", "Your history stays on your PC. Optional protection masks and encrypts text the app identifies as sensitive. The app does not encrypt unflagged text, images or notes."],
      ["Can I move my history to another computer?", "Create a password-protected backup, transfer the file to your new computer and restore it in ClipBoardPrime."],
    ],
  };
}

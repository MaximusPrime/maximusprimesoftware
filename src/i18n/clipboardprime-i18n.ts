import type { Lang } from "./config";

export function getClipBoardPrimeCopy(lang: Lang) {
  return lang === "tr" ? {
    heroKicker: "Tekrar bulun.",
    heroAccent: "Hızla yapıştırın.",
    heroSub: "Ctrl + Shift + V ile pano geçmişinizi açın. Daha önce kopyaladığınız bir adresi, bağlantıyı veya yanıtı bulup yapıştırın ya da not olarak saklayın.",
    guideLabel: "Kullanım rehberi",
    benefits: [
      ["Geçmişte arayın", "Metinleri, bağlantıları ve görselleri türe göre filtreleyin."],
      ["Sık kullandıklarınızı sabitleyin", "Ayarlar → Pano bölümünde sabitlenenleri ve favorileri otomatik temizliğin dışında tutabilirsiniz."],
      ["Metni nota dönüştürün", "Kopyaladığınız metni not olarak kaydedin. Notları renkli kategorilere ayırın ve tam ekran önizlemede düzenleyin."],
      ["Pano izlemeyi duraklatın", "Sistem tepsisinde “Panoyu izle” seçeneğini kapatın. Windows’ta kopyalama ve yapıştırma çalışmaya devam eder."],
    ],
    guideTitle: "Bir adresi üç adımda yeniden kullanın.",
    steps: [
      ["Ctrl + Shift + V", "Panoyu açın", "Önceki kopyalarınız en yeniden en eskiye sıralanır."],
      ["Ctrl + F", "Adresi bulun", "Aramaya “sokak” yazın ve eşleşen metni seçin."],
      ["Enter", "Metni yapıştırın", "Seçtiğiniz adres daha önce çalıştığınız pencereye eklenir."],
    ],
    questions: [
      ["Pano izlemeyi yeniden açtığımda ne kaydedilir?", "Duraklatma ayarı uygulamayı kapatıp açsanız da korunur. Sistem tepsisinden veya Ayarlar → Gelişmiş bölümünden izlemeyi açtığınızda panodaki mevcut içerik atlanır. Kayıt bir sonraki kopyalamayla başlar."],
      ["Kompakt ve Geniş modlar arasında nasıl geçiş yaparım?", "Sistem tepsisinden veya Ayarlar → Genel bölümünden bir mod seçin. Her mod kendi boyutunu ve konumunu hatırlar. Pencereyi fare imlecinin yanında açmak kayıtlı konumu değiştirmez."],
      ["Kartlardaki düğmeleri değiştirebilir miyim?", "Ayarlarda arama yaparak Pano ve Notlar için ayrı ayrı kart işlemlerini seçebilirsiniz. Not kartlarındaki işlemlerin sırasını da değiştirebilirsiniz."],
      ["Birden fazla kaydı nasıl silerim?", "Pano veya Notlar’da listeyi filtreleyin ve çöp kutusuna tıklayın. Tümünü Seç, tüm sayfalarda filtreye uyan kayıtları seçer. Onay penceresinde sabitlenenleri ve favorileri koruma seçenekleri varsayılan olarak işaretlidir; sayıyı kontrol edip isterseniz işaretleri kaldırabilirsiniz. Silme sonrasında 10 saniye boyunca Geri Al düğmesiyle görseller dahil kayıtları geri getirebilirsiniz."],
      ["Ctrl + Shift + V başka bir işlem yapıyor. Nasıl değiştiririm?","Ayarlar’da panoyu açma kısayoluna kullanılmayan bir tuş birleşimi atayın. Bir metin kopyalayın, yeni kısayolla listeyi açın ve Ctrl + F ile metni arayın."],
      ["Görselleri nasıl tekrar kullanırım?", "Geçmişi görsellere göre filtreleyin. İstediğiniz görseli yeniden panoya kopyalayın ve belgenize yapıştırın."],
      ["ClipBoardPrime’ı nasıl güncellerim?", "v1.0.7 ve üzeri sürümlerde Ayarlar → Hakkında bölümünden güncellemeleri kontrol edin. Yeni sürüm varsa “Güncelle ve yeniden başlat” düğmesine basın. Daha eski bir sürüm kullanıyorsanız verilerinizi yedekleyin, uygulamayı sistem tepsisinden kapatıp kullandığınız paketi indirin. Taşınabilir sürümde yalnızca EXE dosyasını değiştirin ve data klasörünü koruyun."],
      ["Uygulama hangi dilleri destekliyor?", "Türkçe, İngilizce, Brezilya Portekizcesi ve Basitleştirilmiş Çince."],
      ["Bir metni nasıl nota dönüştürürüm?", "Pano geçmişinde metni seçip N tuşuna basın. Yeni notlar Genel kategorisinde başlar. Kaydetmeden önce başka bir kategori seçebilirsiniz. Notlarınızı açmak için Ctrl + Shift + N kısayolunu kullanın."],
      ["Hassas bilgiler nasıl korunur?", "Geçmişiniz bilgisayarınızda saklanır. İsteğe bağlı koruma açıkken uygulama hassas olarak algıladığı metinleri maskeler ve şifreler. Algılanmayan metinler, görseller ve notlar uygulama tarafından şifrelenmez."],
      ["Geçmişimi başka bir bilgisayara taşıyabilir miyim?", "Parola korumalı bir .cpbackup dosyası oluşturun. Unutulan yedek parolası kurtarılamaz. Yedek dosyasını yeni bilgisayara taşıyıp ClipBoardPrime üzerinden geri yükleyin."],
    ],
  } : {
    heroKicker: "Find it again.",
    heroAccent: "Paste it faster.",
    heroSub: "A link from yesterday, a delivery address or a reply you use often. Search your clipboard history, paste into the window you were using or save the text as a note.",
    guideLabel: "Quick guide",
    benefits: [
      ["Search your history", "Filter copied items by type to find text, links and images."],
      ["Pin important items", "Choose whether to keep pinned clips and favorites during automatic cleanup in Settings → Clipboard."],
      ["Turn text into notes", "Save copied text as a note, organize notes by color-coded category and edit them in full-screen preview."],
      ["Pause clipboard monitoring", "Turn off Monitor clipboard in the tray menu. You can still copy and paste in Windows."],
    ],
    guideTitle: "Reuse a delivery address in three steps.",
    steps: [
      ["Ctrl + Shift + V", "Open your clipboard", "Your most recent copies appear first."],
      ["Ctrl + F", "Find the address", "Search for “street” and select the matching text."],
      ["Enter", "Paste the text", "The address appears in the window you were using."],
    ],
    questions: [
      ["What gets saved when I resume monitoring?", "Monitoring stays paused across restarts. When you turn it back on in the tray menu or Settings → Advanced, ClipBoardPrime skips the current clipboard contents and starts with the next copy."],
      ["How do I switch between Compact and Wide?", "Choose a mode in the tray menu or Settings → General. Each mode remembers its own size and position. Opening the window next to the pointer preserves the saved position."],
      ["Can I change the buttons on each card?", "Search Settings to choose card actions separately for Clipboard and Notes. You can also reorder the actions on note cards."],
      ["How do I delete multiple items?", "Filter Clipboard or Notes and click the trash icon. Select All includes matches on every page. The confirmation dialog keeps pinned items and favorites protected by default and updates the count as you toggle those options. After deleting, you have 10 seconds to click Undo and restore the removed items, including images."],
      ["What if Ctrl + Shift + V already does something else?","Assign an unused combination to the clipboard in Settings. Copy a sentence, open the list with the new shortcut and use Ctrl + F to find it."],
      ["How do I reuse images?", "Filter your history by image, copy the image back to your clipboard and paste it into your document."],
      ["How do I update ClipBoardPrime?", "On v1.0.7 or later, open Settings → About and check for updates. Choose Update and restart when a new version is available. For earlier versions, back up your data, exit from the system tray and download your current edition. For Portable, replace only the EXE and keep the data folder."],
      ["Which languages are available?", "English, Turkish, Brazilian Portuguese and Simplified Chinese."],
      ["How do I turn text into a note?", "Select the text in your history and press N. New notes start in General. You can change the category before saving. Press Ctrl + Shift + N to open Notes."],
      ["How is sensitive information protected?", "Your history stays on your PC. Optional protection masks and encrypts text the app identifies as sensitive. The app does not encrypt unflagged text, images or notes."],
      ["Can I move my history to another computer?", "Create a password-protected .cpbackup file. Lost passwords cannot be recovered. Transfer the file to your new computer and restore it in ClipBoardPrime."],
    ],
  };
}

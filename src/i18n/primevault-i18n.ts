import type { Lang } from "./config";

export type PrimeVaultCopy = {
  heroKicker: string;
  heroSub: string;
  windowsBtn: string;
  androidBtn: string;
  sectionTitle: string;
  sectionSub: string;
  cards: {
    title: string;
    badge: string;
    desc: string;
    details: { label: string; text: string }[];
  }[];
  devicesTitle: string;
  devicesSub: string;
  winTitle: string;
  winDesc: string;
  winFeatures: string[];
  andTitle: string;
  andDesc: string;
  andFeatures: string[];
  infraTitle: string;
  infraSub: string;
  infraGrid: { title: string; desc: string; sample?: string; why?: string; example?: string }[];
  syncBadge: string;
  syncTitle: string;
  syncSub: string;
  syncPoints: { title: string; desc: string }[];
  syncFooterNote: string;
  viewTitle: string;
  viewSub: string;
  viewsCaptions: Record<string, string>;
  galleryTitle: string;
  gallerySub: string;
  notTitle: string;
  notSub: string;
  notPoints: { title: string; desc: string }[];
  philTitle: string;
  philDesc: string;
  philFooter: string;
  footerTitle: string;
  footerVersion: string;
  footerPower: string;
  footerSecurityBadge: string;
  footerLinks: { privacy: string; terms: string };
  footerSubtext: string;
  backToHome: string;
  bankingEnginePdfLabel: string;
};

const tr: PrimeVaultCopy = {
  heroKicker: "Kişisel Finans Defteriniz",
  heroSub: "Gelirlerinizi, giderlerinizi ve tüm hesaplarınızı tek bir yerde takip edin. Çoklu para birimi, borç takibi ve detaylı raporlama.",
  windowsBtn: "Windows",
  androidBtn: "Android",
  sectionTitle: "Prime Vault ile Neler Yaparsınız?",
  sectionSub: "Kişisel finansınızı profesyonel düzeyde yönetin. Her kuruşun hesabını tutun.",
  cards: [
    {
      title: "Gelir & Gider Takibi",
      badge: "ANA MODÜL",
      desc: "Her harcamanızı, her gelirinizi kategorilere ayırarak kaydedin. Paranızın nereye gittiğini, nereden geldiğini net olarak görün.",
      details: [
        { label: "Çift Taraflı Kayıt", text: "Her işlem hem hesabı hem kategoriyi etkiler. Profesyonel muhasebe prensibi." },
        { label: "Özelleştirilebilir Kategoriler", text: "Market, Kira, Ulaşım, Eğlence... Kendi kategorilerinizi oluşturun." },
        { label: "İşyeri & Not", text: "\"Migros - Haftalık alışveriş\" gibi detaylı açıklama ekleyin." },
        { label: "Tarih Seçimi", text: "Geçmişe dönük işlem kaydı yapın. Unuttuğunuz harcamayı sonradan ekleyin." }
      ]
    },
    {
      title: "Çoklu Hesap Yönetimi",
      badge: "HESAPLAR",
      desc: "Banka hesapları, nakit cüzdanlar, kredi kartları, yatırım hesapları... Tüm finansal varlıklarınız tek ekranda.",
      details: [
        { label: "Hesap Tipleri", text: "Nakit, Banka, Kredi Kartı, Yatırım Hesabı, Döviz Hesabı." },
        { label: "Toplam Varlık", text: "Tüm hesaplarınızın anlık toplamını görün." },
        { label: "Kredi Kartı Limiti", text: "Kalan limit, kullanılan miktar ve doluluk oranı." },
        { label: "Hesaplar Arası Transfer", text: "Tek dokunuşla para aktarın, sistem kaydını otomatik oluştursun." }
      ]
    },
    {
      title: "Dolar & Euro Hesapları",
      badge: "ÇOKLU DÖVİZ",
      desc: "TL, USD ve EUR hesaplarınızı aynı anda takip edin. Her hesap kendi para biriminde bakiye tutar.",
      details: [
        { label: "Canlı Kur Takibi", text: "TCMB verileriyle günlük güncel USD/TRY ve EUR/TRY kurları." },
        { label: "Anlık TL Karşılığı", text: "Döviz varlıklarınızın TL değeri otomatik hesaplanır." },
        { label: "Çapraz Kur Transferi", text: "TL → Dolar veya Euro → TL dönüşümlerinde sistem kur farkını otomatik hesaplar." },
        { label: "Tarih Maliyet Prensibi", text: "Geçmiş işlemler kur değişse bile değişmez. O günkü kur mühürlenir." }
      ]
    },
    {
      title: "Borç & Alacak Takibi",
      badge: "AKILLI MUTABAKAT",
      desc: "Kime borçlusunuz, kimden alacaklısınız? Döviz cinsinden borçlar bile güncel kurla takip edilir.",
      details: [
        { label: "Kişi Bazlı Takip", text: "Her kişi için borç/alacak kartı ve ödeme geçmişi." },
        { label: "Kısmi Ödeme", text: "Taksit ödediğinizde kalan borç otomatik güncellenir." },
        { label: "Döviz Cinsinden Borç", text: "100$ borç verdiyseniz, o borç dolar olarak takip edilir." },
        { label: "Akıllı Kapanış", text: "Farklı para birimiyle ödeme alındığında sistem FX dönüşümünü sessizce yapar." }
      ]
    },
    {
      title: "Detaylı Raporlar & Grafikler",
      badge: "PROFESYONEL",
      desc: "Paranızın akışını görselleştirin. Muhasebe standartlarında raporlar oluşturun ve dışarı aktarın.",
      details: [
        { label: "Aylık Gelir-Gider Özeti", text: "Bu ay ne kadar kazandınız, ne kadar harcadınız?" },
        { label: "Kategori Analizi", text: "En çok neye para harcadığınızı görün." },
        { label: "Trend Grafikleri", text: "6 aylık gelir-gider trendlerinizi izleyin." },
        { label: "PDF & Excel Export", text: "Raporlarınızı profesyonel formatta dışarı aktarın." }
      ]
    },
    {
      title: "Tekrarlayan İşlemler",
      badge: "OTOMATİK",
      desc: "Kira, internet, maaş, Netflix... Düzenli ödemelerinizi tanımlayın, her ay otomatik deftere işlensin.",
      details: [
        { label: "Esnek Periyot", text: "Günlük, haftalık, aylık veya yıllık tekrar seçin." },
        { label: "Akıllı Hatırlatıcı", text: "Ödeme günü yaklaştığında bildirim alın." },
        { label: "Offline Simülasyon", text: "Cihaz kapalıyken bile, açıldığında geçmiş ödemeler otomatik işlenir." },
        { label: "Dinamik Kur", text: "Döviz ödemeler, işlendiği günün kuruyla hesaplanır." }
      ]
    },
    {
      title: "Yatırım Değerleme",
      badge: "PREMIUM",
      desc: "Portföyünüzü sadece canlı kurlarla değil, gerçek değer kazanımlarıyla takip edin. Piyasayı değil, kendi varlığınızı yönetin.",
      details: [
        { label: "Canlı Kur ve Değerleme", text: "Canlı kur anlık resmi, değerleme ise sizin çektiğiniz tarihsel fotoğrafı gösterir." },
        { label: "Tarihsel Snapshot", text: "Yatırımlarınızın belirli anlardaki değerini kaydederek gelişimini izleyin." },
        { label: "Analiz Katmanı", text: "Muhasebe (Ledger) kayıtlarınız değişmez; değerleme sadece analiz ve performans takibi içindir." },
        { label: "Gerçek Kazanç", text: "Kur farkından arındırılmış reel değer artışını görün." }
      ]
    },
    {
      title: "Güvenli Yedekleme & Dışa Aktarım",
      badge: "TAŞINABİLİR",
      desc: "Finansal kayıtlarınızın kontrolünü elinizde tutun. Şifreli yedekler oluşturun ve raporlarınızı standart formatlarda dışa aktarın.",
      details: [
        { label: "Şifreli Yedek", text: "Yerel kasanız için taşınabilir yedekler oluşturun." },
        { label: "PDF Raporlar", text: "Seçili dönemleri okunabilir PDF raporlarına dönüştürün." },
        { label: "Excel Export", text: "Kayıtlarınızı daha ileri analiz için Excel formatına aktarın." },
        { label: "Yerel Kontrol", text: "Bulut hesabı olmadan da temel kayıt ve yedekleme işlevlerini kullanın." }
      ]
    }
  ],
  devicesTitle: "Windows için finansal kontrol merkezi",
  devicesSub: "Yerel öncelikli veri modeli, güçlü masaüstü deneyimi ve isteğe bağlı şifreli senkronizasyon.",
  winTitle: "Windows",
  winDesc: "Masaüstünüzde tam donanımlı finansal kontrol merkezi. Büyük ekranda detaylı analizler yapın, toplu işlemlerinizi yönetin.",
  winFeatures: [
    "Detaylı İşlem Geçmişi: Tüm gelir ve giderlerinizi filtreleyip arayın. Yüzlerce işlem arasında saniyede bulun.",
    "Görsel Grafikler: Aylık gelir-gider trendleri, kategori dağılımları ve hesap bazlı analizler.",
    "PDF & Excel Export: Raporlarınızı profesyonel formatta dışarı aktarın. Muhasebeci ile paylaşın.",
    "Canlı Döviz Kuru: TCMB kurları anlık güncellenir. Dolar/Euro hesaplarınızın TL karşılığını görün."
  ],
  andTitle: "Android",
  andDesc: "Hareket halindeyken harcamalarınızı anında kaydedin. Markette, restoranda, yolda... Cebinizden çıkarmadan not alın.",
  andFeatures: [
    "Hızlı Giriş: Kasada beklerken bile harcamayı girebilirsiniz. Tutar + kategori, iki dokunuş yeter.",
    "Biyometrik Giriş: Parmak izi veya yüz tanıma ile güvenli ve hızlı erişim. PIN hatırlamaya gerek yok.",
    "Otomatik Senkronizasyon: Telefonda girdiğiniz harcama, eve döndüğünüzde bilgisayarınızda hazır bekler.",
    "Karanlık Tema: OLED ekranlarda optimize edilmiş gerçek siyah tema. Gözü yormayan, pil tasarruflu."
  ],
  infraTitle: "Profesyonel Finans Altyapısı",
  infraSub: "Prime Vault, amatör bir uygulama değil. Profesyonel muhasebe standartları üzerine inşa edilmiştir.",
  infraGrid: [
    {
      title: "Çift Taraflı Kayıt",
      desc: "Her işlem iki yere yazılır: Paranın çıktığı yer ve gittiği yer.",
      example: "100 TL market harcaması → Nakit hesabından 100 TL çıkar, Market kategorisine 100 TL eklenir. Böylece paranızın tam olarak nereye gittiği her zaman izlenebilir."
    },
    {
      title: "Değiştirilemez Kayıtlar",
      desc: "Kaydedilmiş hiçbir işlem silinmez veya değiştirilemez.",
      why: "Kasada beklerken bile harcamayı girdiğinizde hata yaptınız mı? Sistem \"düzeltme kaydı\" oluşturur. Orijinal kayıt belge olarak saklanır. Finansal geçmişiniz manipüle edilemez, her zaman doğru kalır."
    },
    {
      title: "Geçmiş Korunur",
      desc: "Dolar kuru bugün 35 TL ama siz 32'den aldınız? O kayıt sonsuza kadar 32 ile saklanır.",
      why: "Kur değiştiği için geçmiş kayıtlarınız değişmez. O günkü gerçeklik korunur. \"Tarihi Maliyet\" prensibi. Finansal tarihiniz mühürlüdür."
    },
    {
      title: "Ya Hepsi Ya Hiçbiri",
      desc: "Veritabanına yazılan bir işlem ya tamamen gerçekleşir ya da hiç yazılmaz.",
      why: "Transfer yaparken yarım kalan işlem olamaz. Bu sistemde işlem yarıda kalırsa otomatik geri alınır. İki ucu da etkileyen işlemler asla bozulmaz."
    },
    {
      title: "Kur Farkı Takibi",
      desc: "Dolar bozdurduğunuzda kazancınız veya kaybınız aynı hesapta izlenir.",
      example: "100$ aldığınızda kur 32 idi, sattığınızda 35. Aradaki 300 TL fark \"Kur Kazancı\" olarak kaydedilir. Döviz işlemlerinden ne kadar kar/zarar ettiğinizi bilin."
    },
    {
      title: "Askeri Düzey Şifreleme",
      desc: "Verileriniz AES-256 ile şifrelenir. Sadece siz PIN'i bilirsiniz.",
      why: "SIFIR BİLGİ: Sunucularımız bile verinizi okuyamaz. Şifre çözme anahtarı sadece sizin cihazınızda. Biz dahil kimse finansal verilerinize erişemez."
    }
  ],
  syncBadge: "HİBRİT MİMARİ",
  syncTitle: "Cihazlar Arası Senkronizasyon",
  syncSub: "Bir Windows cihazındaki şifreli kayıtlarınız, isteğe bağlı senkronizasyon ile diğer yetkili cihazlarınıza güvenli biçimde aktarılır.",
  syncPoints: [
    { title: "Anlık Senkronizasyon", desc: "İnternet varsa veriler saniyeler içinde diğer cihazlara ulaşır. WebSocket tabanlı gerçek zamanlı iletişim." },
    { title: "Offline-First", desc: "İnternet yoksa sorun yok. Tüm işlemler yerel veritabanına kaydedilir. Bağlantı gelince otomatik senkronize olur." },
    { title: "Uçtan Uca Şifreleme", desc: "Veriler cihazınızda şifrelenir, sunucu sadece \"kapalı mektup\" taşır. Sunucu içeriği asla okuyamaz." },
    { title: "Bağımsız Yedekleme", desc: "Senkronizasyon ve yedekleme farklı sistemlerdir. Şifreli tam veritabanı yedeği Supabase (EU) altyapısında güvenle saklanır." }
  ],
  syncFooterNote: "Sunucu yalnızca şifreli veri taşır. Anahtarı sadece siz bilirsiniz.",
  viewTitle: "Uygulama Görünümü",
  viewSub: "Masaüstü ve mobil arayüzden kesitler.",
  viewsCaptions: {
    winPanel: "WINDOWS - Ana Panel",
    andPanel: "ANDROID - Mobil Panel",
    winLock: "WINDOWS - Güvenli Giriş",
    andBio: "ANDROID - Biyometrik Giriş"
  },
  galleryTitle: "Uygulamadan Görünümler",
  gallerySub: "Uygulamanın farklı kullanım senaryolarından ekran görüntüleri.",
  notTitle: "Prime Vault Ne DEĞİLDİR?",
  notSub: "Veri toplama endüstrisi çağında, kendimizi yapmayı reddettiğimiz şeylerle tanımlıyoruz.",
  notPoints: [
    { title: "Backend Sunucusu Yok", desc: "Verilerinizi işleyen bir sunucumuz yok. Hesaplama tamamen cihazınızda yapılır." },
    { title: "Analitik Yok", desc: "Google Analytics, Facebook Pixel veya herhangi bir izleme kodu kullanmıyoruz." },
    { title: "Çerez Yok", desc: "Uygulamada takip çerezi (cookie) bulunmaz." },
    { title: "E-posta Toplama Yok", desc: "Newsletter, kayıt formu veya e-posta listesi yok. Pazarlama yapmıyoruz." },
    { title: "Reklam Yok", desc: "Uygulamada reklam göstermiyoruz, göstermeyeceğiz." },
    { title: "Bulut Silosu Yok", desc: "Yapay zeka analizi, bulut işleme veya \"akıllı öneriler\" yok. Verileriniz sizin." }
  ],
  philTitle: "Felsefemiz",
  philDesc: "Prime Vault, finansal verilerinizi sizin yerinize yönetmez. Size araçları verir, siz yönetirsiniz. Biz sadece bir kasa sağlıyoruz. Anahtarı siz tutuyorsunuz.",
  philFooter: "Sistem Anayasası v2.5",
  footerTitle: "PRIME VAULT PERSONAL SAFE",
  footerVersion: "Sürüm: v2.5.0 (Platinum)",
  footerPower: "Powered by PRIME VAULT",
  footerSecurityBadge: "Uçtan Uca Askeri Düzey Güvenlik",
  footerLinks: {
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Koşulları"
  },
  footerSubtext: "Verileriniz bilgisayarınızda AES-256, bulutta ise RLS (Satır Düzeyinde Güvenlik) protokolleriyle şifrelenir.",
  backToHome: "Ana Sayfaya Dön",
  bankingEnginePdfLabel: "Bankacılık Motoru Teknik Analiz Raporu (PDF)"
};

const en: PrimeVaultCopy = {
  heroKicker: "Your Personal Finance Ledger",
  heroSub: "Track your income, expenses, and all accounts in one place. Multi-currency, debt tracking, and detailed reporting.",
  windowsBtn: "Windows",
  androidBtn: "Android",
  sectionTitle: "What do you do with Prime Vault?",
  sectionSub: "Manage your personal finance at a professional level. Keep track of every penny.",
  cards: [
    {
      title: "Income & Expense Tracking",
      badge: "MAIN MODULE",
      desc: "Record every expense and income by separating them into categories. See clearly where your money goes and where it comes from.",
      details: [
        { label: "Double-Entry Booking", text: "Every transaction affects both an account and a category. Professional accounting principle." },
        { label: "Customizable Categories", text: "Groceries, Rent, Transportation, Entertainment... Create your own categories." },
        { label: "Merchant & Note", text: "Add detailed descriptions like \"Migros - Weekly grocery shopping\"." },
        { label: "Date Selection", text: "Record transactions retrospectively. Add forgotten expenses later." }
      ]
    },
    {
      title: "Multi-Account Management",
      badge: "ACCOUNTS",
      desc: "Bank accounts, cash wallets, credit cards, investment accounts... All your financial assets on a single screen.",
      details: [
        { label: "Account Types", text: "Cash, Bank, Credit Card, Investment Account, Currency Account." },
        { label: "Total Assets", text: "See the instant total of all your accounts." },
        { label: "Credit Card Limit", text: "Remaining limit, amount used, and fullness rate." },
        { label: "Transfer Between Accounts", text: "Transfer money with a single tap, let the system automatically create the transaction record." }
      ]
    },
    {
      title: "USD & EUR Accounts",
      badge: "MULTI-CURRENCY",
      desc: "Track your TL, USD, and EUR accounts at the same time. Each account holds balance in its own currency.",
      details: [
        { label: "Live Exchange Rates", text: "Daily updated USD/TRY and EUR/TRY exchange rates with CBRT data." },
        { label: "Instant TL Equivalent", text: "The TL value of your foreign currency assets is automatically calculated." },
        { label: "Cross Rate Transfer", text: "The system automatically calculates the exchange rate difference in TL → Dollar or Euro → TL conversions." },
        { label: "Historical Cost Principle", text: "Past transactions do not change even if the exchange rate changes. The rate on that day is sealed." }
      ]
    },
    {
      title: "Debt & Credit Tracking",
      badge: "SMART RECONCILIATION",
      desc: "Who do you owe, who owes you? Even foreign currency debts are tracked with the current exchange rate.",
      details: [
        { label: "Person-Based Tracking", text: "Debt/credit card and payment history for each person." },
        { label: "Partial Payment", text: "When you pay installments, the remaining debt is automatically updated." },
        { label: "Foreign Currency Debt", text: "If you lent $100, that debt is tracked in dollars." },
        { label: "Smart Closing", text: "When payment is received in a different currency, the system silently performs FX conversion." }
      ]
    },
    {
      title: "Detailed Reports & Charts",
      badge: "PROFESSIONAL",
      desc: "Visualize your cash flow. Create and export reports in accounting standards.",
      details: [
        { label: "Monthly Summary", text: "How much did you earn and spend this month?" },
        { label: "Category Analysis", text: "See what you spend the most money on." },
        { label: "Trend Charts", text: "Track your 6-month income-expense trends." },
        { label: "PDF & Excel Export", text: "Export your reports in professional formats." }
      ]
    },
    {
      title: "Recurring Transactions",
      badge: "AUTOMATIC",
      desc: "Rent, internet, salary, Netflix... Define your regular payments, let them be processed automatically in the ledger every month.",
      details: [
        { label: "Flexible Period", text: "Choose daily, weekly, monthly, or yearly repeats." },
        { label: "Smart Reminder", text: "Get notified when the payment day approaches." },
        { label: "Offline Simulation", text: "Even if the device is turned off, past payments are automatically processed when opened." },
        { label: "Dynamic Exchange Rate", text: "Foreign currency payments are calculated with the exchange rate of the day they are processed." }
      ]
    },
    {
      title: "Investment Valuation",
      badge: "PREMIUM",
      desc: "Track your portfolio not only with live rates, but with real value gains. Manage your own assets, not the market.",
      details: [
        { label: "Live Rates & Valuation", text: "Live rate shows the instant picture, while valuation shows your historical photo." },
        { label: "Historical Snapshot", text: "Track your development by saving the value of your investments at specific moments." },
        { label: "Analysis Layer", text: "Your ledger records do not change; valuation is only for analysis and performance tracking." },
        { label: "Real Gain", text: "See the real value increase adjusted for exchange rate differences." }
      ]
    },
    {
      title: "Secure Backup & Export",
      badge: "PORTABLE",
      desc: "Keep control of your financial records with encrypted backups and standards-friendly report exports.",
      details: [
        { label: "Encrypted Backup", text: "Create portable backups of your local vault." },
        { label: "PDF Reports", text: "Turn selected periods into readable PDF reports." },
        { label: "Excel Export", text: "Export records to Excel for further analysis." },
        { label: "Local Control", text: "Use core record keeping and backup features without a cloud account." }
      ]
    }
  ],
  devicesTitle: "A financial control center for Windows",
  devicesSub: "A local-first data model, focused desktop experience, and optional encrypted synchronization.",
  winTitle: "Windows",
  winDesc: "Full-featured financial control center on your desktop. Perform detailed analysis on the big screen, manage bulk transactions.",
  winFeatures: [
    "Detailed Transaction History: Filter and search all your income and expenses. Find among hundreds of transactions in seconds.",
    "Visual Charts: Monthly income-expense trends, category distributions, and account-based analysis.",
    "PDF & Excel Export: Export your reports in professional formats. Share with your accountant.",
    "Live Exchange Rates: CBRT rates are updated instantly. See the TL equivalent of your Dollar/Euro accounts."
  ],
  andTitle: "Android",
  andDesc: "Record your expenses instantly while on the go. At the grocery, restaurant, on the road... take notes without taking it out of your pocket.",
  andFeatures: [
    "Quick Entry: You can enter expenses even while waiting at the cash register. Amount + category, two taps are enough.",
    "Biometric Login: Secure and quick access with fingerprint or face recognition. No need to remember PIN.",
    "Automatic Sync: The expense you entered on the phone waits for you ready on your computer when you return home.",
    "Dark Theme: Real black theme optimized on OLED screens. Eye-friendly and battery-saving."
  ],
  infraTitle: "Professional Financial Infrastructure",
  infraSub: "Prime Vault is not an amateur application. It is built on professional accounting standards.",
  infraGrid: [
    {
      title: "Double-Entry Bookkeeping",
      desc: "Every transaction is written in two places: where the money comes out and where it goes.",
      example: "100 TL market expense → 100 TL is removed from Cash account, 100 TL is added to Groceries category. Thus, where your money goes is always traceable."
    },
    {
      title: "Immutable Records",
      desc: "No recorded transaction is deleted or changed.",
      why: "Made a mistake entering expenses while waiting at the register? The system creates an \"adjustment entry\". The original record is kept as a document. Your financial history cannot be manipulated, it always remains correct."
    },
    {
      title: "History Preserved",
      desc: "The dollar rate is 35 TL today but you bought at 32? That record is kept with 32 forever.",
      why: "Your past records do not change because the exchange rate changed. The reality of that day is preserved. \"Historical Cost\" principle. Your financial history is sealed."
    },
    {
      title: "All or Nothing",
      desc: "A transaction written to the database either takes place completely or is not written at all.",
      why: "No half-finished transactions during transfers. In this system, if the transaction is interrupted, it is automatically rolled back. Transactions affecting both sides are never corrupted."
    },
    {
      title: "Exchange Difference Tracking",
      desc: "When you exchange dollars, your gain or loss is tracked in the same account.",
      example: "When you bought $100, the rate was 32, you sold at 35. The 300 TL difference is recorded as \"Exchange Gain\". Know how much profit/loss you made from foreign exchange transactions."
    },
    {
      title: "Military-Grade Encryption",
      desc: "Your data is encrypted with AES-256. Only you know the PIN.",
      why: "ZERO-KNOWLEDGE: Even our servers cannot read your data. The decryption key is only on your device. Nobody, including us, can access your financial data."
    }
  ],
  syncBadge: "HYBRID ARCHITECTURE",
  syncTitle: "Cross-Device Synchronization",
  syncSub: "Encrypted records from one Windows device can be transferred securely to your other authorized devices through optional synchronization.",
  syncPoints: [
    { title: "Instant Sync", desc: "If there is internet, data reaches other devices in seconds. WebSocket-based real-time communication." },
    { title: "Offline-First", desc: "No internet, no problem. All transactions are recorded in the local database. Automatically syncs when connection returns." },
    { title: "End-to-End Encryption", desc: "Data is encrypted on your device, the server only carries a \"closed letter\". The server can never read the content." },
    { title: "Independent Backup", desc: "Synchronization and backup are different systems. Encrypted full database backup is safely stored in Supabase (EU) infrastructure." }
  ],
  syncFooterNote: "The server only carries encrypted data. Only you know the key.",
  viewTitle: "Application Interface",
  viewSub: "Sections from desktop and mobile interface.",
  viewsCaptions: {
    winPanel: "WINDOWS - Main Panel",
    andPanel: "ANDROID - Mobile Panel",
    winLock: "WINDOWS - Secure Login",
    andBio: "ANDROID - Biometric Login"
  },
  galleryTitle: "Screenshots from the App",
  gallerySub: "Screenshots from different usage scenarios of the application.",
  notTitle: "What Prime Vault is NOT?",
  notSub: "In the age of data collection industry, we define ourselves by what we refuse to do.",
  notPoints: [
    { title: "No Backend Server", desc: "We don't have a server that processes your data. Calculation is fully performed on your device." },
    { title: "No Analytics", desc: "We do not use Google Analytics, Facebook Pixel, or any tracking code." },
    { title: "No Cookies", desc: "No tracking cookies in the application." },
    { title: "No Email Collection", desc: "No newsletters, registration forms, or email lists. We do not do marketing." },
    { title: "No Ads", desc: "We do not show ads in the application, and we never will." },
    { title: "No Cloud Silos", desc: "No AI analysis, cloud processing, or \"smart recommendations\". Your data is yours." }
  ],
  philTitle: "Our Philosophy",
  philDesc: "Prime Vault does not manage your financial data for you. It gives you the tools, you manage it. We only provide a safe. You hold the key.",
  philFooter: "System Constitution v2.5",
  footerTitle: "PRIME VAULT PERSONAL SAFE",
  footerVersion: "Version: v2.5.0 (Platinum)",
  footerPower: "Powered by PRIME VAULT",
  footerSecurityBadge: "End-to-End Military-Grade Security",
  footerLinks: {
    privacy: "Privacy Policy",
    terms: "Terms of Use"
  },
  footerSubtext: "Your data is encrypted with AES-256 on your computer, and with RLS (Row Level Security) protocols in the cloud.",
  backToHome: "Return to Home Page",
  bankingEnginePdfLabel: "Banking Engine Technical Analysis Report (PDF)"
};

const zh: PrimeVaultCopy = {
  heroKicker: "您的个人财务账本",
  heroSub: "在一个地方跟踪您的收入、支出和所有账户。支持多货币、债务跟踪和详细报告。",
  windowsBtn: "Windows",
  androidBtn: "Android",
  sectionTitle: "您能用 Prime Vault 做些什么？",
  sectionSub: "专业级管理您的个人财务。记下每一分钱的去向。",
  cards: [
    {
      title: "收入与支出跟踪",
      badge: "核心模块",
      desc: "按类别记录您的每笔支出和收入。清晰地查看您的钱流向哪里，来自哪里。",
      details: [
        { label: "双分录记账", text: "每笔交易同时影响账户和类别。采用专业会计原理。" },
        { label: "自定义类别", text: "食品、房租、交通、娱乐……创建属于您自己的类别。" },
        { label: "商户与备注", text: "添加详细的说明描述，例如“Migros - 每周买菜”。" },
        { label: "历史日期选择", text: "记录追溯性交易。随后补录遗漏的支出。" }
      ]
    },
    {
      title: "多账户管理",
      badge: "资产账户",
      desc: "银行账户、现金钱包、信用卡、投资账户……所有财务资产均在一屏内呈现。",
      details: [
        { label: "账户类型", text: "现金、银行、信用卡、投资账户、外币账户。" },
        { label: "总资产汇总", text: "实时查看所有账户的总额。" },
        { label: "信用卡额度", text: "剩余额度、已用金额及额度占用率。" },
        { label: "账户间转账", text: "一键转账，系统自动生成相应的转账记录。" }
      ]
    },
    {
      title: "美元与欧元账户",
      badge: "多币种支持",
      desc: "同时跟踪您的土耳其里拉、美元和欧元账户。每个账户都以其原生货币保持余额。",
      details: [
        { label: "实时汇率跟踪", text: "每日根据土耳其央行（CBRT）数据更新美元/里拉和欧元/里拉汇率。" },
        { label: "折合本币估值", text: "自动计算外币资产折合本币的实时价值。" },
        { label: "跨币种兑换", text: "系统在美元↔里拉或欧元↔里拉兑换时，自动计算汇率差额。" },
        { label: "历史成本原则", text: "即使汇率发生变化，历史交易记录的汇率也被锁定，反映当日真实状态。" }
      ]
    },
    {
      title: "债务与债权跟踪",
      badge: "智能往来账",
      desc: "您欠谁的，谁欠您的？即使是外币债务，也能以实时汇率进行跟踪。",
      details: [
        { label: "按联系人跟踪", text: "为每个人设置债务/债权卡片以及还款历史记录。" },
        { label: "部分还款", text: "在分期还款时，剩余债务会自动更新。" },
        { label: "外币债务", text: "如果您借出 100 美元，该债务将一直以美元进行跟踪。" },
        { label: "智能结清", text: "使用不同货币还款时，系统会在后台静默完成汇率转换。" }
      ]
    },
    {
      title: "详细报告与图表",
      badge: "专业级",
      desc: "可视化您的资金流动。生成符合会计标准的财务报告并支持导出。",
      details: [
        { label: "月度收支摘要", text: "查看本月您赚了多少，花了多少？" },
        { label: "类别占比分析", text: "直观地了解您在哪些项目上消费最多。" },
        { label: "趋势走势图", text: "跟踪过去 6 个月的收入与支出趋势。" },
        { label: "导出 PDF 与 Excel", text: "将您的报告导出为专业的 PDF 和 Excel 格式。" }
      ]
    },
    {
      title: "定期交易自动记录",
      badge: "自动化",
      desc: "房租、宽带费、工资、Netflix 订阅……设定您的定期款项，每月自动记入账本。",
      details: [
        { label: "弹性周期设定", text: "可选择按日、周、月或年进行重复自动记录。" },
        { label: "智能提醒通知", text: "当付款日临近时，系统自动发送提醒通知。" },
        { label: "离线账单模拟", text: "即使设备处于关机状态，开机后系统也会自动补录在此期间到期的付款。" },
        { label: "动态汇率折算", text: "外币自动记录的款项将以入账当日的最新汇率进行折算。" }
      ]
    },
    {
      title: "投资账面评估",
      badge: "高级功能",
      desc: "不仅以实时汇率跟踪您的组合，还记录其真实的账面盈亏。管理您自己的资产，而不是随市场起伏。",
      details: [
        { label: "实时价格与评估", text: "实时价格显示当前快照，而账面评估显示您的历史盈亏。" },
        { label: "历史时点快照", text: "保存您在特定时间点的投资总值，以便记录资产增长轨迹。" },
        { label: "独立分析图层", text: "底层的会计明细账目不被改变；账面评估仅作为分析与表现追踪使用。" },
        { label: "扣除汇率后净增", text: "查看扣除汇率波动影响后的真实资产净增长。" }
      ]
    },
    {
      title: "安全备份与导出",
      badge: "便携数据",
      desc: "通过加密备份和标准格式报告导出，始终掌控您的财务记录。",
      details: [
        { label: "加密备份", text: "为本地保险库创建便携式备份。" },
        { label: "PDF 报告", text: "将选定期间生成清晰易读的 PDF 报告。" },
        { label: "Excel 导出", text: "将记录导出到 Excel 以便进一步分析。" },
        { label: "本地控制", text: "无需云账户即可使用核心记账与备份功能。" }
      ]
    }
  ],
  devicesTitle: "面向 Windows 的财务控制中心",
  devicesSub: "本地优先的数据模型、专注的桌面体验，以及可选的加密同步。",
  winTitle: "Windows 客户端",
  winDesc: "功能完备的桌面端财务控制中心。在大屏幕上进行深度数据 analysis，以及批量交易管理操作。",
  winFeatures: [
    "详细交易历史：按多维度筛选和搜索所有收支项目。数秒内从成百上千笔交易中找到目标款项。",
    "直观统计图表：月度收支走势、消费类别分布图以及各账户余额对比。",
    "导出 PDF 与 Excel：一键生成符合报税及审计要求的专业表格报表，支持分享给会计师。",
    "实时本币折算：土耳其央行（CBRT）汇率自动同步更新。一目了然外币账户折合里拉的账面价值。"
  ],
  andTitle: "Android 客户端",
  andDesc: "随时随地快速记录您的支出。在超市、餐厅或旅途中……无需拿出厚重钱包，迅速记账。",
  andFeatures: [
    "极速记账：即使在收银台前也能两步完成录入：金额 + 类别，瞬间生成账目。",
    "生物特征识别：指纹或人脸快速解锁，更加安全。无需繁复地输入 PIN 密码。",
    "自动云端同步：在手机端输入的每一笔账目，回到家中时电脑端已自动同步完毕。",
    "原生黑夜主题：专为 OLED 屏幕设计的纯黑配色方案，夜间使用不刺眼，同时极大地节省电量。"
  ],
  infraTitle: "专业财务底层架构",
  infraSub: "Prime Vault 绝非业余玩具。它是基于严苛的专业会计标准构建的记账工具。",
  infraGrid: [
    {
      title: "复式记账法",
      desc: "每一笔交易必同时记录在两个借贷方向上：资金来源账户与去向分类账户。",
      example: "借记“食品消费”100 TL，贷记“现金账户”100 TL。这样可以确保您的账目随时平衡，任何一笔资金流向都清晰可查。"
    },
    {
      title: "不可篡改的日志设计",
      desc: "已记入数据库的原始记录无法被直接删除或偷偷更改。",
      why: "在收银台前急忙录错账目？系统会通过生成一条“冲账/红字更正记录”来修复错误。原始记录将作为存根保留，确保您的财务历史审计轨迹随时可查、真实可靠。"
    },
    {
      title: "历史币值锁定",
      desc: "美元汇率今天涨到了 35 TL，但当时您是以 32 TL 兑换的？该笔记录将永久保持 32 TL。",
      why: "历史上的收支记录不会因为后续汇率的变化而被动调整。这遵循了会计学中的“历史成本原则”，如实还原交易发生日的历史真实状态。"
    },
    {
      title: "原子性交易保障",
      desc: "写入数据库的操作遵循“全有或全无”原则，不存在写入一半的脏数据。",
      why: "在进行账户内转账时绝不会出现“扣减了源头、却未加入目标”的事故。任何网络中断或程序崩溃都会触发事务回滚，确保资产账目绝对对称平衡。"
    },
    {
      title: "汇兑损益差额计算",
      desc: "当您将外汇兑换回本币时，系统会自动在同一个账户中结算汇兑差额损益。",
      example: "以 32 的汇率买入 100 美元，之后以 35 的汇率卖出。系统会自动生成一条 300 TL 的“汇兑收益”科目记录，帮您理清汇率变动带来的盈亏。"
    },
    {
      title: "军事级安全本地加密",
      desc: "您的所有本地财务敏感数据均经过 AES-256 强力加密存储。只有您自己知道 PIN 密钥。",
      why: "零知识架构：我们的同步云端服务器绝不保存您的解密密钥。所有数据均在您的设备上本地加解密，没有任何第三方（包括我们）能窥探您的私人账目。"
    }
  ],
  syncBadge: "混合式同步架构",
  syncTitle: "跨设备安全同步",
  syncSub: "通过可选的同步功能，一台 Windows 设备上的加密记录可以安全传输到您的其他授权设备。",
  syncPoints: [
    { title: "实时同步通道", desc: "检测到网络可用时，利用加密的 WebSocket 通道在数秒内同步给其他关联设备。" },
    { title: "本地优先设计", desc: "断网状态下所有记账和查询功能完全不受影响，自动写入本地，网络重连后自动在后台静默增量同步." },
    { title: "端到端加密保障", desc: "数据在离开设备前已被本地 PIN 衍生出来的密钥加密，云端服务器只充当看不见信件内容的“加密快递员”。" },
    { title: "安全物理隔离", desc: "同步服务采用部署在欧盟境内的 Supabase 安全基础架构，配合最高等级的 PostgreSQL 行级安全保护（RLS）。" }
  ],
  syncFooterNote: "云端服务器仅扮演中继角色，对明文数据零知识。密钥由您个人掌控。",
  viewTitle: "应用系统截屏",
  viewSub: "提供电脑客户端与手机客户端的真实用户界面展示。",
  viewsCaptions: {
    winPanel: "WINDOWS - 主控制面板",
    andPanel: "ANDROID - 移动版控制台",
    winLock: "WINDOWS - 安全开机锁屏",
    andBio: "ANDROID - 生物识别与PIN解锁"
  },
  galleryTitle: "应用界面大图",
  gallerySub: "展示应用在不同日常记账使用场景下的高清大图。",
  notTitle: "What Prime Vault is NOT?",
  notSub: "In the age of data collection industry, we define ourselves by what we refuse to do.",
  notPoints: [
    { title: "No Backend Server", desc: "We don't have a server that processes your data. Calculation is fully performed on your device." },
    { title: "No Analytics", desc: "We do not use Google Analytics, Facebook Pixel, or any tracking code." },
    { title: "No Cookies", desc: "No tracking cookies in the application." },
    { title: "No Email Collection", desc: "No newsletters, registration forms, or email lists. We do not do marketing." },
    { title: "No Ads", desc: "We do not show ads in the application, and we never will." },
    { title: "No Cloud Silos", desc: "No AI analysis, cloud processing, or \"smart recommendations\". Your data is yours." }
  ],
  philTitle: "产品信念",
  philDesc: "Prime Vault 从不越俎代庖替您理财。我们只为您提供最得心应手的工具，理财的决定权完全在您。我们为您提供这口保密柜，钥匙由您握着。",
  philFooter: "产品宪章 v2.5",
  footerTitle: "PRIME VAULT PERSONAL SAFE",
  footerVersion: "版本：v2.5.0 (Platinum)",
  footerPower: "Powered by PRIME VAULT",
  footerSecurityBadge: "端到端端军事级安全保障",
  footerLinks: {
    privacy: "隐私政策",
    terms: "使用条款"
  },
  footerSubtext: "您的财务数据在电脑端使用 AES-256 本地加密，在同步云端使用 RLS（行级安全协议）进行存储隔离保护。",
  backToHome: "返回主页",
  bankingEnginePdfLabel: "银行引擎技术分析报告 (PDF)"
};

const copies: Record<Lang, PrimeVaultCopy> = { en, tr, zh };

export function getPrimeVaultCopy(lang: Lang): PrimeVaultCopy {
  return copies[lang] || en;
}

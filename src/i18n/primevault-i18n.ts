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
  sectionSub: "Gelir, gider ve hesaplarınızı ayrıntılı biçimde yönetin.",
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
      title: "Çoklu Para Birimi Hesapları",
      badge: "ÇOKLU DÖVİZ",
      desc: "TRY, USD, EUR, GBP ve altın temsillerini aynı kasada takip edin. Her hesap kendi para biriminde bakiye tutar.",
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
        { label: "PDF ve Excel Aktarımı", text: "Raporlarınızı paylaşılabilir dosyalar olarak dışa aktarın." }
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
    "PDF ve Excel Aktarımı: Raporlarınızı dışa aktarın ve gerektiğinde muhasebecinizle paylaşın.",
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
  infraSub: "Kayıt tutarlılığı, değişiklik geçmişi ve çift taraflı muhasebe ilkeleri temel alınarak geliştirilmiştir.",
  infraGrid: [
    {
      title: "Çift Taraflı Kayıt",
      desc: "Her işlem iki yere yazılır: Paranın çıktığı yer ve gittiği yer.",
      example: "100 TL market harcaması → Nakit hesabından 100 TL çıkar, Market kategorisine 100 TL eklenir. Böylece paranızın tam olarak nereye gittiği her zaman izlenebilir."
    },
    {
      title: "Değiştirilemez Kayıtlar",
      desc: "Kaydedilmiş hiçbir işlem silinmez veya değiştirilemez.",
      why: "Bir harcamayı yanlış girdiğinizde sistem ayrı bir düzeltme kaydı oluşturur. Orijinal kayıt korunur ve değişiklik geçmişi daha sonra incelenebilir."
    },
    {
      title: "Geçmiş Korunur",
      desc: "Dolar kuru bugün 35 TL ama siz 32'den aldınız? O kayıt sonsuza kadar 32 ile saklanır.",
      why: "Kur değiştiği için geçmiş kayıtlarınız değişmez. O günkü gerçeklik korunur. \"Tarihi Maliyet\" prensibi. Finansal tarihiniz mühürlüdür."
    },
    {
      title: "Ya Hepsi Ya Hiçbiri",
      desc: "Veritabanına yazılan bir işlem ya tamamen gerçekleşir ya da hiç yazılmaz.",
      why: "Transfer işlemleri veritabanı hareketi içinde birlikte uygulanır; adımlardan biri tamamlanamazsa yapılan değişiklikler geri alınır."
    },
    {
      title: "Kur Farkı Takibi",
      desc: "Dolar bozdurduğunuzda kazancınız veya kaybınız aynı hesapta izlenir.",
      example: "100$ aldığınızda kur 32 idi, sattığınızda 35. Aradaki 300 TL fark \"Kur Kazancı\" olarak kaydedilir. Döviz işlemlerinden ne kadar kar/zarar ettiğinizi bilin."
    },
    {
      title: "AES-256 Veri Şifreleme",
      desc: "Verileriniz AES-256 ile şifrelenir. Sadece siz PIN'i bilirsiniz.",
      why: "Finansal içerik, isteğe bağlı senkronizasyondan önce cihazınızda şifrelenir; hizmet altyapısına şifreli biçimde aktarılır."
    }
  ],
  syncBadge: "HİBRİT MİMARİ",
  syncTitle: "Cihazlar Arası Senkronizasyon",
  syncSub: "Bir Windows cihazındaki şifreli kayıtlarınız, isteğe bağlı senkronizasyon ile diğer yetkili cihazlarınıza güvenli biçimde aktarılır.",
  syncPoints: [
    { title: "Cihazlar Arası Senkronizasyon", desc: "Bağlantı koşulları uygun olduğunda güncellemeler diğer yetkili cihazlara iletilir." },
    { title: "Offline-First", desc: "İnternet yoksa sorun yok. Tüm işlemler yerel veritabanına kaydedilir. Bağlantı gelince otomatik senkronize olur." },
    { title: "İstemci Taraflı Şifreleme", desc: "Desteklenen içerik cihazınızda şifrelenir ve hizmet altyapısına şifreli biçimde aktarılır." },
    { title: "Bağımsız Yedekleme", desc: "Senkronizasyon ve yedekleme farklı sistemlerdir. Şifreli veritabanı yedeği bulut altyapısında saklanabilir." }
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
    { title: "Yerel Hesaplama", desc: "Temel finansal hesaplamalar cihazınızda yapılır; isteğe bağlı senkronizasyon ve yedekleme ayrı çevrim içi hizmetler kullanır." },
    { title: "Analitik Yok", desc: "Google Analytics, Facebook Pixel veya herhangi bir izleme kodu kullanmıyoruz." },
    { title: "Çerez Yok", desc: "Uygulamada takip çerezi (cookie) bulunmaz." },
    { title: "E-posta Toplama Yok", desc: "Newsletter, kayıt formu veya e-posta listesi yok. Pazarlama yapmıyoruz." },
    { title: "Reklam Yok", desc: "Uygulamanın mevcut sürümünde reklam gösterilmez." },
    { title: "Bulut Silosu Yok", desc: "Yapay zeka analizi, bulut işleme veya \"akıllı öneriler\" yok. Verileriniz sizin." }
  ],
  philTitle: "Felsefemiz",
  philDesc: "Prime Vault, finansal verilerinizi sizin yerinize yönetmez. Size araçları verir, siz yönetirsiniz. Biz sadece bir kasa sağlıyoruz. Anahtarı siz tutuyorsunuz.",
  philFooter: "Sistem Anayasası v2.5",
  footerTitle: "PRIME VAULT PERSONAL SAFE",
  footerVersion: "Sürüm: v2.5.0",
  footerPower: "Powered by PRIME VAULT",
  footerSecurityBadge: "AES-256 İstemci Taraflı Şifreleme",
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
      title: "Multi-Currency Accounts",
      badge: "MULTI-CURRENCY",
      desc: "Track TRY, USD, EUR, GBP, and gold-denominated accounts in one vault. Each account keeps its balance in its own currency.",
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
  infraSub: "Built around consistent records, traceable corrections, and double-entry bookkeeping principles.",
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
      why: "Transfer steps are applied within a database transaction; if one step cannot complete, the related changes are rolled back."
    },
    {
      title: "Exchange Difference Tracking",
      desc: "When you exchange dollars, your gain or loss is tracked in the same account.",
      example: "When you bought $100, the rate was 32, you sold at 35. The 300 TL difference is recorded as \"Exchange Gain\". Know how much profit/loss you made from foreign exchange transactions."
    },
    {
      title: "AES-256 Data Encryption",
      desc: "Your data is encrypted with AES-256. Only you know the PIN.",
      why: "Financial content is encrypted on the device before optional synchronization and is transferred to the service infrastructure in encrypted form."
    }
  ],
  syncBadge: "HYBRID ARCHITECTURE",
  syncTitle: "Cross-Device Synchronization",
  syncSub: "Encrypted records from one Windows device can be transferred securely to your other authorized devices through optional synchronization.",
  syncPoints: [
    { title: "Cross-Device Sync", desc: "When connection conditions allow, updates are delivered to your other authorized devices." },
    { title: "Offline-First", desc: "No internet, no problem. All transactions are recorded in the local database. Automatically syncs when connection returns." },
    { title: "Client-Side Encryption", desc: "Supported content is encrypted on your device and transferred to the service infrastructure in encrypted form." },
    { title: "Independent Backup", desc: "Synchronization and backup are separate systems. An encrypted database backup can be stored in cloud infrastructure." }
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
    { title: "Local Computation", desc: "Core financial calculations run on your device; optional sync and backup use separate online services." },
    { title: "No Analytics", desc: "We do not use Google Analytics, Facebook Pixel, or any tracking code." },
    { title: "No Cookies", desc: "No tracking cookies in the application." },
    { title: "No Email Collection", desc: "No newsletters, registration forms, or email lists. We do not do marketing." },
    { title: "No Ads", desc: "The current version does not display advertising." },
    { title: "No Cloud Silos", desc: "No AI analysis, cloud processing, or \"smart recommendations\". Your data is yours." }
  ],
  philTitle: "Our Philosophy",
  philDesc: "Prime Vault does not manage your financial data for you. It gives you the tools, you manage it. We only provide a safe. You hold the key.",
  philFooter: "System Constitution v2.5",
  footerTitle: "PRIME VAULT PERSONAL SAFE",
  footerVersion: "Version: v2.5.0",
  footerPower: "Powered by PRIME VAULT",
  footerSecurityBadge: "AES-256 Client-Side Encryption",
  footerLinks: {
    privacy: "Privacy Policy",
    terms: "Terms of Use"
  },
  footerSubtext: "Your data is encrypted with AES-256 on your computer, and with RLS (Row Level Security) protocols in the cloud.",
  backToHome: "Return to Home Page",
  bankingEnginePdfLabel: "Banking Engine Technical Analysis Report (PDF)"
};


const copies: Record<Lang, PrimeVaultCopy> = { en, tr };

export function getPrimeVaultCopy(lang: Lang): PrimeVaultCopy {
  return copies[lang] || en;
}

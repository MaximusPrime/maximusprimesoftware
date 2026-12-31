import type { Lang } from "./config";
import type { Project, SpecRow } from "../data/projects";
import { projects } from "../data/projects";

type ProjectCopy = {
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
  features?: string[];
  capabilities?: { title: string; description: string }[];
  highlights?: string[];
  techTable?: SpecRow[];
  requirements?: string[];
  distribution?: string[];
  controls?: SpecRow[];
};

const copy: Record<string, Record<Exclude<Lang, "en">, ProjectCopy>> = {
  primedictate: {
    tr: {
      category: "Verimlilik",
      tagline: "E-postalarınızı ve mesajlarınızı açık pencereye sesle yazın.",
      description:
        "Yerel CPU, NVIDIA CUDA ve Vulkan transkripsiyonu; isteğe bağlı bulut STT, bağımsız metin düzenleme, global kısayol ve güvenli yapıştırma sunan gizlilik odaklı Windows dikte çalışma alanı.",
      longDescription:
        "PrimeDictate, konuşmayı Windows üzerindeki her uygulamada düzenli metne dönüştürür. Global kısayolla kaydı başlatın; sesi dahili whisper.cpp Vulkan motoru, NVIDIA CUDA veya verimli CPU motoruyla yerelde yazıya çevirin; sonucu ayrı seçilen bir AI modeliyle isteğe bağlı olarak düzenleyin ve panonuzu bozmadan asıl uygulamaya geri yapıştırın. Groq, OpenAI veya Gemini bulut transkripsiyonu açık kullanıcı seçimine bağlıdır; API anahtarları Windows Kimlik Bilgisi Yöneticisi tarafından korunur.",
      features: [
        "Global kısayol: Her Windows uygulamasında yapılandırılabilir Bas-Konuş veya Aç/Kapat dikte",
        "Yerel hızlandırma: Uyumlu AMD, Intel ve NVIDIA GPU'lar için SHA-256 doğrulamalı whisper.cpp Vulkan motoru",
        "Esnek motorlar: NVIDIA CUDA, yerel çok çekirdekli CPU veya isteğe bağlı Groq, OpenAI ve Gemini transkripsiyonu",
        "Birbirinden bağımsız STT ve transkripsiyon sonrası düzenleme sağlayıcısı/modeli",
        "Yerel kural tabanlı düzenleme ile isteğe bağlı Ollama, LM Studio, Gemini, Groq, OpenAI ve Grok",
        "Eski panoyu geri yükleyebilen güvenli aktif pencere yapıştırması",
        "Medya iş akışı: TXT, SRT, VTT ve JSON çıktılı parçalı ve iptal edilebilir ses/video transkripsiyonu",
        "Bulut fallback için açık izin gerektiren yerel öncelikli yapı",
        "Windows Kimlik Bilgisi Yöneticisi ile korunan API anahtarları",
        "Devre dışı bırakılabilen aranabilir yerel transkript geçmişi",
        "Dikte ve medya dosyaları için bağımsız metin düzenleme anahtarları ve profilleri",
        "Dikte sırasında Windows ses çıkışını otomatik sessize alma ve kayıt bitince geri yükleme",
        "Oyun için sistem tepsisinden isteğe bağlı CUDA/Vulkan VRAM boşaltma ve modeli yeniden yükleme",
        "SHA-256 doğrulamalı uygulama içi güncelleme ve isteğe bağlı günlük bildirim",
        "Masaüstü kontrolleri: Yüzen kayıt kutusu, duruma duyarlı sistem tepsisi ve Windows başlangıç entegrasyonu",
        "Kalite ve tanılama: Uyarlanabilir ses algılama, sansürlenmiş dönen loglar ve gizlilik güvenli tanılama paketleri",
      ],
      capabilities: [
        { title: "Doğrulanmış Vulkan Hızlandırması", description: "Sabitlenmiş whisper.cpp v1.9.2 motorunu içerir, her binary dosyasını SHA-256 manifestiyle doğrular ve kullanımdan önce Vulkan backend ile ekran kartını denetler." },
        { title: "Bağımsız AI İşlem Hattı", description: "Ses tanıma ve metin düzenleme katmanlarını ayırarak her aşamada en uygun yerel veya bulut sağlayıcı/modelin seçilmesini sağlar." },
        { title: "Varsayılan Olarak Gizli", description: "Bulut STT ya da açık bulut fallback seçilmedikçe sesi cihazda işler; API anahtarlarını düz metin ayar dosyalarından uzak tutar." },
        { title: "Güvenli Masaüstü Otomasyonu", description: "Asıl hedef pencereyi izler, odak güvenle geri getirilemezse yapıştırmayı iptal eder ve eski pano içeriğini geri yükleyebilir." },
        { title: "Uzun Medya İş Akışı", description: "Ses ve videoyu örtüşen sınırlı parçalar halinde işler, sınır tekrarlarını kaldırır ve zaman kodlu SRT, VTT ve JSON çıktıları üretir." },
        { title: "Dayanıklı Windows Entegrasyonu", description: "Tek örnek davranışı, sistem tepsisi, isteğe bağlı otomatik başlangıç, korumalı ayarlar ve portable/installer dağıtımı sunar." },
      ],
      highlights: ["Sürüm 1.2.0", "CPU · CUDA · Vulkan", "Yerel öncelikli gizlilik", "GPL-3.0"],
      techTable: [
        { label: "Masaüstü arayüzü", value: "Python 3.12 ve PySide6" },
        { label: "AMD / çapraz üretici GPU", value: "GGML Vulkan destekli whisper.cpp v1.9.2" },
        { label: "NVIDIA GPU", value: "CUDA / cuDNN destekli faster-whisper" },
        { label: "Yerel CPU", value: "Çok çekirdekli int8 faster-whisper" },
        { label: "Bulut STT", value: "Groq, OpenAI Transcribe ve Google Gemini Audio" },
        { label: "Kimlik bilgisi saklama", value: "Windows Kimlik Bilgisi Yöneticisi" },
      ],
      requirements: ["Windows 10 veya Windows 11 (64-bit)", "Canlı dikte için mikrofon", "CUDA veya Vulkan hızlandırması için güncel uyumlu ekran kartı sürücüsü", "Yalnız model indirme veya isteğe bağlı bulut sağlayıcıları için internet"],
      distribution: ["Doğrulanmış Vulkan motorunu içeren Windows installer", "Tek dosyalı portable Windows sürümü", "GitHub üzerinden kaynak kodu ve sürüm dosyaları"],
      controls: [
        { label: "Dikteyi başlat / durdur", value: "Ctrl + Alt + D (değiştirilebilir)" },
        { label: "Kayıt davranışı", value: "Aç/kapat veya basılı tutarak konuş" },
        { label: "Sonucu yapıştır", value: "Otomatik veya manuel pano akışı" },
        { label: "Kontrol merkezini aç", value: "Sistem tepsisi menüsü" },
      ],
    },
  },
  primemonitor: {
    tr: {
      category: "Sistem",
      tagline: "Windows’ta sıcaklıkları, FPS değerlerini ve sistem performansını izleyin.",
      description:
        "CPU ve GPU kullanımını izleyin, oyun oturumlarını karşılaştırın ve tek kısayolla düzen değiştirin. Sıcaklıkları ve bellek kullanımını görev çubuğundan takip edin.",
      longDescription:
        "PrimeMonitor ile donanım değerlerini masaüstünde, görev çubuğunda ve web ekranında izleyin. RTSS ile oyun oturumlarını karşılaştırın, Prime HW Monitor’de sensör geçmişini inceleyin ve ekran düzeninizi tek kısayolla değiştirin.",
      features: [
        "Gerçek zamanlı CPU, GPU, RAM, depolama, ağ, pil ve FPS izleme",
        "RTSS ile FPS, kare süresi, ortalama, min, max, %1 düşük ve %0,1 düşük analizi",
        "Donanım özetleri, önceki oturum karşılaştırması, CSV ve rapor dışa aktarmalı adlandırılmış benchmark oturumları",
        "Panel, widget, Benchmark Oturumları ve Prime HW Monitor için monitöre duyarlı kısayol profilleri",
        "Anakarttan soğutmaya ayrıntılı, aranabilir ve genişletilebilir Prime HW Monitor sensör kataloğu",
        "Game 1 ile oturum istatistikleri, Game 2 ile FPS grafiği ve kare süresi",
        "Sistem Aktivitesi, Ağ ve Ping, CPU ve GPU göstergeleri, saatler ve takvim dahil dokuz widget",
        "Görev çubuğu panelinde ayarlanabilir arka plan opaklığı, ayrı başlık ve değer renkleri, tıklama geçirgenliği ve çoklu monitör desteği",
        "Yerleşik internet hız testi (MB/s ve Mbps)",
        "Telefon ve tabletlerden açılabilen parola korumalı web paneli",
        "Hareketli masaüstü paneli için Lively Wallpaper entegrasyonu",
        "18 hazır temaya ve ayarlara özel %100 / %115 metin ölçeğine sahip görsel tema editörü",
        "Donanımınıza göre uyarlanan otomatik ölçüm aralıkları",
        "CSV olarak dışa aktarılabilen 1 saatlik, 24 saatlik ve 7 günlük geçmiş",
        "Sistem araçları: uyku engelleyici, kapatma zamanlayıcısı, Explorer başlatıcı, gereksiz dosya temizleyici",
        "Pil kullanımında kaynak tüketimini azaltan uyarlanabilir izleme",
        "Hız sınırlaması ve hatalı giriş kilidiyle korunan web erişimi",
      ],
      capabilities: [
        {
          title: "Geniş Donanım Desteği",
          description:
            "İşlemci, ekran kartı, anakart, bellek ve depolama sensörlerini güvenilir bir donanım kitaplığı üzerinden okur.",
        },
        {
          title: "İhtiyaca Göre İzleme",
          description:
            "Paneller ve masaüstü bileşenleri yalnızca gösterdikleri ölçümleri ister; kullanılmayan sensörler gereksiz yere sorgulanmaz.",
        },
        {
          title: "Oyuna Müdahale Etmeyen FPS İzleme",
          description:
            "PrimeMonitor kodunu oyunlara enjekte etmeden RTSS paylaşılan belleğini okur; kurulu olduğunda RTSS'yi otomatik algılar.",
        },
        {
          title: "Düşük Kaynak Kullanımı",
          description:
            "Bellek kullanımını dengeli tutan ve arayüz takılmalarını azaltan yeniden kullanılabilir veri arabelleklerinden yararlanır.",
        },
      ],
      highlights: [
        "Sürüm 2.2.2 Kararlı",
        "Maximus Prime Software tarafından yayınlandı",
        "GPL v3 lisansı",
        "Hazır 8 dil desteği",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: ".NET 10.0 LTS (C# / WinForms)" },
        { label: "Çizim Motoru", value: "GDI+ özel vektör katmanları, HSL renk ölçekleme" },
        { label: "Sensör Erişimi", value: "LibreHardwareMonitorLib (Ring-0)" },
        { label: "FPS İzleme", value: "RTSS Shared Memory V2 + Frametime Pipe" },
        { label: "Uzak Sunucu", value: "Gömülü HTTP & WebSocket" },
        { label: "Web Arayüzü", value: "HTML5 / CSS3 / Vanilla JS" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Ayrı bir .NET kurulumu gerekmez (self-contained .NET 10 LTS)",
        "Bazı düşük seviye sensörler için yönetici izni",
        "FPS izleme için RTSS önerilir (otomatik algılanır)",
      ],
      distribution: [
        "Taşınabilir ZIP — ayıklayın ve PrimeMonitor.exe çalıştırın",
        "İsteğe bağlı Windows kurulum sihirbazı",
        "Yerel ağ üzerinden uzak kontrol paneli (http://PC-IP:port)",
      ],
    },
  },
  clipboardprime: {
    tr: {
      category: "Verimlilik",
      tagline: "Kopyaladıklarınızı bulun, yeniden kullanın ve notlara dönüştürün.",
      description: "ClipBoardPrime ile Windows’ta pano geçmişinizde arama yapın, metinleri önceki pencereye yapıştırın ve sık kullandığınız yanıtları not olarak saklayın.",
      longDescription:
        "ClipBoardPrime, Windows için pano geçmişi ve not çalışma alanıdır. Kopyaladığınız metinleri, biçimlendirilmiş içerikleri, bağlantıları, e-posta adreslerini, kod parçalarını ve görselleri cihazınızdaki veritabanında saklar. Klavye kısayolları ve hızlı önizleme sayesinde kayıtlarınıza ulaşabilir, seçtiğiniz içeriği doğrudan açık uygulamaya yapıştırabilirsiniz. Hassas içerikler işletim sisteminin korumalı anahtarlarıyla cihazınızda şifrelenir.",
      features: [
        "Metin, zengin HTML, URL'ler, e-postalar, kod parçacıkları ve görselleri izler",
        "Akıllı kopya algılama: yığın şişmesini önlemek için yinelenen öğeleri en üste taşır",
        "Win32 SendInput API'sini kullanarak aktif pencereye yerel yapıştırma otomasyonu",
        "Özel renk kodlu kategorilere ve ikon atamalarına sahip entegre not çalışma alanı",
        "Tam uzunluktaki metinleri ve görselleri seçmek, kopyalamak veya düzenlemek için Space tuşuyla hızlı önizleme",
        "Uygulama bölümlerini ayıran ve yalnızca izin verilen işlemlere erişim sağlayan güvenli çalışma yapısı",
        "Hassas veri maskeleme: ödeme kartlarını, API anahtarlarını, JWT'leri ve TC Kimlik Numaralarını otomatik olarak algılar ve maskeler",
        "Algılanan hassas içerikleri AES-256-GCM ile şifreleyen ve anahtarı Electron safeStorage ile koruyan güvenlik katmanı",
        "scrypt anahtar türetme ve AES-256-GCM kullanan şifre korumalı yedekler (.cpbackup)",
        "Aktif monitörün içinde konumunu güvenli bir şekilde hatırlayan ve geri yükleyen duyarlı, cam efektli arayüz",
        "Özelleştirilebilir global kısayol (varsayılan Ctrl+Shift+V) ve derin klavye navigasyon desteği",
        "85 otomatik test ve ayrıca Electron üzerinde uçtan uca kontroller",
      ],
      capabilities: [
        {
          title: "Yerel Win32 Entegrasyonu",
          description:
            "Hedef pencerelere doğrudan yapıştırmayı otomatikleştirmek için koffi aracılığıyla Win32 SendInput API'sini kullanır ve kilitli değiştirici tuşları güvenle yönetir.",
        },
        {
          title: "İşletim Sistemi Seviyesinde Şifreleme",
          description:
            "Algılanan hassas pano içeriklerini AES-256-GCM ile şifreler ve anahtarı Electron safeStorage (Windows DPAPI) aracılığıyla korur.",
        },
        {
          title: "Akıllı Not Çalışma Alanı",
          description:
            "Pano öğelerini kalıcı notlara dönüştürün; bunları tek bir birleşik görünümde yeniden sıralanabilir kategoriler, renkler ve arama ile düzenleyin.",
        },
        {
          title: "Hassas Veri Maskeleme",
          description:
            "Yerleşik ayrıştırıcılar özel anahtarları, kart numaralarını ve tokenları tanımlayarak omuz dikizlemeyi (shoulder-surfing) önlemek için geçmiş listelerinde otomatik olarak maskeler.",
        },
      ],
      highlights: [
        "Sürüm 1.0.8 Kararlı",
        "GPL-3.0 Lisansı",
        "Sıfır Telemetri ve Bulut Bağımlılığı",
        "Sandboks Masaüstü Çalışma Zamanı",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: "Electron Masaüstü Kabuğu" },
        { label: "Veritabanı Motoru", value: "Parametrelendirilmiş sorgularla better-sqlite3 üzerinden SQLite" },
        { label: "Yerel Köprü", value: "koffi (Win32 SendInput API için FFI bağlamaları)" },
        { label: "Kriptografi", value: "AES-256-GCM, safeStorage API (DPAPI), scrypt KDF" },
        { label: "Arayüz Tasarımı", value: "Vanilla HTML5 / CSS3 / ES6, duyarlı CSS değişkenleri" },
        { label: "Kalite Güvencesi", value: "85 otomatik test ve Electron üzerinde uçtan uca kontroller" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Standart kullanıcı hesabı (Yönetici yetkisi gerektirmez)",
        "Yerel geçmiş günlükleri ve görsel varlıklar için disk alanı",
      ],
      distribution: [
        "Windows Kurulum Sihirbazı (.exe)",
        "Taşınabilir Sürüm (veritabanını ve görselleri yerel /data klasöründe saklar)",
        "Kurulum ve taşınabilir paketlerin GitHub Releases üzerinden dağıtımı",
      ],
      controls: [
        { label: "Global Pencere", value: "Ctrl + Shift + V (Özelleştirilebilir)" },
        { label: "Görünüm Değiştir", value: "Ctrl + 1 (Pano) / Ctrl + 2 (Notlar) / Ctrl+Shift+M (Geçiş)" },
        { label: "Hızlı Arama", value: "Ctrl + F" },
        { label: "Navigasyon", value: "Yukarı / Aşağı / Home / End" },
        { label: "Hızlı Önizleme", value: "Space" },
        { label: "Eylemler", value: "C (Kopyala) / P (Sabitle) / F (Favori) / Delete (Sil) / N (Nota Kaydet)" },
        { label: "Metin Yapıştır", value: "Enter / Çift Tıklama" },
      ],
    },
  },
  primetranslate: {
    tr: {
      category: "Verimlilik",
      tagline: "Farklı çevirileri tek panelde karşılaştırın.",
      description: "PrimeTranslate ile seçtiğiniz metni çevirin, ekrandaki yazıyı kopyalayın ve farklı çevirileri dinleyin. Windows’ta QR kodlarını da okuyabilirsiniz.",
      longDescription:
        "PrimeTranslate; metin çevirisi, ekrandan metin okuma ve QR kod taramayı tek, hafif bir Windows uygulamasında birleştirir. Sistem tepsisinde arka planda çalışır ve özelleştirilebilir kısayollarla hızla açılır. Kayıt gerektirmeyen ücretsiz çeviri servislerini kullanabilir veya daha bağlama duyarlı sonuçlar için kendi OpenAI ya da Google Gemini API anahtarınızı ekleyebilirsiniz.",
      features: [
        "Özelleştirilebilir global kısayollarla anında çağrılan çeviri paneli",
        "Gerçek zamanlı pano izleme: kopyalanan metinleri otomatik olarak çeviriye yönlendirir",
        "Yüksek hassasiyetli ekran OCR: herhangi bir ekran bölgesindeki metni saniyeler içinde çıkarır",
        "Yerel Windows Media OCR ve WebAssembly tabanlı yerel yedek motorları destekler",
        "Yerleşik akıllı QR kod tarayıcı: ekrandaki QR kodlarını tarar, çözer ve kopyalar",
        "Yapay zeka tabanlı çeviriler: özelleştirilebilir model adları ve promptlar ile OpenAI ve Gemini entegrasyonu",
        "Kayıt gerektirmeyen ücretsiz motorlar: Google, Bing, Yandex ve DeepL Free desteği",
        "Yerel veritabanında saklanan kalıcı çeviri günlükleri ve anlık geçmiş araması",
        "Hafif masaüstü mimarisi: Rust ve Tauri sayesinde son derece düşük RAM kullanımı ve anında açılış",
        "Odak kaybında otomatik gizleme: panel dışına tıklandığında ekranı otomatik kapatma seçeneği",
      ],
      capabilities: [
        {
          title: "Tauri ve Rust Çalışma Zamanı",
          description:
            "İşletim sistemi düzeyinde kısayollar ve hızlı ekran görüntüsü yakalama için Rust arka ucunu kullanırken, arayüzü hafif bir React webview'e bırakır.",
        },
        {
          title: "Hibrit OCR Motoru",
          description:
            "Çok dilli metin çıkarmayı sorunsuz yönetmek için Windows Media OCR API'leri ile WebAssembly tabanlı görüntü işlemeyi birleştirir.",
        },
        {
          title: "Yapay Zeka API Yönetimi",
          description:
            "Bağlama duyarlı çeviriler için OpenAI uyumlu ve Gemini uç noktalarını, özel sıcaklık (temperature) ayarlarını ve promptları destekler.",
        },
        {
          title: "Sistem Tepsisi Odaklı Akış",
          description:
            "Sistem tepsisinde sessizce çalışır ve sadece çağrıldığında ortaya çıkan odak kaybında kapanma akışıyla güç kullanıcılarının verimliliğini artırır.",
        },
      ],
      highlights: [
        "Sürüm 3.3.0 Kararlı",
        "React + Rust (Tauri) Çekirdeği",
        "Çift OCR (Yerel ve WASM)",
        "OpenAI ve Gemini Entegrasyonları",
      ],
      techTable: [
        { label: "Ana Çalışma Zamanı", value: "Tauri (Rust / HTML5 Webview)" },
        { label: "Arayüz Kütüphanesi", value: "React with NextUI & Tailwind CSS" },
        { label: "Durum Yönetimi", value: "Jotai atom tabanlı durum modeli" },
        { label: "OCR Teknolojisi", value: "Windows.Media.Ocr API & WebAssembly fallback" },
        { label: "Yerel Kayıt", value: "Ayarlar ve geçmiş için Tauri Store eklentisi" },
        { label: "Çeviri Motorları", value: "Google, Bing, Yandex, DeepL, OpenAI (GPT-4), Gemini" },
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Standart kullanıcı yetkileri (Yönetici izni gerektirmez)",
        "Çevrimdışı OCR doğruluğu için Windows dil paketleri önerilir",
      ],
      distribution: [
        "Kurulum gerektirmeyen bağımsız yürütülebilir dosya (.exe)",
        "Sistem tepsisi yerleşik iş akışı",
      ],
      controls: [
        { label: "Paneli Göster / Gizle", value: "Özelleştirilebilir Global Kısayol" },
        { label: "Ekran OCR / Çeviri", value: "Arayüz butonu veya kısayol" },
        { label: "QR Kod Tara", value: "Arayüz butonu" },
        { label: "Odak Kapatma", value: "Panel dışına tıklama (Ayarlanabilir)" },
      ],
    },
  },
  primelens: {
    tr: {
      category: "Yardımcı Araçlar",
      tagline: "Seçtiğiniz metni ekrandan ayrılmadan çevirin.",
      description: "PrimeLens seçtiğiniz bölgeyi, pencereyi veya ekranı Windows OCR ile okur. Çeviriyi metnin üzerinde gösterir. İngilizce ve Türkçe arasında çevrimdışı çalışabilir.",
      longDescription:
        "PrimeLens, ekrandaki metni yerinde çevirmek için tasarlanmış bir Windows aracıdır. Seçtiğiniz monitör veya açık penceredeki metni Windows OCR ile cihazınızda okur ve çeviriyi özgün düzenin üzerine yerleştirir. Ücretsiz web servislerinin yanı sıra İngilizce ve Türkçe arasında tamamen çevrimdışı çalışan Bergamot çeviri motorunu destekler. Sistem tepsisi ve genel klavye kısayollarıyla hızlıca kullanılabilir.",
      features: [
        "Metni doğrudan ekranınızda çevirir ve sonuçları orijinal düzenin üzerine yerleştirir",
        "Otomatik çoklu alfabe algılama özelliğiyle yüksek hızlı yerel OCR gerçekleştirir",
        "Yerleşik Bergamot yapay zeka çeviri motoruyla çalışan tamamen çevrimdışı çeviri modu",
        "Kurulum sırasında SHA-256 bütünlük doğrulaması yapılan İngilizce ↔ Türkçe çevrimdışı çeviri paketleri",
        "Google GTX ve MyMemory API köprülerini kullanan ücretsiz web çevirisi (API anahtarı gerektirmez)",
        "Ekran yakalama esnekliği: tam monitörü yakalama veya hedef aktif pencereyi seçme",
        "DPI uyumlu çoklu monitör desteğiyle yüksek çözünürlüklü ekranlarda doğru yerleşim",
        "Gizlilik odaklı web modu: ayıklanan metni gönderirken ekran görüntüsü veya telemetri yüklemeyecek şekilde tasarlanmıştır",
        "Tepsi simgesine tek tıklayarak alan seçimini, çift tıklayarak ayarları, sağ tıklayarak menüyü açın",
        "Aktif ekranın üst bölümünde yer alan ölçeklendirme ve yazı tipi araç çubuğu",
      ],
      capabilities: [
        {
          title: "Yerinde Kaplama Çizimi",
          description:
            "Ekran koordinat sistemi üzerinde çeviri metin bloklarını doğrudan çizer; yazı boyutu, hizalama ve sınırları ekran DPI değerine göre ayarlar.",
        },
        {
          title: "Yerel Yapay Zeka Süreç Sunucusu",
          description:
            "Bergamot çevirmen motorunu arka planda yerel bir işlem olarak çalıştırarak yapay zeka çevirisini tamamen çevrimdışı gerçekleştirir.",
        },
        {
          title: "Gizlilik Odaklı Yönlendirme",
          description:
            "Ekran görüntüsü yüklemelerini tamamen dışlar. Çıkarılan metin ya cihaz üzerinde çevrilir (çevrimdışı mod) ya da HTTPS üzerinden gönderilir (web modu).",
        },
        {
          title: "Çoklu Alfabe OCR Desteği",
          description:
            "Karmaşık arayüz düzenlerinde farklı yazı sistemlerine sahip metin bloklarını tanımlamak ve birleştirmek için yerleşik Windows OCR API'lerini kullanır.",
        },
      ],
      highlights: [
        "Sürüm 1.5.0 Kararlı",
        "WPF / .NET 10.0 Çekirdeği",
        "Yerel Bergamot Yapay Zeka Motoru",
        "DPI Uyumlu Yerinde Kaplama",
      ],
      techTable: [
        { label: "Uygulama Çekirdeği", value: ".NET 10.0 (C# / WPF)" },
        { label: "OCR Teknolojisi", value: "Yerel Windows OCR (WinRT API'leri)" },
        { label: "Çevrimdışı Çeviri", value: "Bergamot Yerel Yapay Zeka Çeviri Motoru (Local Process)" },
        { label: "Çevrimiçi Çeviri", value: "Google GTX (Web çeviri API'si) / MyMemory API" },
        { label: "Pencere Yönetimi", value: "DPI uyumlu kaplama pencereleri, ham ekran yakalama kancası" },
        { label: "Lisans", value: "GPL-3.0" },
      ],
      requirements: [
        "Windows 10 (Derleme 19041+) / 11",
        "Algılamak istediğiniz diller için Windows OCR dil paketleri",
        "Yerel yapay zeka modelleri için %LOCALAPPDATA% altında disk alanı",
      ],
      distribution: [
        "Bağımsız çalıştırılabilir dosya (PrimeLens.exe'yi doğrudan çalıştırın)",
        "Taşınabilir yayın (kendi kendini açan yerel kütüphane paketlerini içerir)",
      ],
      controls: [
        { label: "Yakalama alanını seç", value: "Ctrl + Alt + T" },
        { label: "Aktif pencereyi çevir", value: "Ctrl + Alt + W" },
        { label: "Orijinali görmek için basılı tut", value: "Space" },
        { label: "Seçimi veya çevirinin tamamını kopyala", value: "Ctrl + C" },
        { label: "İşlemi iptal et veya çeviriyi kapat", value: "Esc" },
      ],
    },
  },
  primevault: {
    tr: {
      category: "Finans",
      tagline: "Gelirlerinizi, giderlerinizi ve hesap bakiyelerinizi tek yerde izleyin.",
      description: "Windows için yerel öncelikli şifreli kişisel finans defteri. Çift taraflı muhasebe, çoklu para birimi, borç takibi ve detaylı raporlar sunar.",
      longDescription: "Prime Vault, çift taraflı muhasebe ve cihaz üzerinde şifreleme temeline dayanan kişisel finans defteridir. Gelir, gider, banka hesapları, nakit, kredi kartları, yatırımlar, borçlar ve tekrarlayan işlemleri birden fazla para birimiyle takip eder.",
      features: [
        "Her işlemi otomatik eşleyen çift taraflı muhasebe prensibi",
        "Çoklu hesap yönetimi: nakit, banka, kredi kartı, yatırım ve borçlar",
        "TRY, USD, EUR, GBP ve altın temsilleri için çoklu para birimi hesapları",
        "Faiz, kısmi ödemeler ve FX dönüşümlü borç ve alacak takibi",
        "Aylık özetler, kategori analizi ve trend grafiklerini barındıran gelişmiş raporlar",
        "Akıllı hatırlatıcılar ve çevrimdışı çalışma ile tekrarlayan işlem planlaması",
        "Taşınabilir kişisel kayıtlar için PDF ve Excel raporlaması",
        "Supabase altyapısı üzerinden isteğe bağlı şifreli çoklu cihaz senkronizasyonu",
        "Sıfır bilgi güvenliği: istemci tarafı AES-256 şifreleme ve yerel öncelikli veri",
      ],
      capabilities: [
        {
          title: "Çift Taraflı Muhasebe",
          description: "Her işlemin hem hesabı hem kategoriyi etkilediği çift taraflı kayıt düzenini kullanır."
        },
        {
          title: "Sıfır Bilgi Şifreleme",
          description: "Tüm finansal verileri senkronizasyon öncesinde istemci tarafında AES-256 ile şifreler."
        },
        {
          title: "Yerel Öncelikli Veri Modeli",
          description: "Şifreli yerel veritabanını birincil çalışma alanı olarak tutarken bulut senkronizasyonunu isteğe bağlı sunar."
        },
      ],
      highlights: [
        "Sürüm 2.5.0",
        "Yerel öncelikli birincil çalışma alanı",
        "Uçtan Uca Şifreleme",
        "Çift Taraflı Muhasebe Mimarisi",
      ],
      techTable: [
        { label: "İstemci Motoru", value: "React, TypeScript & Electron Masaüstü" },
        { label: "Yerel Veritabanı", value: "SQLCipher şifrelemeli SQLite" },
        { label: "Bulut Senkronizasyonu", value: "Supabase PostgreSQL (Row Level Security)" },
        { label: "Kriptografi", value: "İstemci tarafı AES-256-GCM, PBKDF2" },
        { label: "Lisans", value: "GPL-3.0-or-later" }
      ],
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "Yalnızca canlı senkronizasyon için aktif internet bağlantısı",
        "Standart kullanıcı hesabı (Yönetici yetkisi gerektirmez)"
      ],
      distribution: [
        "Windows Taşınabilir Sürüm & Kurulum Sihirbazı",
        "GitHub üzerinden kaynak kod ve sürüm varlıkları",
      ],
      controls: [
        { label: "Ana Gezinme", value: "Yan menü / Sekme değiştirici" },
        { label: "Hızlı Giriş", value: "Çift dokunuş / Klavye kısayolu" },
        { label: "Senkronizasyon", value: "Uygulama açılışında otomatik" }
      ]
    },
  },
};

export function localizeProject(project: Project, lang: Lang): Project {
  if (lang === "en") return project;
  const localized = copy[project.slug]?.[lang];
  if (!localized) return project;
  return {
    ...project,
    tagline: localized.tagline,
    description: localized.description,
    longDescription: localized.longDescription,
    category: localized.category,
    features: localized.features ?? project.features,
    capabilities: localized.capabilities ?? project.capabilities,
    highlights: localized.highlights ?? project.highlights,
    techTable: localized.techTable ?? project.techTable,
    requirements: localized.requirements ?? project.requirements,
    distribution: localized.distribution ?? project.distribution,
    controls: localized.controls ?? project.controls,
  };
}

export function getLocalizedProjects(lang: Lang): Project[] {
  const productOrder = [
    "primevault",
    "primedictate",
    "primemonitor",
    "clipboardprime",
    "primetranslate",
    "primelens",
  ];

  return projects
    .map((p) => localizeProject(p, lang))
    .sort((a, b) => {
      const aIndex = productOrder.indexOf(a.slug);
      const bIndex = productOrder.indexOf(b.slug);
      return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex)
        - (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
    });
}

export function getLocalizedFeatured(lang: Lang): Project[] {
  return getLocalizedProjects(lang).filter((p) => p.featured);
}

export function getLocalizedProject(slug: string, lang: Lang): Project | undefined {
  const base = projects.find((p) => p.slug === slug);
  return base ? localizeProject(base, lang) : undefined;
}

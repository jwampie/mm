// SİTENİN TÜM İÇERİĞİ BURADA.
// Yeni proje eklemek: DURAKLAR dizisine bir kayıt ekle. `konum` adadaki [doğu, güney] metresidir.
// `levha: false` tabelayı kaldırır, `meydan: true` durağı meydanla aynı kota oturtur, `bakis` yönünü (radyan) sabitler.
// `olcek` modeli küçültür/büyütür.
// `model` modeller.js içindeki bir fonksiyon adıdır; yazılmazsa hazır "kaide" modeli kullanılır.
// Panel blokları: p, h, liste, zaman, sayi, etiket, link, linkler, gom (iframe), yt, agno, otoyol, beceri, cizim

export const TURLER = {
  genel:   { ad: 'Melih',                  renk: '#00704a' },
  bilim:   { ad: 'Mühendislik',            renk: '#0d4f9e' },
  deneyim: { ad: 'Deneyim ve sertifika',   renk: '#b36b00' },
  sanat:   { ad: 'Tasarım',                renk: '#7b4526' },
};

export const BECERILER = [
  ['Ön yüz', 'React, HTML, CSS, MapLibre, Leaflet, Turf.js', 90, '#d8443c'],
  ['Arka uç ve veri', 'Python, PHP, MATLAB', 80, '#1f9d62'],
  ['Veritabanı', 'PostgreSQL, PostGIS, MySQL, Excel', 85, '#2a7fd0'],
  ['CBS, CAD, tasarım', 'QGIS, ArcGIS, NetCAD, AutoCAD, Adobe', 100, '#f0b400'],
];

const ig = (kodlar) => kodlar.map((k, i) => [`Gönderi ${i + 1}`, `https://www.instagram.com/p/${k}/`]);

export const DURAKLAR = [
  // ---------------------------------------------------------------- GENEL
  { id: 'iletisim', tur: 'genel', model: 'yazici', ad: 'İletişim', tarih: 'İstanbul, Türkiye', konum: [17, 22], r: 5, yuk: 5, meydan: true,
    ozet: 'Harita mühendisi, CBS uzmanı ve tasarımcı. Doğrudan yazabilirsin.',
    govde: [
      { t: 'link', ad: 'melihmavi1@gmail.com', url: 'mailto:melihmavi1@gmail.com' },
      { t: 'link', ad: 'LinkedIn', url: 'https://linkedin.com/in/melihmavi' },
      { t: 'link', ad: 'GitHub', url: 'https://github.com/jwampie' },
    ] },

  // ---------------------------------------------------------------- BİLİM
  { id: 'lab', tur: 'bilim', model: 'lab', ad: 'Laboratuvar', tarih: 'Harita mühendisi', konum: [-5.25, 30], r: 7.5, yuk: 6, bakis: Math.PI, meydan: true, levha: false,
    ozet: 'Jeodezi, Fotogrametri, CBS, Uzaktan Algılama ve mühendislik projeleriyle şekillenen akademik ve profesyonel yolculuğum.',
    govde: [{ t: 'h', x: 'Araçlarım' }, { t: 'beceri' }] },

  { id: 'ytu', tur: 'bilim', model: 'ytu', ad: 'YTÜ Harita Mühendisliği', tarih: '2017–2025', konum: [-42, 4], r: 11, yuk: 9, kutu: [28, 17],
    ozet: '2017–2025 yılları arasında Yıldız Teknik Üniversitesi’nde tamamladığım lisans eğitimim, mühendislik temelini derinlemesine özümsediğim ve teknik yetkinliğimi adım adım güçlendirdiğim yoğun bir süreç oldu.',
    govde: [
      { t: 'h', x: 'AGNO eğim profili' }, { t: 'agno' },
      { t: 'sayi', x: [['172', 'kredi'], ['17', 'dönem'], ['22', 'fail'], ['67', 'repeat']] },
      { t: 'h', x: 'Güzergâh' },
      { t: 'zaman', x: [
        ['2017–18', 'Hazırlık', 'Bir yılda yabancı dil B2 seviyesine ulaştı.'],
        ['2018–19', '1. sınıf', 'İlk yıl servis dersleri tamamlandı.'],
        ['2019–20', '2. sınıf', 'Varşova Teknoloji Üniversitesi’nde Erasmus projesine katılındı.'],
        ['2020–21', '3. sınıf', 'Pandemi Erasmus sürecini yarıda kesti ve bir yıl kaybedildi. Alttan ikinci sınıfa devam edildi.'],
        ['2021–22', '4. sınıf', 'Yüz yüze eğitim dönüşü saha deneyimi.'],
        ['2023–25', 'Uzatma +2', '4. sınıf dersleri ve zorunlu stajlar tamamlandı.'],
      ] },
      { t: 'h', x: 'Davutpaşa Kampüsü' },
      { t: 'p', x: 'Adadaki taş bina, kampüsteki tarihî kışlanın ve ortabahçesinin minyatürü.' },
      { t: 'cizim', url: 'dosyalar/ytu-campus-cad.svg', ad: 'Davutpaşa Kampüsü CAD çizimi, 1:2500' },
      { t: 'link', ad: 'Haritada gör: 41.02358, 28.88842', url: 'https://www.google.com/maps?q=41.02358540417366,28.888421855421353' },
    ] },

  { id: 'yl', tur: 'bilim', model: 'yukseklisans', ad: 'Uzaktan Algılama ve CBS, MSc', tarih: '2026–2028', konum: [-82, 32], r: 12, yuk: 8,
    ozet: 'Lisans hayatının bana kattığı o geniş ve köklü mühendislik altyapısını artık çok daha niş, modern ve teknolojik bir boyuta taşıma kararı aldığım yeni akademik sahnem.',
    govde: [
      { t: 'p', x: 'Lisans dönemindeki o uzun, yorucu ve sorgulamalarla dolu 8.5 yıllık yürüyüşün ardından artık sahaya yukarıdan bakma vakti gelmişti. Yüksek lisans, ezberlenmiş teorilerin ötesine geçip gerçek dünyanın dijital ikizini inşa ettiğim, veriye ve teknolojiye tam anlamıyla hükmettiğim bir ustalık evresi oldu.' },
      { t: 'h', x: 'YTÜ futbol sahası, fotogrametrik model' },
      { t: 'p', x: 'İHA ile çekilen yüzlerce hava fotoğrafının fotogrametrik yöntemlerle işlenerek 3 boyutlu nokta bulutlarına ve yüzey modellerine dönüştürüldüğü bir çalışmanın ürünü. Burası rastgele bir veri seti değil; taktiksel pozisyon aldığım, koştuğum ve ter döktüğüm YTÜ futbol sahası.' },
      { t: 'gom', ad: '3D modeli burada aç', url: 'https://sketchfab.com/models/7ac6321b3038407ea82b8d1a8e7a17dd/embed' },
      { t: 'h', x: 'İstanbul emlak fiyat analizi' },
      { t: 'p', x: 'İstanbul’daki bir emlak platformuna 30.000’den fazla sorgu göndererek 4.000+ güncel ilanı veritabanıma çektim. Bu veriyi mahalle bazlı GeoJSON poligonlarıyla birleştirip ortalama fiyat analizlerini interaktif haritaya döktüm.' },
      { t: 'gom', ad: 'Haritayı burada aç', url: 'https://jwampie.github.io/istanbul/' },
      { t: 'h', x: 'GTA San Andreas tematik haritası' },
      { t: 'p', x: 'GTA San Andreas haritasını severim; Overpass API ile bir tematik harita dönüştürücüsü yaptım. İstenilen bölgeyi oyunun temasına göre çizen bir araç.' },
      { t: 'gom', ad: 'Dönüştürücüyü burada aç', url: 'https://jwampie.github.io/GTASA-MAP/' },
    ] },

  { id: 'kure', tur: 'bilim', model: 'kure', ad: '3D Dünya Ülkeleri Oyunu', tarih: 'Mayıs 2026', konum: [-25, -24], r: 9, yuk: 12,
    ozet: 'Harita mühendisliği ile modern web yazılım yeteneklerimi birleştirerek coğrafi verileri üç boyutlu, interaktif bir oyun deneyimine dönüştürdüğüm portfolyo projesi.',
    govde: [
      { t: 'gom', ad: 'Oyunu burada oyna (V2, 3D küre)', url: 'https://jwampie.github.io/harita-oyunu/' },
      { t: 'link', ad: 'V2’yi yeni sekmede aç', url: 'https://jwampie.github.io/harita-oyunu/' },
      { t: 'link', ad: 'V1, klasik 2D sürüm', url: 'https://jwampie.github.io/harita-oyunu/v1' },
      { t: 'link', ad: 'Kaynak kodu', url: 'https://github.com/jwampie/harita-oyunu' },
    ] },

  { id: 'otoyol', tur: 'bilim', model: 'otoyol', ad: 'KGM Otoyol Ücret Hesaplayıcı', tarih: '2025', konum: [-60, -42], r: 8, yuk: 5,
    ozet: 'Python kullanarak Karayolları Genel Müdürlüğünün PDF belgelerinden güncel fiyat verilerini kazıyan ve otoyol rotalarına göre otomatik gişe ücreti hesaplayan veri otomasyonu uygulaması.',
    govde: [
      { t: 'otoyol' },
      { t: 'sayi', x: [['17', 'otoyol grubu'], ['191', 'gişe'], ['19.729', 'rota ihtimali']] },
      { t: 'zaman', x: [
        ['Girdi', 'Rotanı ve taşıt tipini seç', ''],
        ['Rota', 'Hangi otoyola hangi gişeden girip çıktığını gör', ''],
        ['Çıktı', 'Fiyat ve süreyi öğren', ''],
      ] },
      { t: 'p', x: 'Örnek: O-5 için 36 giriş × 35 çıkış × 6 araç sınıfı 7.560 ihtimal verir. Rota kısıtları 204 tanesini eler, geriye 7.356 geçerli rota kalır.' },
      { t: 'gom', ad: 'Uygulamayı burada aç', url: 'https://jwampie.github.io/kgm-2025/' },
      { t: 'link', ad: 'Kaynak kodu', url: 'https://github.com/jwampie/kgm-2025' },
      { t: 'h', x: 'Ham veri' },
      { t: 'p', x: 'Projeyi geliştirmek, veriyi incelemek veya kendi rota modelini kurmak isteyenler ham yol, gişe ve tarife dosyalarını buradan indirebilir.' },
      { t: 'link', ad: 'Yol verisi (GeoJSON)', url: 'dosyalar/yollar_ready_fixed.geojson', indir: true },
      { t: 'link', ad: 'Gişe verisi (GeoJSON)', url: 'dosyalar/duraklar.geojson', indir: true },
      { t: 'link', ad: 'Tarife verisi (CSV)', url: 'dosyalar/final_all.csv', indir: true },
    ] },

  // ---------------------------------------------------------------- DENEYİM
  { id: 'kgm', tur: 'deneyim', model: 'kgmBinasi', ad: 'KGM 1. Bölge Müdürlüğü', tarih: '09/2025–11/2025', konum: [-86, -20], r: 12, yuk: 14,
    ozet: 'Stajyer Harita Mühendisi, Karayolları Genel Müdürlüğü, Kağıthane, İstanbul.',
    govde: [{ t: 'p', x: 'Etüt ve Çevre Başmühendisliği’nde Ulusal Staj Programı kapsamında ofiste gerçekleştirilen proje ve pafta çizimi stajı.' }] },
  { id: 'belbeton', tur: 'deneyim', model: 'santiye', ad: 'Belbeton, Tozkoparan Şantiyesi', tarih: '12/2025–02/2026', konum: [-43, 51], r: 18.5, yuk: 18, bakis: Math.PI,
    ozet: 'Stajyer Harita Mühendisi, Belbeton A.Ş. Emlak Konut, 500 Evler projesi.',
    govde: [{ t: 'p', x: '500+ bağımsız bölümlü kentsel dönüşüm projesinde poligon, nivelman ve aplikasyon saha pratiği.' }, { t: 'p', x: 'Buradaki blokların yerleşimi, plan biçimleri ve çıkılan kat sayıları projenin kendisinden sadeleştirilerek küçültüldü.' }] },
  { id: 'iha', tur: 'deneyim', model: 'iha', ad: 'İHA-1 Ticari Pilot', tarih: '2025', konum: [-56.6, 0.5], kamYon: -1.75, r: 3.6, yuk: 4.4, olcek: 0.55,
    ozet: 'Sertifika, Yıldız Teknik Üniversitesi.',
    govde: [{ t: 'p', x: 'YTÜ’den 2025’te alındı.' }, { t: 'h', x: 'Uçuş görevi' }, { t: 'gorev', x: 'Drone’u kaldır, taş binanın dört köşesinden birer hava fotoğrafı çek, sonra laboratuvarda nokta bulutuna dönüştür.', ad: 'Görevi başlat' }] },
  { id: 'dl', tur: 'deneyim', model: 'sinirag', ad: 'Veri Önişleme ve Derin Öğrenme', tarih: '2026', konum: [-53.7, -9.6], kamYon: 1.6, r: 3.6, yuk: 3.6, olcek: 0.55,
    ozet: 'Sertifika, Harita ve Kadastro Mühendisleri Odası.',
    govde: [{ t: 'p', x: 'HKMO’dan 2026’da alındı.' }] },

  // ---------------------------------------------------------------- SANAT
  { id: 'studyo', tur: 'sanat', model: 'studyo', ad: 'Stüdyo', tarih: 'Tasarımcı', konum: [5.25, 30], r: 7.5, yuk: 6, bakis: Math.PI, meydan: true, levha: false,
    ozet: 'Grafik tasarım, UI/UX, dijital tasarım ve sanat tutkumu geliştirdiğim alanım.',
    govde: [
      { t: 'p', x: 'Markalar için kimlik ve katalog, web arayüzleri, video kurgu, dövme ve illüstrasyon. Adanın doğusundaki dokuz yapının her biri bu işlerden birine ait.' },
      { t: 'etiket', x: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe Premiere Pro', 'UI/UX', 'Marka kimliği', 'Baskı tasarımı'] },
    ] },
  { id: 'dekofiber', tur: 'sanat', model: 'dekofiber', ad: 'Dekofiber', tarih: '2024–2026', konum: [52, -6], r: 8, yuk: 8,
    ozet: 'Dekoratif fiber duvar panelleri üreticisi Dekofiber’in görsel iletişim süreçlerinin yönetimi: kurumsal kimlik, logo, katalog ve web.',
    govde: [
      { t: 'liste', x: [
        ['Logo tasarımı', 'Dekofiber’in sektördeki yenilikçi, modern ve sağlam yapısını yansıtan kurumsal kimliğin temeli. Akılda kalıcı ve farklı yüzeylerde (dijital/baskı) sorunsuz çalışacak vektörel mimari kurgulandı.'],
        ['Kurumsal kartvizit', 'Marka kimliğiyle birebir uyumlu, profesyonel ilk izlenimi güçlendiren minimalist ve matbaaya tam uyumlu kartvizit tasarımları.'],
        ['Web sitesi arayüzü', 'Dekoratif fiber duvar panellerinin potansiyel müşterilere en iyi şekilde sergilenmesi için kullanıcı deneyimi odaklı, modern ve duyarlı web sitesi arayüz tasarımı.'],
        ['Ürün katalogları', 'Geniş ürün yelpazesinin mimarlara, bayilere ve son kullanıcılara sunulduğu; görsel hiyerarşisi yüksek, dokuların ön planda olduğu baskıya hazır teknik katalog tasarımları.'],
      ] },
      { t: 'link', ad: 'dekofiber.com', url: 'https://dekofiber.com/' },
      { t: 'link', ad: 'Kataloğu incele (PDF, 8 MB)', url: 'dosyalar/dekofiber-katalog.pdf' },
      { t: 'etiket', x: ['Adobe Illustrator', 'Adobe Photoshop', 'UI/UX Design', 'Brand Identity', 'Print Design'] },
    ] },
  { id: 'ink', tur: 'sanat', model: 'dovme', ad: 'melihmavi.ink', tarih: '2020–2026', konum: [65, 40], r: 7, yuk: 7,
    ozet: 'Kişisel dövme markam melihmavi.ink için yarattığım kurumsal kimlik, logo tasarımı ve dijital marka evreni çalışmaları.',
    govde: [
      { t: 'p', x: 'Dövme sanatı benim için sadece deriye işlenen bir mürekkep değil; grafik tasarımın, oran-orantının ve marka kimliğinin yaşayan, nefes alan bir tuvali oldu. Bu, çizgilerin ve vizyonun 5 yıllık evrimi.' },
      { t: 'zaman', x: [
        ['2020–21', 'Dijital eskiz ve görsel kimlik temelleri', 'İlk çizimler ve dijital kimlik. Tasarımın kompozisyon temelleri üzerine deneyler ve markalaşmanın ilk adımları.'],
        ['2022–23', 'Anatomik entegrasyon ve grafik disiplini', 'UI/UX, marka stratejileri ve tipografinin dövme tasarımına entegrasyonu. Anatomik uyum ve yerleşim kuralları ile grafik disiplinin harmanlanması.'],
        ['2024', 'Deneyim odaklı stüdyo mimarisi ve markalama', 'Fiziksel mekân tasarımı ve melihmavi.ink estetiğinin uçtan uca kurgusu. Sadece bir dövme sanatçısı değil, marka yöneticisi perspektifiyle oluşturulan müşteri deneyimi.'],
        ['2026', 'Veri ve tasarımın füzyonu: bir virgül', 'Büyük bir tutkuyla büyüttüğüm stüdyo serüvenine, YTÜ’de Uzaktan Algılama ve CBS alanında başladığım yüksek lisans eğitimim dolayısıyla planlı bir ara verdim. Bu kapanış bir veda değil; mühendislik, veri ve tasarımın birleştiği yepyeni, daha büyük bir vizyona odaklanmak için açılmış bilinçli bir sayfadır.'],
      ] },
    ] },
  { id: 'nanopol', tur: 'sanat', model: 'nanopol', ad: 'Nanopol Kimya', tarih: '2023', konum: [86, 14], r: 7.5, yuk: 9,
    ozet: 'Nanopol Kimya firmasının dijital ve basılı materyallerinde kullanılan kurumsal görsel kimlik ve grafik tasarım süreçlerinin yürütülmesi.',
    govde: [
      { t: 'liste', x: [
        ['Kurumsal web sitesi ve arayüz tasarımı', 'Nanopol Kimya’nın dijital dünyadaki modern yüzü. İnovatif marka kimliğini yansıtan, kullanıcı deneyimi odaklı web arayüz tasarımı.'],
        ['20 sayfalık kurumsal katalog', 'Geniş ürün yelpazesini, teknik özellikleri boğmadan anlatan, B2B görüşmeler ve uluslararası fuarlar için özel olarak dizayn edilmiş katalog.'],
        ['Fuar ve stand içi görselleştirmeler', 'Katalog ve marka kimliğinin sahada uygulanmış hali. Fuar alanındaki marka görünürlüğünü en üst düzeye çıkarmak amacıyla hazırlanan büyük ebatlı stand ve materyal tasarımları.'],
      ] },
      { t: 'link', ad: 'nanopolkimya.com', url: 'https://www.nanopolkimya.com/' },
      { t: 'link', ad: 'Kataloğu incele (PDF)', url: 'dosyalar/nanopol-katalog.pdf' },
      { t: 'etiket', x: ['Web Design', 'UI/UX', 'Editorial Design', 'Exhibition Graphics'] },
    ] },
  { id: 'mutantik', tur: 'sanat', model: 'mutantik', ad: 'Mutantik', tarih: '2020–2021', konum: [86, -16], r: 7, yuk: 11,
    ozet: 'Mutantik markası için geliştirilen yaratıcı görsel konseptler, dijital içerikler ve marka stratejisine uygun tasarım çözümleri.',
    govde: [
      { t: 'p', x: 'Biyomühendislik Mutantik projelerini, bilimsel araştırmalarını ve akademik süreçlerini kitlelere ulaştırdığı “Mutantik” markasının dijital yolculuğu. Bu projede 8 bölümlük YouTube serisinin kurgu süreçlerini ve bu videoların sosyal medyada yankı bulmasını sağlayan kurumsal Instagram post tasarımlarını üstlendim.' },
      { t: 'h', x: 'YouTube video kurguları' },
      { t: 'yt', x: ['IQpHv-Xyf-8', 'OIRjWKNqKWw', 'I3zZPvL8yvo', 'XUqPn_UFWt4', 'Ock_PXrjVys', 'nvcDkYGo4kQ', 'vS5YDIKno4A', 'Vm4WO7H_suw'] },
      { t: 'h', x: 'Instagram gönderileri' },
      { t: 'p', x: 'Bilimsel içeriklerin sosyal medya dinamiklerine uygun olarak hap bilgilere dönüştürülmesi ve 5:4 formatta post serileri olarak tasarlanması.' },
      { t: 'linkler', x: ig(['CL91mOTAQrp', 'CLw9Ew9g5SG', 'CL1-wwhgIcx', 'CLZinpXBh6E', 'CLrmFCnhbhh', 'CLmVdz7hW90', 'CLhRxJIhye2', 'CLW_CBfh15x', 'CLeqDdvBrEx', 'CLpAgV3BkXP']) },
      { t: 'etiket', x: ['Video Editing', 'Adobe Premiere Pro', 'Social Media Design', 'Content Creation', 'Adobe Photoshop'] },
    ] },
  { id: 'yesil', tur: 'sanat', model: 'yesil', ad: 'Yesil Science', tarih: '2020–2021', konum: [54, -32], r: 7, yuk: 8.5,
    ozet: 'Yapay zekâ destekli sağlık teknolojileri geliştiren Yesil Science için tasarlanan modern kullanıcı arayüzleri ve görsel iletişim materyalleri.',
    govde: [
      { t: 'sayi', x: [['50+', 'Instagram gönderisi'], ['3', 'özel video kurgusu'], ['7 gün', 'kesintisiz sprint']] },
      { t: 'h', x: '2021: girişim mutfağı ve amansız üretim' },
      { t: 'p', x: '2021 yılında, henüz her şeyin fikir ve kuruluş aşamasında olduğu o heyecanlı dönemde, 4 aylık yoğun bir internship sürecine dahil oldum. Fiziksel bir ofisimiz olmasına rağmen operasyon tamamen remote ve gönüllülük esasıyla yürütülüyordu. Görünürde part-time bir yapı olsa da arka planda dönen disiplin tam zamanlı bir askeri kamp gibiydi.' },
      { t: 'p', x: 'Haftada 2-3 gün süren ve her biri birer saati aşan yoğun senkronizasyon toplantılarında, ekipler arası ilerleyişin, geliştirme süreçlerinin ve günlük puanlama tabanlı oyunlaştırma sistemlerinin nasıl kurgulandığına bizzat tanıklık ettim. 7 güne yayılan mini tasklar sayesinde her an dinamik, her an üretken kalmak zorundaydık.' },
      { t: 'p', x: 'Pazarlama ve büyüme ekibinde üstlendiğim sorumlulukla, markanın dijital vitrinini tek başıma sırtlayarak 50’ye yakın kreatif Instagram içeriği ürettim, 3 adet video kurgusunu tamamladım ve startup dünyasında bir fikrin Apple ekosistemine ve mobil arayüzlere geçişindeki o kritik sancılara ilk elden yön verdim.' },
      { t: 'h', x: 'Ve evrim: tıbbi yapay zekâ dönemi' },
      { t: 'p', x: 'Aradan geçen 5 yılda, o dönem mutfağında kodların ve tasarımların çarpıştığı o startup, bugün hedefini tam 20’ye katlayarak muazzam bir boyuta ulaştı. Temelini attığımız sağlık odaklı vizyon, günümüzde 250 milyondan fazla hakemli makaleye, tüm FDA ilaç etiketlerine ve kayıtlı klinik araştırmalara dayanan devasa bir süper sağlık zekâsına evrildi.' },
      { t: 'p', x: 'Uykudan tahlil sonuçlarına kadar 360 derece sağlık verilerini okuyan ve bunu yapay zekâ atıflarıyla sunan bu global ekosistemin bir zamanlar mutfağında ter dökmüş olmak, benim için sadece bir portfolyo kalemi değil; büyük verinin, kurgunun ve sistem yönetiminin harmanlandığı muazzam bir vizyon okuludur.' },
      { t: 'link', ad: 'Yesil Health AI resmî sitesi', url: 'https://yesilhealth.com/tr' },
      { t: 'link', ad: 'Instagram’ı ziyaret et', url: 'https://www.instagram.com/mandarin_health/' },
    ] },
  { id: 'kamp', tur: 'sanat', model: 'kamp', ad: 'Bizim Köy İbrice ve Pascal', tarih: '2021–2025', konum: [95, 42], r: 10, yuk: 6,
    ozet: 'Freelance logo, kartvizit ve marka kimliği tasarımları. Arşiv toparlanana kadar bu durak özel bir döneme ait.',
    govde: [
      { t: 'h', x: 'Bir devrin hikâyesi' },
      { t: 'p', x: 'Normalde bu alanda, farklı sektörlerdeki müşteriler için ürettiğim logo, kartvizit ve kurumsal kimlik çalışmalarımı derlemeyi planlıyordum. Ancak geçmiş tasarım arşivini tam anlamıyla toparlayana kadar, bu sayfayı hayatımın çok özel bir dönemine, 2021-2025 yılları arasında Keşan/Mecidiye’de işlettiğimiz o efsanevi kamp alanına ayırmak istedim.' },
      { t: 'h', x: 'Siyah pug Pascal anısına' },
      { t: 'p', x: 'Kamp alanımızın neşesi, sadık dostumuz ve o güzel yılların en sevimli ev sahibi. 2021-2025 arası süren bu macera sadece bir işletme değil; doğayla iç içe bir yaşam, unutulmaz dostluklar ve Pascal’ın patilerinin iz bıraktığı eşsiz bir deneyimdi.' },
      { t: 'link', ad: 'Bizim Köy İbrice Karavan & Kamp Alanı logosu (PDF)', url: 'dosyalar/bizim-koy-ibrice-logo.pdf' },
    ] },
  { id: 'best', tur: 'sanat', model: 'gemi', ad: 'BEST İstanbul Yıldız, Scarlet', tarih: '2019', konum: [72, 96], r: 6, yuk: 8,
    ozet: 'Avrupa Teknoloji Öğrencileri Kurulu (BEST) İstanbul Yıldız organizasyonunun etkinlikleri için hazırlanan afiş, sosyal medya ve tanıtım görselleri.',
    govde: [
      { t: 'h', x: 'Scarlet, tasarım sorumlusu (3 ay)' },
      { t: 'p', x: 'BEST İstanbul Yıldız organizasyonuna katıldıktan sonraki ilk uzun soluklu projem olan Scarlet, benim için tasarım ve yönetim anlamında unutulmaz bir deneyimdi. Yeni yıl partisi konseptiyle düzenlenen bu devasa etkinliğin baş tasarımcısı (Design Responsible) olarak seçildim.' },
      { t: 'p', x: 'Avrupa’nın dört bir yanından gelen 70’e yakın yabancı misafir ve 50’den fazla Türk öğrencinin katılımıyla gerçekleşen bu organizasyon için sıfırdan kurumsal kimlik, promosyon ürünleri ve uluslararası katılımcılara rehberlik edecek bilgilendirici materyaller tasarladım.' },
      { t: 'liste', x: [
        ['Logo ve konsept yenileme', 'Mevcut Scarlet konseptini modernize ederek etkinliğin dinamik yapısına uygun, akılda kalıcı yeni bir logo tasarladım.'],
        ['Tişört ve hoodie', 'Katılımcıların etkinlik boyunca ve sonrasında gururla giyebileceği özel tişört ve kapşonlu sweatshirt tasarımları.'],
        ['Mini oyun takım stickerları', 'Oyun takımları için konseptlere özel maskot ve sticker illüstrasyonları.'],
        ['Yaka kartı ve etkinlik programı', 'Her katılımcı için özelleştirilmiş, fotoğraflı yaka kartları ve etkinlik akışını gösteren pratik cep programı tasarımları.'],
      ] },
      { t: 'p', x: 'Hem etkinliğe sponsor bulmak hem de uluslararası misafirlerimizin İstanbul’a uyumunu sağlamak amacıyla iki kapsamlı PDF kitapçık hazırladım.' },
      { t: 'link', ad: 'Sponsorluk kitapçığı (PDF)', url: 'dosyalar/scarlet-sponsorluk.pdf' },
      { t: 'link', ad: 'Scarlet Survival Guide (PDF)', url: 'dosyalar/scarlet-survival-guide.pdf' },
    ] },
  { id: 'ekonomi', tur: 'sanat', model: 'ekonomi', ad: 'YTÜ Ekonomi Kulübü', tarih: '2019–2020', konum: [28, -24], r: 7.5, yuk: 8,
    ozet: 'Yıldız Teknik Üniversitesi Ekonomi Kulübü bünyesinde düzenlenen zirve ve etkinlikler için üretilen yaratıcı iletişim tasarımları.',
    govde: [
      { t: 'h', x: 'Tasarımın “dinozor” çağı' },
      { t: 'p', x: '2019-2020 döneminde, kulübün yönetim kurulu ve organizasyon ekibindeki bağlantılarım sayesinde kritik görsel süreçleri üstlendim. Zirveler, etkinlikler ve sosyal medya iletişimleri için aranan isim olmuştum.' },
      { t: 'p', x: 'O dönemler henüz yapay zekânın tasarım dünyasını ele geçirmediği, prompt yazarak görsel üretmenin hayal olduğu zamanlardı. Her bir pikselin elde yoğrulduğu, saatlerce layer’lar arasında kaybolduğumuz o saf emek günleri. Tasarım kalitem bilindiği ve bana güvenildiği için, büyük etkinliklerin tüm yaratıcı yükü doğrudan geliyordu.' },
      { t: 'h', x: 'Yayındaki örnekler' },
      { t: 'linkler', x: ig(['CIgNnAOgWZ3', 'CMaCz2igsEG', 'CGsVcvgg6tp']) },
      { t: 'link', ad: 'Instagram’ı ziyaret et', url: 'https://www.instagram.com/ytuekonomi/' },
    ] },
  { id: 'hobi', tur: 'sanat', model: 'tablet', ad: 'Hobi çizimleri', tarih: '2013–2020', konum: [38, 58], r: 8.5, yuk: 5,
    ozet: 'Kişisel gelişim ve görsel denemeler amacıyla dijital çizim araçlarıyla ürettiğim bağımsız illüstrasyon ve konsept çalışmaları.',
    govde: [
      { t: 'h', x: '2013: sadece bir mouse ve saf sabır' },
      { t: 'p', x: 'Tasarımla olan bağım profesyonel işlerden çok daha öncesine, dijital dünyanın daha “saf” olduğu 2013 yılına dayanıyor. Ortada henüz grafik tabletler veya hayatı kolaylaştıran gelişmiş araçlar yokken, standart bir bilgisayar faresi ile Minecraft “Speed Art” videoları üretiyordum.' },
      { t: 'p', x: 'Ekranda kayan pikselleri, sadece bir mouse’un mekanik tıklamalarıyla yönlendirerek saatlerce süren detaylı kompozisyonlar çıkarmak o dönemki en büyük tutkumdu. O milimetrik mouse hareketleriyle aslında farkında olmadan el-göz koordinasyonumun temellerini atıyordum.' },
      { t: 'yt', x: ['K0t0YyblRZQ'] },
      { t: 'h', x: '2020: Huion 640p ile dijital tuvale geçiş' },
      { t: 'p', x: 'Zaman geçip 2020’ye geldiğimizde, emektar mouse’un yerini bir Huion 640p grafik tablet aldı. Kalemin özgürlüğüne geçiş yapmak, görsel denemelerimde bambaşka bir kapı araladı. Bu dönemde yoğunlukla dijital portre çizimlerine odaklandım.' },
      { t: 'p', x: 'O günlerde ekranda sabırla işlediğim her bir detay, bugün insan tenine kazıdığım ince çizgi dövmelerin ve milimetrik stencillerin en büyük antrenmanıymış. Medyum ekrandan tene değişse de, o hassas el işçiliği tutkusu hep aynı kaldı.' },
    ] },
];

// Adadaki patikalar. Noktalar [doğu, güney] ya da durak id'si olabilir.
export const PATIKALAR = [
  // mühendislik tarafı: her şey YTÜ'den dallanır
  [[0, 14], [-18, 13], [-31.3, 6.5], 'ytu'], // ön kapıdan ortabahçeye
  ['ytu', 'iha'], ['iha', 'dl'], ['ytu', [-45.7, 19.5], [-45, 28], 'belbeton'], [[-45.7, 19.5], [-60, 20], 'yl'],
  ['ytu', [-38.3, -11.5], [-41, -18], [-51, -29], 'otoyol', 'kgm'], [[-38.3, -11.5], [-32, -16], 'kure'],
  [[0, 14], [18, 13], [38, 11], [60, 14], 'nanopol'], [[12, 14], 'iletisim'],
  [[44, 11], 'dekofiber'], [[56, 14], 'ink'], ['nanopol', 'mutantik'], ['dekofiber', 'yesil'],
  ['nanopol', 'kamp'], ['ink', 'hobi'], ['hobi', [58, 78], 'best'], ['yesil', 'ekonomi'],
  [[0, 14], [-1, -4], [0, -22], [3, -36], [-8, -54], [9, -66], [-6, -78], [0, -90]],
  ['kure', [0, -22], 'ekonomi'], [[-8, 20], [-15, 28], [-13, 42], [-2, 56], [0, 76]],
];
// Adayı dolaşan asfalt yol (kapalı eğri)
export const CEVRE_YOLU = [[18, 78], [-20, 74], [-62, 76], [-99, 70], [-113, 56], [-118, 42], [-118, 20], [-118, 0], [-118, -18], [-118, -34], [-111, -48], [-97, -56], [-78, -57], [-40, -55], [0, -44], [36, -50], [72, -50], [104, -34], [118, -2], [121, 30], [112, 60], [86, 74], [52, 76]];

// Sunum: kuş bakışı kısa anlatım. bak: kameranın baktığı nokta, yer: kameranın bakılan noktaya göre yeri (doğu, yukarı, güney)
// tur: o adımda iğnesi büyüyen duraklar, sure: saniye
export const SUNUM = [
  { baslik: 'Melih Mavi, harita mühendisi ve tasarımcı', metin: 'Bu ada onun portfolyosu. Her durak bir proje, bir iş ya da bir eğitim.', renk: 'genel', tur: [], bak: [0, 6, 0], yer: [0, 112, 168], sure: 6.5 },
  { baslik: 'Batıda mühendislik', metin: 'YTÜ, otoyol ücret hesaplayıcısı, KGM ve şantiye stajları.', renk: 'bilim', tur: ['bilim', 'deneyim'], bak: [-62, 8, 7], yer: [68, 50, 63], sure: 6.5 },
  { baslik: 'Doğuda tasarım', metin: 'Markalar, dövmeler ve çizimler: Dekofiber, Nanopol, melihmavi.ink.', renk: 'sanat', tur: ['sanat'], bak: [68, 4, 6], yer: [-58, 40, 56], sure: 6.5 },
];

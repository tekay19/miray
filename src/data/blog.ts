export interface LocalizedPost {
  title: string;
  excerpt: string;
  category: string;
  keywords: string[];
  content: string;
}

export interface BlogPost {
  slug: string;
  date: string;
  readTime: { tr: string; en: string };
  author: string;
  image: string;
  tr: LocalizedPost;
  en: LocalizedPost;
}

/** Picks the right language slice of a post for the current locale. */
export function getLocalizedPost(post: BlogPost, locale: string): LocalizedPost {
  return locale === "en" ? post.en : post.tr;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ankara-ic-mimarlik-ve-ev-yenileme-rehberi-2026",
    date: "2026-07-25",
    readTime: { tr: "18 dk", en: "16 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Ankara İç Mimarlık ve Ev Yenileme Rehberi 2026: Maliyetler, Süreç ve İpuçları",
      excerpt:
        "Ankara'da villa, konut veya daire yenilerken bütçe planlamasından iç mimarlık projelendirmesine, malzeme seçiminden şantiye yönetimine kadar bilmeniz gereken tüm detaylar.",
      category: "İç Mimarlık & Yenileme",
      keywords: ["ankara iç mimarlık", "ev yenileme ankara", "iç mimar fiyatları", "daire tadilatı", "lüks iç mekan"],
      content: `
      ## Ankara'da Ev Yenileme ve İç Mimarlık Sürecine Genel Bakış
      
      Ankara'nın gelişen mimari dokusunda — Çayyolu, İncek, Ümitköy, Gaziosmanpaşa, Beysukent ve Bilkent bölgelerinde — konut ve villa yenileme projeleri, yalnızca estetik bir değişim değil, aynı zamanda mülk değerini doğrudan artıran stratejik bir yatırımdır. Bir evi yenilerken karşılaşılan en büyük zorluklardan biri, hayal edilen tasarımın doğru bütçe ve süre sınırları içerisinde hayata geçirilmesidir.

      İç mimarlık hizmeti almak; plansız tadilatların getirdiği ekstra maliyetleri, hatalı malzeme seçimlerini ve şantiye aksaklıklarını ortadan kaldırır. Projelendirme aşamasında hazırlanan 3D görselleştirmeler ve detaylı uygulama paftaları sayesinde, henüz tek bir çivi çakılmadan mekanın son hali netleştirilir.
    `,
    },
    en: {
      title: "Ankara Interior Architecture & Home Renovation Guide 2026",
      excerpt:
        "Everything you need to know when renovating a villa or apartment in Ankara: budget planning, interior architecture, material selection and site management.",
      category: "Interior Architecture",
      keywords: ["ankara interior design", "home renovation ankara", "turnkey interior", "luxury home design"],
      content: `
      ## Overview of Home Renovation in Ankara
      
      In Ankara's prime residential districts — Çayyolu, İncek, Ümitköy, Gaziosmanpaşa, Beysukent, and Bilkent — renovating a home or villa is not just an aesthetic upgrade, but a strategic investment that directly enhances property value.
    `,
    },
  },
  {
    slug: "villa-tasarimi-ve-mimari-projelendirme-esaslari",
    date: "2026-07-22",
    readTime: { tr: "14 dk", en: "12 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Lüks Villa Tasarımı ve Mimari Projelendirme Esasları: Çizimden Anahtar Teslime",
      excerpt:
        "Müstakil villa projelerinde arazi analizinden cephe tasarımına, iç mekan sirkülasyonundan peyzaj entegrasyonuna kadar lüks konut mimarisinin incelikleri.",
      category: "Mimarlık & Villa",
      keywords: ["villa tasarımı", "lüks villa mimarisi", "müstakil ev projesi", "mimari projelendirme", "cephe tasarımı"],
      content: `
      ## Müstakil Lüks Villa Mimarisine Giriş
      
      Müstakil bir villa tasarlamak, standart bir daire iç mekanından çok daha kapsamlı bir mimari yaklaşım gerektirir. Villa mimarisi; yapının kütle dengesini, iklimsel yönelimini, arazi topografyasını ve iç-dış mekan ilişkisini tek bir harmonik kurguda birleştirmelidir.
    `,
    },
    en: {
      title: "Luxury Villa Design & Architectural Principles",
      excerpt:
        "From site analysis to facade design, interior circulation to landscape integration in luxury residential architecture.",
      category: "Architecture & Villa",
      keywords: ["villa design", "luxury villa architecture", "residential design", "facade architecture"],
      content: `
      ## Introduction to Luxury Villa Architecture
      
      Designing an independent villa requires a holistic architectural perspective that connects the building facade, natural light, and interior flow seamlessly.
    `,
    },
  },
  {
    slug: "modern-ofis-tasarimi-ve-verimlilik-artiran-mimari-cozumler",
    date: "2026-07-18",
    readTime: { tr: "11 dk", en: "10 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Modern Ofis Tasarımı: Çalışan Verimliliğini Artıran İnovatif İç Mekan Çözümleri",
      excerpt:
        "Yeni nesil çalışma alanlarında esnek ofis düzenleri, akustik konfor, doğal aydınlatma ve marka kimliğini yansıtan mimari detaylar.",
      category: "Ticari Mekan & Ofis",
      keywords: ["modern ofis tasarımı", "ofis iç mimarlık", "kurumsal mekan", "akustik ofis", "çalışma alanı tasarımı"],
      content: `
      ## Değişen Çalışma Kültürü ve Ofis Mimarisi
      
      Günümüz iş dünyasında ofisler; sadece masa ve sandalyelerin dizildiği alanlar olmaktan çıkıp, kurum kültürünü besleyen, odaklanmayı artıran ve yaratıcılığı tetikleyen birer stratejik araca dönüşmüştür.
    `,
    },
    en: {
      title: "Modern Office Design: Innovative Workplace Solutions",
      excerpt:
        "Flexible workspace layouts, acoustic comfort, natural lighting, and architectural details reflecting brand identity.",
      category: "Commercial & Office",
      keywords: ["modern office design", "office interior architecture", "corporate design", "workplace acoustics"],
      content: `
      ## Evolving Workplace Culture & Architecture
      
      Modern office architecture serves as a strategic asset that fuels corporate culture, enhances employee focus, and fosters creative collaboration.
    `,
    },
  },
  {
    slug: "anahtar-teslim-tadilat-sureci-ve-dikkat-edilmesi-gerekenler",
    date: "2026-07-15",
    readTime: { tr: "10 dk", en: "9 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Anahtar Teslim Tadilat Nedir? Bütçe, Şantiye Yönetimi ve Sözleşme Rehberi",
      excerpt:
        "Tadilat sürecinde sürpriz maliyetlerden ve zaman kayıplarından korunmak için anahtar teslim uygulama sürecinin detaylı rehberi.",
      category: "Anahtar Teslim & Şantiye",
      keywords: ["anahtar teslim tadilat", "şantiye yönetimi", "ev tadilat sözleşmesi", "iç mimar tadilat"],
      content: `
      ## Anahtar Teslim Tadilat Kavramı
      
      Ev veya iş yeri tadilatına girişmek çoğu zaman karmaşık ve stresli bir süreç olarak görülür. **Anahtar Teslim Tadilat**, tüm bu süreçlerin tek bir mimari firma tarafından üstlenilerek mekanın eksiksiz teslim edilmesidir.
    `,
    },
    en: {
      title: "What is Turnkey Renovation? Budget & Construction Guide",
      excerpt:
        "A complete guide to turnkey renovation management, protecting you from unexpected costs and project delays.",
      category: "Turnkey & Construction",
      keywords: ["turnkey renovation", "site management", "renovation contract", "interior architecture"],
      content: `
      ## Understanding Turnkey Renovation
      
      Turnkey renovation ensures a single point of responsibility across demolition, MEP installations, custom joinery, and final handover.
    `,
    },
  },
  {
    slug: "sicak-minimalizm-ve-iskandinav-ic-mekan-tasarim-dili",
    date: "2026-07-10",
    readTime: { tr: "9 dk", en: "8 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Sıcak Minimalizm (Warm Minimalism): Mekanlara Zamansız ve Huzurlu Bir Ruh Kazandırmak",
      excerpt:
        "Norm Architects estetiğinden esinlenen sıcak minimalizm anlayışı ile gözü yormayan, sade ve doğal iç mekanlar tasarlamanın sırları.",
      category: "Tasarım Felsefesi",
      keywords: ["sıcak minimalizm", "norm architects", "iskandinav tasarım", "minimalist iç mekan", "dokusal mimari"],
      content: `
      ## Sıcak Minimalizm Nedir?
      
      **Sıcak Minimalizm (Warm Minimalism)**, sade çizgileri dokusal zenginlik ve doğal sıcaklıkla buluşturan modern bir tasarım felsefesidir.
    `,
    },
    en: {
      title: "Warm Minimalism: Creating Timeless & Calm Spaces",
      excerpt:
        "Inspired by Scandinavian aesthetics and Norm Architects, principles for crafting restful, tactile interior spaces.",
      category: "Design Philosophy",
      keywords: ["warm minimalism", "scandinavian design", "tactile architecture", "minimalist interior"],
      content: `
      ## What is Warm Minimalism?
      
      Warm Minimalism merges clean architectural lines with tactile natural materials, soft lighting, and serene color palettes.
    `,
    },
  },
  {
    slug: "mutfak-ve-banyo-yenilemede-malzeme-secimi-ve-trendler",
    date: "2026-07-05",
    readTime: { tr: "11 dk", en: "10 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Mutfak ve Banyo Yenilemede Doğal Taş, Ahşap ve Aydınlatma Seçimleri",
      excerpt:
        "Islak hacimlerde estetik ve fonksiyonelliği birleştiren su geçirmez kaplamalar, kuvars tezgahlar ve ankastre armatür detayları.",
      category: "İç Mimarlık & Detay",
      keywords: ["mutfak tadilatı", "banyo tasarımı", "kuvars tezgah", "ankastre armatür", "doğal taş kaplama"],
      content: `
      ## Islak Hacim Tasarımında Dayanıklılık ve Şıklık
      
      Mutfak ve banyolar, malzeme kalitesinin en kritik olduğu alanlardır. Doğru malzeme seçimi, bu alanların uzun yıllar boyunca ilk günkü şıklığını korumasını sağlar.
    `,
    },
    en: {
      title: "Kitchen & Bathroom Renovation: Material Selection",
      excerpt:
        "Combining durability and aesthetics in wet areas with quartz countertops, natural stone, and concealed fittings.",
      category: "Interior Detail",
      keywords: ["kitchen renovation", "bathroom design", "quartz countertops", "concealed fittings"],
      content: `
      ## Durability & Style in Wet Area Design
      
      Selecting the right materials for kitchens and bathrooms ensures timeless beauty and water resistance over decades of daily use.
    `,
    },
  },
  {
    slug: "gayrimenkul-degerini-artiran-mimari-ve-ic-mekan-dokunuklari",
    date: "2026-07-01",
    readTime: { tr: "8 dk", en: "7 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Gayrimenkul Değerini Artıran 7 Mimari ve İç Mekan Yenileme Stratejisi",
      excerpt:
        "Satış veya kiralama öncesi yapılan doğru mimari müdahalelerle mülk değerini %30'a varan oranlarda artırmanın yolları.",
      category: "Danışmanlık & Yatırım",
      keywords: ["gayrimenkul değeri artırma", "mülk değerleme", "yatırım odaklı tadilat", "mimari yenileme"],
      content: `
      ## Yatırım Odaklı Mimari Dokunuşlar
      
      Gayrimenkul sektöründe doğru iç mekan tasarımı ve bakımlı bir mimari yapı, mülkün pazardaki değerini ve satış hızını doğrudan etkiler.
    `,
    },
    en: {
      title: "7 Architectural Strategies to Increase Property Value",
      excerpt:
        "Strategic renovation moves before sale or lease that can enhance your real estate value by up to 30%.",
      category: "Consulting & Investment",
      keywords: ["property value increase", "real estate renovation", "investment design"],
      content: `
      ## Investment-Focused Architectural Upgrades
      
      Targeted interior renovations in kitchens, bathrooms, lighting, and joinery significantly accelerate sales speed and rental returns.
    `,
    },
  },
  {
    slug: "akustik-tasarim-ve-ofislerde-ses-yalitimi-cozumleri",
    date: "2026-06-25",
    readTime: { tr: "9 dk", en: "8 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Ticari Mekanlarda ve Ofislerde Akustik Tasarım: Konfor ve Odaklanma",
      excerpt:
        "Restoran, kafe, toplantı odası ve açık ofislerde yankıyı önleyen estetik ve teknik akustik mimari çözümler.",
      category: "Ticari Mekan & Ofis",
      keywords: ["akustik tasarım", "ses yalıtımı ofis", "akustik panel", "mekan konforu"],
      content: `
      ## Akustik Konforun Mimari Önemi
      
      Mekan tasarımında görsellik kadar işitsel konfor da önemlidir. Yüksek tavanlı ve sert yüzeyli ticari mekanlarda oluşan ses yankılanması müşteri memnuniyetini etkiler.
    `,
    },
    en: {
      title: "Acoustic Design in Commercial Spaces & Offices",
      excerpt:
        "Aesthetic and technical acoustic architectural solutions preventing echo in restaurants, cafes, and open offices.",
      category: "Commercial & Office",
      keywords: ["acoustic design", "office soundproofing", "acoustic panels", "space comfort"],
      content: `
      ## Architectural Importance of Acoustic Comfort
      
      Controlling sound reverberation with wooden grooved panels and fabric wall coverings transforms noise into serene focus.
    `,
    },
  },
  {
    slug: "mimari-3d-gorsellestirme-ve-360-sanal-turun-onemi",
    date: "2026-06-20",
    readTime: { tr: "7 dk", en: "6 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Uygulama Öncesi 3D Görselleştirme ve 360° Sanal Turun Proje Başarısına Etkisi",
      excerpt:
        "Fotogerçekçi 3D renderlar ve interaktif 360 derece mekan turları ile şantiye öncesi sürprizleri sıfırlayın.",
      category: "Teknoloji & Sunum",
      keywords: ["3d render mimari", "360 sanal tur", "mimari görselleştirme", "proje sunumu"],
      content: `
      ## Çizimden Gerçeğe: 3D Görselleştirmenin Gücü
      
      Fotogerçekçi 3D renderlar ve interaktif 360° sanal turlar sayesinde, henüz hiçbir imalat başlamadan ışığın, malzemenin ve mobilyaların mekanda nasıl duracağı net olarak görülür.
    `,
    },
    en: {
      title: "Impact of 3D Visualization & 360° Virtual Tours",
      excerpt:
        "Eliminate on-site surprises before construction with photorealistic 3D renders and interactive 360° virtual walkthroughs.",
      category: "Technology & Presentation",
      keywords: ["3d architectural rendering", "360 virtual tour", "architectural visualization"],
      content: `
      ## From Drawing to Reality: Power of 3D Renders
      
      Photorealistic renderings and 360-degree interactive tours allow clients to experience lighting, textures, and spatial flow before demolition starts.
    `,
    },
  },
  {
    slug: "otantik-ve-surdurulebilir-mimari-malzeme-rehberi",
    date: "2026-06-15",
    readTime: { tr: "10 dk", en: "9 min" },
    author: "Miray Mimarlık Ekibi",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop",
    tr: {
      title: "Sürdürülebilir Mimarlık: Doğal Taş, Masif Ahşap ve Enerji Verimli Yapı Detayları",
      excerpt:
        "Doğaya saygılı, düşük karbon ayak izine sahip otantik mimari malzemeler ve uzun ömürlü yapı çözümleri.",
      category: "Sürdürülebilirlik",
      keywords: ["sürdürülebilir mimarlık", "ekolojik yapı malzemeleri", "masif ahşap", "yeşil bina"],
      content: `
      ## Sürdürülebilir Mimarinin Geleceği
      
      Çevre bilincinin artmasıyla birlikte mimarlık dünyasında doğal ve yerel malzeme kullanımı ön plana çıkmaktadır.
    `,
    },
    en: {
      title: "Sustainable Architecture: Natural Stone & Solid Wood",
      excerpt:
        "Environmentally responsible, low-carbon authentic architectural materials and durable building solutions.",
      category: "Sustainability",
      keywords: ["sustainable architecture", "ecological materials", "solid wood", "green building"],
      content: `
      ## The Future of Sustainable Architecture
      
      Using locally sourced natural stone, certified solid timber, and breathable lime plasters creates healthy, enduring spaces.
    `,
    },
  },
];

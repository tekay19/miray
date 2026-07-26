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

      ## Bütçe Planlaması: Nereden Başlamalı?

      Yenileme bütçesi genellikle üç ana kalemde toplanır: yapısal/altyapı işleri (elektrik, tesisat, ısıtma), yüzey ve malzeme uygulamaları (zemin, duvar, tavan, mutfak-banyo) ve mobilya/aydınlatma. Deneyimlerimize göre bütçenin yaklaşık %15-20'lik bir kısmını öngörülemeyen kalemler (mevcut yapıda tesisat sorunu, nem, statik müdahale ihtiyacı gibi) için ayırmak, sürecin sonunda sürpriz maliyetlerle karşılaşmamanızı sağlar. Projelendirme aşamasında hazırlanan detaylı metraj ve keşif listesi, bu bütçeyi kalem kalem şeffaf hale getirir.

      ## Süreç: Ön Keşiften Teslime

      Sağlıklı bir yenileme süreci dört net aşamadan oluşur: mekanın yerinde incelendiği ön keşif, tasarım kararlarının ve bütçenin netleştiği tasarım & teklif aşaması, uygulamanın şantiye yönetimiyle yürütüldüğü inşa süreci ve son olarak ince temizlik ile birlikte yapılan teslim. Her aşamanın süresi ve kapsamı baştan netleşirse, hem siz hem de uygulama ekibi aynı takvime göre ilerler; bu da en sık karşılaşılan gecikme ve iletişim sorunlarının önüne geçer.

      ## Malzeme Seçiminde Dikkat Edilmesi Gerekenler

      Ankara'nın iklim koşulları — kışın soğuk ve kuru, yazın sıcak — malzeme seçimini doğrudan etkiler. Örneğin ıslak hacimlerde su geçirmez seramik ve doğal taş kaplamalar, oturma alanlarında ise nefes alabilen doğal ahşap ve mat yüzeyler uzun vadede hem estetik hem bakım açısından daha avantajlıdır. Ucuz ama düşük kaliteli malzeme seçimi, kısa vadede bütçe tasarrufu gibi görünse de birkaç yıl içinde ikinci bir yenileme ihtiyacı doğurabilir.

      ## Ankara'da Bölgeye Göre Yenileme Eğilimleri

      Çayyolu ve İncek gibi villa ağırlıklı bölgelerde geniş açık mutfak ve bahçeyle bütünleşen yaşam alanları öne çıkarken; Bilkent ve Ümitköy'deki daire projelerinde depolama verimliliği ve esnek oda kullanımı öncelik kazanıyor. Gaziosmanpaşa ve Çankaya'nın merkezi konumundaki eski yapı stokunda ise genellikle altyapı yenilemesi (elektrik, tesisat) tasarım kararlarından önce gelen kritik bir adım oluyor.

      ## Sık Yapılan Hatalar

      En sık karşılaştığımız hatalar arasında; işe mimari proje olmadan usta ile doğrudan başlamak, malzeme siparişlerini şantiye takvimiyle koordine etmemek ve tasarım kararlarını uygulama sırasında değiştirmek yer alıyor. Bu üçü de hem bütçeyi hem de teslim tarihini olumsuz etkiliyor. Tasarımı uygulamadan önce 3D görselleştirme ile netleştirmek, bu hataların büyük kısmını baştan ortadan kaldırıyor.

      ## Nasıl Başlanır?

      Ankara'da bir yenileme veya iç mimarlık projesine başlamanın en sağlıklı yolu, mekanı yerinde gören bir ön keşif randevusudur. Bu görüşmede ihtiyaçlarınız, bütçe aralığınız ve zaman çizelgeniz netleşir; ardından size özel bir tasarım ve teklif süreci başlar.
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

      In Ankara's prime residential districts — Çayyolu, İncek, Ümitköy, Gaziosmanpaşa, Beysukent, and Bilkent — renovating a home or villa is not just an aesthetic upgrade, but a strategic investment that directly enhances property value. The biggest challenge is translating the vision into a real project within a clear budget and timeline.

      ## Budget Planning

      A renovation budget typically breaks down into three parts: structural and MEP work, surface and material finishes, and furniture/lighting. We recommend reserving 15-20% of the budget for unforeseen items — hidden plumbing issues, moisture, or structural interventions in older buildings — so the project doesn't derail midway.

      ## The Process: From First Visit to Handover

      A well-run renovation follows four clear stages: an on-site pre-assessment, a design and proposal phase where budget and scope are locked in, construction under active site management, and final handover with detailed cleaning. When every stage has a defined scope and duration upfront, both you and the contractor work from the same timeline.

      ## Material Selection for Ankara's Climate

      Ankara's cold, dry winters and hot summers directly influence material choice. Waterproof tile and natural stone suit wet areas, while breathable natural wood and matte finishes hold up better in living spaces over time. Choosing cheaper, lower-grade materials often means a second renovation within a few years.

      ## Getting Started

      The healthiest way to start a renovation or interior architecture project in Ankara is an on-site pre-assessment visit, where your needs, budget range, and timeline are clarified before any design work begins.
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

      ## Arazi Analizi ve Konumlandırma

      Her villa projesi, arazinin eğimi, güneş açısı, hakim rüzgar yönü ve komşu parsellerle olan ilişkisinin detaylı analiziyle başlar. Ankara'nın İncek, Çayyolu ve Gölbaşı gibi villa bölgelerinde arazi topografyası genellikle düz değildir; bu nedenle kütlenin araziye nasıl oturacağı, bodrum-zemin kat ilişkisi ve manzara yönelimi erken kararlar arasında yer alır. Doğru konumlandırma, hem enerji verimliliğini hem de yaşam alanlarının doğal ışık alma potansiyelini doğrudan belirler.

      ## Kütle Dengesi ve Cephe Tasarımı

      Villa mimarisinde cephe, sadece görsel bir unsur değil; iç mekanla dış mekan arasındaki geçirgenliği tanımlayan bir arayüzdür. Büyük cam yüzeyler manzara ve doğal ışık kazandırırken, doğru gölgeleme elemanlarıyla (saçak, panjur, pergola) yaz aylarındaki aşırı ısı kazancı da kontrol altına alınır. Malzeme paletinde genellikle doğal taş, ahşap kaplama ve sıva yüzeylerin dengeli bir kombinasyonu tercih edilir — bu, hem zamansız bir görünüm hem de bakım kolaylığı sağlar.

      ## İç Mekan Sirkülasyonu

      İyi tasarlanmış bir villanın en belirgin özelliklerinden biri, günlük yaşam akışını destekleyen sirkülasyondur: giriş-misafir ağırlama-özel alanlar arasındaki geçişlerin net ayrışması, ıslak hacimlerin yatak odalarına yakınlığı, ve ortak yaşam alanlarının (salon, mutfak, yemek alanı) bahçeyle kurduğu ilişki. Merdiven konumu ve kat yüksekliği kararları da bu sirkülasyonun rahatlığını doğrudan etkiler.

      ## Peyzaj Entegrasyonu

      Bir villa projesinde peyzaj, yapının bittiği yerde başlayan ayrı bir unsur değil, tasarımın bir parçası olarak ele alınmalıdır. Havuz, teras, oturma alanları ve bahçe düzenlemesi, iç mekandaki malzeme ve renk diliyle uyumlu şekilde kurgulandığında, villa bir bütün olarak algılanır. Ankara'nın iklimine uygun bitki seçimi de bakım maliyetlerini uzun vadede azaltır.

      ## Çizimden Anahtar Teslime

      Mimari projelendirme aşamasında hazırlanan avan proje, ruhsat süreci ve uygulama detaylarıyla olgunlaşır. Anahtar teslim villa projelerinde, mimari tasarım ekibiyle uygulama ekibinin aynı çatı altında çalışması; tasarım niyetinin şantiyede kayba uğramadan, tasarlandığı gibi hayata geçmesini sağlar.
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

      Designing an independent villa requires a holistic architectural perspective that connects the building mass, natural light, site topography, and interior-exterior flow into one coherent whole.

      ## Site Analysis & Positioning

      Every villa project starts with a careful reading of the site: slope, sun path, prevailing wind, and the relationship to neighboring plots. In Ankara's villa districts — İncek, Çayyolu, Gölbaşı — terrain is rarely flat, so how the mass sits on the land and how the basement-to-ground relationship is resolved shapes daylight access and energy performance from day one.

      ## Massing & Facade

      The facade is not decoration — it's the interface between inside and outside. Large glazed openings bring in light and views, while shading elements (eaves, louvers, pergolas) keep summer heat gain in check. Material palettes typically balance natural stone, timber cladding, and plaster for a look that ages well and stays easy to maintain.

      ## Interior Circulation

      A well-designed villa separates arrival and guest reception from private family areas, keeps wet rooms close to bedrooms, and lets shared living spaces open naturally onto the garden. Stair placement and floor-to-floor heights quietly shape how comfortable that daily flow feels.

      ## Landscape Integration

      Landscape shouldn't be an afterthought once construction ends — pool, terrace, and planting should speak the same material and color language as the interior, so the villa reads as one composition rather than a house with a garden attached.

      ## From Drawing to Turnkey Delivery

      The design intent set in the early concept stage only survives into the finished building when the design team and the construction team work under one roof, coordinating every detail from permit drawings through to final handover.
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

      ## Esnek Alan Kurgusu: Aktivite Bazlı Çalışma

      Modern ofis tasarımında herkese sabit bir masa atamak yerine, farklı çalışma biçimlerine (odaklanmış bireysel çalışma, ekip toplantısı, telefon görüşmesi, gündelik sosyal etkileşim) hizmet eden farklı alan tipleri kurgulanır. Bu yaklaşım hem metrekare verimliliğini artırır hem de çalışanlara gün içinde ihtiyaç duydukları ortamı seçme özgürlüğü tanır. Oktay Kunt Ofis projemizde de resepsiyon, toplantı odaları ve dinlenme alanlarını cam bölmelerle ayırırken görsel bütünlüğü koruduk.

      ## Doğal Aydınlatma ve Renk Psikolojisi

      Doğal ışığa erişim, çalışan verimliliği ve ruh hali üzerinde doğrudan etkili en önemli mimari değişkenlerden biridir. Cephe cam oranının artırılması, iç bölmelerde cam veya yarı saydam malzeme kullanımı, ve açık renk paletleriyle ışığın derinlere taşınması bu noktada kritik rol oynar. Renk seçiminde ise kurumsal kimliği yansıtan vurgu renkleri, nötr bir zemin üzerine noktasal olarak eklenmelidir — tüm mekanı marka renkleriyle kaplamak, uzun vadede göz yorgunluğuna yol açar.

      ## Akustik Konfor

      Açık ofis düzenlerinin en büyük dezavantajı, ses yankılanması ve konsantrasyon kaybıdır. Akustik panel, halı, dokulu duvar kaplamaları ve strüktürel olmayan bölme duvarları, hem gürültüyü emerek hem de görsel olarak alanları ayrıştırarak bu sorunu büyük ölçüde çözer. Toplantı odaları ve telefon kabinlerinde ek ses yalıtımı, açık alan gürültüsünün özel görüşmelere sızmasını engeller.

      ## Marka Kimliğini Mekâna Taşımak

      Bir ofisin girişten itibaren ziyaretçiye ve çalışana hissettirdiği ilk izlenim, kurumsal kimliğin en somut yansımasıdır. Logo duvarları, malzeme seçimleri ve mobilya dili; şirketin değerlerini (yenilikçi, güvenilir, sıcak, kurumsal vb.) mekâna çevirir. Bu, jenerik bir "modern ofis" görünümünden çok, o kuruma özgü bir kimlik inşa etmek anlamına gelir.

      ## Sonuç

      Verimli bir ofis tasarımı; esneklik, doğal ışık, akustik konfor ve marka kimliğinin dengeli bir sentezidir. Ankara'da yürüttüğümüz ofis projelerinde bu dört unsuru birlikte ele alarak, hem çalışan memnuniyetini hem de kurumsal imajı güçlendiren mekanlar tasarlıyoruz.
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

      Modern office architecture serves as a strategic asset that fuels corporate culture, enhances employee focus, and fosters creative collaboration — offices are no longer just rows of desks.

      ## Activity-Based, Flexible Layouts

      Rather than assigning everyone a fixed desk, contemporary offices offer a mix of zones for focused work, team meetings, calls, and informal collaboration. This improves space efficiency and gives employees the freedom to choose the setting that fits their task that day.

      ## Daylight & Color

      Access to natural light is one of the strongest architectural drivers of employee wellbeing and focus. Increasing facade glazing, using glass or translucent internal partitions, and choosing light palettes all help carry daylight deeper into the plan. Brand colors work best as targeted accents on a neutral base, not as a wall-to-wall treatment.

      ## Acoustic Comfort

      Open-plan noise and echo are the most common complaints in modern offices. Acoustic panels, carpet, textured wall finishes, and soft partitions absorb sound while visually zoning the space — and dedicated sound insulation in meeting rooms and phone booths keeps open-area noise from leaking into private conversations.

      ## Bringing Brand Identity Into the Space

      The first impression an office gives — through material choices, furniture language, and signature details — is the most tangible expression of a company's identity, turning a generic "modern office" into a space that is unmistakably theirs.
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

      ## Neden Tek Muhatapla Çalışmak Önemli?

      Klasik bir tadilatta ev sahibi; elektrikçi, tesisatçı, boyacı, mobilyacı ve fayansçı gibi birçok farklı ustayla ayrı ayrı koordinasyon kurmak zorunda kalır. Bu koordinasyon yükü, hem zaman kaybına hem de ustalar arası iletişimsizlikten doğan uygulama hatalarına yol açar. Anahtar teslim modelde tüm bu ekipler tek bir proje yöneticisi altında çalışır; siz yalnızca tasarım kararlarına odaklanırsınız.

      ## Bütçe: Sabit Teklif mi, Metraj Bazlı mı?

      Anahtar teslim sözleşmelerde iki yaygın model vardır: baştan belirlenen sabit bir toplam bedel, ya da iş kalemlerine göre hesaplanan metraj bazlı teklif. Sabit bedel modeli bütçe öngörülebilirliği sağlarken, metraj bazlı model kapsam değişikliklerinde daha esnektir. Hangi model seçilirse seçilsin, sözleşmede malzeme markaları ve kalite standartlarının net şekilde yazılı olması, ileride yaşanabilecek anlaşmazlıkların önüne geçer.

      ## Şantiye Yönetimi ve Raporlama

      İyi yönetilen bir şantiyenin en önemli göstergesi düzenli raporlamadır. Haftalık ilerleme fotoğrafları, güncellenmiş iş programı ve varsa gecikme/gerekçe bildirimleri, ev sahibinin süreç boyunca kontrolü elinde tutmasını sağlar. Şeffaf raporlama alışkanlığı olmayan ekiplerle çalışmak, sürecin sonunda büyük hayal kırıklıklarına neden olabilir.

      ## Sözleşmede Nelere Dikkat Edilmeli?

      Bir tadilat sözleşmesinde iş kapsamının maddeler halinde net tanımlanması, ödeme planının iş ilerlemesine bağlanması (peşin ödeme yerine kademeli ödeme), teslim tarihinin ve gecikme durumunda uygulanacak koşulların yazılı olması, projenin sağlıklı ilerlemesi için asgari gerekliliklerdir.

      ## Teslim Aşaması

      Anahtar teslim bir projenin son adımı, sadece imalatın bitmesi değil; ince temizliğin yapılması, tüm sistemlerin (elektrik, tesisat, beyaz eşya) test edilmesi ve varsa küçük eksiklerin (punch list) giderilmesidir. Bu aşama atlanırsa, "bitmiş" görünen bir mekanda kullanım sırasında sürpriz sorunlarla karşılaşılabilir.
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

      Turnkey renovation ensures a single point of responsibility across demolition, MEP installations, custom joinery, and final handover — one contract, one team, one accountable party.

      ## Why a Single Point of Contact Matters

      In a traditional renovation, homeowners coordinate electricians, plumbers, painters, and carpenters separately — a burden that often causes delays and miscommunication between trades. Under a turnkey model, all of these teams answer to one project manager, freeing you to focus on design decisions instead of scheduling conflicts.

      ## Fixed Price vs. Quantity-Based Contracts

      Turnkey contracts typically follow one of two models: a fixed total price agreed upfront, or a quantity-based quote calculated per line item. Fixed pricing gives budget certainty; quantity-based pricing offers more flexibility if scope changes mid-project. Either way, material brands and quality standards should be spelled out explicitly to avoid disputes later.

      ## Site Management & Reporting

      Weekly progress photos, an updated schedule, and clear notes on any delays are the hallmark of a well-run site — and the best way for a homeowner to stay in control without being on-site daily.

      ## What to Check in the Contract

      A solid renovation contract clearly itemizes scope, ties payments to progress milestones rather than upfront lump sums, and states the handover date along with what happens if it slips.

      ## Handover

      A true turnkey handover includes final cleaning, testing every system, and closing out any punch-list items — skipping this step is how a project that "looks finished" ends up full of surprises once you move in.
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

      ## Soğuk Minimalizmden Farkı

      2000'lerin minimalist akımı genellikle beyaz, parlak ve steril yüzeylerle özdeşleşmişti — estetik olarak etkileyici ama yaşanabilirlik açısından soğuk mekanlar. Sıcak minimalizm ise aynı sadelik ilkesini korurken; mat yüzeyler, doğal ahşap, keten ve yün gibi dokulu tekstiller ile bu soğukluğu ortadan kaldırır. Amaç, gözü yormayan ama aynı zamanda dokunmak istenen bir mekan yaratmaktır.

      ## Renk Paleti: Toprak Tonları ve Nötrler

      Sıcak minimalist bir mekanda renk paleti genellikle krem, kum, kahverengi tonları ve yumuşak beyazlar etrafında kurgulanır. Saturasyonu düşük, birbirine yakın tonların bir arada kullanılması mekana huzurlu bir bütünlük kazandırır. Vurgu renkleri (varsa) genellikle doğadan ilham alan hardal sarısı, zeytin yeşili veya toprak kırmızısı gibi tonlarda, çok sınırlı miktarda kullanılır.

      ## Malzeme ve Doku Katmanları

      Bu tasarım dilinin kalbinde doku çeşitliliği yatar: mat sıva duvarlar, ham ahşap zemin, keten perdeler, yün halılar ve seramik aksesuarlar bir araya geldiğinde, tek renkli bir mekan bile görsel olarak zengin hissettirir. Norm Architects'in de sıkça vurguladığı gibi, "az ama doğru" malzeme seçimi, kalabalık dekorasyondan çok daha güçlü bir etki yaratır.

      ## Aydınlatmanın Rolü

      Sıcak minimalizmde aydınlatma, mekanın ruh halini belirleyen en kritik unsurlardan biridir. Sert, doğrudan tavan aydınlatması yerine; katmanlı, dolaylı ve sıcak renk sıcaklığına (2700-3000K) sahip armatürler tercih edilir. Doğal ışığın gün boyunca mekanda nasıl hareket ettiği de tasarım aşamasında dikkatle planlanır.

      ## Ankara'da Sıcak Minimalizm Uygulamaları

      Bu felsefeyi Ankara'daki projelerimizde özellikle daire ve villa iç mekanlarında uyguluyoruz: geniş cam yüzeylerden gelen doğal ışığı, mat ahşap ve doğal taş yüzeylerle dengeleyerek, hem modern hem de sıcak, davetkar mekanlar tasarlıyoruz.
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

      Warm Minimalism merges clean architectural lines with tactile natural materials, soft lighting, and serene color palettes — minimalism without the clinical edge.

      ## How It Differs From Cold Minimalism

      Early-2000s minimalism leaned on white, glossy, sterile surfaces — striking to look at, but cold to live in. Warm minimalism keeps the same restraint while replacing that coldness with matte finishes, natural wood, and tactile textiles like linen and wool.

      ## Palette: Earth Tones & Neutrals

      Warm minimalist interiors build around cream, sand, soft browns, and muted whites — low-saturation tones layered together for a calm, cohesive feel, with any accent color (mustard, olive, terracotta) used sparingly.

      ## Layered Texture

      Matte plaster walls, raw timber floors, linen curtains, wool rugs, and ceramic accessories — this range of texture is what keeps an otherwise monochrome room from feeling flat. As Norm Architects often puts it: fewer, better materials beat a crowded mix every time.

      ## The Role of Lighting

      Layered, indirect, warm-temperature lighting (2700–3000K) does more for the mood of a warm minimalist space than any single hard ceiling fixture — and how daylight moves through the room across the day is planned from the start, not left to chance.

      ## Applying It in Ankara

      In our Ankara residential and villa projects, we balance generous natural light from large glazed openings with matte wood and natural stone — spaces that read as modern but still feel warm and inviting to live in.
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

      ## Tezgah Malzemeleri: Kuvars mı, Granit mi, Mermer mi?

      Mutfak tezgahlarında en çok tercih edilen üç malzeme kuvars, granit ve mermerdir. Kuvars, gözeneksiz yapısı sayesinde leke ve bakteri tutmaya karşı en dayanıklı seçenektir ve günlük kullanımda pratiktir. Granit doğal desen çeşitliliğiyle öne çıkar ve yüksek ısıya dayanıklıdır. Mermer ise en zarif görünümü sunar ancak gözenekli yapısı nedeniyle düzenli bakım (fugalama, koruyucu uygulama) gerektirir — özellikle yoğun kullanılan mutfaklarda bu detayın baştan değerlendirilmesi önemlidir.

      ## Banyoda Su Geçirmezlik ve Zemin Seçimi

      Banyo tasarımında en kritik teknik detay, doğru izolasyon ve su geçirmez kaplama sistemidir. Duş alanlarında kaymaz yüzeyli seramik veya doğal taş, zemin ısıtma sistemleriyle uyumlu malzemeler tercih edilmelidir. Fayans aralarının (derz) doğru genişlikte ve su itici özellikte seçilmesi, uzun vadeli küf ve nem sorunlarının önüne geçer.

      ## Ankastre Armatürler ve Depolama Verimliliği

      Modern mutfak ve banyo tasarımında ankastre (gömme) armatürler — duvara gömülü bataryalar, saklı menteşeli dolap sistemleri, tezgah altı entegre lavabolar — hem görsel sadelik hem de temizlik kolaylığı sağlar. Depolama planlaması ise genellikle en çok göz ardı edilen ama günlük kullanımı en çok etkileyen unsurdur: çekmece organizasyonu, köşe dolap çözümleri ve dikey depolama alanları, mekanın gerçek kullanılabilirliğini belirler.

      ## Aydınlatma: Görev, Ortam ve Vurgu

      Islak hacimlerde üç katmanlı aydınlatma yaklaşımı (görev aydınlatması — tezgah üstü, ayna önü; ortam aydınlatması — genel tavan; vurgu aydınlatması — niş, raf altı LED) hem işlevselliği hem de mekanın algısal derinliğini artırır. Aynı zamanda nem oranı yüksek alanlarda IP koruma sınıfına uygun armatür seçimi güvenlik açısından zorunludur.

      ## Trend: Doğal ve Dokulu Yüzeyler

      Son dönemde parlak yüzeylerden uzaklaşıp, mat kuvars, fırçalanmış metal armatürler ve dokulu seramikler öne çıkıyor. Bu trend, sıcak minimalizm anlayışıyla da örtüşüyor ve ıslak hacimlerin de yaşam alanları kadar "ev" hissi vermesini sağlıyor.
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

      ## Countertops: Quartz, Granite, or Marble?

      Quartz is the most practical choice — non-porous, stain- and bacteria-resistant, low maintenance. Granite offers natural pattern variety and excellent heat resistance. Marble is the most elegant option but its porous surface needs regular sealing, worth weighing carefully for a heavily used kitchen.

      ## Waterproofing & Flooring in Bathrooms

      The most critical technical detail in bathroom design is correct waterproofing beneath a slip-resistant tile or natural stone finish, compatible with underfloor heating where used — and grout width and water-repellent grade both matter for keeping mold and moisture at bay long-term.

      ## Concealed Fittings & Storage Efficiency

      Wall-recessed faucets, hidden-hinge cabinetry, and integrated under-counter sinks give kitchens and bathrooms a cleaner look and easier upkeep — while storage planning (drawer organization, corner solutions, vertical space) is the detail most often overlooked, yet the one that shapes daily usability the most.

      ## Layered Lighting

      Task lighting over counters and mirrors, ambient ceiling light, and accent lighting in niches or under shelves together do more for a wet room than any single fixture — paired with an appropriate IP rating for the humidity level.

      ## Trend: Natural, Textured Finishes

      Glossy surfaces are giving way to matte quartz, brushed metal fittings, and textured tile — a shift that pairs naturally with warm minimalism and makes wet areas feel as much like "home" as the living spaces around them.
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

      ## 1. Mutfak ve Banyo Yenilemesi

      Alıcı ve kiracıların mülk değerlendirirken en çok dikkat ettiği iki alan mutfak ve banyodur. Eski armatürlerin, dolap kapaklarının ve tezgahların yenilenmesi, tüm evi baştan yapmaya kıyasla çok daha düşük maliyetle algılanan değeri belirgin şekilde artırır.

      ## 2. Aydınlatma İyileştirmesi

      Kötü aydınlatılmış bir mekan, gerçek boyutundan daha küçük ve karanlık hissettirir. Katmanlı aydınlatma sistemleri ve doğal ışığı artıran müdahaleler (perde/panjur değişimi, ayna kullanımı), göreceli olarak düşük maliyetle büyük bir algısal fark yaratır.

      ## 3. Depolama Alanlarının Optimizasyonu

      Yerleşik dolap sistemleri ve akıllı depolama çözümleri, alıcıların "bu evde yaşanabilir mi" sorusuna verdiği yanıtı doğrudan etkiler. Depolama eksikliği, birçok potansiyel alıcının vazgeçme nedenleri arasında ilk sıralarda yer alır.

      ## 4. Zemin Yenileme

      Eskimiş veya hasar görmüş zeminler, bir mekanın genel bakım algısını olumsuz etkiler. Dayanıklı ve zamansız zemin malzemeleri (mühendislik parke, büyük ebat seramik) hem estetik hem de uzun vadeli bakım maliyeti açısından yatırım getirisi sağlar.

      ## 5. Cephe ve Giriş Yenileme

      "İlk izlenim" faktörü gayrimenkulde de geçerlidir. Bina girişinin, kapı ve pencere doğramalarının yenilenmesi, potansiyel alıcının mülke adım atmadan önceki algısını olumlu yönde şekillendirir.

      ## 6. Nötr ve Zamansız Renk Paleti

      Kişisel zevke göre seçilmiş iddialı renkler, potansiyel alıcı kitlesini daraltabilir. Nötr, sıcak bir renk paleti; farklı zevklere hitap ederek satış sürecini hızlandırır.

      ## 7. Enerji Verimliliği İyileştirmeleri

      Yalıtım, pencere doğramaları ve verimli ısıtma-soğutma sistemleri, hem aylık faturaları düşürür hem de artan enerji bilinciyle birlikte alıcılar için giderek daha önemli bir karar kriteri haline gelir.

      ## Sonuç

      Bu yedi müdahale, doğru sırayla ve doğru bütçeyle uygulandığında, mülkün pazar değerini kayda değer oranda artırabilir. Hangi müdahalenin sizin mülkünüz için en yüksek getiriyi sağlayacağını belirlemek için yerinde bir değerlendirme her zaman en sağlıklı ilk adımdır.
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

      ## 1. Kitchen & Bathroom Updates

      These are the two areas buyers and tenants scrutinize most — refreshing fixtures, cabinet fronts, and countertops moves perceived value far more than a full renovation would cost.

      ## 2. Lighting

      A poorly lit room reads as smaller and darker than it is. Layered lighting and daylight improvements make an outsized perceptual difference for relatively little cost.

      ## 3. Storage Optimization

      Built-in storage directly answers a buyer's unspoken question — "can I actually live here?" — and a lack of it is one of the most common reasons buyers walk away.

      ## 4. Flooring

      Worn or damaged flooring drags down the overall impression of upkeep; durable, timeless materials pay for themselves in both looks and long-term maintenance cost.

      ## 5. Facade & Entrance

      First impressions apply to real estate too — refreshing the entrance, door, and window frames shapes a buyer's perception before they even step inside.

      ## 6. A Neutral, Timeless Palette

      Bold, personal color choices narrow your buyer pool; a warm neutral palette appeals broadly and speeds up the sale.

      ## 7. Energy Efficiency

      Better insulation, window frames, and efficient HVAC lower monthly bills and increasingly factor into buyers' decisions as energy costs rise.

      ## Conclusion

      Applied in the right order and budget, these seven moves can meaningfully lift a property's market value — an on-site assessment is always the right first step to see which ones matter most for your specific property.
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

      ## Ses Yankılanmasının Kaynağı

      Cam, beton, doğal taş ve parlak seramik gibi sert ve düz yüzeyler, ses dalgalarını emmek yerine yansıtır. Özellikle yüksek tavanlı restoranlar, açık ofisler ve kafelerde bu yüzeylerin çokluğu, konuşma seslerinin üst üste binerek anlaşılmaz bir gürültüye dönüşmesine (kokteyl parti etkisi) neden olur. Bu durum hem müşteri konforunu hem de çalışan verimliliğini olumsuz etkiler.

      ## Akustik Panel ve Yüzey Çözümleri

      Yankıyı azaltmanın en etkili yolu, sesi emen malzemeleri stratejik noktalara yerleştirmektir: yivli ahşap paneller, kumaş kaplı akustik paneller, keçe yüzeyler ve akustik sıva. Bu çözümler estetik bir tasarım unsuru olarak da kullanılabilir — yivli ahşap tavan kaplamaları hem akustik performans sağlar hem de mekana sıcak bir doku katar.

      ## Toplantı Odaları ve Telefon Kabinleri

      Ticari mekanlarda özel görüşme gerektiren alanlarda (toplantı odaları, telefon kabinleri, muayene odaları) ek ses yalıtımı kritik önem taşır. Çift camlı bölmeler, ses geçirmez kapı contaları ve duvar arası izolasyon malzemeleri, mahremiyeti ve konsantrasyonu korur.

      ## Zemin ve Tekstil Kullanımı

      Halı, perde ve yumuşak mobilya döşemeleri, sert yüzeylerin yansıttığı sesi emerek genel gürültü seviyesini düşürür. Özellikle restoran ve kafelerde, masa aralarına yerleştirilen bitki grupları ve yumuşak bölücüler hem akustik hem de mekansal ayrışma sağlar.

      ## Tasarım Aşamasında Akustik Planlama

      Akustik performansın en verimli şekilde sağlanması, sonradan eklenen çözümlerle değil, tasarım aşamasında planlanan malzeme ve yüzey dağılımıyla mümkündür. Miray Mimarlık olarak ticari mekan projelerimizde akustik konforu, estetik kararlarla birlikte en baştan ele alıyoruz.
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

      Controlling sound reverberation with wooden grooved panels and fabric wall coverings transforms noise into serene focus — visual design alone isn't enough in a commercial space.

      ## Where the Echo Comes From

      Glass, concrete, natural stone, and glossy tile reflect sound rather than absorbing it. In high-ceilinged restaurants, open offices, and cafés, that combination piles conversations on top of each other into unintelligible noise — the classic "cocktail party" problem.

      ## Acoustic Panels & Surface Treatments

      Grooved wood panels, fabric-wrapped acoustic panels, felt surfaces, and acoustic plaster placed at key points absorb sound while doubling as a design feature — a slatted wood ceiling, for instance, performs acoustically and adds warmth at the same time.

      ## Meeting Rooms & Phone Booths

      Spaces that need privacy — meeting rooms, phone booths, consultation rooms — need dedicated sound insulation: double-glazed partitions, acoustic door seals, and insulation within the wall cavity itself.

      ## Flooring & Soft Furnishings

      Carpet, curtains, and upholstered furniture absorb what hard surfaces reflect; in restaurants and cafés, plant groupings and soft dividers between tables add both acoustic and spatial separation.

      ## Planning Acoustics From the Start

      Acoustic comfort works best when it's part of the original material and surface plan — not a fix bolted on afterward. In our commercial projects, we treat acoustics as a design decision from day one, alongside every aesthetic choice.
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

      ## Neden Sadece 2D Çizim Yeterli Değil?

      Teknik planlar ve kesitler, bir mimarın mekanı okuyabilmesi için yeterlidir; ancak çoğu müşteri için soyut kalır. "Duvarın rengi böyle olacak" ifadesi ile o rengin gerçek ışıkta, gerçek mobilyalarla nasıl göründüğünü görmek arasında büyük fark vardır. 3D görselleştirme, bu iletişim boşluğunu kapatarak tasarım kararlarının müşteri tarafından tam olarak anlaşılmasını sağlar.

      ## Fotogerçekçi Render Süreci

      3D modelleme aşamasında mekanın hacimsel kurgusu dijital ortamda oluşturulur; ardından gerçek malzeme dokuları, ışık kaynakları ve mobilyalar bu modele işlenir. Sonuç, neredeyse fotoğraftan ayırt edilemeyen görseller olur. Bu süreç, malzeme veya renk değişikliklerinin uygulama öncesinde hızlıca test edilmesine de olanak tanır — bir tezgah rengini beğenmemeniz durumunda, imalat başlamadan önce ücretsiz bir tıkla değiştirilebilir.

      ## 360° Sanal Tur ile Mekanda "Gezinme"

      Statik render görsellerinin ötesinde, 360° sanal turlar müşterinin mekanda sanki fiziksel olarak duruyormuş gibi her yöne bakabilmesini sağlar. Bu özellikle uzaktaki müşteriler veya birden fazla paydaşın (aile üyeleri, ortaklar) karar sürecine dahil olduğu projelerde büyük kolaylık sağlar — herkes aynı deneyimi, aynı anda, farklı şehirlerden bile yaşayabilir.

      ## Karar Hızını Artırma ve Hataları Azaltma

      Görselleştirme olmadan alınan tasarım kararları, uygulama sırasında "bunu böyle hayal etmemiştim" gibi geç fark edilen sorunlara yol açabilir — ki bu noktada değişiklik yapmak hem maliyetli hem de zaman kaybettiricidir. Baştan net bir görsel onay alınması, hem müşteri memnuniyetini hem de proje teslim süresini doğrudan iyileştirir.

      ## Miray Mimarlık'ta Görselleştirme Süreci

      Her projede, uygulama öncesi detaylı 3D görselleştirme ve mümkün olduğunda 360° sanal tur sunuyoruz. Bu sayede müşterilerimiz, mekanlarının son halini şantiye başlamadan önce güvenle onaylıyor.
    `,
    },
    en: {
      title: "Impact of 3D Visualization & 360° Virtual Tours",
      excerpt:
        "Eliminate on-site surprises before construction with photorealistic 3D renders and interactive 360° virtual walkthroughs.",
      category: "Technology & Presentation",
      keywords: ["3d architectural rendering", "360 virtual tour", "architectural visualization"],
      content: `
      ## From Drawing to Reality: The Power of 3D Renders

      Photorealistic renderings and 360-degree interactive tours allow clients to experience lighting, textures, and spatial flow before demolition starts.

      ## Why 2D Drawings Aren't Enough

      Technical plans and sections are enough for an architect to read a space, but they stay abstract for most clients — there's a real gap between "the wall will be this color" and seeing that color under real light, next to real furniture. 3D visualization closes that gap.

      ## The Photorealistic Render Process

      Once the spatial model is built, real material textures, light sources, and furniture are mapped onto it, producing images that are nearly indistinguishable from photographs — and letting material or color choices be tested and swapped before anything is actually built.

      ## Walking Through With 360° Tours

      Beyond static renders, 360° virtual tours let a client look in every direction as if standing in the finished space — especially useful for remote clients or projects with multiple decision-makers who can all experience the same walkthrough from different cities.

      ## Faster Decisions, Fewer Mistakes

      Design decisions made without visualization tend to surface "I didn't picture it like this" problems mid-construction, when changes are costly and slow. A clear visual sign-off upfront improves both client satisfaction and delivery time.

      ## Visualization at Miray Mimarlık

      We provide detailed 3D visualization — and a 360° virtual tour wherever possible — before construction begins on every project, so clients approve the final look of their space with confidence before the site work starts.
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

      ## Yerel Malzeme Kullanımının Avantajları

      Uzak coğrafyalardan taşınan malzemeler yerine bölgesel olarak üretilen doğal taş, tuğla ve ahşap kullanmak; hem taşıma kaynaklı karbon ayak izini azaltır hem de yapının bulunduğu iklime ve dokuya daha uyumlu olmasını sağlar. Ankara ve çevresinde üretilen doğal taş türleri, hem estetik hem de lojistik açıdan avantajlı bir tercih sunar.

      ## Masif Ahşap ve Sertifikalı Kereste

      Masif ahşap, doğru kaynaktan (sertifikalı orman işletmelerinden) temin edildiğinde, hem yenilenebilir hem de uzun ömürlü bir yapı malzemesidir. Kompozit veya suni malzemelere kıyasla daha az kimyasal işlem gerektirmesi, iç hava kalitesine de olumlu katkı sağlar.

      ## Nefes Alan Yüzeyler: Kireç Sıva ve Doğal Boyalar

      Geleneksel kireç sıva, modern akrilik bazlı sıvaların aksine nem tutmaz, "nefes alır" — yani duvarın doğal nem dengesini korur ve küf oluşumunu azaltır. Doğal pigmentli boyalar da benzer şekilde, iç mekan hava kalitesini olumsuz etkileyen uçucu organik bileşik (VOC) oranını düşürür.

      ## Enerji Verimli Yapı Detayları

      Sürdürülebilir mimarlık yalnızca malzeme seçimiyle sınırlı değildir; doğru yalıtım, güneş kontrolü (saçak, gölgeleme elemanları) ve pasif havalandırma stratejileri de yapının enerji tüketimini uzun vadede azaltır. Bu detaylar, tasarımın en erken aşamasında ele alındığında en yüksek verimi sağlar.

      ## Uzun Ömürlü ve Onarılabilir Yapılar

      Sürdürülebilirliğin bir diğer boyutu da dayanıklılıktır: kolayca yıpranan, değiştirilmesi gereken malzemeler yerine, zamanla patina kazanan ve onarılabilir doğal malzemeler tercih etmek, hem çevresel hem de ekonomik açıdan uzun vadeli bir yatırımdır.

      ## Miray Mimarlık'ta Sürdürülebilir Yaklaşım

      Projelerimizde mümkün olduğunca yerel ve doğal malzemeleri tercih ediyor, hem estetik hem de çevresel sorumluluk bilinciyle tasarım kararları alıyoruz.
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

      ## The Case for Local Materials

      Regionally sourced stone, brick, and timber cut transport-related carbon footprint and tend to suit the local climate and character better than materials shipped from far away — natural stone quarried around Ankara is both an aesthetic and a logistical advantage.

      ## Solid Wood & Certified Timber

      Sourced from certified forestry operations, solid wood is both renewable and long-lasting, and requires far less chemical processing than composite or engineered alternatives — a real benefit for indoor air quality.

      ## Breathable Finishes: Lime Plaster & Natural Paint

      Unlike modern acrylic-based plasters, traditional lime plaster doesn't trap moisture — it lets the wall breathe, preserving its natural moisture balance and reducing mold. Naturally pigmented paints similarly lower VOC levels that would otherwise affect indoor air quality.

      ## Energy-Efficient Building Details

      Sustainability goes beyond material choice — insulation, solar control (eaves, shading elements), and passive ventilation strategies all reduce long-term energy use, and pay off most when planned from the earliest design stage.

      ## Built to Last, Built to Repair

      Durability is its own form of sustainability: natural materials that age into a patina and can be repaired outperform, over time, materials that wear out and need replacing — both environmentally and financially.

      ## Our Approach at Miray Mimarlık

      We favor local, natural materials wherever the project allows, balancing aesthetic intent with environmental responsibility in every design decision.
    `,
    },
  },
];

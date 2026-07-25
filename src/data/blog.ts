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
    image: "/images/projects/ornek-daire-1plus1/1.JPG",
    tr: {
      title: "Ankara İç Mimarlık ve Ev Yenileme Rehberi 2026: Maliyetler, Süreç ve İpuçları",
      excerpt:
        "Ankara'da villa, konut veya daire yenilerken bütçe planlamasından iç mimarlık projelendirmesine, malzeme seçiminden şantiye yönetimine kadar bilmeniz gereken tüm detaylar.",
      category: "İç Mimarlık & Yenileme",
      keywords: ["ankara iç mimarlık", "ev yenileme ankara", "iç mimar fiyatları", "daire tadilatı", "lüks iç mekan"],
      content: `
      ## Ankara'da Ev Yenileme ve İç Mimarlık Sürecine Genel Bakış

      Ankara'nın gelişen mimari dokusunda — Çayyolu, İncek, Ümitköy, Gaziosmanpaşa, Beysukent ve Bilkent bölgelerinde — konut ve villa yenileme projeleri, yalnızca estetik bir değişim değil, aynı zamanda mülk değerini doğrudan artıran stratejik bir yatırımdır. Bir evi yenilerken karşılaşılan en büyük zorluklardan biri, hayal edilen tasarımın doğru bütçe ve süre sınırları içerisinde hayata geçirilmesidir.

      İç mimarlık hizmeti almak; plansız tadilatların getirdiği ekstra maliyetleri, hatalı malzeme seçimlerini ve şantiye aksaklıklarını ortadan kaldırır. Projelendirme aşamasında hazırlanan 3D görselleştirmeler ve detaylı uygulama paftaları sayesinde, henüz tek bir çivi çakılmadan mekanın son hali netleştirilir. Bu rehberde, Ankara'da bir yenileme projesine başlamadan önce bilmeniz gereken her adımı — bütçeden malzeme seçimine, doğru iç mimarı bulmaktan sık yapılan hatalara kadar — tek tek ele alıyoruz.

      ---

      ## 1. Ev Yenilemede Doğru Planlama ve Bütçe Yönetimi

      Bir konut yenileme projesine başlarken ilk adım, ihtiyaç analizi ve bütçe sınırlarının belirlenmesidir. 2026 yılı iç mimarlık standartlarında bütçe dağılımı genellikle şu oranlarda gerçekleşir:

      * **Kaba İnşaat ve Tesisat Yenileme (%25 - %30):** Su, elektrik, yerden ısıtma ve iklimlendirme altyapısı.
      * **Sabit Mobilya ve Ahşap İşçiliği (%30 - %35):** Özel üretim mutfak dolapları, vestiyer, giyinme odası ve duvar panelleri.
      * **Zemin ve Seramik Kaplamaları (%15 - %20):** İthal lamine parke, büyük ebatlı porselen seramikler ve doğal taş uygulamaları.
      * **Aydınlatma ve İnce İşçilikler (%15 - %20):** Sıva altı LED profiller, gizli aydınlatmalar, boya ve duvar kağıdı detayları.

      Bütçe planlamasında en sık yapılan hata, yalnızca görünür imalatlara (mobilya, zemin) pay ayırıp; elektrik altyapısı, su yalıtımı gibi görünmeyen ama sonradan çok daha pahalıya mal olan kalemleri ihmal etmektir. Deneyimli bir iç mimar, bütçenizi bu iki grup arasında dengeleyerek sürpriz maliyetlerin önüne geçer.

      ---

      ## 2. Süreç Nasıl İşler: Ön Keşiften Teslime Kadar Zaman Çizelgesi

      Ankara'da orta ölçekli bir daire ya da villa yenilemesi, kapsamına göre genellikle şu takvimde ilerler:

      1. **Ön Keşif (1 hafta):** Mekanın yerinde ölçümü, ihtiyaç ve bütçe görüşmesi.
      2. **Tasarım & Teklif (2-4 hafta):** Konsept tasarım, malzeme paleti, 3D görselleştirme ve detaylı maliyet teklifi.
      3. **Uygulama (6-16 hafta):** Kapsam ve mekanın büyüklüğüne göre değişen şantiye süreci; haftalık ilerleme raporlaması ile takip edilir.
      4. **Teslim (1 hafta):** Son kontroller, ince temizlik ve anahtar teslimi.

      Bu süreler, mekanın mevcut durumuna, malzeme tedarik sürelerine ve kapsamın genişliğine göre değişiklik gösterebilir; bu yüzden net bir zaman çizelgesi ancak yerinde bir ön keşiften sonra verilebilir.

      ---

      ## 3. İç Mimari Tasarımda Trendler: Sıcak Minimalizm ve Doğal Malzemeler

      Son yıllarda Ankara konut projelerinde öne çıkan en güçlü tasarım akımı **sıcak minimalizm** anlayışıdır. Soğuk ve steril beyaz mekanlar yerine; masif ceviz dokuları, brüt beton görünümlü mikro sıvalar, işlenmemiş pirinç detaylar ve kemik tonlarında doğal keten kumaşlar tercih edilmektedir.

      ### Aydınlatma Tasarımının Rolü
      Mekan tasarımında aydınlatma, mimari unsurları vurgulayan en kritik bileşendir. Doğrudan göz alan avizeler yerine, mimari detaylara gizlenmiş sıcak kelvin değerine sahip lineer aydınlatmalar ve noktasal spotlar mekanın hacim duygusunu güçlendirir.

      ---

      ## 4. Malzeme Seçerken Nelere Dikkat Edilmeli?

      Malzeme seçimi, hem görünümü hem de mekanın uzun ömrünü belirleyen en kritik karardır. Ankara'nın iklim koşulları (kuru hava, sert kışlar) göz önüne alındığında dikkat edilmesi gereken birkaç nokta öne çıkar:

      * **Zemin kaplamaları** için ısı yalıtımına katkı sağlayan, yerden ısıtmayla uyumlu malzemeler tercih edilmeli.
      * **Doğal taş ve ahşap** uygulamalarında iç mekan nem dengesine uygun, doğru işlem görmüş ürünler kullanılmalı.
      * **Cam yüzeyler** için ısı kaybını azaltan çift/üçlü cam sistemleri değerlendirilmeli.

      Bir iç mimarın en önemli katkılarından biri, sadece estetik açıdan doğru değil, aynı zamanda kullanım ömrü ve bakım açısından da isabetli malzeme önerileri sunmaktır.

      ---

      ## 5. Doğru İç Mimarı Seçerken Sorulması Gereken Sorular

      Ankara'da bir iç mimarlık ofisiyle çalışmaya karar vermeden önce sormanız gereken birkaç soru vardır:

      * Tasarım ve uygulamayı aynı ekip mi yürütüyor, yoksa proje teslim edilip uygulama başka bir ekibe mi devrediliyor?
      * Teklif, malzeme ve işçilik kalemleri ayrı ayrı mı yoksa toplu bir rakam olarak mı sunuluyor?
      * Şantiye sürecinde ilerleme nasıl raporlanıyor?
      * Daha önce tamamlanmış, gezilebilecek ya da görsellerine ulaşılabilecek bir proje var mı?

      Bu soruların net cevaplanması, sürecin şeffaf ilerleyeceğinin en güvenilir göstergesidir.

      ---

      ## 6. Yenileme Sürecinde Sık Yapılan Hatalar

      * **Bütçeyi yalnızca malzemeye göre planlamak:** İşçilik ve altyapı kalemlerini hesaba katmamak.
      * **Projelendirmeden önce malzeme satın almak:** Ölçü ve renk uyumsuzluklarına yol açar.
      * **Şantiye sürecini tek bir kişiye (ustaya) bırakmak:** Koordinasyon eksikliği zaman kaybına neden olur.
      * **Aydınlatmayı sona bırakmak:** Elektrik altyapısı planlanmadan yapılan tasarım değişiklikleri ek maliyet doğurur.

      ---

      ## 7. Şantiye Yönetimi ve Anahtar Teslim Sürecinin Avantajları

      İç mimarlık sürecinin en zorlu kısmı şantiye koordinasyonudur. Elektrik ustası, su tesisatçısı, mobilya imalatçısı ve mermerci arasındaki iletişimsizlik, projelerde ciddi zaman ve para kayıplarına yol açar. **Anahtar teslim iç mimarlık hizmeti** alan mülk sahipleri, tüm bu operasyonel yükü profesyonel mimari ekibe devreder.

      * Tek bir sorumluluk noktası ve şeffaf sözleşme.
      * Zamanında teslimat garantisi.
      * İmalat aşamasında düzenli görsel raporlama.

      ---

      ## Sıkça Sorulan Sorular

      **Ankara'da iç mimarlık hizmeti almak zorunlu mu?**
      Zorunlu değildir, ancak plansız ilerleyen tadilatlarda oluşan ek maliyet ve zaman kaybı, çoğu zaman profesyonel bir sürecin bedelinden daha yüksek olur.

      **Ön keşif ücretli mi?**
      Bu, ofiden ofise değişir. Miray Mimarlık'ta ön keşif talebinizi ilettikten sonra süreç detaylarını sizinle netleştiriyoruz.

      **Yenileme sırasında evde yaşamaya devam edebilir miyim?**
      Kapsamına bağlıdır; kısmi yenilemelerde mümkün olabilir, ancak kapsamlı tadilatlarda geçici bir süre için mekanı boşaltmanız önerilir.

      ---

      ## Sonuç: Miray Mimarlık ile Hayalinizdeki Mekanı İnceleyin

      Miray Mimarlık olarak Ankara genelinde villa, rezidans ve konut projelerinde konsept tasarımdan anahtar teslim uygulamaya kadar bütüncül mimari çözümler sunuyoruz. Siz de mekanınız için profesyonel bir dönüşüm planlıyorsanız, **ön keşif formu** üzerinden ekibimizle iletişime geçebilirsiniz.
    `,
    },
    en: {
      title: "Interior Architecture & Home Renovation in Ankara 2026: Costs, Process and Practical Advice",
      excerpt:
        "Everything you need to know before renovating a villa, house or apartment in Ankara — from budget planning and interior architecture design to material selection and site management.",
      category: "Interior Architecture & Renovation",
      keywords: ["interior architect ankara", "home renovation ankara", "interior architect cost", "apartment renovation", "luxury interior"],
      content: `
      ## An Overview of Home Renovation and Interior Architecture in Ankara

      Across Ankara's growing residential neighbourhoods — Çayyolu, İncek, Ümitköy, Gaziosmanpaşa, Beysukent and Bilkent — renovating a home or villa is not just a cosmetic change, it's a strategic investment that directly affects a property's value. One of the biggest challenges in any renovation is turning the design you have in mind into reality within a realistic budget and timeline.

      Working with an interior architect removes the extra cost of unplanned work, poor material choices and site coordination problems. Through 3D visualizations and detailed construction drawings prepared at the design stage, you can see exactly how a space will look before a single wall is touched. In this guide, we walk through everything worth knowing before starting a renovation project in Ankara — budget, process, material choices, how to pick the right interior architect, and the mistakes worth avoiding.

      ---

      ## 1. Planning and Budgeting a Home Renovation

      The first step in any residential renovation is a clear needs assessment and budget range. In 2026, interior architecture budgets in Ankara typically break down along these lines:

      * **Structural and mechanical work (25–30%):** Plumbing, electrical, underfloor heating and climate control infrastructure.
      * **Built-in furniture and joinery (30–35%):** Custom kitchen cabinetry, walk-in closets, dressing rooms and wall panelling.
      * **Flooring and tiling (15–20%):** Imported laminate flooring, large-format porcelain tiles and natural stone finishes.
      * **Lighting and finishing details (15–20%):** Recessed LED profiles, concealed lighting, paint and wallpaper detailing.

      The most common budgeting mistake is allocating funds only to visible finishes — furniture, flooring — while overlooking invisible items like electrical infrastructure or waterproofing, which end up costing far more to fix later. An experienced interior architect balances the budget across both categories so you're not caught off guard mid-project.

      ---

      ## 2. How the Process Works: From First Visit to Handover

      A mid-size apartment or villa renovation in Ankara typically follows this timeline, depending on scope:

      1. **Site visit (1 week):** On-site measurement and a conversation about needs and budget.
      2. **Design & proposal (2–4 weeks):** Concept design, material palette, 3D visualization and a detailed cost proposal.
      3. **Construction (6–16 weeks):** Site work that varies with scope and size, tracked through regular progress reports.
      4. **Handover (1 week):** Final checks, deep cleaning, and handing over the keys.

      These timelines shift depending on the property's current condition, material lead times and the overall scope, which is why a firm schedule can only be given after an on-site pre-assessment.

      ---

      ## 3. Interior Design Trends: Warm Minimalism and Natural Materials

      The strongest design movement in Ankara's residential projects in recent years is **warm minimalism**. Instead of cold, sterile white spaces, homeowners are choosing solid walnut textures, raw-concrete-look micro-cement plaster, unlacquered brass details, and natural linen in bone and ivory tones.

      ### The Role of Lighting Design
      Lighting is the most critical element in bringing out a space's architecture. Rather than a single statement chandelier, linear lighting concealed within architectural details and warm-temperature spotlights reinforce a sense of volume in the room.

      ---

      ## 4. What to Consider When Choosing Materials

      Material choice determines both how a space looks and how long it lasts. Given Ankara's climate — dry air, harsh winters — a few points are worth keeping in mind:

      * **Flooring** should be compatible with underfloor heating and contribute to thermal insulation.
      * **Natural stone and wood** applications should use properly treated materials suited to indoor humidity levels.
      * **Glazing** should use double- or triple-pane systems to reduce heat loss.

      One of an interior architect's most valuable contributions is recommending materials that are right not just aesthetically, but for long-term durability and maintenance.

      ---

      ## 5. Questions to Ask Before Choosing an Interior Architect

      Before committing to an interior architecture studio in Ankara, a few questions are worth asking:

      * Does the same team handle both design and construction, or is the project handed off to a separate contractor after design?
      * Is the proposal broken down by material and labour line item, or presented as a single lump sum?
      * How is progress reported during construction?
      * Is there a completed project you can visit or see documented in detail?

      Clear answers to these questions are the most reliable sign that the process ahead will be transparent.

      ---

      ## 6. Common Mistakes in a Renovation Project

      * **Budgeting only for materials** and forgetting labour and infrastructure costs.
      * **Buying materials before the design is finalized**, which leads to sizing and colour mismatches.
      * **Leaving site coordination to a single contractor** without a project manager, causing delays.
      * **Leaving lighting design for last**, so electrical infrastructure has to be reworked mid-project.

      ---

      ## 7. Site Management and the Case for Turnkey Renovation

      The hardest part of any interior architecture project is coordinating the site. Miscommunication between electricians, plumbers, furniture makers and stone masons is one of the most common sources of lost time and money. With a **turnkey renovation service**, all of this operational load sits with a single architecture team.

      * One point of responsibility and a transparent contract.
      * A committed handover date.
      * Regular visual progress reporting during construction.

      ---

      ## Frequently Asked Questions

      **Do I need an interior architect in Ankara?**
      It's not required, but the extra cost and lost time from an unplanned renovation usually outweigh the cost of a professional process.

      **Is the site visit free?**
      This varies by studio. At Miray Mimarlık, we clarify the details with you once you send your pre-assessment request.

      **Can I keep living in the home during renovation?**
      It depends on scope — partial renovations may allow it, but for larger projects we recommend vacating the space temporarily.

      ---

      ## Conclusion: Let's Design Your Space Together

      At Miray Mimarlık, we offer end-to-end architectural solutions across Ankara — from concept design to turnkey construction — for villas, residences and homes. If you're planning a professional transformation for your space, reach out to our team through the **pre-assessment form**.
    `,
    },
  },
  {
    slug: "villa-tasarimi-ve-mimari-projelendirme-esaslari",
    date: "2026-07-22",
    readTime: { tr: "9 dk", en: "8 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/soylu-ailesi-villa/1.jpg",
    tr: {
      title: "Lüks Villa Tasarımı ve Mimari Projelendirme Esasları: Çizimden Anahtar Teslime",
      excerpt:
        "Müstakil villa projelerinde arazi analizinden cephe tasarımına, iç mekan sirkülasyonundan peyzaj entegrasyonuna kadar lüks konut mimarisinin incelikleri.",
      category: "Mimarlık & Villa",
      keywords: ["villa tasarımı", "lüks villa mimarisi", "müstakil ev projesi", "mimari projelendirme", "cephe tasarımı"],
      content: `
      ## Müstakil Lüks Villa Mimarisine Giriş

      Müstakil bir villa tasarlamak, standart bir daire iç mekanından çok daha kapsamlı bir mimari yaklaşım gerektirir. Villa mimarisi; yapının kütle dengesini, iklimsel yönelimini, arazi topografyasını ve iç-dış mekan ilişkisini tek bir harmonik kurguda birleştirmelidir.

      Lüks villa tasarımında hedef; yalnızca görsel olarak ihtişamlı bir yapı ortaya koymak değil, aynı zamanda içinde yaşayan aileye yüksek yaşam konforu, mahremiyet ve zamansız bir estetik sunmaktır.

      ---

      ## 1. Arazi Analizi ve Kütle Yönelimi

      Başarılı bir villa projesinin temeli doğru arazi analizine dayanır. Güneşin gün içindeki açısı, hakim rüzgar yönü ve manzara hakimiyeti kütle yerleşimini belirler.

      * **Güney ve Batı Cepheleri:** Gün ışığından maksimum yararlanmak istenen yaşam alanları (salon, yemek odası, teras) güney ve güneybatı cephelerine yerleştirilir.
      * **Gölgeleme Elemanları:** Geniş cam yüzeylerde aşırı ısınmayı önlemek için mimari saçaklar, dikey ahşap güneş kırıcılar ve konsol kütleler kullanılır.

      ---

      ## 2. İç Mekan Sirkülasyonu ve Galeri Boşlukları

      Lüks villa projelerinde hacim hissi en önemli prestij unsurudur. Yüksek tavanlı salonlar ve galeri boşlukları, mekana ferahlık katarken katlar arası görsel teması güçlendirir.

      ### Mahremiyet ve Alan Bölümlemesi
      Villa planlamasında açık (sosyal) ve kapalı (özel) alan ayrımı net yapılmalıdır. Misafir karşılama alanları ve ana salon zemin katta yer alırken, ebeveyn süiti ve çocuk odaları üst katta konumlandırılır.

      ---

      ## 3. Dış Cephe Tasarımı ve Malzeme Paleti

      Zamansız villa mimarisinde cephe malzemelerinin doğal ve dayanıklı olması esastır. Sık tercih edilen doğal malzeme bileşimleri:

      1. **Doğal Traverten ve Limra Taş Kaplama:** Yapıya ağırbaşlı ve köklü bir karakter katar.
      2. **Masif Ahşap ve Kompozit Paneller:** Sıcaklık hissini artırır.
      3. **Siyah Alüminyum İnce Profil Camlar:** Modern ve minimalist çizgi sağlar.

      ---

      ## Sonuç: Özel Villa Projenizi Birlikte Tasarlayalım

      Miray Mimarlık, müstakil villa projelerinizde arsa analizinden anahtar teslim inşaata kadar her aşamada profesyonel mimari kadrosuyla yanınızdadır. Hayalinizdeki villa projesi için bizimle iletişime geçebilirsiniz.
    `,
    },
    en: {
      title: "Luxury Villa Design and Architectural Fundamentals: From Drawing to Turnkey",
      excerpt:
        "From site analysis to façade design, interior circulation to landscape integration — the fundamentals of luxury villa architecture for standalone homes.",
      category: "Architecture & Villas",
      keywords: ["villa design", "luxury villa architecture", "standalone house design", "architectural design", "facade design"],
      content: `
      ## An Introduction to Luxury Standalone Villa Architecture

      Designing a standalone villa calls for a far broader architectural approach than a standard apartment interior. Villa architecture has to bring the building's massing, climatic orientation, site topography and indoor-outdoor relationship together in a single coherent whole.

      The goal in luxury villa design isn't just a visually impressive building — it's high living comfort, privacy and a timeless aesthetic for the family who will live there.

      ---

      ## 1. Site Analysis and Massing Orientation

      A successful villa project starts with the right site analysis. The sun's path through the day, prevailing wind direction and view corridors all shape how the building's mass is positioned.

      * **South and west façades:** Living spaces where daylight matters most — living room, dining room, terrace — sit on the south and southwest façades.
      * **Shading elements:** Architectural overhangs, vertical timber brise-soleil and cantilevered volumes prevent overheating on large glazed surfaces.

      ---

      ## 2. Interior Circulation and Gallery Voids

      In luxury villa projects, a sense of volume is the most important marker of quality. Double-height living rooms and gallery voids bring a feeling of openness while strengthening the visual connection between floors.

      ### Privacy and Zoning
      Villa planning needs a clear split between open (social) and closed (private) zones. Guest reception areas and the main living room sit on the ground floor, while the primary suite and children's rooms are placed upstairs.

      ---

      ## 3. Façade Design and Material Palette

      In timeless villa architecture, façade materials need to be natural and durable. Common material combinations include:

      1. **Natural travertine and limestone cladding:** Gives the building a grounded, substantial character.
      2. **Solid wood and composite panels:** Adds warmth.
      3. **Slim black aluminium glazing profiles:** Provides a modern, minimal line.

      ---

      ## Conclusion: Let's Design Your Villa Together

      Miray Mimarlık supports standalone villa projects at every stage, from site analysis to turnkey construction, with a professional architecture team. Reach out to us for the villa project you have in mind.
    `,
    },
  },
  {
    slug: "modern-ofis-tasarimi-ve-verimlilik-artiran-mimari-cozumler",
    date: "2026-07-18",
    readTime: { tr: "8 dk", en: "7 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/atso-renovasyon/1.jpg",
    tr: {
      title: "Modern Ofis Tasarımı: Çalışan Verimliliğini Artıran İnovatif İç Mekan Çözümleri",
      excerpt:
        "Yeni nesil çalışma alanlarında esnek ofis düzenleri, akustik konfor, doğal aydınlatma ve marka kimliğini yansıtan mimari detaylar.",
      category: "Ticari Mekan & Ofis",
      keywords: ["modern ofis tasarımı", "ofis iç mimarlık", "kurumsal mekan", "akustik ofis", "çalışma alanı tasarımı"],
      content: `
      ## Değişen Çalışma Kültürü ve Ofis Mimarisi

      Günümüz iş dünyasında ofisler; sadece masa ve sandalyelerin dizildiği alanlar olmaktan çıkıp, kurum kültürünü besleyen, odaklanmayı artıran ve yaratıcılığı tetikleyen birer stratejik araca dönüşmüştür. Modern bir ofis tasarımı, çalışan memnuniyetini doğrudan etkileyerek şirket verimliliğine katkı sağlar.

      ---

      ## 1. Açık Ofis ve Hibrit Çalışma Alanları

      Geleneksel katı hücre tipi ofislerin yerini; açık çalışma masaları, odaklanma kabinleri ve gayriresmi toplantı locaları almaktadır.

      * **Modüler Mobilya Sistemleri:** İhtiyaca göre kolayca genişletilebilen veya birleştirilebilen masa düzenleri.
      * **Dinlenme ve Sosyalleşme Alanları:** Kahve barı, lounge alanları ve kış bahçesi konseptleri.

      ---

      ## 2. Akustik İzolasyon ve Ses Konforu

      Açık ofis planlarında en büyük sorun ses kirliliğidir. Yüksek yankılanma ve uğultu, çalışanların odaklanmasını engeller. Modern mimaride akustik performans için uygulanan yöntemler:

      * Akustik keçe kelepçe paneller ve asma tavan baffları.
      * Duvarlarda ahşap derzli akustik kaplamalar.
      * Yalıtımlı çift cam bölme duvar sistemleri.

      ---

      ## 3. Kurumsal Kimlik ve Aydınlatma Tasarımı

      Bir ofisin giriş resepsiyonu ve yönetici odaları, müşterilere ve iş ortaklarına ilk güven mesajını verir. Ahşap panel kaplamaları, gizli LED şeritler ve kaliteli pirinç detaylar prestij duygusunu pekiştirir.
    `,
    },
    en: {
      title: "Modern Office Design: Interior Solutions That Improve Employee Productivity",
      excerpt:
        "Flexible office layouts, acoustic comfort, natural lighting and architectural details that reflect brand identity in next-generation workspaces.",
      category: "Commercial & Office",
      keywords: ["modern office design", "office interior architecture", "corporate space", "acoustic office", "workspace design"],
      content: `
      ## A Changing Work Culture and Office Architecture

      Offices today have moved far beyond rows of desks and chairs — they've become a strategic tool that nurtures company culture, supports focus and encourages creativity. Modern office design has a direct effect on employee satisfaction, which in turn feeds company performance.

      ---

      ## 1. Open-Plan and Hybrid Workspaces

      Traditional closed-cell offices are giving way to open workstations, focus booths and informal meeting nooks.

      * **Modular furniture systems:** Desk layouts that can be expanded or reconfigured as needed.
      * **Rest and social areas:** Coffee bars, lounge zones and winter-garden concepts.

      ---

      ## 2. Acoustic Isolation and Sound Comfort

      The biggest problem in open-plan offices is noise. High reverberation and ambient hum make it hard for employees to focus. Common acoustic solutions in modern architecture include:

      * Acoustic felt clamp panels and suspended ceiling baffles.
      * Timber-jointed acoustic wall cladding.
      * Insulated double-glazed partition wall systems.

      ---

      ## 3. Corporate Identity and Lighting Design

      An office's reception area and executive rooms send the first message of trust to clients and partners. Timber panel cladding, concealed LED strips and quality brass details reinforce a sense of prestige.
    `,
    },
  },
  {
    slug: "anahtar-teslim-tadilat-sureci-ve-dikkat-edilmesi-gerekenler",
    date: "2026-07-15",
    readTime: { tr: "7 dk", en: "6 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/oktay-kunt-ofis/1.jpg",
    tr: {
      title: "Anahtar Teslim Tadilat Nedir? Bütçe, Şantiye Yönetimi ve Sözleşme Rehberi",
      excerpt:
        "Tadilat sürecinde sürpriz maliyetlerden ve zaman kayıplarından korunmak için anahtar teslim uygulama sürecinin detaylı rehberi.",
      category: "Anahtar Teslim & Şantiye",
      keywords: ["anahtar teslim tadilat", "şantiye yönetimi", "ev tadilat sözleşmesi", "iç mimar tadilat"],
      content: `
      ## Anahtar Teslim Tadilat Kavramı

      Ev veya iş yeri tadilatına girişmek çoğu zaman karmaşık ve stresli bir süreç olarak görülür. Farklı ustaların koordinasyonu, malzeme teslimat gecikmeleri ve bütçe aşımları tadilat süreçlerinin en sık yaşanan problemlerindendir. **Anahtar teslim tadilat**, tüm bu süreçlerin tek bir mimari firma tarafından üstlenilerek mekanın eksiksiz teslim edilmesidir.

      ---

      ## 1. Anahtar Teslim Sürecinin 4 Temel Aşaması

      1. **Keşif ve Rölöve Alımı:** Mekanın mevcut durumunun milimetrik ölçümlerle dijital ortama aktarılması.
      2. **Mimari Projelendirme ve Metraj:** Kullanılacak tüm malzemelerin ve imalatların detaylı şartnamesinin hazırlanması.
      3. **Şantiye Uygulaması:** Kırma, dökme, tesisat, alçı, mobilya ve boya imalatlarının sırasıyla yürütülmesi.
      4. **Teslimat ve İnce Temizlik:** Mekanın kullanıma hazır halde mülk sahibine verilmesi.

      ---

      ## 2. Bütçe Aşımını Önleyen Sözleşme Detayları

      Mimar ve müşteri arasındaki şeffaflık, projenin başarısını belirler. Hazırlanan tadilat sözleşmesinde:
      * Her imalat kaleminin birim fiyatı ve markası açıkça yazılmalıdır.
      * Başlangıç ve bitiş tarihleri cezai şartlarla desteklenmelidir.
      * Garanti süreleri belirtilmelidir.
    `,
    },
    en: {
      title: "What Is Turnkey Renovation? A Guide to Budget, Site Management and Contracts",
      excerpt:
        "A detailed guide to the turnkey renovation process, so you can avoid surprise costs and lost time on your next project.",
      category: "Turnkey & Construction",
      keywords: ["turnkey renovation", "site management", "home renovation contract", "interior architect renovation"],
      content: `
      ## What Turnkey Renovation Means

      Taking on a home or workplace renovation is often seen as a complicated, stressful process. Coordinating different tradespeople, material delivery delays and budget overruns are some of the most common problems. **Turnkey renovation** means one architecture firm takes on all of this and hands the space over complete.

      ---

      ## 1. The Four Core Stages of a Turnkey Process

      1. **Site visit and survey:** Capturing the space's current condition with precise measurements.
      2. **Architectural design and quantities:** Preparing a detailed specification for every material and item of work.
      3. **Construction:** Demolition, concrete work, mechanical, plastering, furniture and paint carried out in sequence.
      4. **Handover and final cleaning:** Delivering the space to the owner ready to use.

      ---

      ## 2. Contract Details That Prevent Budget Overruns

      Transparency between architect and client determines whether a project succeeds. A well-prepared renovation contract should include:
      * A clear unit price and brand for every item of work.
      * Start and end dates backed by penalty clauses.
      * Clearly stated warranty periods.
    `,
    },
  },
  {
    slug: "sicak-minimalizm-ve-iskandinav-ic-mekan-tasarim-dili",
    date: "2026-07-10",
    readTime: { tr: "6 dk", en: "5 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/ornek-daire-1plus1/3.JPG",
    tr: {
      title: "Sıcak Minimalizm (Warm Minimalism): Mekanlara Zamansız ve Huzurlu Bir Ruh Kazandırmak",
      excerpt:
        "Norm Architects estetiğinden esinlenen sıcak minimalizm anlayışı ile gözü yormayan, sade ve doğal iç mekanlar tasarlamanın sırları.",
      category: "Tasarım Felsefesi",
      keywords: ["sıcak minimalizm", "norm architects", "iskandinav tasarım", "minimalist iç mekan", "dokusal mimari"],
      content: `
      ## Sıcak Minimalizm Nedir?

      Geleneksel minimalizm sıklıkla soğuk, boş ve steril alanlarla ilişkilendirilir. Ancak **sıcak minimalizm**, sade çizgileri dokusal zenginlik ve doğal sıcaklıkla buluşturan modern bir tasarım felsefesidir.

      İskandinav ve Japon estetiğinin sentezinden doğan bu anlayışta amaç; gereksiz süslemelerden kaçınarak mekanın ışığını, havasını ve doğal dokusunu ön plana çıkarmaktır.

      ---

      ## 1. Doğal Malzeme Paleti

      * **Ham Ahşap ve Masif Ceviz:** Mekana organik bir sıcaklık katar.
      * **Doğal Alçı ve Kireç Sıvalar:** Pürüzsüz duvarlar yerine ışığı yumuşakça kıran dokulu yüzeyler.
      * **Pirinç ve Fırçalanmış Metal:** Küçük detaylarda lüks hissi veren mat dokular.

      ---

      ## 2. Dingin Renk Skalası

      Sıcak minimalizmde baskın renkler fildişi, kemik beyazı, sıcak gri ve şampanya tonlarıdır. Kontrastlar sert siyahlar yerine koyu ahşaplar ve mat bronz tonları ile sağlanır.
    `,
    },
    en: {
      title: "Warm Minimalism: Giving Spaces a Timeless, Calming Character",
      excerpt:
        "The secrets of designing understated, natural interiors through warm minimalism, an aesthetic inspired by studios like Norm Architects.",
      category: "Design Philosophy",
      keywords: ["warm minimalism", "norm architects", "scandinavian design", "minimalist interior", "textural architecture"],
      content: `
      ## What Is Warm Minimalism?

      Traditional minimalism is often associated with cold, empty, sterile spaces. **Warm minimalism**, however, is a modern design philosophy that pairs simple lines with textural richness and natural warmth.

      Born from a synthesis of Scandinavian and Japanese aesthetics, the goal is to avoid unnecessary ornamentation and let a space's light, air and natural texture take the lead.

      ---

      ## 1. A Natural Material Palette

      * **Raw wood and solid walnut:** Brings organic warmth to a space.
      * **Natural plaster and lime renders:** Textured surfaces that diffuse light softly, instead of flat, featureless walls.
      * **Brass and brushed metal:** Matte finishes that add a sense of luxury in small details.

      ---

      ## 2. A Quiet Colour Palette

      In warm minimalism, the dominant tones are ivory, bone white, warm grey and champagne. Contrast comes from dark timber and matte bronze rather than harsh black.
    `,
    },
  },
  {
    slug: "mutfak-ve-banyo-yenilemede-malzeme-secimi-ve-trendler",
    date: "2026-07-05",
    readTime: { tr: "7 dk", en: "6 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/apartman-giris-tasarimi/1.jpg",
    tr: {
      title: "Mutfak ve Banyo Yenilemede Doğal Taş, Ahşap ve Aydınlatma Seçimleri",
      excerpt:
        "Islak hacimlerde estetik ve fonksiyonelliği birleştiren su geçirmez kaplamalar, kuvars tezgahlar ve ankastre armatür detayları.",
      category: "İç Mimarlık & Detay",
      keywords: ["mutfak tadilatı", "banyo tasarımı", "kuvars tezgah", "ankastre armatür", "doğal taş kaplama"],
      content: `
      ## Islak Hacim Tasarımında Dayanıklılık ve Şıklık

      Mutfak ve banyolar, evde su ve buhara en çok maruz kalan, dolayısıyla malzeme kalitesinin en kritik olduğu alanlardır. Doğru malzeme seçimi, bu alanların uzun yıllar boyunca ilk günkü şıklığını korumasını sağlar.

      ---

      ## 1. Mutfak Tezgahı ve Tezgah Arası Seçenekleri

      * **Porselen Plaka Tezgahlar:** Çizilmeye, ısıya ve lekeye karşı en yüksek direnci sunar.
      * **Masif Ahşap Detaylar:** Kahvaltı barı ve açık raflarda sıcaklık katar.
      * **Kulpsuz Bas-Aç Dolap Sistemleri:** Minimalist ve kesintisiz görünüm sağlar.

      ---

      ## 2. Banyolarda Otel Konforu

      Gömme rezervuarlar, tavandan süzülen yağmur duş başlıkları ve niş içi LED aydınlatmalar banyoları evde birer kişisel spa alanına dönüştürmektedir.
    `,
    },
    en: {
      title: "Kitchen and Bathroom Renovation: Choosing Natural Stone, Wood and Lighting",
      excerpt:
        "Waterproof finishes, quartz countertops and built-in fixture details that bring together aesthetics and function in wet areas.",
      category: "Interior Architecture & Detail",
      keywords: ["kitchen renovation", "bathroom design", "quartz countertop", "built-in fixtures", "natural stone cladding"],
      content: `
      ## Durability and Style in Wet-Area Design

      Kitchens and bathrooms are exposed to more water and steam than any other room in the house, which makes material quality the single most critical decision. The right materials keep these spaces looking as good in ten years as they do on day one.

      ---

      ## 1. Kitchen Countertop and Backsplash Options

      * **Porcelain slab countertops:** The highest resistance to scratches, heat and staining.
      * **Solid wood details:** Adds warmth to breakfast bars and open shelving.
      * **Handle-less push-to-open cabinetry:** A clean, uninterrupted, minimal look.

      ---

      ## 2. Hotel-Level Comfort in Bathrooms

      Concealed cisterns, ceiling-mounted rain showerheads and LED-lit niches turn a bathroom into a personal spa at home.
    `,
    },
  },
  {
    slug: "gayrimenkul-degerini-artiran-mimari-ve-ic-mekan-dokunuklari",
    date: "2026-07-01",
    readTime: { tr: "5 dk", en: "4 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/japon-pazari-makam-odasi/1.jpg",
    tr: {
      title: "Gayrimenkul Değerini Artıran 7 Mimari ve İç Mekan Yenileme Stratejisi",
      excerpt:
        "Satış veya kiralama öncesi yapılan doğru mimari müdahalelerle mülk değerini artırmanın yolları.",
      category: "Danışmanlık & Yatırım",
      keywords: ["gayrimenkul değeri artırma", "mülk değerleme", "yatırım odaklı tadilat", "mimari yenileme"],
      content: `
      ## Yatırım Odaklı Mimari Dokunuşlar

      Gayrimenkul sektöründe doğru iç mekan tasarımı ve bakımlı bir mimari yapı, mülkün pazardaki değerini ve satış hızını doğrudan etkiler. Yapılan harcamanın yüksek dönüş sağladığı anahtar yenileme noktaları:

      1. Mutfak ve banyo modernizasyonu.
      2. Aydınlatma altyapısının yenilenmesi.
      3. Zemin kaplamalarının lamine parke ile değişimi.
      4. Depolama alanlarının (gömme dolaplar) artırılması.
      5. Dış cephe ve yalıtım iyileştirmeleri.
    `,
    },
    en: {
      title: "7 Architectural and Interior Renovation Strategies That Increase Property Value",
      excerpt:
        "Ways to increase a property's value before selling or renting through the right architectural interventions.",
      category: "Consulting & Investment",
      keywords: ["increase property value", "property valuation", "investment renovation", "architectural renovation"],
      content: `
      ## Investment-Focused Architectural Touches

      In real estate, well-executed interior design and a well-maintained building directly affect a property's market value and how quickly it sells. The renovation points that deliver the highest return on spend:

      1. Kitchen and bathroom modernization.
      2. Renewing the lighting infrastructure.
      3. Replacing flooring with laminate.
      4. Adding storage through built-in wardrobes.
      5. Façade and insulation improvements.
    `,
    },
  },
  {
    slug: "akustik-tasarim-ve-ofislerde-ses-yalitimi-cozumleri",
    date: "2026-06-25",
    readTime: { tr: "6 dk", en: "5 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/makam-odasi-tasarimi/1.jpg",
    tr: {
      title: "Ticari Mekanlarda ve Ofislerde Akustik Tasarım: Konfor ve Odaklanma",
      excerpt:
        "Restoran, kafe, toplantı odası ve açık ofislerde yankıyı önleyen estetik ve teknik akustik mimari çözümler.",
      category: "Ticari Mekan & Ofis",
      keywords: ["akustik tasarım", "ses yalıtımı ofis", "akustik panel", "mekan konforu"],
      content: `
      ## Akustik Konforun Mimari Önemi

      Mekan tasarımında görsellik kadar işitsel konfor da önemlidir. Yüksek tavanlı ve sert yüzeyli ticari mekanlarda oluşan ses yankılanması müşteri memnuniyetini ve çalışan sağlığını olumsuz etkiler.

      Ahşap akustik paneller ve kumaş kaplı duvar çözümleri hem mekana şıklık katar hem de gürültüyü absorbe eder.
    `,
    },
    en: {
      title: "Acoustic Design in Commercial Spaces and Offices: Comfort and Focus",
      excerpt:
        "Aesthetic and technical acoustic solutions that prevent echo in restaurants, cafés, meeting rooms and open offices.",
      category: "Commercial & Office",
      keywords: ["acoustic design", "office soundproofing", "acoustic panel", "space comfort"],
      content: `
      ## Why Acoustic Comfort Matters in Architecture

      Visual design isn't the only thing that matters in a space — acoustic comfort matters just as much. In commercial spaces with high ceilings and hard surfaces, sound reverberation takes a toll on both customer satisfaction and employee wellbeing.

      Timber acoustic panels and fabric-wrapped wall solutions add style to a space while absorbing noise.
    `,
    },
  },
  {
    slug: "mimari-3d-gorsellestirme-ve-360-sanal-turun-onemi",
    date: "2026-06-20",
    readTime: { tr: "5 dk", en: "4 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/egeay-makina-kis-bahcesi/1.jpg",
    tr: {
      title: "Uygulama Öncesi 3D Görselleştirme ve 360° Sanal Turun Proje Başarısına Etkisi",
      excerpt:
        "Fotogerçekçi 3D renderlar ve interaktif 360 derece mekan turları ile şantiye öncesi sürprizleri sıfırlayın.",
      category: "Teknoloji & Sunum",
      keywords: ["3d render mimari", "360 sanal tur", "mimari görselleştirme", "proje sunumu"],
      content: `
      ## Çizimden Gerçeğe: 3D Görselleştirmenin Gücü

      Geleneksel 2D kat planları müşterilerin mekanı zihninde canlandırmasında yetersiz kalabilir. Fotogerçekçi 3D renderlar ve interaktif 360° sanal turlar sayesinde, henüz hiçbir imalat başlamadan ışığın, malzemenin ve mobilyaların mekanda nasıl duracağı net olarak görülür.

      Bu yöntem, şantiye aşamasındaki revizyonları ve gereksiz maliyetleri ortadan kaldırır.
    `,
    },
    en: {
      title: "How Pre-Construction 3D Visualization and 360° Tours Improve Project Outcomes",
      excerpt:
        "Eliminate on-site surprises with photorealistic 3D renders and interactive 360-degree walkthroughs before construction begins.",
      category: "Technology & Presentation",
      keywords: ["architectural 3d render", "360 virtual tour", "architectural visualization", "project presentation"],
      content: `
      ## From Drawing to Reality: The Power of 3D Visualization

      Traditional 2D floor plans can leave clients struggling to picture a finished space. Photorealistic 3D renders and interactive 360° virtual tours make it possible to see exactly how light, material and furniture will sit in a room before construction even starts.

      This approach removes most of the revisions — and the unnecessary cost — that would otherwise surface mid-construction.
    `,
    },
  },
  {
    slug: "otantik-ve-surdurulebilir-mimari-malzeme-rehberi",
    date: "2026-06-15",
    readTime: { tr: "6 dk", en: "5 min" },
    author: "Miray Mimarlık Ekibi",
    image: "/images/projects/soylu-ailesi-villa/2.jpg",
    tr: {
      title: "Sürdürülebilir Mimarlık: Doğal Taş, Masif Ahşap ve Enerji Verimli Yapı Detayları",
      excerpt:
        "Doğaya saygılı, düşük karbon ayak izine sahip otantik mimari malzemeler ve uzun ömürlü yapı çözümleri.",
      category: "Sürdürülebilirlik",
      keywords: ["sürdürülebilir mimarlık", "ekolojik yapı malzemeleri", "masif ahşap", "yeşil bina"],
      content: `
      ## Sürdürülebilir Mimarinin Geleceği

      Çevre bilincinin artmasıyla birlikte mimarlık dünyasında doğal ve yerel malzeme kullanımı ön plana çıkmaktadır. Geri dönüştürülebilir metaller, doğal kireç sıvalar, yerel taşlar ve sertifikalı masif ahşaplar zamansız mekanların yapı taşlarını oluşturur.
    `,
    },
    en: {
      title: "Sustainable Architecture: Natural Stone, Solid Wood and Energy-Efficient Details",
      excerpt:
        "Authentic, low-carbon architectural materials and long-lasting building solutions that respect the environment.",
      category: "Sustainability",
      keywords: ["sustainable architecture", "ecological building materials", "solid wood", "green building"],
      content: `
      ## The Future of Sustainable Architecture

      As environmental awareness grows, the use of natural, local materials is coming back to the fore in architecture. Recyclable metals, natural lime plaster, local stone and certified solid wood form the building blocks of timeless, sustainable spaces.
    `,
    },
  },
];

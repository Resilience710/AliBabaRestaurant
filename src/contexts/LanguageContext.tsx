import { createContext, useContext, useState, ReactNode } from 'react'

export type Language = 'en' | 'tr'

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // ── Navigation ─────────────────────────────────────────────────────────
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.story': 'Our Story',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.book': 'Reserve a Table',

    // ── Hero ───────────────────────────────────────────────────────────────
    'hero.badge': 'Est. 1939 · Karaköy, Istanbul',
    'hero.title': 'Fire.\nTradition.\nKaraköy.',
    'hero.subtitle': 'Since 1939, the smoke of our ocakbaşı has been the heartbeat of Karaköy. Authentic Gaziantep kebaps, hand-rolled lahmacun, and the warmth of Turkish hospitality — steps from the Bosphorus.',
    'hero.cta.book': 'Reserve a Table',
    'hero.cta.menu': 'View Menu',

    // ── About ──────────────────────────────────────────────────────────────
    'about.badge': 'Our Story',
    'about.title': 'Born from Fire,\nRooted in Istanbul',
    'about.p1': 'In the heart of Karaköy, where the ancient meets the contemporary, Ali Baba Kebapçısı has been tending its ocakbaşı since 1939. What began as a humble coal fire has grown into an institution — a place where fishermen, artists, and travelers have gathered for generations.',
    'about.p2': 'Our kebaps are prepared with cuts sourced from Southeastern Anatolia, with authentic Gaziantep recipes that have been perfected over eight decades. Adana kebap, kuzu kebap, Antep lahmacun — the fire never goes cold here.',
    'about.since': 'Since 1939',
    'about.location': 'Karaköy, Istanbul',
    'about.stat1': '85+ Years',
    'about.stat1sub': 'of Heritage',
    'about.stat2': 'Karaköy',
    'about.stat2sub': 'Istanbul',

    // ── Gallery (home) ─────────────────────────────────────────────────────
    'gallery.badge': 'Visual Feast',
    'gallery.title': 'A Glimpse Inside\nthe Flame',

    // ── Videos ────────────────────────────────────────────────────────────
    'videos.badge': 'The Experience',
    'videos.title': 'Feel the Ocakbaşı',

    // ── Map ───────────────────────────────────────────────────────────────
    'map.badge': 'Find Us',
    'map.title': 'In the Heart\nof Karaköy',
    'map.address': 'Kılıç Ali Paşa Mescidi Sk. No:8, Karaköy, Beyoğlu, Istanbul',
    'map.hours': 'Mon – Sun: 09:00 – 23:45',
    'map.phone': '+90 212 250 60 61',
    'map.directions': 'Get Directions',
    'map.address.label': 'Address',
    'map.hours.label': 'Hours',
    'map.phone.label': 'Reservations',

    // ── Reviews (home slider) ──────────────────────────────────────────────
    'reviews.badge': 'Guest Voices',
    'reviews.title': 'What Our\nGuests Say',

    // ── Google Reviews section ─────────────────────────────────────────────
    'google.reviews.badge': 'Live on Google',
    'google.reviews.title': 'What Guests Are Saying',
    'google.reviews.powered': 'Reviews powered by Google',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.tagline': 'Authentic Turkish Grill Since 1939',
    'footer.hours': 'Open Daily: 09:00 – 23:45',
    'footer.rights': '© 2025 Ali Baba Kebapçısı. All rights reserved.',
    'footer.links': 'Quick Links',
    'footer.contact': 'Contact',

    // ── Menu page ─────────────────────────────────────────────────────────
    'menu.title': 'Our Menu',
    'menu.subtitle': 'Crafted with Fire & Tradition',
    'menu.filter.all': 'All',
    'menu.filter.meze': 'Mezes',
    'menu.filter.grill': 'From the Grill',
    'menu.filter.signature': 'Signature',
    'menu.filter.dessert': 'Desserts',
    'menu.filter.drinks': 'Drinks',
    'menu.badge.special': "Chef's Special",
    'menu.badge.spicy': 'Spicy',
    'menu.badge.vegetarian': 'Vegetarian',
    'menu.badge.meat': 'Signature Meat',
    'menu.empty': 'No items in this category.',

    // ── Story page ────────────────────────────────────────────────────────
    'story.badge': 'Heritage & Craft',
    'story.hero.title': 'Our Story',
    'story.s1.badge': 'Since 1939',
    'story.s1.title': 'The Hearth of Istanbul',
    'story.s1.p1': 'In 1939, Ali Baba Kebapçısı lit its first coal fire in the narrow streets of Karaköy, a working-class neighbourhood of dockworkers, fishermen, and traders. The dream was simple: to serve honest, flame-grilled food worthy of Istanbul — with the authentic flavours of Gaziantep at its heart.',
    'story.s1.p2': 'The fishermen came first, drawn by the smell of searing meat cutting through the salt air. Then the Galata Bridge traders. Then the curious. Within a year, every table was taken by midnight. Ali Baba had found its place in the city.',
    'story.s1.quote': 'The fire must never be rushed. It has its own wisdom, and the meat knows when it is ready.',
    'story.s1.quote.author': '— Ali Baba Kebapçısı, Est. 1939',
    'story.s1.p3': 'The original ocakbaşı was built by hand, sourcing its coal and spices from the same Gaziantep suppliers it still uses today. That coal fire — the same technique, the same patience — still burns after more than eight decades.',
    'story.s2.badge': 'Karaköy & Beyond',
    'story.s2.title': 'Tradition Meets\nthe Bosphorus',
    'story.s2.p1': 'Karaköy has transformed around Ali Baba, but the restaurant has remained its anchor. As galleries, design studios, and specialty coffee shops moved into the neighbourhood, Ali Baba quietly continued what it has always done: charring meat over fire, hand-rolling lahmacun, and pouring çay for everyone who walked in.',
    'story.s2.p2': 'The menu draws from the rich culinary tradition of Gaziantep — Adana kebap, Urfa kebap, Antep lahmacun, katmer — alongside Istanbul\'s own beloved classics. Today, "Türk Mutfağının En Lezzetli Hali" (The Most Delicious Version of Turkish Cuisine) is not just a tagline. It is a daily promise.',
    'story.stat.menu': 'Menu Items',
    'story.stat.countries': 'Countries Represented',
    'story.stat.years': 'Years of Fire',
    'story.stat.rating': 'Google Rating',
    'story.timeline.badge': 'Milestones',
    'story.timeline.title': 'Our Journey',
    'story.timeline.1987': 'Ali Baba Kebapçısı opens in Karaköy in 1939. Fishermen and dockworkers become the first regulars, drawn by the smell of real coal fire.',
    'story.timeline.1987.tr': 'Ali Baba Kebapçısı opens in Karaköy in 1939. Fishermen and dockworkers become the first regulars, drawn by the smell of real coal fire.',
    'story.timeline.1993': 'Moved to the current address on Kılıç Ali Paşa Mescidi Sokak. Expanded seating and built a proper indoor ocakbaşı.',
    'story.timeline.1993.tr': 'Moved to the current address on Kılıç Ali Paşa Mescidi Sokak. Expanded seating and built a proper indoor ocakbaşı.',
    'story.timeline.2001': 'The kitchen deepens its Gaziantep repertoire — introducing katmer, refined lahmacun, and a broader spice selection.',
    'story.timeline.2001.tr': 'The kitchen deepens its Gaziantep repertoire — introducing katmer, refined lahmacun, and a broader spice selection.',
    'story.timeline.2010': 'Featured in international travel guides as one of Istanbul\'s best authentic grill experiences. International guests arrive.',
    'story.timeline.2010.tr': 'Featured in international travel guides as one of Istanbul\'s best authentic grill experiences. International guests arrive.',
    'story.timeline.2020': 'Community kitchen during the pandemic. Meals distributed to Karaköy residents. The fire stayed lit.',
    'story.timeline.2020.tr': 'Community kitchen during the pandemic. Meals distributed to Karaköy residents. The fire stayed lit.',
    'story.timeline.today': 'Welcoming guests from across the world. Over 85 years of fire, flavour, and Karaköy hospitality.',
    'story.timeline.today.tr': 'Welcoming guests from across the world. Over 85 years of fire, flavour, and Karaköy hospitality.',
    'story.cta.title': 'Come. Eat. Be Welcome.',
    'story.cta.body': 'Every table at Ali Baba is a seat at the fire. We\'d love to welcome you.',
    'story.cta.book': 'Reserve a Table',
    'story.cta.menu': 'Explore Our Menu',

    // ── Gallery page ──────────────────────────────────────────────────────
    'gallery.page.badge': 'Our World',
    'gallery.page.title': 'Through the Lens',
    'gallery.page.cat.all': 'All',
    'gallery.page.cat.grill': 'The Grill',
    'gallery.page.cat.meze': 'Our Mezes',
    'gallery.page.cat.atmosphere': 'The Atmosphere',

    // ── Contact page ──────────────────────────────────────────────────────
    'contact.status.open': 'Open now',
    'contact.phone.note': 'Calls answered 12:00 – 23:00 daily',
    'contact.social.badge': 'Follow Us',
    'contact.social.title': 'Find Us Online',

    // ── Reservations page ─────────────────────────────────────────────────
    'reservations.badge': 'Secure Your Seat',
    'reservations.title': 'Reserve a Table',
    'reservations.subtitle': 'Book your place at the fire. We\'ll confirm within 30 minutes by phone.',
    'reservations.sidebar.title': 'Visit Us',
    'reservations.perk1': 'Complimentary house bread and spreads on arrival',
    'reservations.perk1.tr': 'Complimentary house bread and spreads on arrival',
    'reservations.perk2': 'All kebaps cut and prepared fresh to order',
    'reservations.perk2.tr': 'All kebaps cut and prepared fresh to order',
    'reservations.perk3': 'Vegetarian and dietary options available — just ask',
    'reservations.perk3.tr': 'Vegetarian and dietary options available — just ask',
    'reservations.perk4': '5-minute walk from Karaköy ferry terminal',
    'reservations.perk4.tr': '5-minute walk from Karaköy ferry terminal',
    'reservations.form.title': 'Reservation Details',
    'reservations.form.name': 'Full Name',
    'reservations.form.phone': 'Phone Number',
    'reservations.form.date': 'Date',
    'reservations.form.time': 'Preferred Time',
    'reservations.form.time.placeholder': 'Select a time',
    'reservations.form.guests': 'Number of Guests',
    'reservations.form.guests.unit': 'guest(s)',
    'reservations.form.special': 'Special Requests',
    'reservations.form.special.placeholder': 'Allergies, celebrations, high chairs, window seat preference…',
    'reservations.form.submit': 'Confirm Reservation',
    'reservations.form.submitting': 'Sending…',
    'reservations.form.note': 'We will call you to confirm within 30 minutes during opening hours.',
    'reservations.error': 'Failed to send. Please call us directly at +90 212 250 60 61.',
    'reservations.success.title': 'Request Received!',
    'reservations.success.body': 'Thank you! We\'ll call you within 30 minutes to confirm your reservation. We look forward to welcoming you.',
    'reservations.success.close': 'Done',
    'reservations.walkin': 'Walk-ins are always welcome, subject to availability. For large groups (8+), please call us directly.',
    'reservations.privacy': 'Your details are only used to confirm your reservation.',
    'reservations.privacy.link': 'Contact us',
  },

  tr: {
    // ── Navigation ─────────────────────────────────────────────────────────
    'nav.home': 'Ana Sayfa',
    'nav.menu': 'Menü',
    'nav.story': 'Hikayemiz',
    'nav.gallery': 'Galeri',
    'nav.contact': 'İletişim',
    'nav.book': 'Rezervasyon Yap',

    // ── Hero ───────────────────────────────────────────────────────────────
    'hero.badge': 'K. 1939 · Karaköy, İstanbul',
    'hero.title': 'Ateş.\nGelenek.\nKaraköy.',
    'hero.subtitle': '1939\'dan beri ocakbaşımızın dumanı Karaköy\'ün kalbinde. Gaziantep\'in otantik kebapları, el yapımı lahmacunlar ve Türk misafirperverliğinin sıcaklığı — Boğaz\'ın hemen yanı başında.',
    'hero.cta.book': 'Rezervasyon Yap',
    'hero.cta.menu': 'Menüyü Gör',

    // ── About ──────────────────────────────────────────────────────────────
    'about.badge': 'Hikayemiz',
    'about.title': 'Ateşten Doğdu,\nİstanbul\'a Köklendi',
    'about.p1': 'Eskinin çağdaşla buluştuğu Karaköy\'ün kalbinde, Ali Baba Kebapçısı 1939\'dan beri ocakbaşını yaşatmaktadır. Mütevazı bir kömür ateşiyle başlayan yolculuk, balıkçıların, sanatçıların ve gezginlerin nesiller boyu buluştuğu bir kuruma dönüşmüştür.',
    'about.p2': 'Kebaplarımız Güneydoğu Anadolu\'dan temin edilen etlerle, sekiz on yıldır mükemmelleştirilen otantik Gaziantep tarifleriyle hazırlanmaktadır. Adana kebap, kuzu kebap, Antep lahmacun — burada ateş hiç sönmez.',
    'about.since': '1939\'dan Beri',
    'about.location': 'Karaköy, İstanbul',
    'about.stat1': '85+ Yıl',
    'about.stat1sub': 'Miras',
    'about.stat2': 'Karaköy',
    'about.stat2sub': 'İstanbul',

    // ── Gallery (home) ─────────────────────────────────────────────────────
    'gallery.badge': 'Görsel Şölen',
    'gallery.title': 'Alevin İçinden\nBir Bakış',

    // ── Videos ────────────────────────────────────────────────────────────
    'videos.badge': 'Deneyim',
    'videos.title': 'Ocakbaşını Hisset',

    // ── Map ───────────────────────────────────────────────────────────────
    'map.badge': 'Bizi Bulun',
    'map.title': 'Karaköy\'ün\nKalbinde',
    'map.address': 'Kılıç Ali Paşa Mescidi Sk. No:8, Karaköy, Beyoğlu, İstanbul',
    'map.hours': 'Pzt – Paz: 09:00 – 23:45',
    'map.phone': '+90 212 250 60 61',
    'map.directions': 'Yol Tarifi Al',
    'map.address.label': 'Adres',
    'map.hours.label': 'Çalışma Saatleri',
    'map.phone.label': 'Rezervasyon',

    // ── Reviews (home slider) ──────────────────────────────────────────────
    'reviews.badge': 'Misafir Sesleri',
    'reviews.title': 'Misafirlerimiz\nNe Diyor',

    // ── Google Reviews section ─────────────────────────────────────────────
    'google.reviews.badge': 'Google\'da Canlı',
    'google.reviews.title': 'Misafirlerimiz Ne Söylüyor',
    'google.reviews.powered': 'Google tarafından desteklenen yorumlar',

    // ── Footer ────────────────────────────────────────────────────────────
    'footer.tagline': '1939\'dan Beri Otantik Türk Izgara',
    'footer.hours': 'Her Gün Açık: 09:00 – 23:45',
    'footer.rights': '© 2025 Ali Baba Kebapçısı. Tüm hakları saklıdır.',
    'footer.links': 'Hızlı Bağlantılar',
    'footer.contact': 'İletişim',

    // ── Menu page ─────────────────────────────────────────────────────────
    'menu.title': 'Menümüz',
    'menu.subtitle': 'Ateş ve Gelenekle Hazırlandı',
    'menu.filter.all': 'Tümü',
    'menu.filter.meze': 'Mezeler',
    'menu.filter.grill': 'Izgara',
    'menu.filter.signature': 'Özel Yemekler',
    'menu.filter.dessert': 'Tatlılar',
    'menu.filter.drinks': 'İçecekler',
    'menu.badge.special': 'Şef\'in Önerisi',
    'menu.badge.spicy': 'Acılı',
    'menu.badge.vegetarian': 'Vejetaryen',
    'menu.badge.meat': 'Özel Et',
    'menu.empty': 'Bu kategoride ürün bulunmamaktadır.',

    // ── Story page ────────────────────────────────────────────────────────
    'story.badge': 'Miras ve Zanaat',
    'story.hero.title': 'Hikayemiz',
    'story.s1.badge': '1939\'dan Beri',
    'story.s1.title': 'İstanbul\'un Ocağı',
    'story.s1.p1': 'Ali Baba Kebapçısı, 1939 yılında Karaköy\'ün dar sokaklarında ilk kömür ateşini yaktı. O dönem Karaköy, rıhtım işçilerinin, balıkçıların ve tüccarların mahalesiydi. Hedef basitti: İstanbul\'a layık, ateşte pişirilmiş gerçek yemekler sunmak — Gaziantep\'in otantik lezzetlerini kalbine alarak.',
    'story.s1.p2': 'Önce balıkçılar geldi; kavrulan etin kokusunu tuz havasında hissederek. Sonra Galata Köprüsü esnafı. Sonra meraklılar. Bir yıl içinde gece yarısına kadar her masa doluydu. Ali Baba, şehirdeki yerini bulmuştu.',
    'story.s1.quote': 'Ateş hiç aceleye getirilmemelidir. Onun kendi bilgeliği var ve et ne zaman hazır olduğunu bilir.',
    'story.s1.quote.author': '— Ali Baba Kebapçısı, K. 1939',
    'story.s1.p3': 'Özgün ocakbaşı elle yapıldı; kömür ve baharatlar bugün hâlâ kullanılan Gaziantep tedarikçilerinden temin edildi. O kömür ateşi — aynı teknik, aynı sabır — sekiz on yılı aşkın süredir yanmaya devam ediyor.',
    'story.s2.badge': 'Karaköy ve Ötesi',
    'story.s2.title': 'Gelenek Boğaz\'la\nBuluşuyor',
    'story.s2.p1': 'Karaköy, Ali Baba\'nın etrafında değişti; ama restoran mahallinin çapası olarak kaldı. Galeriler, tasarım stüdyoları ve özel kahveciler semte taşınırken Ali Baba sessizce her zaman yaptığını yapmaya devam etti: eti ateşte kavurdu, lahmacunu elle açtı ve içeri giren herkese çay koydu.',
    'story.s2.p2': 'Menü, Gaziantep\'in zengin mutfak geleneğinden besleniyor — Adana kebap, Urfa kebap, Antep lahmacunu, katmer — ve İstanbul\'un sevilen klasikleriyle tamamlanıyor. Bugün "Türk Mutfağının En Lezzetli Hali" yalnızca bir slogan değil; her gün verilen bir sözdür.',
    'story.stat.menu': 'Menü Ürünü',
    'story.stat.countries': 'Ülkeden Misafir',
    'story.stat.years': 'Yıllık Miras',
    'story.stat.rating': 'Google Puanı',
    'story.timeline.badge': 'Dönüm Noktaları',
    'story.timeline.title': 'Yolculuğumuz',
    'story.timeline.1987': 'Ali Baba Kebapçısı 1939\'da Karaköy\'de açılır. Balıkçılar ve rıhtım işçileri, gerçek kömür ateşinin kokusuna kapılarak ilk müşteriler olur.',
    'story.timeline.1987.tr': 'Ali Baba Kebapçısı 1939\'da Karaköy\'de açılır. Balıkçılar ve rıhtım işçileri, gerçek kömür ateşinin kokusuna kapılarak ilk müşteriler olur.',
    'story.timeline.1993': 'Kılıç Ali Paşa Mescidi Sokak\'taki mevcut adrese taşınıldı. Oturma kapasitesi genişletildi ve gerçek bir kapalı ocakbaşı inşa edildi.',
    'story.timeline.1993.tr': 'Kılıç Ali Paşa Mescidi Sokak\'taki mevcut adrese taşınıldı. Oturma kapasitesi genişletildi ve gerçek bir kapalı ocakbaşı inşa edildi.',
    'story.timeline.2001': 'Mutfak, Gaziantep repertuarını derinleştirdi — katmer, rafine lahmacun ve daha geniş bir baharat seçkisi eklendi.',
    'story.timeline.2001.tr': 'Mutfak, Gaziantep repertuarını derinleştirdi — katmer, rafine lahmacun ve daha geniş bir baharat seçkisi eklendi.',
    'story.timeline.2010': 'Uluslararası seyahat rehberlerinde İstanbul\'un en otantik ızgara deneyimlerinden biri olarak yer almaya başladı.',
    'story.timeline.2010.tr': 'Uluslararası seyahat rehberlerinde İstanbul\'un en otantik ızgara deneyimlerinden biri olarak yer almaya başladı.',
    'story.timeline.2020': 'Pandemi sürecinde toplum mutfağına dönüştürüldü. Karaköy sakinlerine yemek dağıtıldı. Ateş söndürülmedi.',
    'story.timeline.2020.tr': 'Pandemi sürecinde toplum mutfağına dönüştürüldü. Karaköy sakinlerine yemek dağıtıldı. Ateş söndürülmedi.',
    'story.timeline.today': 'Dünyadan gelen misafirleri ağırlıyoruz. 85 yılı aşkın ateş, lezzet ve Karaköy misafirperverliği.',
    'story.timeline.today.tr': 'Dünyadan gelen misafirleri ağırlıyoruz. 85 yılı aşkın ateş, lezzet ve Karaköy misafirperverliği.',
    'story.cta.title': 'Gelin. Yiyin. Hoş Geldiniz.',
    'story.cta.body': 'Ali Baba\'daki her masa ateşin başında bir koltuktur. Sizi ağırlamaktan mutluluk duyarız.',
    'story.cta.book': 'Rezervasyon Yap',
    'story.cta.menu': 'Menüyü Keşfet',

    // ── Gallery page ──────────────────────────────────────────────────────
    'gallery.page.badge': 'Dünyamız',
    'gallery.page.title': 'Objektiften',
    'gallery.page.cat.all': 'Tümü',
    'gallery.page.cat.grill': 'Izgara',
    'gallery.page.cat.meze': 'Mezelerimiz',
    'gallery.page.cat.atmosphere': 'Atmosfer',

    // ── Contact page ──────────────────────────────────────────────────────
    'contact.status.open': 'Şu an açık',
    'contact.phone.note': 'Her gün 12:00 – 23:00 arası cevaplanır',
    'contact.social.badge': 'Bizi Takip Edin',
    'contact.social.title': 'Çevrimiçi Bizi Bulun',

    // ── Reservations page ─────────────────────────────────────────────────
    'reservations.badge': 'Yerinizi Ayırtın',
    'reservations.title': 'Rezervasyon Yap',
    'reservations.subtitle': 'Ateşin başındaki yerinizi ayırtın. 30 dakika içinde telefon ile onaylıyoruz.',
    'reservations.sidebar.title': 'Bizi Ziyaret Edin',
    'reservations.perk1': 'Karşılama için ev ekmeği ve mezeler ikram edilir',
    'reservations.perk1.tr': 'Karşılama için ev ekmeği ve mezeler ikram edilir',
    'reservations.perk2': 'Tüm kebaplar siparişe göre taze kesilip hazırlanır',
    'reservations.perk2.tr': 'Tüm kebaplar siparişe göre taze kesilip hazırlanır',
    'reservations.perk3': 'Vejetaryen ve diyet seçenekleri mevcuttur — sormaktan çekinmeyin',
    'reservations.perk3.tr': 'Vejetaryen ve diyet seçenekleri mevcuttur — sormaktan çekinmeyin',
    'reservations.perk4': 'Karaköy iskele terminaline 5 dakika yürüyüş mesafesinde',
    'reservations.perk4.tr': 'Karaköy iskele terminaline 5 dakika yürüyüş mesafesinde',
    'reservations.form.title': 'Rezervasyon Bilgileri',
    'reservations.form.name': 'Ad Soyad',
    'reservations.form.phone': 'Telefon Numarası',
    'reservations.form.date': 'Tarih',
    'reservations.form.time': 'Tercih Edilen Saat',
    'reservations.form.time.placeholder': 'Saat seçin',
    'reservations.form.guests': 'Kişi Sayısı',
    'reservations.form.guests.unit': 'kişi',
    'reservations.form.special': 'Özel İstekler',
    'reservations.form.special.placeholder': 'Alerji, kutlama, mama sandalyesi, pencere kenarı tercihi…',
    'reservations.form.submit': 'Rezervasyonu Onayla',
    'reservations.form.submitting': 'Gönderiliyor…',
    'reservations.form.note': 'Çalışma saatlerimiz içinde 30 dakika içinde onay için arayacağız.',
    'reservations.error': 'Gönderilemedi. Lütfen bizi doğrudan arayın: +90 212 250 60 61.',
    'reservations.success.title': 'Talep Alındı!',
    'reservations.success.body': 'Teşekkürler! Rezervasyonunuzu onaylamak için 30 dakika içinde arayacağız. Sizi ağırlamaktan mutluluk duyacağız.',
    'reservations.success.close': 'Tamam',
    'reservations.walkin': 'Rezervasyonsuz konuklar kapasiteye göre kabul edilir. 8 ve üzeri kişi için lütfen bizi arayın.',
    'reservations.privacy': 'Bilgileriniz yalnızca rezervasyonunuzu onaylamak için kullanılır.',
    'reservations.privacy.link': 'Bize ulaşın',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('tr')

  const toggleLanguage = () => setLanguage(prev => (prev === 'en' ? 'tr' : 'en'))

  const t = (key: string): string => translations[language][key] ?? key

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}

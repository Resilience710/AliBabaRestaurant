export interface Review {
  id: number
  name: string
  date: string
  rating: number
  textEn: string
  textTr: string
  avatarInitials: string
  source: string
}

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Sarah M.',
    date: 'February 2025',
    rating: 5,
    textEn: 'Hands down the best Adana kebap I\'ve had in Istanbul. The meat is perfectly cooked and juicy, the salad is fresh, and the staff are incredibly kind and attentive — they speak excellent English too. A true gem in Karaköy.',
    textTr: 'İstanbul\'da yediğim en iyi Adana kebap. Et mükemmel pişirilmiş ve sulu, salata taze, personel inanılmaz nazik ve ilgili — üstelik çok iyi İngilizce konuşuyorlar. Karaköy\'ün gerçek bir cevheri.',
    avatarInitials: 'SM',
    source: 'TripAdvisor',
  },
  {
    id: 2,
    name: 'James T.',
    date: 'January 2025',
    rating: 5,
    textEn: 'We stumbled upon Ali Baba while exploring Karaköy and it became the undisputed highlight of our entire Istanbul trip. The atmosphere is warm, authentic, and everything you hope a Turkish grill will be. The kuzu kebap was exceptional.',
    textTr: 'Karaköy\'ü gezerken Ali Baba\'ya rastladık ve tüm İstanbul gezimizin tartışmasız en güzel anı oldu. Atmosfer sıcak, otantik ve bir Türk ızgarasından umduğunuzun tam kendisi. Kuzu kebap olağanüstüydü.',
    avatarInitials: 'JT',
    source: 'TripAdvisor',
  },
  {
    id: 3,
    name: 'Selin K.',
    date: 'December 2024',
    rating: 5,
    textEn: 'As a born-and-raised Istanbulite, I am very picky about kebap houses. Ali Baba has consistently delivered quality for decades. The Antep lahmacun is outstanding — thin, crispy, and loaded with flavour. No shortcuts here, ever.',
    textTr: 'İstanbul\'da doğup büyümüş biri olarak kebapçılar konusunda çok seçiciyim. Ali Baba on yıllardır tutarlı kalite sunuyor. Antep lahmacunu olağanüstü — ince, çıtır ve lezzetle dolu. Burada hiçbir zaman kısayol yok.',
    avatarInitials: 'SK',
    source: 'Google Reviews',
  },
  {
    id: 4,
    name: 'Marco B.',
    date: 'November 2024',
    rating: 5,
    textEn: 'Excellent food, really good staff, and a fantastic atmosphere on a calm side street in Karaköy. The Adana kebap and the spoon salad were incredible. Generous portions and very reasonable prices. I will be back on my next visit to Istanbul.',
    textTr: 'Mükemmel yemek, gerçekten iyi personel ve Karaköy\'ün sakin bir yan sokağında harika bir atmosfer. Adana kebap ve kaşıklı salata inanılmaz lezzetliydi. Cömert porsiyonlar ve çok makul fiyatlar. İstanbul\'a bir sonraki ziyaretimde kesinlikle döneceğim.',
    avatarInitials: 'MB',
    source: 'TripAdvisor',
  },
  {
    id: 5,
    name: 'Ayşe Y.',
    date: 'October 2024',
    rating: 5,
    textEn: 'Since 1939 and still going strong. The quality and authenticity of the food is exceptional — you can taste the decades of tradition in every bite. The katmer dessert is a must. My family has been coming here for years and nothing has changed, which is exactly the point.',
    textTr: '1939\'dan beri ve hâlâ güçlü. Yemeğin kalitesi ve özgünlüğü olağanüstü — her lokmada on yılların geleneğini tadabiliyorsunuz. Katmer tatlısı mutlaka denenmelidir. Ailem yıllardır buraya geliyor ve hiçbir şey değişmedi; bu da tam olarak mesele.',
    avatarInitials: 'AY',
    source: 'Google Reviews',
  },
]

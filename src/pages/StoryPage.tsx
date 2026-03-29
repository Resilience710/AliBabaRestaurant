import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'

const TIMELINE = [
  { year: '1939', keyEn: 'story.timeline.1987', keyTr: 'story.timeline.1987.tr' },
  { year: '1993', keyEn: 'story.timeline.1993', keyTr: 'story.timeline.1993.tr' },
  { year: '2001', keyEn: 'story.timeline.2001', keyTr: 'story.timeline.2001.tr' },
  { year: '2010', keyEn: 'story.timeline.2010', keyTr: 'story.timeline.2010.tr' },
  { year: '2020', keyEn: 'story.timeline.2020', keyTr: 'story.timeline.2020.tr' },
  { year: 'Today', keyEn: 'story.timeline.today', keyTr: 'story.timeline.today.tr' },
]

function SectionDivider() {
  return (
    <div className="flex items-center gap-4 my-16">
      <div className="flex-1 h-px bg-cream/10" />
      <span className="text-terracotta/50 text-lg">✦</span>
      <div className="flex-1 h-px bg-cream/10" />
    </div>
  )
}

export default function StoryPage() {
  const { language, t } = useLanguage()

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Hero ── */}
        <div className="relative py-28 sm:py-36 text-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=1920&q=85)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
          <div className="relative z-10 px-4">
            <span className="section-subtitle">{t('story.badge')}</span>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-cream text-shadow-lg leading-tight">
              {t('story.hero.title')}
            </h1>
          </div>
        </div>

        {/* ── Section 1: The Hearth of Istanbul ── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

            {/* Text */}
            <div>
              <span className="section-subtitle">{t('story.s1.badge')}</span>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream leading-tight mb-8">
                {t('story.s1.title')}
              </h2>
              <div className="space-y-5">
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p1')}</p>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p2')}</p>
                <blockquote className="border-l-2 border-terracotta pl-6 my-8">
                  <p className="font-serif italic text-xl text-cream/80 leading-relaxed">
                    {t('story.s1.quote')}
                  </p>
                  <cite className="text-cream/35 text-xs tracking-[0.2em] uppercase mt-3 block not-italic">
                    {t('story.s1.quote.author')}
                  </cite>
                </blockquote>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s1.p3')}</p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-32 h-32 border border-terracotta/20 pointer-events-none" />
              <div className="overflow-hidden aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1580554430120-94cfb31ba99f?auto=format&fit=crop&w=900&q=80"
                  alt="Ocakbaşında pişen şiş kebap"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-terracotta px-6 py-4">
                <div className="font-serif text-2xl text-cream font-bold">1939</div>
                <div className="text-cream/70 text-[10px] tracking-[0.3em] uppercase">Kuruluş</div>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── Timeline ── */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grill-texture">
          <div className="text-center mb-14">
            <span className="section-subtitle">{t('story.timeline.badge')}</span>
            <h2 className="font-serif text-4xl text-cream">{t('story.timeline.title')}</h2>
            <div className="section-divider" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-terracotta/20" />

            <div className="space-y-10">
              {TIMELINE.map((item, idx) => {
                const isLeft = idx % 2 === 0
                const text = language === 'en' ? t(item.keyEn) : t(item.keyTr)
                return (
                  <div
                    key={item.year}
                    className={`relative flex items-start gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Content */}
                    <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
                      <div className="text-terracotta font-serif text-2xl font-bold mb-1">{item.year}</div>
                      <p className="text-cream/60 text-sm leading-relaxed font-light">{text}</p>
                    </div>

                    {/* Dot */}
                    <div className="relative z-10 flex-shrink-0 w-4 h-4 rounded-full bg-terracotta border-2 border-charcoal mt-1" />

                    {/* Spacer */}
                    <div className="flex-1" />
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* ── Section 2: Tradition Meets the Bosphorus ── */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

            {/* Image */}
            <div className="relative">
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-terracotta/15 pointer-events-none" />
              <div className="overflow-hidden aspect-video lg:aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80"
                  alt="İstanbul manzarası — Karaköy ve Boğaz"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Text */}
            <div>
              <span className="section-subtitle">{t('story.s2.badge')}</span>
              <h2 className="font-serif text-4xl sm:text-5xl text-cream leading-tight mb-8">
                {t('story.s2.title')}
              </h2>
              <div className="space-y-5">
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s2.p1')}</p>
                <p className="text-cream/65 leading-relaxed font-light">{t('story.s2.p2')}</p>
              </div>

              {/* Values grid */}
              <div className="grid grid-cols-2 gap-4 mt-10">
                {[
                  { num: '19', label: t('story.stat.menu') },
                  { num: '80+', label: t('story.stat.countries') },
                  { num: '85+', label: t('story.stat.years') },
                  { num: '5★', label: t('story.stat.rating') },
                ].map(s => (
                  <div key={s.label} className="border border-cream/10 p-4 text-center">
                    <div className="font-serif text-3xl text-terracotta font-bold">{s.num}</div>
                    <div className="text-cream/40 text-[10px] tracking-[0.2em] uppercase mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="bg-terracotta py-16 mt-8">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h3 className="font-serif text-3xl sm:text-4xl text-cream mb-3">{t('story.cta.title')}</h3>
            <p className="text-cream/70 mb-8 font-light">{t('story.cta.body')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/reservations" className="btn-outline border-cream text-cream hover:bg-cream min-w-[180px] text-center" style={{ color: 'inherit' }}>
                {t('story.cta.book')}
              </Link>
              <Link to="/menu" className="bg-cream text-charcoal font-medium px-8 py-3 uppercase tracking-widest text-xs hover:bg-cream-dark transition-colors min-w-[180px] text-center">
                {t('story.cta.menu')}
              </Link>
            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  )
}

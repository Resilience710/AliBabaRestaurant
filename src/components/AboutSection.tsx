import { useLanguage } from '../contexts/LanguageContext'

export default function AboutSection() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 lg:py-32 bg-charcoal grill-texture">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">

          {/* ── Image ── */}
          <div className="relative order-2 lg:order-1">
            {/* Decorative frame */}
            <div className="absolute -top-5 -left-5 w-40 h-40 border border-terracotta/20 pointer-events-none z-0" />
            <div className="absolute -bottom-5 -right-5 w-40 h-40 border border-terracotta/10 pointer-events-none z-0" />

            <div className="relative overflow-hidden aspect-[3/4] z-10">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="Ali Baba Kebapçısı içi — sıcak ocakbaşı atmosferi"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 z-20 bg-terracotta px-7 py-5 shadow-xl">
              <div className="font-serif text-3xl text-cream font-bold leading-none">85+</div>
              <div className="text-cream/80 text-[10px] tracking-[0.3em] uppercase mt-1">Years of Fire</div>
            </div>
          </div>

          {/* ── Text ── */}
          <div className="order-1 lg:order-2">
            <span className="section-subtitle">{t('about.badge')}</span>
            <h2
              className="section-title mb-0"
              style={{ whiteSpace: 'pre-line' }}
            >
              {t('about.title')}
            </h2>
            <div className="section-divider !mx-0 !mt-6" />

            <p className="text-cream/65 leading-relaxed text-base mb-5 font-light">
              {t('about.p1')}
            </p>
            <p className="text-cream/65 leading-relaxed text-base mb-10 font-light">
              {t('about.p2')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="border-l-2 border-terracotta pl-5">
                <div className="font-serif text-xl text-cream">{t('about.stat1')}</div>
                <div className="text-cream/40 text-[10px] tracking-[0.3em] uppercase mt-1">{t('about.stat1sub')}</div>
              </div>
              <div className="border-l-2 border-terracotta pl-5">
                <div className="font-serif text-xl text-cream">{t('about.stat2')}</div>
                <div className="text-cream/40 text-[10px] tracking-[0.3em] uppercase mt-1">{t('about.stat2sub')}</div>
              </div>
            </div>

            <a href="#book" className="btn-primary inline-block">
              {t('nav.book')}
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

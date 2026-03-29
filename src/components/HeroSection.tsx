import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">

      {/* ── Background Image (video placeholder) ── */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544025162-d76538e92b66?auto=format&fit=crop&w=1920&q=85"
          alt="Ali Baba Kebapçısı ocakbaşı ızgara"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layer atmospheric overlay */}
        <div className="absolute inset-0 bg-charcoal/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/30 via-transparent to-charcoal/30" />
      </div>

      {/* ── Video embed option (uncomment when you have a real video ID) ── */}
      {/*
      <div className="absolute inset-0 z-0 pointer-events-none">
        <iframe
          className="absolute w-[150%] h-[150%] -top-1/4 -left-1/4"
          src="https://www.youtube.com/embed/YOUR_VIDEO_ID?autoplay=1&mute=1&loop=1&playlist=YOUR_VIDEO_ID&controls=0&rel=0&modestbranding=1"
          title="Ocakbaşı background video"
          allow="autoplay"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-transparent to-charcoal" />
      </div>
      */}

      {/* ── Content ── */}
      <div className="relative z-10 text-center px-5 sm:px-8 max-w-5xl mx-auto">

        {/* Badge */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in">
          <div className="h-px w-10 bg-terracotta/70" />
          <span className="text-terracotta text-[11px] tracking-[0.45em] uppercase font-medium">
            {t('hero.badge')}
          </span>
          <div className="h-px w-10 bg-terracotta/70" />
        </div>

        {/* Title */}
        <h1
          className="font-serif font-bold text-cream text-shadow-lg leading-[1.05] mb-7 animate-slide-up"
          style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', whiteSpace: 'pre-line' }}
        >
          {t('hero.title')}
        </h1>

        {/* Subtitle */}
        <p className="text-cream/75 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10 font-light animate-fade-in">
          {t('hero.subtitle')}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <a href="#book" className="btn-primary w-full sm:w-auto min-w-[180px]">
            {t('hero.cta.book')}
          </a>
          <Link to="/menu" className="btn-outline w-full sm:w-auto min-w-[180px]">
            {t('hero.cta.menu')}
          </Link>
        </div>
      </div>

      {/* ── Scroll cue ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-60">
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-terracotta" />
        <span className="text-terracotta text-[9px] tracking-[0.4em] uppercase">Scroll</span>
      </div>
    </section>
  )
}

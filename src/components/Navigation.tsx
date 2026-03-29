import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const NAV_LINKS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.menu', href: '/menu' },
  { key: 'nav.story', href: '/story' },
  { key: 'nav.gallery', href: '/gallery' },
  { key: 'nav.contact', href: '/contact' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsMobileOpen(false)
  }, [location])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileOpen
          ? 'bg-charcoal/96 backdrop-blur-md shadow-2xl shadow-black/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <span className="text-2xl leading-none">🔥</span>
            <div className="leading-none">
              <div className="font-serif text-lg text-cream tracking-wide">Ali Baba</div>
              <div className="text-terracotta text-[10px] tracking-[0.3em] uppercase">Kebapçısı</div>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map(link => {
              const isActive = location.pathname === link.href
              return (
                <Link
                  key={link.key}
                  to={link.href}
                  className={`text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-terracotta' : 'text-cream/60 hover:text-cream'
                  }`}
                >
                  {t(link.key)}
                </Link>
              )
            })}
          </div>

          {/* ── Actions ── */}
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="text-[11px] font-medium tracking-[0.2em] text-cream/60 hover:text-terracotta border border-cream/20 hover:border-terracotta/60 px-3 py-1.5 transition-all duration-200"
              aria-label={`Switch to ${language === 'en' ? 'Turkish' : 'English'}`}
            >
              {language === 'en' ? 'TR' : 'EN'}
            </button>

            {/* Reserve CTA */}
            <Link to="/reservations" className="hidden sm:block btn-primary text-[11px]">
              {t('nav.book')}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden flex flex-col gap-[5px] p-1"
              aria-label="Toggle navigation"
            >
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${
                  isMobileOpen ? 'rotate-45 translate-y-[6px]' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 ${
                  isMobileOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block w-6 h-px bg-cream transition-all duration-300 origin-center ${
                  isMobileOpen ? '-rotate-45 -translate-y-[6px]' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isMobileOpen ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="border-t border-cream/10 py-6 space-y-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.key}
                to={link.href}
                className={`block py-3 px-2 text-[11px] tracking-[0.25em] uppercase font-medium transition-colors ${
                  location.pathname === link.href ? 'text-terracotta' : 'text-cream/70 hover:text-cream'
                }`}
              >
                {t(link.key)}
              </Link>
            ))}
            <div className="pt-4">
              <Link to="/reservations" className="btn-primary block text-center text-[11px]">
                {t('nav.book')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

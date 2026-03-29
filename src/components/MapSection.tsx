import { useLanguage } from '../contexts/LanguageContext'

const MAPS_EMBED =
  'https://maps.google.com/maps?q=Kılıç+Ali+Paşa+Mescidi+Sk.+No:8,+Beyoğlu,+İstanbul&output=embed&hl=en'

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Kılıç+Ali+Paşa+Mescidi+Sk.+No:8,+Beyoğlu,+Istanbul,+Turkey'

interface InfoRowProps {
  label: string
  children: React.ReactNode
}
function InfoRow({ label, children }: InfoRowProps) {
  return (
    <div className="border-b border-cream/10 pb-6">
      <div className="text-terracotta text-[10px] tracking-[0.35em] uppercase font-medium mb-2">{label}</div>
      {children}
    </div>
  )
}

export default function MapSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="py-24 lg:py-32 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-subtitle">{t('map.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>{t('map.title')}</h2>
          <div className="section-divider" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">

          {/* ── Map ── */}
          <div className="lg:col-span-2">
            <div className="relative w-full overflow-hidden border border-cream/10" style={{ aspectRatio: '16/9' }}>
              <iframe
                src={MAPS_EMBED}
                className="absolute inset-0 w-full h-full"
                style={{ filter: 'invert(92%) hue-rotate(175deg) saturate(0.8) brightness(0.88)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ali Baba Kebapçısı location in Karaköy, Istanbul"
                allowFullScreen
              />
            </div>
          </div>

          {/* ── Info Panel ── */}
          <div className="flex flex-col gap-6">
            <InfoRow label={t('map.address.label')}>
              <address className="text-cream/70 text-sm leading-relaxed not-italic font-light">
                {t('map.address')}
              </address>
            </InfoRow>

            <InfoRow label={t('map.hours.label')}>
              <p className="text-cream/70 text-sm font-light">{t('map.hours')}</p>
            </InfoRow>

            <InfoRow label={t('map.phone.label')}>
              <a
                href={`tel:${t('map.phone')}`}
                className="text-cream/70 hover:text-terracotta text-sm font-light transition-colors duration-200"
              >
                {t('map.phone')}
              </a>
            </InfoRow>

            <div className="mt-auto pt-2">
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary block text-center w-full text-[11px]"
              >
                {t('map.directions')}
                <svg className="inline-block w-3 h-3 ml-2 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

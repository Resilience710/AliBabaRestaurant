import { useState, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

interface GalleryImage {
  id: number
  src: string
  alt: string
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=900&q=80',
    alt: 'Ocakbaşında sizzling Adana kebap — kömür ateşinde şişler',
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=900&q=80',
    alt: 'Antep baklavası — fıstıklı ve tereyağlı',
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
    alt: 'Ali Baba Kebapçısı restoran iç mekânı — sıcak ahşap masalar',
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1544025162-d76538e92b66?auto=format&fit=crop&w=900&q=80',
    alt: 'Ocakbaşı karışık tabak — taze ızgaradan',
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=80',
    alt: 'Lale bardaklarında Türk çayı',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80',
    alt: 'Kuzu pirzola — ocakbaşı ızgarasından',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=80',
    alt: 'Sucuklu humus meze',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=900&q=80',
    alt: 'Künefe ve tatlı seçkisi',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1533130061792-64b345e4a6ad?auto=format&fit=crop&w=900&q=80',
    alt: 'İstanbul manzarası — Ali Baba\'nın evi Karaköy',
  },
]

export default function PhotoGallery() {
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null)
  const { t } = useLanguage()

  const closeLightbox = useCallback(() => setLightbox(null), [])

  const navigate = useCallback((dir: 1 | -1) => {
    setLightbox(prev => {
      if (!prev) return null
      const idx = GALLERY_IMAGES.findIndex(img => img.id === prev.id)
      const next = (idx + dir + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
      return GALLERY_IMAGES[next]
    })
  }, [])

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="section-subtitle">{t('gallery.badge')}</span>
          <h2 className="section-title" style={{ whiteSpace: 'pre-line' }}>{t('gallery.title')}</h2>
          <div className="section-divider" />
        </div>

        {/* 3×3 Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
          {GALLERY_IMAGES.map(image => (
            <button
              key={image.id}
              className="relative overflow-hidden aspect-square group cursor-pointer block w-full"
              onClick={() => setLightbox(image)}
              aria-label={`View: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/45 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 transform">
                  <div className="w-10 h-10 border border-cream/80 flex items-center justify-center">
                    <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/97 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev */}
          <button
            className="absolute left-4 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={e => { e.stopPropagation(); navigate(-1) }}
            aria-label="Previous image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image */}
          <img
            src={lightbox.src.replace('w=900', 'w=1400')}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain shadow-2xl"
            onClick={e => e.stopPropagation()}
          />

          {/* Next */}
          <button
            className="absolute right-4 text-cream/50 hover:text-cream transition-colors p-2"
            onClick={e => { e.stopPropagation(); navigate(1) }}
            aria-label="Next image"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Caption */}
          <p className="absolute bottom-5 text-cream/40 text-xs text-center tracking-wide px-4">
            {lightbox.alt}
          </p>
        </div>
      )}
    </section>
  )
}

import { useState, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import PageTransition from '../components/PageTransition'

type GalleryCategory = 'all' | 'grill' | 'meze' | 'atmosphere'

interface GalleryItem {
  id: number
  src: string
  alt: string
  category: Exclude<GalleryCategory, 'all'>
  aspect: 'portrait' | 'landscape' | 'square'
}

const ALL_IMAGES: GalleryItem[] = [
  // ── Grill ──────────────────────────────────────────────────────────────────
  { id: 1, src: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?auto=format&fit=crop&w=900&q=80', alt: 'Adana kebap — geniş şişlerde kömür ateşinde', category: 'grill', aspect: 'landscape' },
  { id: 2, src: 'https://images.unsplash.com/photo-1544025162-d76538e92b66?auto=format&fit=crop&w=900&q=80', alt: 'Ocakbaşı karışık tabak — taze ızgaradan', category: 'grill', aspect: 'landscape' },
  { id: 3, src: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=800&q=80', alt: 'Kuzu pirzola — kalın kesilmiş ızgara', category: 'grill', aspect: 'square' },
  { id: 4, src: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80', alt: 'Kuzu kebap — geleneksel baharatlarla', category: 'grill', aspect: 'portrait' },
  { id: 5, src: 'https://images.unsplash.com/photo-1580554430120-94cfb31ba99f?auto=format&fit=crop&w=800&q=80', alt: 'Tavuk şiş — yoğurt ve sumakla marine edilmiş', category: 'grill', aspect: 'square' },
  { id: 6, src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', alt: 'Kömür ateşinde sizzling ocakbaşı', category: 'grill', aspect: 'landscape' },

  // ── Meze & Yemekler ────────────────────────────────────────────────────────
  { id: 7, src: 'https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&w=800&q=80', alt: 'Haydari — sarımsaklı ve dereotlu süzme yoğurt', category: 'meze', aspect: 'square' },
  { id: 8, src: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=80', alt: 'Acılı ezme — ateşli domates ve biber salatası', category: 'meze', aspect: 'landscape' },
  { id: 9, src: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=800&q=80', alt: 'Sucuklu humus — sumaklı zeytinyağıyla', category: 'meze', aspect: 'square' },
  { id: 10, src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80', alt: 'Taze kaşıklı salata ve meze seçkisi', category: 'meze', aspect: 'portrait' },
  { id: 11, src: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=800&q=80', alt: 'Antep baklavası — kırk kat yufka ve Gaziantep fıstığı', category: 'meze', aspect: 'landscape' },
  { id: 12, src: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=80', alt: 'Künefe — kaymakla sıcak servis', category: 'meze', aspect: 'square' },

  // ── Atmosfer ──────────────────────────────────────────────────────────────
  { id: 13, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80', alt: 'Ali Baba Kebapçısı — sıcak ışıklar ve ahşap masalar', category: 'atmosphere', aspect: 'landscape' },
  { id: 14, src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', alt: 'Karaköy restoran atmosferi — geç saatlerde', category: 'atmosphere', aspect: 'landscape' },
  { id: 15, src: 'https://images.unsplash.com/photo-1533130061792-64b345e4a6ad?auto=format&fit=crop&w=800&q=80', alt: 'İstanbul silüeti — Boğaz\'ın altın saati', category: 'atmosphere', aspect: 'portrait' },
  { id: 16, src: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80', alt: 'Lale bardaklarında Türk çayı', category: 'atmosphere', aspect: 'square' },
  { id: 17, src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80', alt: 'Restoran iç mekânı — sıcak davet edici atmosfer', category: 'atmosphere', aspect: 'square' },
  { id: 18, src: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=900&q=80', alt: 'İstanbul — Karaköy\'ün arka planında şehir manzarası', category: 'atmosphere', aspect: 'landscape' },
]

const CATEGORY_KEYS: { value: GalleryCategory; labelKey: string }[] = [
  { value: 'all', labelKey: 'gallery.page.cat.all' },
  { value: 'grill', labelKey: 'gallery.page.cat.grill' },
  { value: 'meze', labelKey: 'gallery.page.cat.meze' },
  { value: 'atmosphere', labelKey: 'gallery.page.cat.atmosphere' },
]

// Lightbox
function Lightbox({
  images,
  startId,
  onClose,
}: {
  images: GalleryItem[]
  startId: number
  onClose: () => void
}) {
  const [idx, setIdx] = useState(images.findIndex(img => img.id === startId))
  const nav = useCallback((dir: 1 | -1) => {
    setIdx(prev => (prev + dir + images.length) % images.length)
  }, [images])

  const current = images[idx]

  return (
    <div
      className="fixed inset-0 z-50 bg-charcoal/97 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-5 right-5 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={onClose}
        aria-label="Close"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={e => { e.stopPropagation(); nav(-1) }}
        aria-label="Previous"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Image */}
      <img
        src={current.src.replace('w=800', 'w=1400').replace('w=900', 'w=1400')}
        alt={current.alt}
        className="max-w-full max-h-[85vh] object-contain shadow-2xl"
        onClick={e => e.stopPropagation()}
      />

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/50 hover:text-cream p-2 transition-colors z-10"
        onClick={e => { e.stopPropagation(); nav(1) }}
        aria-label="Next"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Caption + counter */}
      <div className="absolute bottom-5 left-0 right-0 text-center px-12">
        <p className="text-cream/40 text-xs tracking-wide">{current.alt}</p>
        <p className="text-cream/20 text-[10px] mt-1">{idx + 1} / {images.length}</p>
      </div>
    </div>
  )
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all')
  const [lightboxId, setLightboxId] = useState<number | null>(null)
  const { t } = useLanguage()

  const filtered = activeCategory === 'all'
    ? ALL_IMAGES
    : ALL_IMAGES.filter(img => img.category === activeCategory)

  return (
    <PageTransition>
      <div className="min-h-screen bg-charcoal pt-20">

        {/* ── Hero ── */}
        <div className="relative py-24 text-center overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1920&q=80)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-charcoal" />
          <div className="relative z-10 px-4">
            <span className="section-subtitle">{t('gallery.page.badge')}</span>
            <h1 className="font-serif text-5xl sm:text-6xl text-cream text-shadow-lg">{t('gallery.page.title')}</h1>
          </div>
        </div>

        {/* ── Sticky Filter ── */}
        <div className="sticky top-20 z-40 bg-charcoal/97 backdrop-blur-sm border-b border-cream/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto scrollbar-hide">
            <div className="flex whitespace-nowrap">
              {CATEGORY_KEYS.map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`px-5 sm:px-7 py-4 text-[11px] tracking-[0.25em] uppercase font-medium border-b-2 transition-all duration-200 ${
                    activeCategory === cat.value
                      ? 'text-terracotta border-terracotta'
                      : 'text-cream/40 border-transparent hover:text-cream/70'
                  }`}
                >
                  {t(cat.labelKey)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Masonry Grid (CSS columns) ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
          <div
            className="gap-3"
            style={{ columns: 'var(--gallery-cols, 2)', columnGap: '12px' }}
          >
            <style>{`
              @media (min-width: 640px) { :root { --gallery-cols: 3; } }
              @media (min-width: 1024px) { :root { --gallery-cols: 4; } }
            `}</style>
            {filtered.map(img => (
              <div
                key={img.id}
                className="break-inside-avoid mb-3 overflow-hidden cursor-pointer group relative"
                onClick={() => setLightboxId(img.id)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover block transition-transform duration-500 group-hover:scale-[1.04]"
                  style={{
                    aspectRatio:
                      img.aspect === 'portrait' ? '3/4' :
                      img.aspect === 'landscape' ? '4/3' : '1/1',
                  }}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-90 group-hover:scale-100">
                    <div className="w-10 h-10 border border-cream/70 flex items-center justify-center">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-cream/20 font-serif text-2xl py-20">No images found.</p>
          )}
        </div>

        {/* Lightbox */}
        {lightboxId !== null && (
          <Lightbox
            images={filtered}
            startId={lightboxId}
            onClose={() => setLightboxId(null)}
          />
        )}
      </div>
    </PageTransition>
  )
}

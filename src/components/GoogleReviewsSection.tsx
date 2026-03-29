import { useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { useGoogleReviews, type GoogleReview } from '../hooks/useGoogleReviews'
import { googleConfig } from '../config/env'

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-cream/15'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function Avatar({ name, photoUrl }: { name: string; photoUrl: string }) {
  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={name}
        className="w-11 h-11 rounded-full object-cover border-2 border-terracotta/30"
      />
    )
  }
  const initials = name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  return (
    <div className="w-11 h-11 rounded-full bg-terracotta flex items-center justify-center flex-shrink-0">
      <span className="text-cream text-sm font-semibold font-serif">{initials}</span>
    </div>
  )
}

function ReviewCard({ review }: { review: GoogleReview }) {
  // Truncate long reviews
  const snippet = review.text.length > 160 ? review.text.slice(0, 160).trimEnd() + '…' : review.text

  return (
    <article className="flex-shrink-0 w-80 sm:w-96 bg-charcoal-800 border border-cream/10 p-6 flex flex-col gap-4 hover:border-terracotta/30 transition-colors duration-300">
      {/* Stars */}
      <Stars rating={review.rating} />

      {/* Quote */}
      <blockquote className="text-cream/70 text-sm leading-relaxed font-light flex-1">
        "{snippet}"
      </blockquote>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-2 border-t border-cream/8">
        <Avatar name={review.authorName} photoUrl={review.photoUrl} />
        <div>
          <p className="text-cream text-sm font-medium">{review.authorName}</p>
          <p className="text-cream/35 text-xs mt-0.5">{review.relativeTime}</p>
        </div>
        {/* Google logo */}
        <div className="ml-auto flex-shrink-0">
          <svg className="w-5 h-5 opacity-30" viewBox="0 0 24 24" fill="none">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        </div>
      </div>
    </article>
  )
}

function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-80 sm:w-96 bg-charcoal-800 border border-cream/10 p-6 flex flex-col gap-4">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-4 h-4 bg-cream/10 rounded animate-pulse" />
        ))}
      </div>
      <div className="space-y-2 flex-1">
        <div className="h-3 bg-cream/8 animate-pulse rounded" />
        <div className="h-3 bg-cream/8 animate-pulse rounded w-5/6" />
        <div className="h-3 bg-cream/8 animate-pulse rounded w-4/6" />
      </div>
      <div className="flex items-center gap-3 pt-2 border-t border-cream/8">
        <div className="w-11 h-11 rounded-full bg-cream/10 animate-pulse" />
        <div className="space-y-1.5">
          <div className="h-3 w-24 bg-cream/10 animate-pulse rounded" />
          <div className="h-2.5 w-16 bg-cream/8 animate-pulse rounded" />
        </div>
      </div>
    </div>
  )
}

export default function GoogleReviewsSection() {
  const { t } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)
  const { reviews, status } = useGoogleReviews(googleConfig.mapsApiKey, googleConfig.placeId)

  const scroll = (dir: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: dir * 400, behavior: 'smooth' })
  }

  return (
    <section className="py-24 bg-charcoal-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <span className="section-subtitle">{t('google.reviews.badge')}</span>
            <h2 className="section-title !mb-0">{t('google.reviews.title')}</h2>
          </div>
          {/* Scroll buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              className="w-10 h-10 border border-cream/20 hover:border-terracotta text-cream/40 hover:text-terracotta flex items-center justify-center transition-all duration-200"
              aria-label="Scroll reviews left"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scroll(1)}
              className="w-10 h-10 border border-cream/20 hover:border-terracotta text-cream/40 hover:text-terracotta flex items-center justify-center transition-all duration-200"
              aria-label="Scroll reviews right"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory"
        >
          {status === 'loading'
            ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            : reviews.map(r => (
                <div key={r.id} className="snap-start">
                  <ReviewCard review={r} />
                </div>
              ))}
        </div>

        {/* Google attribution */}
        <p className="mt-6 text-cream/20 text-[10px] tracking-wide text-right">
          {t('google.reviews.powered')}
        </p>
      </div>
    </section>
  )
}

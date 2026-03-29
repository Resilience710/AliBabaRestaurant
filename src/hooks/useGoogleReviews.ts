import { useState, useEffect } from 'react'
import { reviews as mockReviews } from '../data/reviewsData'

export interface GoogleReview {
  id: string
  authorName: string
  rating: number
  text: string
  photoUrl: string
  relativeTime: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

// Module-level singleton to avoid loading the Maps script more than once
let scriptStatus: 'idle' | 'loading' | 'loaded' | 'error' = 'idle'
const pendingCallbacks: Array<() => void> = []

function loadMapsApi(apiKey: string): Promise<void> {
  if (scriptStatus === 'loaded') return Promise.resolve()

  return new Promise((resolve, reject) => {
    if (scriptStatus === 'loading') {
      pendingCallbacks.push(resolve)
      return
    }

    scriptStatus = 'loading'
    pendingCallbacks.push(resolve)

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`
    script.async = true
    script.defer = true
    script.onload = () => {
      scriptStatus = 'loaded'
      pendingCallbacks.forEach(cb => cb())
      pendingCallbacks.length = 0
    }
    script.onerror = () => {
      scriptStatus = 'error'
      reject(new Error('Failed to load Google Maps API'))
    }
    document.head.appendChild(script)
  })
}

function mapToGoogleReview(r: google.maps.places.PlaceReview, idx: number): GoogleReview {
  return {
    id: `${r.time}-${idx}`,
    authorName: r.author_name,
    rating: r.rating,
    text: r.text,
    photoUrl: r.profile_photo_url,
    relativeTime: r.relative_time_description,
  }
}

export function useGoogleReviews(apiKey: string, placeId: string) {
  const [reviews, setReviews] = useState<GoogleReview[]>([])
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    // If not configured, use mock data immediately
    if (!apiKey || !placeId) {
      const fallback = mockReviews.map((r, i) => ({
        id: String(i),
        authorName: r.name,
        rating: r.rating,
        text: r.textEn,
        photoUrl: '',
        relativeTime: r.date,
      }))
      setReviews(fallback)
      setStatus('success')
      return
    }

    setStatus('loading')

    loadMapsApi(apiKey)
      .then(() => {
        if (!window.google) throw new Error('Google Maps not available')

        const div = document.createElement('div')
        const service = new window.google.maps.places.PlacesService(div)

        service.getDetails(
          { placeId, fields: ['reviews', 'name', 'rating'] },
          (result, status) => {
            if (
              status === window.google!.maps.places.PlacesServiceStatus.OK &&
              result?.reviews?.length
            ) {
              setReviews(result.reviews.map(mapToGoogleReview))
              setStatus('success')
            } else {
              // API returned no reviews — fall back to mock
              const fallback = mockReviews.map((r, i) => ({
                id: String(i),
                authorName: r.name,
                rating: r.rating,
                text: r.textEn,
                photoUrl: '',
                relativeTime: r.date,
              }))
              setReviews(fallback)
              setStatus('success')
            }
          }
        )
      })
      .catch(() => {
        setStatus('error')
      })
  }, [apiKey, placeId])

  return { reviews, status }
}

import HeroSection from '../components/HeroSection'
import GoogleReviewsSection from '../components/GoogleReviewsSection'
import AboutSection from '../components/AboutSection'
import PhotoGallery from '../components/PhotoGallery'
import VideoGallery from '../components/VideoGallery'
import ReviewsSlider from '../components/ReviewsSlider'
import MapSection from '../components/MapSection'
import PageTransition from '../components/PageTransition'

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <GoogleReviewsSection />
      <AboutSection />
      <PhotoGallery />
      <VideoGallery />
      <ReviewsSlider />
      <MapSection />
    </PageTransition>
  )
}

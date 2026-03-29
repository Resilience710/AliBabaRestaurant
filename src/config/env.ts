// Centralised environment variable access with fallback placeholders.
// Copy .env.example to .env.local and fill in real values.

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined ?? '',
  get isConfigured() {
    return !!(this.serviceId && this.templateId && this.publicKey)
  },
}

export const googleConfig = {
  mapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined ?? '',
  placeId: import.meta.env.VITE_GOOGLE_PLACE_ID as string | undefined ?? '',
  get isConfigured() {
    return !!(this.mapsApiKey && this.placeId)
  },
}

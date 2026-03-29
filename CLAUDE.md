    1 # Ali Baba Kebapçısı - Website Guide
    2
    3 ## Project Overview
    4 A high-end, responsive restaurant website for "Ali Baba Kebapçısı" in Karaköy, Istanbul. The design is "Rustic
      Modern Ocakbaşı," blending traditional Turkish grill culture with the industrial-chic energy of Karaköy.
    5
    6 ## Build & Development Commands
    7 - **Install dependencies:** `npm install`
    8 - **Start dev server:** `npm run dev`
    9 - **Build for production:** `npm run build`
   10 - **Lint code:** `npm run lint`
   11
   12 ## Technical Stack & Architecture
   13 - **Frontend:** React (TypeScript) + Vite
   14 - **Styling:** Tailwind CSS (Primary) + Custom CSS for "Ocakbaşı" textures/gradients.
   15 - **Components:** Modular, functional components using hooks.
   16 - **Images:** Lazy-loaded with `loading="lazy"` to optimize for mobile tourists.
   17
   18 ## Coding Standards & Patterns
   19 - **Language:** TypeScript for all logic (strict types required).
   20 - **Naming:** PascalCase for components (`HeroSection.tsx`), camelCase for utility functions.
   21 - **Styles:** Use Tailwind's utility classes first; use CSS variables in `index.css` for the "Rustic Modern"
      palette (Charcoal, Terracotta, Cream).
   22 - **Responsiveness:** Mobile-first approach. Ensure navigation and "Book Now" are easy to use with one thumb.
   23 - **SEO:** Every page must include semantic HTML (header, main, section, footer) and alt tags for food
      photography.
   24
   25 ## Domain-Specific Rules (The "Karaköy" Vibe)
   26 1. **Multilingual:** Structure components to support both Turkish (TR) and English (EN).
   27 2. **Photography:** High-contrast, warm-toned food shots. Use placeholders from Unsplash (keywords: "kebab,"
      "istanbul," "meze").
   28 3. **Typography:** Use a Serif font for headings (Heritage/Tradition) and a clean Sans-Serif for menu details
      (Modernity).
   29 4. **Interactive Elements:**
   30    - The Menu must be filterable by category.
   31    - The Map should include a direct link to Google Maps for "Get Directions."
   32    - The Video Gallery should utilize custom play/pause overlays for a cinematic feel.
   33
   34 ## Key File Locations
   35 - `/src/components`: UI components (Menu, Gallery, Reviews, Map).
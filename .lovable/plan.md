

## Plan: Animated Preloader + Replace Featured Project

### 1. Animated Preloader Screen

Create a new `Preloader` component (`src/components/ui/Preloader.tsx`) that displays before the main site content:

- Full-screen overlay with the site's background color
- "Shaurya Gajjar" name animated letter-by-letter using framer-motion staggered children
- A horizontal progress bar below the name that fills from 0% to 100%
- Subtle tagline fade-in ("Student - Builder - Developer")
- Once progress reaches 100%, the preloader fades out and scales up slightly to reveal the site
- The preloader runs for approximately 2-2.5 seconds

**Integrate in `src/App.tsx`:**
- Add state to track loading (`useState`)
- Wrap content with `AnimatePresence` to handle preloader exit
- Show `Preloader` while loading, then reveal site content

### 2. Replace "Managing Waste" with "RoboFest 5.0" in Featured Work

**Edit `src/pages/Index.tsx`:**
- Replace the third item in `featuredProjects` array (Managing Waste) with:
  - Title: "RoboFest 5.0"
  - Description: "AI Autonomous Driving Robot built with Raspberry Pi using Python and OpenCV for real-time navigation."
  - Tags: ["Robotics", "AI", "Hardware"]
  - Link: undefined (no external link)
  - Image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop"

### Files Changed
- **New:** `src/components/ui/Preloader.tsx`
- **Modified:** `src/App.tsx` (add preloader logic)
- **Modified:** `src/pages/Index.tsx` (swap featured project)


I now have everything I need to produce a comprehensive, specific architecture plan. Let me write it.

---

# Hatcher Landscape Construction — Technical Architecture & Implementation Plan

**Project:** Next.js 14+ website rebuild replacing Wix at hatchersb.com
**Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui, Vercel
**Content Root:** `/Users/adrianstier/Hatcher-Landscaping/hatcher-landscaping/`
**Date:** 2026-02-17

---

## 1. Project Structure

The complete Next.js App Router file tree. Every file listed is a real deliverable.

```
hatcher-landscaping/
├── CLAUDE.md
├── content/                        (existing — source of truth, never import directly in app/)
├── assets/                         (existing — images, screenshots, raw data)
│
├── public/
│   ├── images/                     (optimized copies of assets/images/, renamed semantically)
│   │   ├── logo.png                (from assets/images/homepage_0.png)
│   │   ├── ben-hatcher.jpg         (from assets/images/about_10.png)
│   │   ├── ben-hatcher-casual.jpg  (from assets/images/about_9.jpg)
│   │   ├── hero-bg.jpg             (best full-bleed from homepage_*.png)
│   │   ├── projects/               (73 project images renamed project-name-N.jpg)
│   │   ├── services/               (13 service images: hardscape.jpg, softscape.jpg, etc.)
│   │   ├── lighting/               (9 outdoor lighting photos)
│   │   └── rebate/                 (9 water-wise rebate images)
│   ├── icons/
│   │   └── veteran-owned.svg       (create inline SVG badge)
│   ├── favicon.ico
│   └── robots.txt
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              (root layout — nav, footer, fonts, GA4)
│   │   ├── page.tsx                (Home /)
│   │   ├── globals.css             (Tailwind directives + CSS custom properties)
│   │   │
│   │   ├── services/
│   │   │   └── page.tsx            (/services)
│   │   │
│   │   ├── projects/
│   │   │   ├── page.tsx            (/projects — gallery index)
│   │   │   └── [slug]/
│   │   │       └── page.tsx        (/projects/isabella-lane, etc.)
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx            (/about)
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx            (/contact)
│   │   │
│   │   ├── process/
│   │   │   └── page.tsx            (/process — new page)
│   │   │
│   │   ├── water-wise-rebate/
│   │   │   └── page.tsx            (/water-wise-rebate)
│   │   │
│   │   ├── montecito/
│   │   │   └── page.tsx            (/montecito — SEO landing page)
│   │   │
│   │   ├── hope-ranch/
│   │   │   └── page.tsx            (/hope-ranch — SEO landing page)
│   │   │
│   │   ├── santa-barbara/
│   │   │   └── page.tsx            (/santa-barbara — SEO landing page)
│   │   │
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts        (POST handler for contact form submissions)
│   │   │
│   │   └── sitemap.ts              (dynamic sitemap generation)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx      (sticky transparent → opaque nav)
│   │   │   ├── SiteFooter.tsx      (contact info, license, social icons)
│   │   │   └── MobileMenu.tsx      (slide-in drawer for mobile nav)
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx     (cinematic hero with video/image fallback)
│   │   │   ├── IntroSection.tsx    (company intro + trust signals)
│   │   │   ├── FeaturedProjects.tsx (horizontal scroll project cards)
│   │   │   ├── ServiceHighlights.tsx (service category grid)
│   │   │   ├── TestimonialsSection.tsx (testimonial carousel)
│   │   │   └── CtaBanner.tsx       (full-width "Get a Quote" band)
│   │   │
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx     (card with hover reveal)
│   │   │   ├── ProjectGallery.tsx  (masonry/grid image gallery)
│   │   │   ├── BeforeAfterSlider.tsx (interactive drag comparison)
│   │   │   ├── ProjectFilter.tsx   (location filter buttons)
│   │   │   └── VideoEmbed.tsx      (YouTube lazy-load wrapper)
│   │   │
│   │   ├── services/
│   │   │   ├── ServiceGrid.tsx     (7-category service grid)
│   │   │   ├── ServiceCard.tsx     (individual service card)
│   │   │   └── ServiceDetail.tsx   (expanded accordion/modal detail)
│   │   │
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx     (simplified "Velvet Rope" logic form)
│   │   │   ├── ContactInfo.tsx     (phone, email, address, license)
│   │   │   └── FormStep.tsx        (multi-step form step wrapper)
│   │   │
│   │   ├── ui/                     (shadcn/ui — add via CLI only)
│   │   │   └── (button, card, dialog, input, select, textarea, etc.)
│   │   │
│   │   └── shared/
│   │       ├── PageHero.tsx        (reusable interior page hero banner)
│   │       ├── SectionLabel.tsx    (tracked-caps label: "MONTECITO ESTATE")
│   │       ├── TrustBadges.tsx     (BBB, BuildZoom, Veteran, License)
│   │       ├── TestimonialCard.tsx (single testimonial quote block)
│   │       ├── ProcessSteps.tsx    (5-step visual process timeline)
│   │       ├── RebateCalculator.tsx (interactive sq ft → rebate calculator)
│   │       └── ScrollReveal.tsx    (Framer Motion scroll wrapper)
│   │
│   ├── lib/
│   │   ├── data/
│   │   │   ├── company.ts          (typed loader for content/data/company.json)
│   │   │   ├── services.ts         (typed loader for content/data/services.json)
│   │   │   ├── projects.ts         (typed loader + slug generator)
│   │   │   └── testimonials.ts     (typed loader for content/data/testimonials.json)
│   │   ├── utils.ts                (cn() helper, formatPhone, slugify)
│   │   └── seo.ts                  (generateMetadata helpers, JSON-LD builders)
│   │
│   └── types/
│       ├── company.ts
│       ├── service.ts
│       ├── project.ts
│       └── testimonial.ts
│
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 2. Component Architecture

### Layout Components

**`src/components/layout/SiteHeader.tsx`**
- Responsibilities: sticky positioning, transparent-on-hero to opaque-on-scroll transition, desktop nav links, "Request a Quote" CTA button (links to `/contact`), mobile hamburger trigger
- State: `useScrollPosition` hook driving `isScrolled` boolean, `usePathname` for active link
- Mark as `'use client'` (scroll listener required)
- Logo: `next/image` of `public/images/logo.png`, links to `/`
- Nav links: Home, Services, Projects, About, Water-Wise Rebate, Contact
- On mobile: renders `<MobileMenu>` as a Sheet (shadcn/ui) sliding from right

**`src/components/layout/SiteFooter.tsx`**
- Server component
- Renders company name, phone, license number, service areas (corrected "Santa Ynez Valley"), copyright 2026
- Veteran-owned badge SVG
- Social icons: Instagram, LinkedIn (remove YouTube until more content; add Facebook icon linking to Facebook page)
- Data comes from `lib/data/company.ts` — no hardcoded strings

**`src/components/layout/MobileMenu.tsx`**
- `'use client'`
- shadcn/ui Sheet component, triggered from SiteHeader
- Full-height slide-in nav with same links as desktop, large tap targets

### Home Section Components

**`src/components/home/HeroSection.tsx`**
- `'use client'` (video autoplay management)
- Full-viewport-height cinematic section
- Primary: `<video>` element with `autoPlay muted loop playsInline` using a self-hosted WebM/MP4 clip (future drone footage placeholder)
- Fallback: `next/image` of `public/images/hero-bg.jpg` as `priority` image (above-the-fold, LCP)
- Overlay: `Deep Slate Navy` at 40% opacity for text legibility
- Headline: "Architectural Landscapes for the Santa Barbara Lifestyle" in Playfair Display serif
- Subhead: tagline from `company.taglines[0]`
- Two CTAs: "View Our Work" (→ `/projects`) + "Request a Quote" (→ `/contact`)
- No animation on initial load — text appears immediately for LCP performance

**`src/components/home/IntroSection.tsx`**
- Server component
- Company intro paragraph from `company.homepageCopy`
- "Over 20 years" statement
- Three trust-signal pill badges: "Veteran Owned", "A+ BBB Rating", "Licensed #1074217"
- Rendered as a centered editorial text block with generous whitespace

**`src/components/home/FeaturedProjects.tsx`**
- `'use client'` (horizontal scroll / drag behavior)
- Horizontal scrolling row of `<ProjectCard>` components
- Shows all 6 projects; on mobile scrolls horizontally
- Each card links to `/projects/[slug]`

**`src/components/home/ServiceHighlights.tsx`**
- Server component
- 3-column grid (collapses to 1-column on mobile) showing the 7 service categories
- Each item: icon (Lucide React), label, one-line description
- Footer link: "See all services →"

**`src/components/home/TestimonialsSection.tsx`**
- `'use client'` (carousel/autoplay)
- Dark background (`#2C3E50`) with warm off-white text
- Cycles through 4 testimonials with author attribution
- Includes Google Reviews CTA and star rating display

**`src/components/home/CtaBanner.tsx`**
- Server component
- Full-width `#A8896C` (Warm Bronze) band
- Headline: "Ready to Transform Your Outdoor Space?"
- Button: "Start Your Project" → `/contact`

### Project Components

**`src/components/projects/ProjectCard.tsx`**
- Props: `project: Project`, `priority?: boolean`
- `next/image` thumbnail with `object-cover` fill
- Hover state: image scales 1.05, overlay fades in with project name + location label
- Location label uses `<SectionLabel>` (tracked caps: "MONTECITO")
- Links to `/projects/[slug]`

**`src/components/projects/BeforeAfterSlider.tsx`**
- `'use client'`
- Props: `before: string`, `after: string`, `label?: string`
- Drag handle implementation using Framer Motion's `useDragControls`
- Clip-path technique: before image revealed left of drag position, after revealed right
- Touch-friendly — pointer events handle both mouse and touch
- Accessible: `aria-label="Drag to compare before and after"`

**`src/components/projects/VideoEmbed.tsx`**
- `'use client'`
- Props: `videoId: string`, `title: string`
- Renders YouTube thumbnail as a static image until user clicks play
- On click, replaces thumbnail with `<iframe>` embed (lazy load strategy — avoids page-load iframe penalty)
- Uses `loading="lazy"` on the thumbnail image

**`src/components/projects/ProjectFilter.tsx`**
- `'use client'`
- Filter buttons: All | Montecito | Santa Barbara
- Controls which `<ProjectCard>` components are visible (client-side filter, no server round-trip)

### Services Components

**`src/components/services/ServiceGrid.tsx`**
- Server component
- Accepts `services: Service[]`
- Renders 7 grouped categories in a responsive grid (2-col desktop, 1-col mobile)
- Each card uses `<ServiceCard>`

**`src/components/services/ServiceCard.tsx`**
- Props: `service: Service`
- Large service photo at top (next/image)
- Service name in bold, description in body text
- Expanded detail via shadcn/ui Accordion for lighting types, irrigation types, excavation services

### Contact Components

**`src/components/contact/ContactForm.tsx`**
- `'use client'`
- Multi-step "Velvet Rope" logic form — 4 steps:
  - Step 1: Project type (icon tiles: Estate Renovation, New Construction, Outdoor Lighting, Water-Wise)
  - Step 2: Location (select: Montecito, Hope Ranch, Santa Barbara, Carpinteria, Goleta, Santa Ynez Valley, Other)
  - Step 3: Budget range (radio: $25k–$50k, $50k–$100k, $100k–$250k, $250k+)
  - Step 4: Contact info (Name, Email, Phone, Message — 4 fields only)
- State managed with `useState` per field per the CLAUDE.md form pattern
- Submit POSTs to `/api/contact`
- Toast notification (shadcn/ui) on success/error

### Shared Components

**`src/components/shared/ScrollReveal.tsx`**
- `'use client'`
- Thin Framer Motion wrapper: `useInView` hook + `motion.div` with `initial={{ opacity: 0, y: 24 }}` → `animate={{ opacity: 1, y: 0 }}`
- Props: `children`, `delay?: number`, `className?: string`
- Used by wrapping any section that should animate on scroll

**`src/components/shared/TrustBadges.tsx`**
- Renders BBB A+, BuildZoom 93/100, Veteran-Owned SVG badge, License #1074217
- Used on About page and Contact page

**`src/components/shared/ProcessSteps.tsx`**
- 5-step visual timeline: Consultation → Design → Permitting → Build → Handoff
- Horizontal on desktop, vertical on mobile
- Each step has icon, number, title, short description

**`src/components/shared/RebateCalculator.tsx`**
- `'use client'`
- Input: square footage (number input with slider)
- Calculates: sq ft × $2.00, capped at $1,500 (residential) or $5,000 (commercial)
- Toggle: Residential / Commercial
- Output displayed in large type: "Your estimated rebate: $1,200"

---

## 3. Data Layer

### TypeScript Types

**`src/types/project.ts`**
```typescript
export interface Project {
  slug: string;           // generated: "isabella-lane"
  name: string;           // "Isabella Lane"
  location: string;       // "Montecito"
  neighborhood: string;
  label: string;          // "NEW LOOK"
  workItems: string[];
  imagePrefix: string;    // "isabella-lane" — matches public/images/projects/
  images: ProjectImage[];
  hasVideo?: boolean;
  videoId?: string;
}

export interface ProjectImage {
  src: string;            // "/images/projects/isabella-lane-1.jpg"
  alt: string;
  type: 'before' | 'after' | 'gallery';
}
```

**`src/types/service.ts`**
```typescript
export interface Service {
  id: string;
  name: string;
  description: string;
  iconSuggestion: string;
  imageSrc: string;       // "/images/services/hardscape.jpg"
  lightingTypes?: string[];
  irrigationTypes?: string[];
  excavationServices?: string[];
}
```

**`src/types/company.ts`** — mirrors `content/data/company.json` shape with full TypeScript types

**`src/types/testimonial.ts`**
```typescript
export interface Testimonial {
  author: string;
  source: 'website' | 'BuildZoom';
  date?: string;
  rating?: number;
  text: string;
  highlights: string[];
}
```

### Data Loaders (`src/lib/data/`)

All loaders are plain TypeScript functions called in Server Components — no React Query needed because this site is primarily static content. React Query would only be added if live Google Reviews integration is built later.

**`src/lib/data/projects.ts`**
```typescript
import projectsData from '@/../content/data/projects.json';
import type { Project } from '@/types/project';

export function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function getAllProjects(): Project[] {
  return projectsData.projects.map((p) => ({
    ...p,
    slug: slugify(p.name),
    images: buildImageList(p.imagePrefix),
  }));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

function buildImageList(prefix: string): ProjectImage[] {
  // Returns array of known images for each project
  // Based on assets/images/projects_*.jpg naming — mapped during image migration
}
```

**`src/lib/data/services.ts`**
```typescript
import servicesData from '@/../content/data/services.json';
import type { Service } from '@/types/service';

// Groups the 12 services into 7 display categories
export function getGroupedServices(): ServiceGroup[] {
  // "Site Prep" groups: Demolition, Excavation, Hauling
  // Returns display-ready array with imageSrc mapped to public/images/services/
}

export function getAllServices(): Service[] {
  return servicesData.services.map((s) => ({
    ...s,
    imageSrc: `/images/services/${s.id}.jpg`,
  }));
}
```

**`src/lib/data/company.ts`** and **`src/lib/data/testimonials.ts`** follow the same pattern — import JSON directly, return typed objects.

### `next.config.ts` — JSON imports

```typescript
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // No remotePatterns needed — all images self-hosted in public/
    // If YouTube thumbnails used: add img.youtube.com
    remotePatterns: [
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
  },
  async redirects() {
    return [
      { source: '/santabarbarawaterwiserebate', destination: '/water-wise-rebate', permanent: true },
      { source: '/outdoorlighting', destination: '/services', permanent: true },
      { source: '/work-videos', destination: '/projects', permanent: true },
      { source: '/book-online', destination: '/contact', permanent: true },
      { source: '/about', destination: '/about', permanent: false }, // keep same
    ];
  },
};
```

### Image Migration Plan

Images from `assets/images/` must be renamed and copied to `public/images/` with semantic names before development begins. The mapping:

| Source Pattern | Destination Pattern | Notes |
|---|---|---|
| `assets/images/homepage_0.png` | `public/images/logo.png` | Logo icon |
| `assets/images/homepage_1.png` | `public/images/hero-bg.jpg` | Hero fallback |
| `assets/images/about_10.png` | `public/images/ben-hatcher.jpg` | Primary headshot |
| `assets/images/about_9.jpg` | `public/images/ben-hatcher-casual.jpg` | Casual photo |
| `assets/images/services_*.jpg` | `public/images/services/[service-id].jpg` | 13 service photos |
| `assets/images/projects_*.jpg` | `public/images/projects/[project-slug]-N.jpg` | 73 project photos |
| `assets/images/outdoor-lighting_*.jpg` | `public/images/lighting/lighting-N.jpg` | 9 lighting photos |
| `assets/images/water-wise-rebate_*.png` | `public/images/rebate/rebate-N.png` | 9 rebate images |

Write a one-time migration script at `scripts/migrate-images.ts` to copy and rename — do not do this manually.

---

## 4. Styling System

### Tailwind Configuration

**`tailwind.config.ts`**
```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // "Coastal Agrarian Luxury" palette from digital-transformation-report.md
        slate: {
          navy: '#2C3E50',      // Primary: headers, nav, dark backgrounds
        },
        cloud: {
          dancer: '#F0EEE9',    // Backgrounds: warm off-white
        },
        olive: {
          grove: '#7D8471',     // Accent: native foliage tones
        },
        bronze: {
          warm: '#A8896C',      // Interactive: buttons, CTAs, hover states
        },
        // Keep legacy brand color for logo usage
        brand: {
          blue: '#4C7FA7',      // Original HatcherSB steel blue
        },
        // Semantic aliases for shadcn/ui CSS variable mapping
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading-xl': ['3rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'heading-lg': ['2.25rem', { lineHeight: '1.2' }],
        'heading-md': ['1.5rem', { lineHeight: '1.3' }],
        'label': ['0.75rem', { lineHeight: '1', letterSpacing: '0.15em' }],
      },
      spacing: {
        'section': '6rem',
        'section-sm': '3rem',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      transitionDuration: {
        '400': '400ms',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
```

### Global CSS (`src/app/globals.css`)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* shadcn/ui CSS variables — mapped to Coastal Agrarian Luxury palette */
    --background: 40 13% 95%;          /* Cloud Dancer #F0EEE9 */
    --foreground: 210 22% 24%;         /* Deep Slate Navy #2C3E50 */
    --primary: 210 22% 24%;            /* Deep Slate Navy */
    --primary-foreground: 40 13% 95%;  /* Cloud Dancer */
    --secondary: 93 4% 55%;            /* Olive Grove #7D8471 */
    --secondary-foreground: 40 13% 95%;
    --accent: 30 25% 55%;              /* Warm Bronze #A8896C */
    --accent-foreground: 40 13% 95%;
    --muted: 40 13% 88%;
    --muted-foreground: 210 10% 45%;
    --border: 40 10% 85%;
    --input: 40 10% 85%;
    --ring: 30 25% 55%;                /* Warm Bronze for focus rings */
    --radius: 0.375rem;                /* Restrained radius — luxury feel */
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 98%;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
  }

  h1, h2, h3 {
    @apply font-serif;
  }
}

@layer components {
  .section-label {
    @apply text-label font-sans font-semibold uppercase tracking-widest text-olive-grove;
  }
  .cta-primary {
    @apply bg-bronze-warm text-white hover:bg-opacity-90 transition-colors duration-400 px-8 py-3 font-sans font-medium;
  }
  .cta-ghost {
    @apply border border-white text-white hover:bg-white hover:text-slate-navy transition-colors duration-400 px-8 py-3 font-sans font-medium;
  }
}
```

### Font Loading (`src/app/layout.tsx`)

```typescript
import { Playfair_Display, DM_Sans } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});
```

### shadcn/ui Setup

Initialize with: `npx shadcn-ui@latest init` using the CSS variables approach. Then add components as needed:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add sheet       # Mobile menu
npx shadcn-ui@latest add accordion   # Service detail expansion
npx shadcn-ui@latest add dialog      # Lightbox fallback
npx shadcn-ui@latest add toast       # Form feedback
npx shadcn-ui@latest add input
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add select
npx shadcn-ui@latest add label
npx shadcn-ui@latest add separator
```

---

## 5. Page-by-Page Breakdown

### Route: `/` — Home

**File:** `src/app/page.tsx`
**Rendering:** Server Component (all data fetched at build time)
**Data:** `getAllProjects()`, `getAllServices()`, testimonials, company info

**Section Stack:**
1. `<HeroSection>` — Full-viewport cinematic hero, two CTAs
2. `<IntroSection>` — Company paragraph + three trust badges (Veteran, BBB, License)
3. `<ServiceHighlights>` — 3-column icon grid of 7 service categories, "See All Services" link
4. `<FeaturedProjects>` — Horizontal scrolling row of all 6 `<ProjectCard>` components
5. `<CtaBanner>` — Warm Bronze full-width band: "Ready to Transform Your Outdoor Space?"
6. `<TestimonialsSection>` — Dark navy background, rotating testimonials carousel
7. `<TrustBadges>` — BBB A+, BuildZoom 93, License display strip

**SEO Metadata:**
```typescript
export const metadata: Metadata = {
  title: 'Hatcher Landscape Construction | Santa Barbara, CA',
  description: 'Veteran-owned luxury landscape design and construction in Santa Barbara, Montecito, Carpinteria, Goleta & Santa Ynez Valley. 20+ years experience. License #1074217.',
  openGraph: { ... },
};
```

---

### Route: `/services` — Services

**File:** `src/app/services/page.tsx`
**Rendering:** Server Component
**Data:** `getGroupedServices()` — 12 services condensed to 7 display groups

**Service Groups (7 categories from the 12 originals):**
| Display Group | Maps From |
|---|---|
| Hardscape | Hardscape |
| Softscape & Planting | Softscape + Planting |
| Outdoor Lighting | Outdoor Lighting (from standalone page) |
| Irrigation & Water Management | Irrigation + Mulch |
| Drainage | Drainage |
| Artificial Grass | Artificial Grass Installation |
| Garden Paths & Walkways | Garden Paths & Walkways |
| Site Preparation | Demolition + Excavation + Hauling |

**Section Stack:**
1. `<PageHero>` — "Our Services" with hero image from `public/images/services/hardscape.jpg`
2. `<SectionLabel>` — "WHAT WE DO"
3. `<ServiceGrid>` — 2-column grid of `<ServiceCard>` components, each with photo + accordion for details
4. Water-wise callout — inline CTA linking to `/water-wise-rebate`
5. `<CtaBanner>` — "Let's Build Something Beautiful" → `/contact`

---

### Route: `/projects` — Projects Index

**File:** `src/app/projects/page.tsx`
**Rendering:** Server Component
**Data:** `getAllProjects()`

**Section Stack:**
1. `<PageHero>` — "Our Work" heading, best project photo background
2. `<ProjectFilter>` (client component island) — "All | Montecito | Santa Barbara" filter
3. Project grid — 3-column on desktop, 2-column tablet, 1-column mobile
4. Each `<ProjectCard>` links to `/projects/[slug]`
5. Video section — "Watch the Transformation" heading, two `<VideoEmbed>` components side by side

**Note:** Both YouTube videos (`ZOdyt7qwVT4`, `SD3q2DrMdTU`) appear at the bottom of this page, not as a separate route.

---

### Route: `/projects/[slug]` — Project Detail

**File:** `src/app/projects/[slug]/page.tsx`
**Rendering:** Server Component (static generation with `generateStaticParams`)
**Data:** `getProjectBySlug(slug)`, adjacent project for next/prev navigation

```typescript
export async function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}
// Slugs: isabella-lane, montros-place, bel-air-knolls, olive-mill-road, dolores-ave, mesa
```

**Section Stack:**
1. Project name + location as `<PageHero>` with first project image as background
2. `<SectionLabel>` — "MONTECITO" (or relevant neighborhood)
3. Work items list (if any) — formatted as an editorial bullet list with large numbers
4. `<BeforeAfterSlider>` — drag comparison using first "before" and last "after" image of project
5. `<ProjectGallery>` — CSS masonry grid of all remaining project images with lightbox on click
6. If `project.hasVideo`, render `<VideoEmbed>`
7. Next/previous project navigation
8. `<CtaBanner>` — "Start Your Own Transformation" → `/contact`

**SEO Metadata (per project):**
```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  return {
    title: `${project.name} | ${project.location} Landscape Project | Hatcher`,
    description: `Before and after landscape transformation at ${project.name} in ${project.location}, CA by Hatcher Landscape Construction.`,
  };
}
```

---

### Route: `/about` — About

**File:** `src/app/about/page.tsx`
**Rendering:** Server Component
**Data:** `company.owner`, `company.ratings`, testimonials

**Section Stack:**
1. `<PageHero>` — "About Us" / "Meet Ben Hatcher"
2. Two-column bio section: `<Image>` of Ben (priority) left, bio text right
3. Company values list from `about.md` bullet points
4. Service areas displayed as a styled tag cloud
5. `<TrustBadges>` — Veteran badge, A+ BBB, BuildZoom, License, Bond
6. All 4 `<TestimonialCard>` components in a 2-column grid
7. Google Reviews CTA — button linking to Google Business listing

---

### Route: `/contact` — Contact

**File:** `src/app/contact/page.tsx`
**Rendering:** Server Component wrapper; `<ContactForm>` is `'use client'`
**Data:** `company.contact`

**Section Stack:**
1. `<PageHero>` — "Start Your Project" — minimal hero
2. Two-column layout (desktop): contact info left, form right
3. Left: `<ContactInfo>` — phone (click-to-call), email (mailto link), address, license number
4. Right: `<ContactForm>` — 4-step "Velvet Rope" multi-step form
5. `<TrustBadges>` below the form for reassurance

**API Route — `src/app/api/contact/route.ts`:**
```typescript
export async function POST(request: Request) {
  const body = await request.json();
  // Validate: name, email, phone required
  // Send email via Resend (recommended) or Nodemailer to ben@hatcherSB.com
  // Forward to Zapier webhook for CRM integration
  // Return 200 on success, 422 on validation failure
}
```

Add `RESEND_API_KEY` to `.env.local`, never commit. Use the Resend SDK.

---

### Route: `/process` — Our Process (New Page)

**File:** `src/app/process/page.tsx`
**Rendering:** Server Component

**Section Stack:**
1. `<PageHero>` — "How We Work"
2. `<ProcessSteps>` — 5-step visual timeline with icons
3. "What to Expect" FAQ — shadcn/ui Accordion with 5-6 Q&A pairs
4. `<CtaBanner>` — "Schedule Your Consultation" → `/contact`

---

### Route: `/water-wise-rebate` — Water-Wise Rebate

**File:** `src/app/water-wise-rebate/page.tsx`
**Rendering:** Server Component; `<RebateCalculator>` is `'use client'`
**Data:** `company.rebateProgram`

**Section Stack:**
1. `<PageHero>` — "Santa Barbara Water-Wise Rebate Program" — with rebate imagery
2. Rebate amount callout — large "$2.00/sq ft" typography
3. Eligibility caps — residential vs commercial clearly separated
4. `<RebateCalculator>` — interactive square footage → dollar estimate widget
5. "Our team can help you:" checklist from `rebateProgram.services`
6. Promo paragraph from `rebateProgram.promoText`
7. `<CtaBanner>` — "Get Started with Your Rebate" → `/contact`

---

### Route: `/montecito` — SEO Landing Page

**File:** `src/app/montecito/page.tsx`
**Rendering:** Server Component
**Target keywords:** "Montecito landscaping", "fire resistant plants Montecito", "defensible space Montecito"

**Section Stack:**
1. `<PageHero>` — "Montecito Estate Landscaping" with Olive Mill Road or Isabella Lane photo
2. Location-specific body copy — fire hardening, defensible space, ultra-high-end positioning
3. Filtered project grid — only Montecito projects (Isabella Lane, Olive Mill Road)
4. "Why Fire-Resilient Design Matters in Montecito" editorial section
5. `<TestimonialsSection>` — same 4 testimonials
6. `<CtaBanner>` → `/contact`

---

### Route: `/hope-ranch` — SEO Landing Page

**File:** `src/app/hope-ranch/page.tsx`
**Target keywords:** "Hope Ranch landscaping", "equestrian estate Santa Barbara"

Same structure as `/montecito` with Hope Ranch-specific copy and large-acreage emphasis.

---

### Route: `/santa-barbara` — SEO Landing Page

**File:** `src/app/santa-barbara/page.tsx`
**Target keywords:** "Santa Barbara landscaping contractor", "landscape construction Santa Barbara"

Same structure using Santa Barbara-location projects (Montros Place, Bel Air Knolls, Dolores Ave., Mesa).

---

## 6. Performance Strategy

### Image Optimization

**Hero image (LCP target < 2.5s):**
```tsx
// In HeroSection.tsx — the video poster and fallback image both use priority
<Image
  src="/images/hero-bg.jpg"
  alt="Luxury landscape in Santa Barbara"
  fill
  priority            // Disables lazy loading — critical for LCP
  quality={85}
  className="object-cover"
/>
```

**Project gallery images:**
```tsx
<Image
  src={image.src}
  alt={image.alt}
  width={800}
  height={600}
  loading="lazy"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

**Optimization settings in `next.config.ts`:**
- `formats: ['image/avif', 'image/webp']` — Next.js serves AVIF to supporting browsers, WebM fallback
- Always include explicit `width` and `height` or use `fill` with a relative-positioned parent to prevent CLS

### Video Loading (Cinematic Hero)

The hero video strategy prevents the video from blocking page load:

```tsx
// HeroSection.tsx
const [videoLoaded, setVideoLoaded] = useState(false);

// Render the priority image immediately (LCP)
// Load video in the background and crossfade on canplay
<div className="relative w-full h-screen">
  <Image src="/images/hero-bg.jpg" fill priority alt="" className="object-cover" />
  <video
    autoPlay
    muted
    loop
    playsInline
    preload="none"           // Do NOT preload — let image handle LCP
    onCanPlay={() => setVideoLoaded(true)}
    className={cn(
      "absolute inset-0 w-full h-full object-cover transition-opacity duration-1000",
      videoLoaded ? "opacity-100" : "opacity-0"
    )}
  >
    <source src="/video/hero.webm" type="video/webm" />
    <source src="/video/hero.mp4" type="video/mp4" />
  </video>
</div>
```

**Video file specs for future drone footage:**
- Resolution: 1920×1080 minimum, 4K source
- Encode: WebM VP9 (primary), H.264 MP4 (fallback)
- Target file size: WebM < 8MB, MP4 < 12MB
- Duration: 15–30 second seamless loop
- Compress with FFmpeg: `ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 35 -b:v 0 -vf scale=1920:-1 hero.webm`

### Core Web Vitals Strategy

| Metric | Target | Implementation |
|---|---|---|
| LCP | < 2.5s | `priority` on hero image, `preload` in `<head>`, AVIF format |
| CLS | < 0.1 | Always explicit `width`/`height` on images, `fill` containers with fixed aspect ratios |
| FID/INP | < 200ms | Minimal JS on initial load, defer Framer Motion animations |
| TTFB | < 600ms | Vercel Edge Network, ISR for project pages |

**ISR (Incremental Static Regeneration)** is not strictly needed here since data is static JSON. All pages generate at build time as pure static HTML — maximum performance.

---

## 7. Animation & Interactions

### Framer Motion Integration

Install: `npm install framer-motion`

**`src/components/shared/ScrollReveal.tsx`** — the primary animation primitive:
```typescript
'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface Props {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

export function ScrollReveal({ children, delay = 0, className, direction = 'up' }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 24 : 0,
      x: direction === 'left' ? -24 : direction === 'right' ? 24 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### Hover States

**`ProjectCard.tsx` hover:**
```typescript
<motion.div
  whileHover={{ scale: 1.02 }}
  transition={{ duration: 0.4, ease: 'easeOut' }}
  className="overflow-hidden relative group"
>
  <Image ... className="transition-transform duration-700 group-hover:scale-105" />
  <div className="absolute inset-0 bg-slate-navy/0 group-hover:bg-slate-navy/50 transition-colors duration-400 flex items-end">
    <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400 p-6">
      <SectionLabel>{project.location}</SectionLabel>
      <h3 className="font-serif text-white text-xl mt-1">{project.name}</h3>
    </div>
  </div>
</motion.div>
```

**Nav link underline effect:** CSS-only, `after:` pseudo-element that scales from `scaleX(0)` to `scaleX(1)` on hover.

**Button hover:** Warm Bronze button shifts to 90% opacity + slight upward `translateY(-1px)` — no heavy JS.

### BeforeAfterSlider Animation

```typescript
'use client';
import { motion, useMotionValue, useTransform } from 'framer-motion';

// Track pointer X position as a percentage of container width
// Clip the "before" image using CSS clip-path: inset(0 <right>% 0 0)
// The draggable divider line uses a vertical line + circular handle
// Framer Motion constrains the drag to the container bounds
```

### Section Stagger Pattern

For grids (ServiceGrid, project gallery), use Framer Motion's `staggerChildren`:
```typescript
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 }
  }
};
```

### Performance Guard

Wrap all Framer Motion components with `prefers-reduced-motion` awareness:
```typescript
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Pass as prop or use Framer Motion's built-in `useReducedMotion()` hook
```

---

## 8. SEO Strategy

### Metadata Architecture

**`src/lib/seo.ts`** — centralized metadata factory:
```typescript
import type { Metadata } from 'next';

const siteUrl = 'https://www.hatchersb.com';
const defaultTitle = 'Hatcher Landscape Construction | Santa Barbara, CA';
const defaultDescription = 'Veteran-owned luxury landscape design and construction in Santa Barbara, Montecito, Carpinteria, Goleta & Santa Ynez Valley. Licensed #1074217. 20+ years experience.';

export function buildMetadata(overrides: Partial<Metadata>): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: { default: defaultTitle, template: '%s | Hatcher Landscape Construction' },
    description: defaultDescription,
    openGraph: {
      siteName: 'Hatcher Landscape Construction',
      type: 'website',
      locale: 'en_US',
      images: [{ url: '/images/hero-bg.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
    robots: { index: true, follow: true },
    ...overrides,
  };
}
```

### Page-Level Titles and Descriptions

| Route | Title | Description |
|---|---|---|
| `/` | (default) | Veteran-owned luxury landscape design... |
| `/services` | Our Services | Hardscape, softscape, irrigation, outdoor lighting, and more... |
| `/projects` | Our Work | Before and after landscape transformations in Santa Barbara... |
| `/projects/isabella-lane` | Isabella Lane, Montecito | Complete landscape renovation in Montecito including... |
| `/about` | About Ben Hatcher | Veteran, UCSB grad, 20+ years building Santa Barbara's finest landscapes... |
| `/contact` | Start Your Project | Request a consultation with Hatcher Landscape Construction... |
| `/water-wise-rebate` | Santa Barbara Water-Wise Rebate | Claim up to $1,500 in lawn replacement rebates... |
| `/montecito` | Montecito Landscape Contractor | Fire-resilient estate landscaping in Montecito... |
| `/hope-ranch` | Hope Ranch Landscaping | Estate and equestrian landscaping in Hope Ranch... |
| `/santa-barbara` | Santa Barbara Landscaping | Luxury landscape construction in Santa Barbara... |

### JSON-LD Structured Data

Add to root `layout.tsx` and per-page as appropriate.

**Local Business (root layout):**
```typescript
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Hatcher Landscape Construction",
  "telephone": "(805) 319-5786",
  "email": "ben@hatcherSB.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5534 Capellia Way",
    "addressLocality": "Santa Barbara",
    "addressRegion": "CA",
    "postalCode": "93111",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 34.4208,
    "longitude": -119.6982
  },
  "url": "https://www.hatchersb.com",
  "image": "https://www.hatchersb.com/images/logo.png",
  "priceRange": "$$$",
  "openingHoursSpecification": [],
  "areaServed": ["Santa Barbara", "Montecito", "Carpinteria", "Goleta", "Santa Ynez Valley"],
  "hasCredential": "California Contractor License #1074217 C27",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "4"
  }
};
```

**Review schema** (on About page, per testimonial):
```typescript
const reviewSchema = {
  "@type": "Review",
  "author": { "@type": "Person", "name": testimonial.author },
  "reviewBody": testimonial.text,
  "reviewRating": { "@type": "Rating", "ratingValue": "5" }
};
```

**FAQPage schema** (on `/process` page) — wrap each FAQ Q&A pair.

### Sitemap Generation

**`src/app/sitemap.ts`:**
```typescript
import { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getAllProjects();
  const projectUrls = projects.map((p) => ({
    url: `https://www.hatchersb.com/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    { url: 'https://www.hatchersb.com', priority: 1.0, changeFrequency: 'weekly' },
    { url: 'https://www.hatchersb.com/services', priority: 0.9, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/projects', priority: 0.9, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/about', priority: 0.8, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/contact', priority: 0.9, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/process', priority: 0.7, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/water-wise-rebate', priority: 0.8, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/montecito', priority: 0.85, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/hope-ranch', priority: 0.75, changeFrequency: 'monthly' },
    { url: 'https://www.hatchersb.com/santa-barbara', priority: 0.85, changeFrequency: 'monthly' },
    ...projectUrls,
  ];
}
```

### robots.txt (`public/robots.txt`)
```
User-agent: *
Allow: /
Sitemap: https://www.hatchersb.com/sitemap.xml
```

### Redirect Configuration (in `next.config.ts`)
All old Wix URLs redirect permanently (301) to new routes:
- `/santabarbarawaterwiserebate` → `/water-wise-rebate`
- `/outdoorlighting` → `/services`
- `/work-videos` → `/projects`
- `/book-online` → `/contact`
- `/about` stays `/about` (no change needed)

---

## 9. Build Sequence

### Phase 1: Foundation (Week 1) — Get the skeleton running

- [ ] `npx create-next-app@latest hatcher-landscaping --typescript --tailwind --app --src-dir --import-alias "@/*"`
- [ ] Install dependencies: `npm install framer-motion lucide-react`
- [ ] Run `npx shadcn-ui@latest init` with CSS variables
- [ ] Add shadcn/ui components: `button card sheet accordion toast input textarea select label separator`
- [ ] Configure `tailwind.config.ts` with full Coastal Agrarian Luxury palette and font definitions
- [ ] Set up `src/app/globals.css` with CSS custom properties for shadcn/ui theme
- [ ] Install and configure Google Fonts: `Playfair_Display` + `DM_Sans` in `src/app/layout.tsx`
- [ ] Write TypeScript types in `src/types/` for all four data models
- [ ] Write data loaders in `src/lib/data/` — company, services, projects, testimonials
- [ ] Run image migration script: copy and rename all 138 images from `assets/images/` to `public/images/`
- [ ] Configure `next.config.ts` with image formats, device sizes, and 301 redirects
- [ ] Build `<SiteHeader>` and `<SiteFooter>` — wire into root `layout.tsx`
- [ ] Build `<MobileMenu>` using shadcn/ui Sheet
- [ ] Verify: `npm run build` passes with no TypeScript errors

### Phase 2: Core Pages (Weeks 2–3) — Home, Services, Projects

- [ ] Build `<HeroSection>` with image fallback (video placeholder for now)
- [ ] Build `<IntroSection>` with trust badges
- [ ] Build `<ServiceCard>` and `<ServiceGrid>` — verify all 7 groups display correctly with real images
- [ ] Build `<ProjectCard>` with hover state
- [ ] Build `<FeaturedProjects>` horizontal scroller
- [ ] Build `<TestimonialsSection>` with all 4 testimonials
- [ ] Build `<CtaBanner>` reusable band component
- [ ] Assemble `src/app/page.tsx` (Home) — all sections in sequence
- [ ] Assemble `src/app/services/page.tsx` — ServiceGrid + CtaBanner
- [ ] Assemble `src/app/projects/page.tsx` — ProjectFilter + grid + VideoEmbed for both YouTube videos
- [ ] Build `<BeforeAfterSlider>` — test on desktop and touch
- [ ] Build `<ProjectGallery>` — masonry grid with lightbox
- [ ] Build `src/app/projects/[slug]/page.tsx` — wire up `generateStaticParams` for all 6 slugs
- [ ] Verify: all 6 project detail pages render with correct data and images
- [ ] Verify: `npm run build` passes, no broken image paths

### Phase 3: Supporting Pages & Forms (Week 4)

- [ ] Build `<ContactForm>` — 4-step multi-step logic with useState
- [ ] Build `src/app/api/contact/route.ts` — POST handler with Resend email
- [ ] Add `RESEND_API_KEY` to `.env.local`, configure Resend sender
- [ ] Test form submission end-to-end — verify email arrives at ben@hatcherSB.com
- [ ] Assemble `src/app/contact/page.tsx`
- [ ] Assemble `src/app/about/page.tsx` — bio, TrustBadges, all testimonials
- [ ] Build `<RebateCalculator>` with residential/commercial toggle
- [ ] Assemble `src/app/water-wise-rebate/page.tsx`
- [ ] Build `<ProcessSteps>` timeline
- [ ] Assemble `src/app/process/page.tsx`
- [ ] Verify: `npm run build` passes

### Phase 4: SEO Pages & Animations (Week 5)

- [ ] Assemble `src/app/montecito/page.tsx` with location-specific copy
- [ ] Assemble `src/app/hope-ranch/page.tsx`
- [ ] Assemble `src/app/santa-barbara/page.tsx`
- [ ] Implement `src/app/sitemap.ts`
- [ ] Add `public/robots.txt`
- [ ] Add JSON-LD `LocalBusiness` schema to root `layout.tsx`
- [ ] Add `Review` schema to About page for each testimonial
- [ ] Add per-page metadata with `generateMetadata` for all project routes
- [ ] Wire `<ScrollReveal>` around every major section — all pages
- [ ] Implement `ProjectCard` Framer Motion hover states
- [ ] Implement nav scroll transparency transition in `<SiteHeader>`
- [ ] Audit `prefers-reduced-motion` compliance across all animations
- [ ] Fix footer: "Santa Ynez Valley" (correct the Wix typo), copyright © 2026

### Phase 5: QA & Launch (Week 6)

- [ ] Run Lighthouse audit: target LCP < 2.5s, CLS < 0.1, Performance > 90
- [ ] Test all 301 redirects: hit old Wix URLs, verify redirect to new routes
- [ ] Test contact form on mobile — verify all 4 steps are touch-friendly
- [ ] Test `<BeforeAfterSlider>` on iOS Safari (touch drag)
- [ ] Test `<ProjectFilter>` client-side filtering
- [ ] Verify all 6 project slugs resolve: `/projects/isabella-lane`, `/projects/bel-air-knolls`, etc.
- [ ] Verify sitemap at `https://www.hatchersb.com/sitemap.xml` in Google Search Console
- [ ] Verify all images have `alt` text — run accessibility audit
- [ ] Add Vercel Analytics (`@vercel/analytics`) in root layout
- [ ] Configure GA4 with `next/script` using `strategy="afterInteractive"`
- [ ] Point DNS: hatchersb.com → Vercel (coordinate with Ben)
- [ ] Verify `npm run build` passes clean before every push

---

## Critical Details

### Error Handling

- Contact form API route returns specific status codes: `422` for validation errors, `500` for email send failure. The client-side form reads these and shows appropriate toast messages via shadcn/ui Toast.
- Image 404s are handled by Next.js `notFound()` — never show broken images. During Phase 1, create a placeholder `public/images/placeholder.jpg` used when a project image is not yet migrated.
- Project detail page: if `getProjectBySlug()` returns `undefined`, call `notFound()` to render the 404 page.

### State Management

No global state manager (no Redux, no Zustand) — this is a content site. The only client-side state is:
- `SiteHeader`: `isScrolled` boolean (local useState + scroll listener)
- `ContactForm`: form field values (local useState per field, per CLAUDE.md conventions)
- `ProjectFilter`: `activeFilter` string (local useState)
- `BeforeAfterSlider`: drag position (Framer Motion useMotionValue)
- `RebateCalculator`: sqft + type (local useState)
- `HeroSection`: `videoLoaded` boolean (local useState)
- `TestimonialsSection`: `activeIndex` for carousel (local useState)

### Security Considerations

- Contact API route: validate and sanitize all inputs server-side before sending email. Never pass raw user input to email body without escaping.
- Rate limiting on `/api/contact`: use Vercel's built-in rate limiting or add `upstash/ratelimit` to prevent spam
- Environment variables: `RESEND_API_KEY` in `.env.local` only, verified in `.gitignore`
- No Supabase in this project — no auth surface to worry about

### Testing

Given the stack and timeline:
- Write Vitest unit tests for data loaders (`lib/data/*.ts`) — test slug generation, service grouping, null handling
- Write a Vitest test for the rebate calculator logic
- Write Playwright E2E for the contact form: fill all 4 steps → submit → verify toast appears
- Write Playwright E2E for mobile nav: hamburger opens → link clicks → sheet closes

### Dependencies Summary

```json
{
  "dependencies": {
    "next": "14.x",
    "react": "18.x",
    "react-dom": "18.x",
    "framer-motion": "^11.x",
    "lucide-react": "^0.x",
    "resend": "^3.x",
    "class-variance-authority": "^0.x",
    "clsx": "^2.x",
    "tailwind-merge": "^2.x",
    "tailwindcss-animate": "^1.x"
  },
  "devDependencies": {
    "typescript": "^5.x",
    "@types/node": "^20.x",
    "@types/react": "^18.x",
    "tailwindcss": "^3.x",
    "autoprefixer": "^10.x",
    "postcss": "^8.x",
    "vitest": "^1.x",
    "@playwright/test": "^1.x"
  }
}
```

### Content Decisions Encoded in Architecture

1. "Santa Ynez Vally" typo is fixed in `SiteFooter.tsx` — the company.json `footerText` field contains the typo; the footer component uses `company.serviceAreas` array instead (which spells it correctly).
2. Copyright renders as `© {new Date().getFullYear()} Hatcher Landscape Construction` — never hardcoded "2021".
3. The 24-checkbox form is gone — replaced by the 4-step logic form. The spec is archived in `content/pages/contact.md` for reference.
4. `/book-online` route is never created — the 301 redirect in `next.config.ts` sends anyone with a bookmark to `/contact`.
5. The outdoor lighting content from `content/pages/outdoor-lighting.md` and its `lightingTypes` from `content/data/services.json` are incorporated into the `ServiceCard` for outdoor-lighting using shadcn/ui Accordion.
6. Project work items for the 4 projects without descriptions (Bel Air Knolls, Olive Mill Road, Dolores Ave., Mesa) will be written during Phase 2 — placeholder: "Gallery of completed work" with `workItems: []` renders a graceful empty state, not an error.

---

This architecture gives Ben Hatcher a site that is fast (static generation, AVIF images, priority LCP image), findable (JSON-LD, hyper-local landing pages, corrected sitemap), and positioned for the luxury market (Playfair Display editorial type, Coastal Agrarian Luxury palette, cinematic hero, Before/After sliders). Every component, route, and data source maps directly to files that exist in this repository today.
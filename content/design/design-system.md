# Hatcher Landscape Construction -- Design System & UX Specification

> Implementation-ready design system for the "Coastal Agrarian Luxury" website rebuild.
> Stack: Next.js 14+ (App Router), TypeScript, Tailwind CSS, shadcn/ui, Framer Motion.
> Last updated: 2026-02-17

---

## Table of Contents

1. [Color System](#1-color-system)
2. [Typography System](#2-typography-system)
3. [Spacing & Layout](#3-spacing--layout)
4. [Component Design Specs](#4-component-design-specs)
5. [Animation & Motion](#5-animation--motion)
6. [Responsive Strategy](#6-responsive-strategy)
7. [Accessibility](#7-accessibility)
8. [Tailwind Configuration](#8-tailwind-configuration)

---

## 1. Color System

### 1.1 Core Palette -- "Coastal Agrarian Luxury"

| Token | Name | Hex | RGB | Usage |
|-------|------|-----|-----|-------|
| `primary` | Deep Slate Navy | `#2C3E50` | `44, 62, 80` | Headers, navigation, primary text, dark backgrounds |
| `background` | Cloud Dancer | `#F0EEE9` | `240, 238, 233` | Page backgrounds, light sections |
| `accent` | Olive Grove | `#7D8471` | `125, 132, 113` | Secondary elements, tags, badges, nature references |
| `interactive` | Warm Bronze | `#A8896C` | `168, 137, 108` | Buttons, links, hover states, CTAs |

### 1.2 Extended Palette -- Shades & Tints

Each core color requires a full scale for compositional flexibility. These are generated from the base hex, tuned for the warm undertone of the brand.

#### Primary (Deep Slate Navy)

| Token | Hex | Usage |
|-------|-----|-------|
| `primary-50` | `#EBF0F5` | Lightest tint -- hover backgrounds, subtle fills |
| `primary-100` | `#D0DCE6` | Light borders, divider lines |
| `primary-200` | `#A1B8CC` | Disabled states on dark backgrounds |
| `primary-300` | `#7294B3` | Secondary icons, muted labels |
| `primary-400` | `#436F99` | Mid-tone accents, secondary nav items |
| `primary-500` | `#2C3E50` | **Base** -- headlines, nav, footer background |
| `primary-600` | `#243444` | Slightly darker -- hover on dark elements |
| `primary-700` | `#1C2A38` | Deep backgrounds, footer sections |
| `primary-800` | `#14202C` | Darkest usable background |
| `primary-900` | `#0C1620` | Near-black -- high-contrast text on light |
| `primary-950` | `#060B10` | Maximum contrast |

#### Background (Cloud Dancer)

| Token | Hex | Usage |
|-------|-----|-------|
| `background-50` | `#FAFAF9` | Brightest -- card surfaces, modal backgrounds |
| `background-100` | `#F7F6F3` | Alternate section backgrounds |
| `background-200` | `#F0EEE9` | **Base** -- primary page background |
| `background-300` | `#E5E2DB` | Subtle dividers, input borders |
| `background-400` | `#D4D0C7` | Hover backgrounds on off-white surfaces |
| `background-500` | `#B8B3A8` | Placeholder text, disabled elements |

#### Accent (Olive Grove)

| Token | Hex | Usage |
|-------|-----|-------|
| `accent-50` | `#F2F3F0` | Lightest olive tint -- tag backgrounds |
| `accent-100` | `#DFE1DA` | Light badges, subtle highlights |
| `accent-200` | `#BFC3B5` | Secondary borders |
| `accent-300` | `#9FA490` | Muted icons, supporting text |
| `accent-400` | `#7D8471` | **Base** -- tags, secondary buttons, nature accents |
| `accent-500` | `#656B5B` | Hover state for accent elements |
| `accent-600` | `#4D5245` | Active/pressed state |
| `accent-700` | `#353930` | Dark accent for high-contrast pairings |

#### Interactive (Warm Bronze)

| Token | Hex | Usage |
|-------|-----|-------|
| `interactive-50` | `#F8F4F0` | Lightest bronze -- hover surface on cards |
| `interactive-100` | `#EDE4DA` | Light CTA backgrounds |
| `interactive-200` | `#D9C9B5` | Secondary button borders |
| `interactive-300` | `#C1A98E` | Underline accents, decorative rules |
| `interactive-400` | `#A8896C` | **Base** -- primary buttons, links, interactive elements |
| `interactive-500` | `#8F7359` | Hover state on buttons |
| `interactive-600` | `#765D47` | Active/pressed state on buttons |
| `interactive-700` | `#5D4836` | Dark bronze for text links on light backgrounds |

### 1.3 Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `success` | `#4A7C59` | Form success states, confirmation messages (muted forest green) |
| `success-light` | `#E8F0EB` | Success background fills |
| `warning` | `#C49A3C` | Caution alerts, budget threshold notices (warm gold) |
| `warning-light` | `#F9F3E3` | Warning background fills |
| `error` | `#A3453B` | Form validation errors, destructive actions (muted terracotta) |
| `error-light` | `#F5EAEA` | Error background fills |
| `info` | `#4C7FA7` | Informational callouts, tooltips (legacy steel blue -- maintains brand continuity) |
| `info-light` | `#EBF2F8` | Info background fills |

Design note: Semantic colors are intentionally earthy and muted, not the saturated reds/greens of a SaaS app. A luxury landscape site communicates urgency through tone, not through alarm-bell colors.

### 1.4 Text Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `text-primary` | `#1A1A1A` | Headlines, primary body text |
| `text-secondary` | `#4A4A4A` | Supporting copy, descriptions |
| `text-tertiary` | `#7A7A7A` | Captions, metadata, timestamps |
| `text-muted` | `#9B9B9B` | Placeholder text, disabled labels |
| `text-inverse` | `#F0EEE9` | Text on dark backgrounds (Cloud Dancer) |
| `text-inverse-muted` | `#B8B3A8` | Secondary text on dark backgrounds |

### 1.5 Surface Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `surface-page` | `#F0EEE9` | Main page background |
| `surface-card` | `#FAFAF9` | Card surfaces, elevated containers |
| `surface-card-hover` | `#FFFFFF` | Card hover state -- subtly brighter |
| `surface-overlay` | `rgba(44, 62, 80, 0.60)` | Video overlays, modal backdrops |
| `surface-overlay-heavy` | `rgba(44, 62, 80, 0.80)` | Dark overlays for text legibility on video |
| `surface-dark` | `#2C3E50` | Dark section backgrounds (footer, hero) |
| `surface-dark-alt` | `#1C2A38` | Footer bottom bar, deepest dark section |

### 1.6 Border Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `border-default` | `#E5E2DB` | Standard borders, card outlines |
| `border-subtle` | `#EDEBE7` | Very light separators, table rules |
| `border-strong` | `#D4D0C7` | Active input borders, emphasized dividers |
| `border-interactive` | `#A8896C` | Focused input borders, selected states |

### 1.7 Dark Mode Decision

**Decision: No dark mode for v1.**

Rationale:
- The "Coastal Agrarian Luxury" aesthetic depends on the warm Cloud Dancer background and golden-hour photography tones. A dark mode would fundamentally alter the brand's visual personality.
- The target audience (UHNW homeowners, 45-70 age range) is not a demographic that strongly expects dark mode on a portfolio/service site.
- Photography -- the site's primary content -- looks best on warm, neutral backgrounds. Dark backgrounds compete with landscape imagery rather than framing it.
- Development effort is better spent on motion design, performance, and the lead qualification UX.
- If dark mode is ever added (v2+), the `primary-700` through `primary-950` scale provides the foundation for a dark palette, with `interactive-400` and `accent-400` remaining the same on both themes.

---

## 2. Typography System

### 2.1 Font Selection

| Role | Font | Weight Range | Fallback Stack |
|------|------|-------------|----------------|
| **Headlines** | Playfair Display | 400 (Regular), 500 (Medium), 700 (Bold) | `Georgia, "Times New Roman", serif` |
| **Body / UI** | DM Sans | 400 (Regular), 500 (Medium), 700 (Bold) | `"Helvetica Neue", Arial, sans-serif` |

**Why these fonts:**
- **Playfair Display** -- High-contrast serif with sharp, elegant letterforms. Conveys tradition, craftsmanship, and luxury without feeling dated. The organic stress of the letterforms connects to the agrarian theme. Supports italic for editorial emphasis.
- **DM Sans** -- Geometric sans-serif with slightly rounded terminals. Warm and approachable, highly legible at small sizes on screens. Modern without being clinical. Pairs cleanly with Playfair's ornate structure.

### 2.2 Font Loading (next/font)

```tsx
// app/layout.tsx
import { Playfair_Display, DM_Sans } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased bg-background text-text-primary">
        {children}
      </body>
    </html>
  );
}
```

**Tailwind font family config:**

```ts
// tailwind.config.ts (partial)
fontFamily: {
  heading: ['var(--font-playfair)', 'Georgia', '"Times New Roman"', 'serif'],
  body: ['var(--font-dm-sans)', '"Helvetica Neue"', 'Arial', 'sans-serif'],
},
```

### 2.3 Type Scale

All sizes use a modular scale based on a 1.250 ratio (Major Third) with a 16px base. Line heights and letter spacing are tuned for each level.

#### Display (Hero / Statement Text)

| Token | Font | Size (mobile) | Size (desktop) | Line Height | Letter Spacing | Weight | Tailwind Class |
|-------|------|---------------|----------------|-------------|----------------|--------|----------------|
| `display-1` | Playfair | 40px / 2.5rem | 72px / 4.5rem | 1.05 | -0.02em | 400 | `font-heading text-[2.5rem] md:text-[4.5rem] leading-[1.05] tracking-[-0.02em]` |
| `display-2` | Playfair | 36px / 2.25rem | 56px / 3.5rem | 1.1 | -0.015em | 400 | `font-heading text-[2.25rem] md:text-[3.5rem] leading-[1.1] tracking-[-0.015em]` |

#### Headings

| Token | Font | Size (mobile) | Size (desktop) | Line Height | Letter Spacing | Weight | Tailwind Class |
|-------|------|---------------|----------------|-------------|----------------|--------|----------------|
| `h1` | Playfair | 32px / 2rem | 48px / 3rem | 1.15 | -0.01em | 400 | `font-heading text-[2rem] md:text-[3rem] leading-[1.15] tracking-[-0.01em]` |
| `h2` | Playfair | 28px / 1.75rem | 40px / 2.5rem | 1.2 | -0.005em | 400 | `font-heading text-[1.75rem] md:text-[2.5rem] leading-[1.2] tracking-[-0.005em]` |
| `h3` | Playfair | 24px / 1.5rem | 32px / 2rem | 1.25 | 0em | 500 | `font-heading text-[1.5rem] md:text-[2rem] leading-[1.25] font-medium` |
| `h4` | DM Sans | 20px / 1.25rem | 24px / 1.5rem | 1.3 | 0em | 700 | `font-body text-[1.25rem] md:text-[1.5rem] leading-[1.3] font-bold` |
| `h5` | DM Sans | 18px / 1.125rem | 20px / 1.25rem | 1.4 | 0.01em | 700 | `font-body text-[1.125rem] md:text-[1.25rem] leading-[1.4] tracking-[0.01em] font-bold` |
| `h6` | DM Sans | 16px / 1rem | 18px / 1.125rem | 1.4 | 0.02em | 700 | `font-body text-base md:text-[1.125rem] leading-[1.4] tracking-[0.02em] font-bold` |

#### Body Text

| Token | Font | Size | Line Height | Letter Spacing | Weight | Tailwind Class |
|-------|------|------|-------------|----------------|--------|----------------|
| `body-lg` | DM Sans | 18px / 1.125rem | 1.7 | 0em | 400 | `font-body text-lg leading-[1.7]` |
| `body` | DM Sans | 16px / 1rem | 1.7 | 0em | 400 | `font-body text-base leading-[1.7]` |
| `body-sm` | DM Sans | 14px / 0.875rem | 1.6 | 0.005em | 400 | `font-body text-sm leading-[1.6] tracking-[0.005em]` |

#### Utility Text

| Token | Font | Size | Line Height | Letter Spacing | Weight | Tailwind Class |
|-------|------|------|-------------|----------------|--------|----------------|
| `overline` | DM Sans | 12px / 0.75rem | 1.4 | 0.12em | 700 | `font-body text-xs leading-[1.4] tracking-[0.12em] uppercase font-bold` |
| `caption` | DM Sans | 12px / 0.75rem | 1.5 | 0.01em | 400 | `font-body text-xs leading-[1.5] tracking-[0.01em]` |
| `label` | DM Sans | 14px / 0.875rem | 1.4 | 0.02em | 500 | `font-body text-sm leading-[1.4] tracking-[0.02em] font-medium` |
| `nav-link` | DM Sans | 14px / 0.875rem | 1 | 0.06em | 500 | `font-body text-sm leading-none tracking-[0.06em] uppercase font-medium` |

#### Editorial (For Case Study Narratives, Journal Posts)

| Token | Font | Size | Line Height | Letter Spacing | Weight | Tailwind Class |
|-------|------|------|-------------|----------------|--------|----------------|
| `editorial-lead` | Playfair Italic | 22px / 1.375rem | 1.6 | 0em | 400 | `font-heading italic text-[1.375rem] leading-[1.6]` |
| `editorial-body` | DM Sans | 17px / 1.0625rem | 1.8 | 0.005em | 400 | `font-body text-[1.0625rem] leading-[1.8] tracking-[0.005em]` |
| `editorial-quote` | Playfair Italic | 28px / 1.75rem | 1.4 | -0.005em | 400 | `font-heading italic text-[1.75rem] leading-[1.4] tracking-[-0.005em]` |

### 2.4 Responsive Type Scaling Strategy

Use Tailwind's responsive prefixes for type scaling rather than CSS `clamp()`. This gives precise control at each breakpoint and is more predictable for QA.

```
Mobile (< 768px):  Use mobile sizes from the table above
Tablet (768px+):   Intermediate -- use md: prefix, sized between mobile and desktop
Desktop (1024px+): Use desktop sizes from the table above, via lg: prefix
Large (1280px+):   Display text may scale up one additional step via xl: prefix
```

Example for an H1:
```html
<h1 class="font-heading text-[2rem] md:text-[2.5rem] lg:text-[3rem] leading-[1.15] tracking-[-0.01em]">
  Architectural Landscapes for the Santa Barbara Lifestyle
</h1>
```

For Display-1 hero headings, add an `xl:` breakpoint:
```html
<h1 class="font-heading text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] leading-[1.05] tracking-[-0.02em]">
  Crafting Outdoor Legacy
</h1>
```

---

## 3. Spacing & Layout

### 3.1 Spacing Scale

Use Tailwind's default spacing scale (4px base unit). The following are the primary tokens used across the design system:

| Token | Value | Common Usage |
|-------|-------|-------------|
| `1` | 4px | Tight inline spacing, icon gaps |
| `2` | 8px | Tight element spacing, badge padding |
| `3` | 12px | Button padding-y, form field padding |
| `4` | 16px | Card padding (compact), list item gaps |
| `5` | 20px | Standard element gaps |
| `6` | 24px | Card padding (standard), section sub-gaps |
| `8` | 32px | Section content gaps, card padding (generous) |
| `10` | 40px | Major element spacing |
| `12` | 48px | Section breaks (mobile) |
| `16` | 64px | Section padding-y (mobile) |
| `20` | 80px | Section padding-y (tablet) |
| `24` | 96px | Section padding-y (desktop) |
| `32` | 128px | Hero section padding, major visual breaks |

### 3.2 Grid System

**Max-widths:**

| Token | Value | Usage |
|-------|-------|-------|
| `max-w-screen-sm` | 640px | Single-column content (blog posts, forms) |
| `max-w-screen-md` | 768px | Narrow content sections |
| `max-w-screen-lg` | 1024px | Standard content width |
| `max-w-screen-xl` | 1280px | Wide content, project grids |
| `max-w-[1440px]` | 1440px | Maximum site content width |
| Full bleed | 100vw | Hero videos, full-width imagery |

**Container pattern:**

```html
<!-- Standard section container -->
<section class="px-5 md:px-8 lg:px-12">
  <div class="mx-auto max-w-[1440px]">
    <!-- Content -->
  </div>
</section>

<!-- Narrow content (prose, forms) -->
<section class="px-5 md:px-8 lg:px-12">
  <div class="mx-auto max-w-screen-md">
    <!-- Content -->
  </div>
</section>
```

**Grid columns:**

```html
<!-- 2-column (services, about) -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

<!-- 3-column (project cards, features) -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">

<!-- 4-column (logo grid, trust badges) -->
<div class="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">

<!-- Asymmetric (text + image) -->
<div class="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-16 items-center">
```

### 3.3 Section Rhythm

Each major page section follows a consistent vertical rhythm:

```html
<section class="py-16 md:py-20 lg:py-24">
  <!-- Overline label -->
  <p class="font-body text-xs tracking-[0.12em] uppercase font-bold text-accent-400 mb-4">
    Our Portfolio
  </p>
  <!-- Section heading -->
  <h2 class="font-heading text-[1.75rem] md:text-[2.5rem] leading-[1.2] tracking-[-0.005em] text-primary-500 mb-6">
    Landscapes That Define Estates
  </h2>
  <!-- Section description -->
  <p class="font-body text-lg leading-[1.7] text-text-secondary max-w-screen-md mb-12 md:mb-16">
    Description text...
  </p>
  <!-- Section content (grid, cards, etc.) -->
  <div class="grid ...">
    ...
  </div>
</section>
```

### 3.4 Responsive Breakpoints

| Breakpoint | Width | Tailwind Prefix | Primary Changes |
|-----------|-------|-----------------|-----------------|
| Base | 0-639px | (none) | Single column, stacked layout, hamburger nav |
| `sm` | 640px | `sm:` | Minor refinements, 2-col grids for small items |
| `md` | 768px | `md:` | 2-column grids, expanded padding, type scaling step 1 |
| `lg` | 1024px | `lg:` | 3-column grids, inline navigation, type scaling step 2 |
| `xl` | 1280px | `xl:` | Display type final scale, maximum grid width |
| `2xl` | 1536px | `2xl:` | Extra breathing room, wider gutters |

---

## 4. Component Design Specs

### 4.1 Cinematic Hero

The homepage hero is the first impression. It must communicate luxury, craftsmanship, and place within the first 2 seconds.

#### Layout Structure

```
+------------------------------------------------------------------+
|  [Video Background - 100vw x 100vh]                              |
|  [Poster Image Fallback]                                         |
|                                                                  |
|  +--- Gradient Overlay (bottom-heavy) -------------------------+ |
|  |                                                              | |
|  |   [Overline: "ESTATE LANDSCAPE ARCHITECTURE"]                | |
|  |   [Display Heading: "Crafting Outdoor Legacy"]               | |
|  |   [Subheading: "Architectural landscapes..."]                | |
|  |                                                              | |
|  |   [Primary CTA: "Begin Your Consultation"]                   | |
|  |   [Secondary CTA: "View Our Portfolio"]                      | |
|  |                                                              | |
|  +--------------------------------------------------------------+ |
|                                                                  |
|  [Scroll Indicator - animated chevron at bottom center]          |
+------------------------------------------------------------------+
```

#### Video Specifications

| Property | Value |
|----------|-------|
| Format | WebM (primary), MP4 (fallback) |
| Resolution | 1920x1080 minimum, 2560x1440 preferred |
| Framerate | 24fps (cinematic) or 30fps |
| Duration | 15-30 seconds, seamless loop |
| Compression | CRF 28-32, target < 8MB for fast loading |
| Audio | None (muted, no audio track in file) |
| Content | Drone flyover of a completed estate project, golden hour |
| CDN | Serve from Vercel Edge or Cloudflare R2 |

#### Poster Image

| Property | Value |
|----------|-------|
| Format | WebP (with JPEG fallback) |
| Resolution | 2560x1440 |
| File size | < 200KB (heavily optimized) |
| Content | Best single frame from the video -- should work as a standalone hero image |
| Loading | `<img>` with `fetchpriority="high"`, loaded before video begins streaming |

#### Overlay Treatment

```css
/* Gradient overlay -- dark from bottom, transparent at top */
background: linear-gradient(
  to top,
  rgba(44, 62, 80, 0.85) 0%,      /* primary-500 at 85% */
  rgba(44, 62, 80, 0.50) 40%,      /* Transition zone */
  rgba(44, 62, 80, 0.15) 70%,      /* Mostly transparent */
  rgba(44, 62, 80, 0.05) 100%      /* Nearly clear at top */
);
```

Tailwind implementation:
```html
<section class="relative h-screen w-full overflow-hidden">
  <!-- Poster image (loads instantly) -->
  <img
    src="/hero-poster.webp"
    alt=""
    class="absolute inset-0 w-full h-full object-cover"
    fetchpriority="high"
  />

  <!-- Video (loads after page) -->
  <video
    autoPlay
    muted
    loop
    playsInline
    preload="none"
    poster="/hero-poster.webp"
    class="absolute inset-0 w-full h-full object-cover"
  >
    <source src="/hero.webm" type="video/webm" />
    <source src="/hero.mp4" type="video/mp4" />
  </video>

  <!-- Gradient overlay -->
  <div class="absolute inset-0 bg-gradient-to-t from-primary-500/85 via-primary-500/30 to-primary-500/5" />

  <!-- Content -->
  <div class="relative z-10 flex flex-col justify-end h-full px-5 md:px-8 lg:px-12 pb-24 md:pb-32">
    <div class="max-w-[1440px] mx-auto w-full">
      <p class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300 mb-4">
        Estate Landscape Architecture
      </p>
      <h1 class="font-heading text-[2.5rem] md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5rem] leading-[1.05] tracking-[-0.02em] text-text-inverse max-w-4xl">
        Crafting Outdoor Legacy
      </h1>
      <p class="font-body text-lg md:text-xl leading-[1.6] text-text-inverse-muted max-w-2xl mt-5">
        Architectural landscapes for Santa Barbara's finest estates.
        Veteran-crafted. Fire-resilient. Timeless.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 mt-8">
        <a href="/contact" class="btn-primary">Begin Your Consultation</a>
        <a href="/projects" class="btn-secondary-light">View Our Portfolio</a>
      </div>
    </div>
  </div>

  <!-- Scroll indicator -->
  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
    <svg class="w-6 h-6 text-text-inverse/60" ...><!-- Chevron down --></svg>
  </div>
</section>
```

#### Mobile Considerations
- On viewports < 768px, the video may be replaced with a static optimized image to save bandwidth and battery. Use a `<picture>` element or conditionally render with `useMediaQuery`.
- Text stacks vertically; display heading scales down to 2.5rem.
- CTAs stack full-width on mobile (`flex-col`).
- Scroll indicator is hidden on short viewports (< 600px height).

---

### 4.2 Project Gallery

#### Grid Layout

The project gallery uses a masonry-inspired grid with consistent column widths but variable row heights based on image aspect ratios.

```
Desktop (lg+):     3 columns, gap-6
Tablet (md):       2 columns, gap-6
Mobile:            1 column, gap-5

Max width:         1440px
```

#### Card Structure

```
+------------------------------------------+
|  [Project Image - 4:3 or 3:2 aspect]     |
|  [Hover: Image scales 1.05, overlay      |
|   slides up with project name + CTA]     |
+------------------------------------------+
|  [Overline: "MONTECITO"]                 |
|  [Title: "Isabella Lane Estate"]          |
|  [Tags: "Hardscape" "Lighting" "Planting"]|
+------------------------------------------+
```

```html
<article class="group cursor-pointer">
  <!-- Image container -->
  <div class="relative overflow-hidden rounded-sm aspect-[4/3]">
    <img
      src="..."
      alt="Isabella Lane Estate project"
      class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
    <!-- Hover overlay -->
    <div class="absolute inset-0 bg-primary-500/0 group-hover:bg-primary-500/50 transition-colors duration-500 flex items-end p-6">
      <div class="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <p class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300">
          Montecito
        </p>
        <h3 class="font-heading text-[1.5rem] leading-[1.25] text-text-inverse mt-1">
          Isabella Lane Estate
        </h3>
        <span class="inline-flex items-center gap-1.5 text-text-inverse/80 text-sm mt-3">
          View Project
          <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" ...>
            <!-- Arrow right -->
          </svg>
        </span>
      </div>
    </div>
  </div>

  <!-- Card metadata (visible below image) -->
  <div class="mt-4">
    <p class="font-body text-xs tracking-[0.12em] uppercase font-bold text-accent-400">
      Montecito
    </p>
    <h3 class="font-heading text-[1.25rem] md:text-[1.5rem] leading-[1.25] text-primary-500 mt-1">
      Isabella Lane Estate
    </h3>
    <div class="flex flex-wrap gap-2 mt-3">
      <span class="text-xs font-medium text-accent-500 bg-accent-50 px-2.5 py-1 rounded-full">
        Hardscape
      </span>
      <span class="text-xs font-medium text-accent-500 bg-accent-50 px-2.5 py-1 rounded-full">
        Lighting
      </span>
    </div>
  </div>
</article>
```

#### Filter UI

A horizontal filter bar above the grid allows filtering by project category. Uses a pill-toggle pattern, not a dropdown.

```html
<div class="flex flex-wrap gap-2 mb-10">
  <button class="px-4 py-2 text-sm font-medium tracking-[0.02em] rounded-full
                 bg-primary-500 text-text-inverse transition-colors">
    All Projects
  </button>
  <button class="px-4 py-2 text-sm font-medium tracking-[0.02em] rounded-full
                 border border-border-default text-text-secondary
                 hover:border-interactive-400 hover:text-interactive-500 transition-colors">
    Estate
  </button>
  <button class="px-4 py-2 text-sm font-medium tracking-[0.02em] rounded-full
                 border border-border-default text-text-secondary
                 hover:border-interactive-400 hover:text-interactive-500 transition-colors">
    Fire-Resilient
  </button>
  <!-- More filters: Modern, Lighting, Water-Wise -->
</div>
```

Active filter state: `bg-primary-500 text-text-inverse border-primary-500`
Inactive filter state: `border-border-default text-text-secondary bg-transparent`
Hover (inactive): `border-interactive-400 text-interactive-500`

Filter transitions should animate the grid items with a stagger (see Section 5, Animation).

---

### 4.3 Before/After Slider

An interactive comparison slider for project case study pages showing transformation.

#### Interaction Design

| Behavior | Desktop | Mobile |
|----------|---------|--------|
| Drag handle | Click and drag horizontally | Touch and drag horizontally |
| Initial position | 50% (centered) | 50% (centered) |
| Auto-reveal | Optional: on scroll-into-view, animate from 20% to 50% | Same |
| Keyboard | Left/Right arrow keys move handle 5% per press | N/A |
| Boundary | Clamped to 5%-95% (never fully hides either image) | Same |

#### Visual Specifications

```
+---------------------------------------------------+
|  BEFORE (left side)   |   AFTER (right side)      |
|                       |                            |
|  [Image A]        [Handle]     [Image B]           |
|                    |  ||  |                        |
|  "BEFORE" label   |  ||  |   "AFTER" label        |
|                    |  ||  |                        |
+---------------------------------------------------+
```

Handle design:
- Vertical line: 2px wide, `bg-white` with `shadow-lg`
- Center circle: 40px diameter, `bg-white`, `shadow-xl`, contains left/right arrow icons
- Circle border: `ring-2 ring-white/50`

```html
<div class="relative overflow-hidden rounded-sm aspect-[16/10] select-none touch-none">
  <!-- After image (full width, underneath) -->
  <img src="/project-after.webp" alt="After renovation"
       class="absolute inset-0 w-full h-full object-cover" />

  <!-- Before image (clipped by slider position) -->
  <div class="absolute inset-0 overflow-hidden" style="width: var(--slider-pos, 50%)">
    <img src="/project-before.webp" alt="Before renovation"
         class="absolute inset-0 w-full h-full object-cover"
         style="min-width: calc(100vw)" />
  </div>

  <!-- Labels -->
  <span class="absolute top-4 left-4 bg-primary-500/70 text-text-inverse text-xs
               tracking-[0.08em] uppercase font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
    Before
  </span>
  <span class="absolute top-4 right-4 bg-interactive-400/70 text-text-inverse text-xs
               tracking-[0.08em] uppercase font-bold px-3 py-1.5 rounded-full backdrop-blur-sm">
    After
  </span>

  <!-- Drag handle -->
  <div class="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg cursor-ew-resize z-10"
       style="left: var(--slider-pos, 50%)">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                w-10 h-10 bg-white rounded-full shadow-xl ring-2 ring-white/50
                flex items-center justify-center">
      <svg class="w-5 h-5 text-primary-500" ...><!-- Left/right arrows --></svg>
    </div>
  </div>
</div>
```

#### Mobile Touch Support
- Use `onPointerDown`, `onPointerMove`, `onPointerUp` for unified mouse/touch handling.
- Apply `touch-action: none` on the slider container to prevent scroll interference.
- Add a subtle haptic-style visual pulse on first touch (scale the handle 1.1x briefly).
- Ensure minimum 44px touch target on the handle circle.

---

### 4.4 Service Cards

#### Layout

Services page uses a 2-column grid on tablet, 3-column on desktop, single column on mobile. Each card links to a detailed service anchor or expanded section.

#### Card Structure

```
+------------------------------------------+
|  [Icon - 48px, Olive Grove color]        |
|                                          |
|  [Service Name: "Design & Build"]         |
|  [Description: 2-3 lines max]             |
|                                          |
|  [Learn More link with arrow]             |
+------------------------------------------+
```

```html
<div class="group p-6 md:p-8 bg-surface-card rounded-sm border border-border-subtle
            hover:border-interactive-300 hover:shadow-lg transition-all duration-300">
  <!-- Icon -->
  <div class="w-12 h-12 flex items-center justify-center rounded-sm bg-accent-50
              text-accent-400 group-hover:bg-interactive-50 group-hover:text-interactive-400
              transition-colors duration-300 mb-5">
    <svg class="w-6 h-6" ...><!-- Service icon --></svg>
  </div>

  <!-- Content -->
  <h3 class="font-heading text-[1.25rem] md:text-[1.5rem] leading-[1.25] text-primary-500 mb-3">
    Design & Build
  </h3>
  <p class="font-body text-base leading-[1.7] text-text-secondary mb-5 line-clamp-3">
    From initial concept through final planting, we manage every phase of your landscape
    transformation with architectural precision.
  </p>

  <!-- Link -->
  <span class="inline-flex items-center gap-1.5 text-interactive-400 font-medium text-sm
               group-hover:text-interactive-500 transition-colors">
    Learn More
    <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" ...>
      <!-- Arrow right -->
    </svg>
  </span>
</div>
```

#### Hover State
- Border transitions from `border-subtle` to `border-interactive-300`
- Subtle lift with `shadow-lg`
- Icon background shifts from olive to bronze tint
- Arrow slides right 4px

---

### 4.5 Testimonial Carousel

#### Specifications

| Property | Value |
|----------|-------|
| Auto-play | Yes, 6 seconds per slide |
| Pause | On hover (desktop) and on touch/swipe start (mobile) |
| Transition | Fade + slight translate-x, 600ms ease |
| Indicators | Small dots, centered below carousel |
| Navigation arrows | Left/right chevrons, visible on hover (desktop), always visible (mobile) |

#### Slide Structure

```
+------------------------------------------------------------------+
|                                                                  |
|     [Large decorative quotation mark - Warm Bronze, 20% opacity] |
|                                                                  |
|     "Their attention to detail transformed our property          |
|      beyond what we imagined. The fire-resilient                 |
|      planting plan gave us peace of mind."                       |
|                                                                  |
|     [Divider line - 48px wide, Warm Bronze]                      |
|                                                                  |
|     [Author name: "Beth M."]                                     |
|     [Location: "Montecito Estate"]                               |
|                                                                  |
+------------------------------------------------------------------+
             [ . . o . . ]  (dot indicators)
```

```html
<section class="py-16 md:py-20 lg:py-24 bg-primary-500">
  <div class="max-w-screen-lg mx-auto px-5 md:px-8 lg:px-12 text-center">
    <!-- Decorative quote mark -->
    <svg class="w-16 h-16 mx-auto text-interactive-400/20 mb-8" ...>
      <!-- Large quotation mark -->
    </svg>

    <!-- Quote text -->
    <blockquote class="font-heading italic text-[1.375rem] md:text-[1.75rem] leading-[1.5]
                       text-text-inverse max-w-3xl mx-auto">
      "Their attention to detail transformed our property beyond what we imagined.
      The fire-resilient planting plan gave us peace of mind."
    </blockquote>

    <!-- Divider -->
    <div class="w-12 h-0.5 bg-interactive-400 mx-auto mt-8 mb-6" />

    <!-- Attribution -->
    <p class="font-body text-sm font-bold tracking-[0.06em] uppercase text-interactive-300">
      Beth M.
    </p>
    <p class="font-body text-sm text-text-inverse-muted mt-1">
      Montecito Estate
    </p>

    <!-- Indicators -->
    <div class="flex items-center justify-center gap-2 mt-10" role="tablist">
      <button class="w-2 h-2 rounded-full bg-text-inverse/30 transition-colors"
              role="tab" aria-selected="false" />
      <button class="w-2 h-2 rounded-full bg-text-inverse/30 transition-colors"
              role="tab" aria-selected="false" />
      <button class="w-2.5 h-2.5 rounded-full bg-interactive-400 transition-colors"
              role="tab" aria-selected="true" />
      <button class="w-2 h-2 rounded-full bg-text-inverse/30 transition-colors"
              role="tab" aria-selected="false" />
    </div>
  </div>
</section>
```

---

### 4.6 Contact / Lead Form -- "Velvet Rope" Qualification Flow

A multi-step conversational form that qualifies leads while maintaining a luxury experience. Each step is a single question with visual choices -- never a wall of fields.

#### Flow Architecture

```
Step 1: "What brings you here?"
  - Visual icon cards: Estate Renovation | New Construction | Maintenance | Lighting
  - Single-select

Step 2: "Where is your property located?"
  - Elegant dropdown with location groups
  - Montecito, Hope Ranch, Santa Barbara, Carpinteria, Goleta, Santa Ynez Valley, Other
  - Logic: "Other" triggers a free-text field

Step 3: "What is your anticipated investment?"
  - Styled range cards: $25k-$50k | $50k-$100k | $100k-$250k | $250k+
  - Logic: If < $25k for "Estate Renovation", show polite redirect with referral

Step 4: "When are you hoping to begin?"
  - Timeline cards: Within 1 month | 1-3 months | 3-6 months | Flexible

Step 5: "Tell us about yourself"
  - Name, Email, Phone (required)
  - Message (optional textarea)
  - "How did you hear about us?" (optional dropdown)

Step 6: Confirmation
  - Animated checkmark
  - "Thank you, [Name]. We'll reach out within 24 hours."
  - "In the meantime, explore our portfolio."
```

#### Visual Specs for Form Steps

```html
<!-- Step container -->
<div class="max-w-screen-md mx-auto px-5 md:px-8">
  <!-- Progress indicator -->
  <div class="flex items-center gap-1 mb-12">
    <div class="h-1 flex-1 rounded-full bg-interactive-400" /> <!-- Completed -->
    <div class="h-1 flex-1 rounded-full bg-interactive-400" /> <!-- Completed -->
    <div class="h-1 flex-1 rounded-full bg-interactive-400/40" /> <!-- Current (animated pulse) -->
    <div class="h-1 flex-1 rounded-full bg-border-default" /> <!-- Upcoming -->
    <div class="h-1 flex-1 rounded-full bg-border-default" /> <!-- Upcoming -->
  </div>

  <!-- Step label -->
  <p class="font-body text-xs tracking-[0.12em] uppercase font-bold text-accent-400 mb-3">
    Step 3 of 5
  </p>

  <!-- Question -->
  <h2 class="font-heading text-[1.75rem] md:text-[2.5rem] leading-[1.2] text-primary-500 mb-8">
    What is your anticipated investment?
  </h2>

  <!-- Option cards (single select) -->
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <button class="p-5 rounded-sm border-2 border-border-default text-left
                   hover:border-interactive-400 transition-colors
                   data-[selected=true]:border-interactive-400
                   data-[selected=true]:bg-interactive-50">
      <p class="font-body text-lg font-bold text-primary-500">$25k - $50k</p>
      <p class="font-body text-sm text-text-tertiary mt-1">Garden refresh or lighting project</p>
    </button>
    <!-- More options... -->
  </div>

  <!-- Navigation -->
  <div class="flex items-center justify-between mt-12">
    <button class="text-text-secondary hover:text-primary-500 text-sm font-medium
                   flex items-center gap-1.5 transition-colors">
      <svg class="w-4 h-4" ...><!-- Arrow left --></svg>
      Back
    </button>
    <button class="btn-primary">
      Continue
    </button>
  </div>
</div>
```

#### Step Transitions
- Steps transition with a slide-left animation (300ms, ease-out).
- Going back slides right.
- Use Framer Motion's `AnimatePresence` with `mode="wait"`.

#### Form Validation
- Validate on step completion (when "Continue" is pressed), not on blur.
- Required fields in Step 5 only: Name, Email, Phone.
- Email validation: standard regex pattern.
- Phone: accept any 10+ digit format.
- Error messages appear below the field with `text-error` and a gentle shake animation.

---

### 4.7 Navigation

#### Desktop (lg+)

Sticky transparent header that gains a backdrop blur and background color on scroll.

```
+------------------------------------------------------------------+
| [Logo: "H" icon + "HATCHER"]          [Nav Links]   [CTA Button] |
+------------------------------------------------------------------+
```

| Property | Default (top) | Scrolled (> 50px) |
|----------|---------------|-------------------|
| Background | `transparent` | `bg-background/95 backdrop-blur-md` |
| Height | `80px` | `72px` (slightly compact) |
| Text color | `text-text-inverse` (on hero) | `text-primary-500` |
| Logo | White version | Dark version |
| Border | None | `border-b border-border-subtle` |
| CTA button | `btn-primary-light` (on hero) | `btn-primary` |
| Shadow | None | `shadow-sm` |

Navigation links: `Home, Services, Projects, About, Contact` -- 5 items maximum in the main nav. Additional pages (Water-Wise Rebate, Blog) go in the footer or a "More" dropdown.

```html
<header class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        data-scrolled="false">
  <div class="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
    <nav class="flex items-center justify-between h-20 data-[scrolled=true]:h-[72px] transition-all">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-3">
        <img src="/logo-h-leaf.svg" alt="Hatcher" class="h-10 w-auto" />
        <span class="font-heading text-lg tracking-[0.02em] hidden md:inline">
          HATCHER
        </span>
      </a>

      <!-- Desktop nav links -->
      <div class="hidden lg:flex items-center gap-8">
        <a href="/services" class="font-body text-sm tracking-[0.06em] uppercase font-medium
                                    hover:text-interactive-400 transition-colors">
          Services
        </a>
        <a href="/projects" class="font-body text-sm tracking-[0.06em] uppercase font-medium
                                    hover:text-interactive-400 transition-colors">
          Projects
        </a>
        <a href="/about" class="font-body text-sm tracking-[0.06em] uppercase font-medium
                                 hover:text-interactive-400 transition-colors">
          About
        </a>
        <a href="/contact" class="font-body text-sm tracking-[0.06em] uppercase font-medium
                                   hover:text-interactive-400 transition-colors">
          Contact
        </a>
      </div>

      <!-- CTA + Mobile toggle -->
      <div class="flex items-center gap-4">
        <a href="/contact" class="btn-primary hidden md:inline-flex">
          Book a Consult
        </a>
        <button class="lg:hidden w-10 h-10 flex items-center justify-center"
                aria-label="Open navigation menu">
          <svg class="w-6 h-6" ...><!-- Hamburger icon --></svg>
        </button>
      </div>
    </nav>
  </div>
</header>
```

#### Mobile Drawer (< lg)

A full-screen overlay drawer that slides in from the right.

| Property | Value |
|----------|-------|
| Width | 100vw (full screen) |
| Background | `bg-primary-500` |
| Animation | Slide in from right, 400ms cubic-bezier(0.32, 0.72, 0, 1) |
| Close | X button top-right, tap outside (backdrop), swipe right |
| Nav items | Stacked, large touch targets (56px height minimum) |
| CTA | Full-width primary button at bottom of drawer |

```html
<div class="fixed inset-0 z-50 bg-primary-500 flex flex-col p-6 pt-20"
     role="dialog" aria-label="Navigation menu">
  <!-- Close button -->
  <button class="absolute top-5 right-5 w-10 h-10 flex items-center justify-center
                 text-text-inverse" aria-label="Close menu">
    <svg class="w-6 h-6" ...><!-- X icon --></svg>
  </button>

  <!-- Nav links -->
  <nav class="flex flex-col gap-1 mt-8">
    <a href="/" class="font-heading text-[2rem] leading-[1.3] text-text-inverse py-3
                       hover:text-interactive-300 transition-colors">
      Home
    </a>
    <a href="/services" class="font-heading text-[2rem] leading-[1.3] text-text-inverse py-3
                               hover:text-interactive-300 transition-colors">
      Services
    </a>
    <a href="/projects" class="font-heading text-[2rem] leading-[1.3] text-text-inverse py-3
                               hover:text-interactive-300 transition-colors">
      Projects
    </a>
    <a href="/about" class="font-heading text-[2rem] leading-[1.3] text-text-inverse py-3
                            hover:text-interactive-300 transition-colors">
      About
    </a>
    <a href="/contact" class="font-heading text-[2rem] leading-[1.3] text-text-inverse py-3
                              hover:text-interactive-300 transition-colors">
      Contact
    </a>
  </nav>

  <!-- Bottom section -->
  <div class="mt-auto">
    <a href="/contact" class="btn-primary-light w-full text-center">
      Book a Consultation
    </a>
    <div class="flex items-center justify-center gap-6 mt-8">
      <!-- Social icons -->
      <a href="..." class="text-text-inverse/60 hover:text-text-inverse transition-colors">
        <svg class="w-5 h-5" ...><!-- Instagram --></svg>
      </a>
      <!-- Facebook, LinkedIn, YouTube -->
    </div>
    <p class="text-center text-text-inverse-muted text-xs mt-6">
      (805) 319-5786 | License #1074217
    </p>
  </div>
</div>
```

---

### 4.8 Footer

#### Information Architecture

```
+------------------------------------------------------------------+
|  MAIN FOOTER (bg-primary-500)                                    |
|                                                                  |
|  [Col 1: Brand]           [Col 2: Links]      [Col 3: Contact]  |
|  Logo + tagline           Services             Phone             |
|  Short description        Projects             Email             |
|                           About                Address           |
|                           Contact              License #         |
|                           Water-Wise Rebate                      |
|                           Resources                              |
|                                                                  |
|  [Col 4: Social + Trust]                                         |
|  Instagram  Facebook  LinkedIn  YouTube                          |
|  [Veteran Owned badge]                                           |
|  [BBB A+ badge]                                                  |
|  [BuildZoom 93/100 badge]                                        |
|                                                                  |
+------------------------------------------------------------------+
|  BOTTOM BAR (bg-primary-700)                                     |
|  (c) 2026 Hatcher Landscape Construction. All rights reserved.   |
|  Privacy Policy  |  Sitemap                                      |
+------------------------------------------------------------------+
```

```html
<footer class="bg-primary-500 text-text-inverse">
  <!-- Main footer -->
  <div class="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-20">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

      <!-- Brand column -->
      <div class="lg:col-span-1">
        <a href="/" class="flex items-center gap-3 mb-5">
          <img src="/logo-h-leaf-white.svg" alt="Hatcher" class="h-10 w-auto" />
          <div>
            <span class="font-heading text-lg tracking-[0.02em] block">HATCHER</span>
            <span class="font-body text-[10px] tracking-[0.15em] uppercase text-text-inverse-muted">
              landscape construction
            </span>
          </div>
        </a>
        <p class="font-body text-sm leading-[1.7] text-text-inverse-muted max-w-xs">
          Architectural landscapes for Santa Barbara's finest estates.
          Veteran-owned. 20+ years of craftsmanship.
        </p>
      </div>

      <!-- Navigation column -->
      <div>
        <h4 class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300 mb-5">
          Explore
        </h4>
        <nav class="flex flex-col gap-3">
          <a href="/services" class="font-body text-sm text-text-inverse-muted hover:text-text-inverse transition-colors">
            Services
          </a>
          <a href="/projects" class="font-body text-sm text-text-inverse-muted hover:text-text-inverse transition-colors">
            Projects
          </a>
          <a href="/about" class="font-body text-sm text-text-inverse-muted hover:text-text-inverse transition-colors">
            About
          </a>
          <a href="/contact" class="font-body text-sm text-text-inverse-muted hover:text-text-inverse transition-colors">
            Contact
          </a>
          <a href="/water-wise-rebate" class="font-body text-sm text-text-inverse-muted hover:text-text-inverse transition-colors">
            Water-Wise Rebate
          </a>
        </nav>
      </div>

      <!-- Contact column -->
      <div>
        <h4 class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300 mb-5">
          Contact
        </h4>
        <div class="flex flex-col gap-3 font-body text-sm text-text-inverse-muted">
          <a href="tel:+18053195786" class="hover:text-text-inverse transition-colors">
            (805) 319-5786
          </a>
          <a href="mailto:ben@hatcherSB.com" class="hover:text-text-inverse transition-colors">
            ben@hatcherSB.com
          </a>
          <p>Santa Barbara, CA 93111</p>
          <p class="text-xs mt-2">License #1074217 (C27)</p>
        </div>

        <h4 class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300 mt-8 mb-4">
          Service Areas
        </h4>
        <p class="font-body text-sm text-text-inverse-muted">
          Santa Barbara, Montecito, Carpinteria, Goleta, Santa Ynez Valley
        </p>
      </div>

      <!-- Social + Trust column -->
      <div>
        <h4 class="font-body text-xs tracking-[0.12em] uppercase font-bold text-interactive-300 mb-5">
          Follow Us
        </h4>
        <div class="flex items-center gap-4 mb-8">
          <a href="https://instagram.com/hatcherlandscape805"
             class="w-10 h-10 rounded-full border border-text-inverse/20 flex items-center justify-center
                    text-text-inverse/60 hover:text-text-inverse hover:border-text-inverse/40 transition-colors"
             aria-label="Instagram">
            <svg class="w-5 h-5" ...><!-- Instagram icon --></svg>
          </a>
          <!-- Facebook, LinkedIn, YouTube -- same pattern -->
        </div>

        <!-- Trust badges -->
        <div class="flex flex-col gap-4">
          <div class="flex items-center gap-3 text-sm text-text-inverse-muted">
            <svg class="w-5 h-5 text-interactive-300 shrink-0" ...><!-- Shield icon --></svg>
            Veteran Owned & Operated
          </div>
          <div class="flex items-center gap-3 text-sm text-text-inverse-muted">
            <svg class="w-5 h-5 text-interactive-300 shrink-0" ...><!-- Star icon --></svg>
            BBB A+ Rating
          </div>
          <div class="flex items-center gap-3 text-sm text-text-inverse-muted">
            <svg class="w-5 h-5 text-interactive-300 shrink-0" ...><!-- Award icon --></svg>
            BuildZoom 93/100
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Bottom bar -->
  <div class="bg-primary-700 py-5">
    <div class="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12
                flex flex-col md:flex-row items-center justify-between gap-3">
      <p class="font-body text-xs text-text-inverse-muted">
        &copy; 2026 Hatcher Landscape Construction. All rights reserved.
      </p>
      <div class="flex items-center gap-4">
        <a href="/privacy" class="font-body text-xs text-text-inverse-muted hover:text-text-inverse transition-colors">
          Privacy Policy
        </a>
        <span class="text-text-inverse/20">|</span>
        <a href="/sitemap" class="font-body text-xs text-text-inverse-muted hover:text-text-inverse transition-colors">
          Sitemap
        </a>
      </div>
    </div>
  </div>
</footer>
```

---

### 4.9 CTA Patterns

#### Primary Button (Warm Bronze)

The main conversion action. Used for "Book a Consult", "Begin Your Consultation", "Continue" in forms.

```css
/* btn-primary */
.btn-primary {
  @apply inline-flex items-center justify-center
         px-7 py-3.5
         bg-interactive-400 text-white
         font-body text-sm font-bold tracking-[0.04em] uppercase
         rounded-sm
         hover:bg-interactive-500
         active:bg-interactive-600
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-interactive-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background
         transition-colors duration-200
         disabled:opacity-50 disabled:cursor-not-allowed;
}
```

#### Primary Button Light (For dark backgrounds)

```css
/* btn-primary-light */
.btn-primary-light {
  @apply inline-flex items-center justify-center
         px-7 py-3.5
         bg-white text-primary-500
         font-body text-sm font-bold tracking-[0.04em] uppercase
         rounded-sm
         hover:bg-background-200
         active:bg-background-300
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-500
         transition-colors duration-200;
}
```

#### Secondary Button (Outline)

Used for "View Our Portfolio", "Learn More", secondary actions.

```css
/* btn-secondary */
.btn-secondary {
  @apply inline-flex items-center justify-center
         px-7 py-3.5
         bg-transparent text-primary-500
         border border-primary-500
         font-body text-sm font-bold tracking-[0.04em] uppercase
         rounded-sm
         hover:bg-primary-500 hover:text-white
         active:bg-primary-600
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background
         transition-colors duration-200;
}
```

#### Secondary Button Light (For dark backgrounds)

```css
/* btn-secondary-light */
.btn-secondary-light {
  @apply inline-flex items-center justify-center
         px-7 py-3.5
         bg-transparent text-white
         border border-white/40
         font-body text-sm font-bold tracking-[0.04em] uppercase
         rounded-sm
         hover:bg-white/10 hover:border-white/60
         active:bg-white/20
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-500
         transition-colors duration-200;
}
```

#### Text Link / Ghost Button

```css
/* btn-ghost */
.btn-ghost {
  @apply inline-flex items-center gap-1.5
         text-interactive-400
         font-body text-sm font-medium
         hover:text-interactive-500
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-interactive-400 focus-visible:rounded-sm
         transition-colors duration-200;
}
```

#### Button Sizes

| Size | Padding | Font Size | Usage |
|------|---------|-----------|-------|
| `sm` | `px-5 py-2.5` | `text-xs` | Inline actions, card CTAs |
| `md` (default) | `px-7 py-3.5` | `text-sm` | Standard CTAs, form buttons |
| `lg` | `px-9 py-4` | `text-sm` | Hero CTAs, standalone page CTAs |

#### Rounded corners

All buttons use `rounded-sm` (4px radius in the Tailwind config). This keeps a clean, architectural line consistent with the luxury aesthetic. Pill-shaped buttons (`rounded-full`) are reserved exclusively for tags and filter pills, not CTAs.

#### CTA Placement Strategy

| Location | CTA Type | Text |
|----------|----------|------|
| Hero | Primary (lg) + Secondary Light (lg) | "Begin Your Consultation" + "View Our Portfolio" |
| Nav header | Primary (sm) | "Book a Consult" |
| End of services section | Primary (md) | "Discuss Your Project" |
| End of project case study | Primary (md) | "Start a Similar Project" |
| Testimonial section | Secondary (md) | "Read More Reviews" |
| Bottom of each page (CTA band) | Primary (lg) | "Ready to Transform Your Property?" |
| Footer | None (footer is informational, not a CTA zone) | -- |
| Mobile nav drawer | Primary Light (lg, full-width) | "Book a Consultation" |

#### Persistent CTA Band

A full-width section that appears near the bottom of every page (above the footer) as a final conversion opportunity:

```html
<section class="py-16 md:py-20 lg:py-24 bg-interactive-50">
  <div class="max-w-screen-lg mx-auto px-5 md:px-8 lg:px-12 text-center">
    <h2 class="font-heading text-[1.75rem] md:text-[2.5rem] leading-[1.2] text-primary-500">
      Ready to Transform Your Property?
    </h2>
    <p class="font-body text-lg leading-[1.7] text-text-secondary mt-4 max-w-2xl mx-auto">
      Every great landscape begins with a conversation. Tell us your vision,
      and we will bring it to life.
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
      <a href="/contact" class="btn-primary btn-lg">Begin Your Consultation</a>
      <a href="tel:+18053195786" class="btn-ghost">
        Or call (805) 319-5786
      </a>
    </div>
  </div>
</section>
```

---

## 5. Animation & Motion

All motion uses **Framer Motion** for React. The motion language should feel unhurried, confident, and organic -- like watching a garden reveal itself at dawn. Avoid anything bouncy, snappy, or attention-seeking.

### 5.1 Global Motion Tokens

```ts
// lib/motion.ts

// Easing curves
export const easing = {
  smooth: [0.25, 0.1, 0.25, 1.0],      // Standard smooth
  decelerate: [0.0, 0.0, 0.2, 1.0],     // Entry animations (elements arriving)
  accelerate: [0.4, 0.0, 1.0, 1.0],     // Exit animations (elements leaving)
  emphasize: [0.2, 0.0, 0.0, 1.0],      // For important reveals
} as const;

// Duration tokens
export const duration = {
  fast: 0.2,       // Micro-interactions (button hover, icon change)
  normal: 0.4,     // Standard transitions (fade, slide)
  slow: 0.6,       // Emphasized transitions (page elements, carousel)
  slower: 0.8,     // Major reveals (hero content, section entrances)
  slowest: 1.2,    // Cinematic (hero sequence, page transitions)
} as const;

// Stagger delays for lists/grids
export const stagger = {
  fast: 0.05,      // Quick succession (nav items)
  normal: 0.1,     // Standard stagger (grid items, list items)
  slow: 0.15,      // Dramatic stagger (service cards, testimonials)
} as const;
```

### 5.2 Page Transitions

Use Framer Motion's `AnimatePresence` wrapping the page layout.

```tsx
// app/template.tsx
"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1.0],
      }}
    >
      {children}
    </motion.div>
  );
}
```

- Page transitions are subtle: a gentle fade with 8px vertical shift.
- No dramatic slides or flips. The content should feel like it is being unveiled, not thrown at the user.
- Duration: 400ms on both entry and exit.

### 5.3 Scroll-Triggered Entrance Animations

Use Framer Motion's `useInView` or `whileInView` for elements that animate when they scroll into the viewport.

#### Fade Up (Default for most elements)

```tsx
// components/motion/FadeUp.tsx
"use client";

import { motion } from "framer-motion";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.0, 0.0, 0.2, 1.0], // decelerate
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

| Property | Value | Notes |
|----------|-------|-------|
| Y offset | 24px | Subtle upward movement |
| Duration | 600ms | Slow enough to notice, fast enough not to block |
| Easing | decelerate `[0, 0, 0.2, 1]` | Starts fast, eases to rest |
| Trigger | `viewport: { once: true, margin: "-80px" }` | Triggers 80px before element enters viewport; fires only once |
| Delay | 0ms default, increase for staggered items | Pass as prop |

#### Slide In (For asymmetric layouts -- text/image pairs)

```tsx
// Slide in from left (for text blocks on left side of image)
<motion.div
  initial={{ opacity: 0, x: -40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0] }}
>

// Slide in from right (for images on right side of text)
<motion.div
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, margin: "-80px" }}
  transition={{ duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0] }}
>
```

#### Staggered Grid (For project cards, service cards)

```tsx
// components/motion/StaggerGrid.tsx
"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.0, 0.0, 0.2, 1.0],
    },
  },
};

export function StaggerGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={item} className={className}>
      {children}
    </motion.div>
  );
}
```

### 5.4 Hover Micro-Interactions

All hover animations use CSS transitions (not Framer Motion) for performance. Framer Motion is reserved for scroll and layout animations.

| Element | Hover Effect | CSS |
|---------|-------------|-----|
| Project card image | Scale 1.05 | `transition-transform duration-700 ease-out hover:scale-105` |
| Project card overlay | Fade in + content slide up | `transition-all duration-500` on overlay and inner content |
| Service card | Border color + shadow lift | `transition-all duration-300` |
| Service card icon | Background color shift | `transition-colors duration-300` |
| Button (primary) | Background darken | `transition-colors duration-200` |
| Button (secondary) | Fill on hover | `transition-colors duration-200` |
| Nav link | Color shift | `transition-colors duration-200` |
| Footer link | Color shift | `transition-colors duration-200` |
| Social icon | Border + icon color brighten | `transition-colors duration-200` |
| CTA arrow | Translate-x 4px | `transition-transform duration-300 group-hover:translate-x-1` |
| Testimonial carousel | Fade + slight translate-x | Framer Motion (see 5.5) |

### 5.5 Carousel Animation

```tsx
// Testimonial slide transition
<AnimatePresence mode="wait">
  <motion.div
    key={currentSlide}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1.0],
    }}
  >
    {/* Slide content */}
  </motion.div>
</AnimatePresence>
```

### 5.6 Loading States

#### Page Loading (Route Transitions)

A thin progress bar at the top of the viewport, using the interactive color.

```html
<!-- Loading bar -->
<div class="fixed top-0 left-0 right-0 z-[100] h-0.5">
  <motion.div
    class="h-full bg-interactive-400"
    initial={{ width: "0%" }}
    animate={{ width: "90%" }}
    transition={{ duration: 2, ease: "easeOut" }}
  />
</div>
```

#### Skeleton Loading (For dynamic content)

Use subtle pulse animations matching the surface colors:

```html
<div class="animate-pulse">
  <div class="aspect-[4/3] rounded-sm bg-background-300" />
  <div class="mt-4 h-3 w-16 rounded bg-background-300" />
  <div class="mt-2 h-5 w-48 rounded bg-background-300" />
</div>
```

#### Image Loading

Images should fade in once loaded. Use next/image's `onLoad` callback with a state toggle:

```tsx
const [loaded, setLoaded] = useState(false);

<Image
  src="..."
  alt="..."
  className={cn(
    "transition-opacity duration-500",
    loaded ? "opacity-100" : "opacity-0"
  )}
  onLoad={() => setLoaded(true)}
/>
```

### 5.7 Reduced Motion

Respect the `prefers-reduced-motion` media query. All animations should have a reduced-motion fallback:

```tsx
// lib/motion.ts
export const reducedMotion = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};
```

In Framer Motion, use `useReducedMotion()`:

```tsx
import { useReducedMotion } from "framer-motion";

function FadeUp({ children }) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduce ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduce ? 0.15 : 0.6,
        ease: shouldReduce ? "linear" : [0, 0, 0.2, 1],
      }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}
```

---

## 6. Responsive Strategy

### 6.1 Mobile-First Principle

All styles are authored for mobile first. Larger breakpoints add or override styles progressively. Never write `max-width` media queries except for edge cases.

### 6.2 Breakpoint Behavior Map

#### Base (0 - 639px) -- Mobile

| Element | Behavior |
|---------|----------|
| Navigation | Hamburger menu, full-screen drawer |
| Hero | Static poster image (no video), stacked CTAs |
| Grid | Single column |
| Typography | Mobile type scale (smaller display/heading sizes) |
| Section padding | `py-16` (64px vertical) |
| Container padding | `px-5` (20px horizontal) |
| Cards | Full-width, stacked |
| Before/After slider | Full-width, touch-optimized |
| Testimonial carousel | Swipeable, indicators visible |
| Footer | Single column, all sections stacked |
| Buttons | Full-width on hero/CTA band, inline elsewhere |
| Images | `object-cover`, aspect ratios enforced |

#### sm (640px) -- Large Mobile / Small Tablet

| Element | Changes |
|---------|---------|
| Grid | 2-column for small items (trust badges, filter pills) |
| Hero CTAs | Side-by-side (`flex-row`) |
| Form option cards | 2-column grid |

#### md (768px) -- Tablet

| Element | Changes |
|---------|---------|
| Navigation | "Book a Consult" CTA visible, nav links still in hamburger |
| Hero | Video may begin loading |
| Grid | 2-column for project cards, service cards |
| Typography | Intermediate type scale |
| Section padding | `py-20` (80px vertical) |
| Container padding | `px-8` (32px horizontal) |
| Footer | 2-column grid |
| Cards | Side-by-side pairs |

#### lg (1024px) -- Desktop

| Element | Changes |
|---------|---------|
| Navigation | Inline horizontal nav links, no hamburger |
| Hero | Video autoplays, full cinematic experience |
| Grid | 3-column for project cards; 2-column for text+image layouts |
| Typography | Desktop type scale |
| Section padding | `py-24` (96px vertical) |
| Container padding | `px-12` (48px horizontal) |
| Footer | 4-column grid |
| Hover effects | All hover states active |
| Before/After slider | Mouse drag + keyboard navigation |

#### xl (1280px) -- Large Desktop

| Element | Changes |
|---------|---------|
| Display type | Final scale step (5rem for Display-1) |
| Container | Approaches max-width 1440px |
| Grid gutters | Wider gaps (`gap-8` to `gap-10`) |
| Images | Higher resolution versions loaded |

#### 2xl (1536px) -- Ultra-wide

| Element | Changes |
|---------|---------|
| Layout | Content remains constrained to 1440px max-width, centered |
| Side padding | May increase for visual breathing room |
| No new breakpoint-specific designs -- just graceful centering |

### 6.3 Touch Considerations

| Pattern | Implementation |
|---------|---------------|
| Touch targets | Minimum 44x44px for all interactive elements (per WCAG) |
| Tap vs Hover | Hover effects are visible-only enhancements -- all information accessible without hover |
| Swipe | Carousel supports horizontal swipe via touch events |
| Before/After | Uses pointer events for unified mouse/touch handling |
| Scroll | No horizontal scroll on any page section. Use `overflow-x-hidden` on body if needed |
| Pinch-to-zoom | Allowed (do not set `user-scalable=no` in viewport meta) |
| Pull-to-refresh | Default browser behavior, do not override |

### 6.4 Image Responsive Strategy

Use `next/image` with `sizes` attribute for all images:

```tsx
// Full-width hero/banner images
<Image
  src="/hero.webp"
  alt="..."
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>

// Grid card images (1-3 columns)
<Image
  src="/project.webp"
  alt="..."
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="object-cover"
/>

// Two-column layout image
<Image
  src="/about.webp"
  alt="..."
  fill
  sizes="(max-width: 1024px) 100vw, 55vw"
  className="object-cover"
/>
```

---

## 7. Accessibility

### 7.1 Color Contrast Ratios

All text/background combinations meet WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text).

| Combination | Foreground | Background | Ratio | Pass |
|-------------|-----------|------------|-------|------|
| Primary text on page | `#1A1A1A` on `#F0EEE9` | -- | 14.2:1 | AAA |
| Secondary text on page | `#4A4A4A` on `#F0EEE9` | -- | 7.6:1 | AAA |
| Tertiary text on page | `#7A7A7A` on `#F0EEE9` | -- | 3.8:1 | AA (large text only) |
| Inverse text on primary | `#F0EEE9` on `#2C3E50` | -- | 9.5:1 | AAA |
| Inverse muted on primary | `#B8B3A8` on `#2C3E50` | -- | 5.2:1 | AA |
| Interactive on page | `#A8896C` on `#F0EEE9` | -- | 3.2:1 | AA (large text only) |
| Interactive (dark) on page | `#5D4836` on `#F0EEE9` | -- | 7.5:1 | AAA |
| White on interactive btn | `#FFFFFF` on `#A8896C` | -- | 3.4:1 | AA (large text, bold) |
| Accent on page | `#7D8471` on `#F0EEE9` | -- | 3.5:1 | AA (large text only) |
| Error on page | `#A3453B` on `#F0EEE9` | -- | 5.0:1 | AA |

**Key decisions based on contrast:**
- The Warm Bronze (`#A8896C`) at 3.2:1 on Cloud Dancer is marginal for body text. Use it only for large text (18px+), bold text (14px+ bold), or decorative elements. For interactive text links in body copy, use `interactive-700` (`#5D4836`) which passes AAA.
- Buttons use white text on the bronze background. At 3.4:1, this meets AA for large/bold text. Since buttons use 14px bold uppercase, this passes. For extra safety, the button text is tracked out and bold.
- The tertiary text color (`#7A7A7A`) at 3.8:1 is used only for non-essential metadata (timestamps, captions). Critical information never uses this color alone.

### 7.2 Focus States

All interactive elements must have visible focus indicators for keyboard navigation. The design uses a **ring** pattern (not outline) that is visible on both light and dark backgrounds.

```css
/* Focus visible pattern -- applied to all interactive elements */
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-interactive-400
focus-visible:ring-offset-2
focus-visible:ring-offset-background

/* On dark backgrounds */
focus-visible:ring-white
focus-visible:ring-offset-primary-500
```

Focus states are only shown for keyboard navigation (`:focus-visible`), not mouse clicks. This maintains the clean aesthetic while ensuring keyboard accessibility.

### 7.3 Keyboard Navigation

| Component | Keyboard Behavior |
|-----------|------------------|
| Navigation | Tab through links; Enter/Space activates; Escape closes mobile drawer |
| Mobile drawer | Focus trapped inside when open; Tab cycles through links; Escape closes |
| Project gallery filter | Tab through pills; Enter/Space selects |
| Before/After slider | Tab to focus handle; Left/Right arrows move 5% per press |
| Testimonial carousel | Tab to focus; Left/Right arrows navigate slides; indicators are tabbable |
| Multi-step form | Tab through options; Enter/Space selects option card; Enter submits step |
| Buttons | Tab to focus; Enter/Space activates |
| Skip link | First tabbable element; skips to `#main-content` |

#### Skip Navigation

```html
<a href="#main-content"
   class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]
          focus:bg-primary-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-sm
          focus:text-sm focus:font-medium">
  Skip to main content
</a>
```

### 7.4 ARIA Patterns

| Component | ARIA Implementation |
|-----------|-------------------|
| Navigation | `<nav aria-label="Main navigation">` |
| Mobile drawer | `role="dialog"`, `aria-label="Navigation menu"`, `aria-modal="true"` |
| Carousel | `role="tablist"` on indicators, `role="tabpanel"` on slides, `aria-roledescription="carousel"` on container |
| Before/After | `role="slider"`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-valuenow="50"`, `aria-label="Before and after comparison"` |
| Project filter | Active filter: `aria-pressed="true"`, `aria-label="Filter projects by Estate"` |
| Form steps | `aria-current="step"` on progress indicator, `role="group"` on option card groups |
| Images | Descriptive `alt` text on all project/service images; decorative images use `alt=""` |
| Video hero | `aria-hidden="true"` on decorative video; key content is in the text overlay |
| Loading states | `aria-busy="true"` on loading containers, `aria-live="polite"` on dynamic content regions |

### 7.5 Semantic HTML Structure

Every page should follow this landmark structure:

```html
<body>
  <a href="#main-content" class="sr-only focus:not-sr-only ...">Skip to main content</a>
  <header>
    <nav aria-label="Main navigation">...</nav>
  </header>
  <main id="main-content">
    <article>...</article>
    <!-- or -->
    <section aria-labelledby="section-heading-id">...</section>
  </main>
  <footer>
    <nav aria-label="Footer navigation">...</nav>
  </footer>
</body>
```

### 7.6 Motion Accessibility

- All animations respect `prefers-reduced-motion` (see Section 5.7).
- Video hero respects `prefers-reduced-motion`: when enabled, show static poster image instead of video.
- Carousel auto-play pauses when `prefers-reduced-motion` is enabled.
- No content depends solely on animation to be understood.

---

## 8. Tailwind Configuration

The complete `tailwind.config.ts` encoding this design system:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── Fonts ──────────────────────────────────────────
      fontFamily: {
        heading: [
          "var(--font-playfair)",
          "Georgia",
          '"Times New Roman"',
          "serif",
        ],
        body: [
          "var(--font-dm-sans)",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
      },

      // ── Colors ─────────────────────────────────────────
      colors: {
        // Core palette
        primary: {
          50: "#EBF0F5",
          100: "#D0DCE6",
          200: "#A1B8CC",
          300: "#7294B3",
          400: "#436F99",
          500: "#2C3E50",
          600: "#243444",
          700: "#1C2A38",
          800: "#14202C",
          900: "#0C1620",
          950: "#060B10",
          DEFAULT: "#2C3E50",
        },
        background: {
          50: "#FAFAF9",
          100: "#F7F6F3",
          200: "#F0EEE9",
          300: "#E5E2DB",
          400: "#D4D0C7",
          500: "#B8B3A8",
          DEFAULT: "#F0EEE9",
        },
        accent: {
          50: "#F2F3F0",
          100: "#DFE1DA",
          200: "#BFC3B5",
          300: "#9FA490",
          400: "#7D8471",
          500: "#656B5B",
          600: "#4D5245",
          700: "#353930",
          DEFAULT: "#7D8471",
        },
        interactive: {
          50: "#F8F4F0",
          100: "#EDE4DA",
          200: "#D9C9B5",
          300: "#C1A98E",
          400: "#A8896C",
          500: "#8F7359",
          600: "#765D47",
          700: "#5D4836",
          DEFAULT: "#A8896C",
        },

        // Semantic
        success: {
          DEFAULT: "#4A7C59",
          light: "#E8F0EB",
        },
        warning: {
          DEFAULT: "#C49A3C",
          light: "#F9F3E3",
        },
        error: {
          DEFAULT: "#A3453B",
          light: "#F5EAEA",
        },
        info: {
          DEFAULT: "#4C7FA7",
          light: "#EBF2F8",
        },

        // Text
        "text-primary": "#1A1A1A",
        "text-secondary": "#4A4A4A",
        "text-tertiary": "#7A7A7A",
        "text-muted": "#9B9B9B",
        "text-inverse": "#F0EEE9",
        "text-inverse-muted": "#B8B3A8",

        // Surfaces
        "surface-page": "#F0EEE9",
        "surface-card": "#FAFAF9",
        "surface-card-hover": "#FFFFFF",
        "surface-dark": "#2C3E50",
        "surface-dark-alt": "#1C2A38",

        // Borders
        "border-default": "#E5E2DB",
        "border-subtle": "#EDEBE7",
        "border-strong": "#D4D0C7",
        "border-interactive": "#A8896C",
      },

      // ── Border radius ──────────────────────────────────
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "12px",
      },

      // ── Box shadows ────────────────────────────────────
      boxShadow: {
        sm: "0 1px 3px 0 rgba(44, 62, 80, 0.06), 0 1px 2px -1px rgba(44, 62, 80, 0.06)",
        DEFAULT: "0 4px 6px -1px rgba(44, 62, 80, 0.08), 0 2px 4px -2px rgba(44, 62, 80, 0.05)",
        md: "0 6px 12px -2px rgba(44, 62, 80, 0.08), 0 3px 6px -3px rgba(44, 62, 80, 0.05)",
        lg: "0 12px 24px -4px rgba(44, 62, 80, 0.10), 0 4px 8px -4px rgba(44, 62, 80, 0.04)",
        xl: "0 20px 40px -8px rgba(44, 62, 80, 0.12), 0 8px 16px -6px rgba(44, 62, 80, 0.04)",
      },

      // ── Keyframe animations ────────────────────────────
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "progress-bar": {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0, 0, 0.2, 1) forwards",
        "fade-in": "fade-in 0.4s ease forwards",
        "slide-in-right": "slide-in-right 0.6s cubic-bezier(0, 0, 0.2, 1) forwards",
        "progress-bar": "progress-bar 2s ease-out forwards",
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
  ],
};

export default config;
```

---

## Appendix A: Component Checklist for Implementation

| Component | Section | Priority | Complexity |
|-----------|---------|----------|------------|
| Layout (header, footer, container) | 4.7, 4.8 | P0 | Medium |
| CTA Buttons (all variants) | 4.9 | P0 | Low |
| Cinematic Hero | 4.1 | P0 | High |
| Navigation (desktop + mobile) | 4.7 | P0 | Medium |
| Footer | 4.8 | P0 | Low |
| Service Cards | 4.4 | P0 | Low |
| Project Gallery + Filters | 4.2 | P0 | Medium |
| Testimonial Carousel | 4.5 | P1 | Medium |
| Before/After Slider | 4.3 | P1 | High |
| "Velvet Rope" Lead Form | 4.6 | P1 | High |
| FadeUp / Stagger Motion | 5.3 | P1 | Low |
| Page Transitions | 5.2 | P2 | Low |
| Loading States | 5.6 | P2 | Low |
| Skip Navigation | 7.3 | P0 | Low |

## Appendix B: File Structure (Recommended)

```
app/
  layout.tsx               -- Root layout, fonts, global styles
  template.tsx             -- Page transition wrapper
  page.tsx                 -- Homepage
  services/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx -- Individual project case study
  about/page.tsx
  contact/page.tsx         -- "Velvet Rope" form
  water-wise-rebate/page.tsx

components/
  layout/
    Header.tsx
    Footer.tsx
    Container.tsx
    MobileDrawer.tsx
  sections/
    Hero.tsx
    ServiceCards.tsx
    ProjectGallery.tsx
    TestimonialCarousel.tsx
    CTABand.tsx
  ui/
    (shadcn components -- added via CLI only)
  motion/
    FadeUp.tsx
    SlideIn.tsx
    StaggerGrid.tsx
  project/
    BeforeAfterSlider.tsx
    ProjectCard.tsx
    ProjectFilter.tsx
  form/
    VelvetRopeForm.tsx
    FormStep.tsx
    FormProgressBar.tsx
    OptionCard.tsx

lib/
  motion.ts               -- Animation tokens and utilities
  cn.ts                    -- clsx + twMerge utility
  types.ts                 -- Shared TypeScript interfaces

styles/
  globals.css              -- Tailwind directives + button component classes
```

## Appendix C: globals.css Button Layer

```css
/* styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-background text-text-primary font-body antialiased;
  }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center
           px-7 py-3.5
           bg-interactive-400 text-white
           font-body text-sm font-bold tracking-[0.04em] uppercase
           rounded-sm
           hover:bg-interactive-500
           active:bg-interactive-600
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-interactive-400
           focus-visible:ring-offset-2 focus-visible:ring-offset-background
           transition-colors duration-200
           disabled:opacity-50 disabled:cursor-not-allowed;
  }

  .btn-primary-light {
    @apply inline-flex items-center justify-center
           px-7 py-3.5
           bg-white text-primary-500
           font-body text-sm font-bold tracking-[0.04em] uppercase
           rounded-sm
           hover:bg-background-200
           active:bg-background-300
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
           focus-visible:ring-offset-2 focus-visible:ring-offset-primary-500
           transition-colors duration-200;
  }

  .btn-secondary {
    @apply inline-flex items-center justify-center
           px-7 py-3.5
           bg-transparent text-primary-500
           border border-primary-500
           font-body text-sm font-bold tracking-[0.04em] uppercase
           rounded-sm
           hover:bg-primary-500 hover:text-white
           active:bg-primary-600
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500
           focus-visible:ring-offset-2 focus-visible:ring-offset-background
           transition-colors duration-200;
  }

  .btn-secondary-light {
    @apply inline-flex items-center justify-center
           px-7 py-3.5
           bg-transparent text-white
           border border-white/40
           font-body text-sm font-bold tracking-[0.04em] uppercase
           rounded-sm
           hover:bg-white/10 hover:border-white/60
           active:bg-white/20
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white
           focus-visible:ring-offset-2 focus-visible:ring-offset-primary-500
           transition-colors duration-200;
  }

  .btn-ghost {
    @apply inline-flex items-center gap-1.5
           text-interactive-400
           font-body text-sm font-medium
           hover:text-interactive-500
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-interactive-400
           focus-visible:rounded-sm
           transition-colors duration-200;
  }

  .btn-sm {
    @apply px-5 py-2.5 text-xs;
  }

  .btn-lg {
    @apply px-9 py-4;
  }
}
```

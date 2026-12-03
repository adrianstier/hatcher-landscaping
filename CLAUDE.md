> December 2, 2026 implementation update: all 12 public pages now have bespoke Coastal Estate layouts, including six project details. Read `docs/bespoke-implementation.md` for verified source corrections, test results and remaining launch requirements. `content/data/projects.json` and `content/data/media.json` are the current portfolio sources. No commit, push or deployment has occurred.

> December 2, 2026 direction: the user requested the Coastal Estate palette, preservation of the white H and truck navy, and an in-place audit/improvement. `docs/coastal-estate-audit.md` supersedes the earlier palette and proposed stack below. Truck paint match remains unverified. See `docs/content-workflow.md` for the current email handoff and editorial process. No CMS/backend or deployment should be inferred from older plans.

# Hatcher Landscape Construction - Website Rebuild

## Project Overview
Modern website rebuild for Hatcher Landscape Construction (hatchersb.com), a veteran-owned landscaping company in Santa Barbara, CA. Replacing an existing Wix site with a modern Next.js application.

## Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Deployment:** Vercel
- **Forms:** React Hook Form or native form handling (no Wix dependencies)
- **Media:** YouTube embeds for videos, optimized images via next/image

## Content Source of Truth
All website content has been scraped from the original Wix site and organized in this repo. **Always reference these files for copy — do not make up or paraphrase content.**

### Content Files
| Path | What's Inside |
|------|---------------|
| `content/pages/*.md` | Page-by-page website copy (exact text from original site) |
| `content/data/company.json` | Company info, contact, license, social links, service areas |
| `content/data/services.json` | All 12 services with descriptions and icon suggestions |
| `content/data/projects.json` | 6 featured projects with locations and work descriptions |
| `content/data/testimonials.json` | 4 testimonials with author names and highlights |
| `content/brand/brand-guide.md` | Colors, fonts, logo, visual style reference |
| `content/index.md` | Master content index with site architecture and gap analysis |

### Planning Documents (Build Roadmap)
| Path | What's Inside |
|------|---------------|
| `content/strategy/digital-transformation-report.md` | Strategic direction: "Coastal Agrarian Luxury" aesthetic, competitor analysis, automation stack, SEO strategy |
| `content/architecture/technical-architecture.md` | Next.js file structure, component architecture, data layer, page breakdowns, 6-week build sequence |
| `content/design/design-system.md` | Color system, typography (Playfair Display + DM Sans), component specs, Framer Motion animations, accessibility |
| `content/strategy/content-strategy-sitemap.md` | 24-page sitemap, content mapping, service grouping (12→7), lead form spec, 301 redirects, JSON-LD schemas |

### Asset Files
| Path | What's Inside |
|------|---------------|
| `assets/images/` | 138 downloaded images (projects, services, portraits, icons) |
| `assets/screenshots/` | 9 full-page screenshots of original Wix site |
| `assets/raw-data/` | Raw JSON scrape data from Playwright |

### Image Naming Convention
Images are prefixed by the page they came from:
- `homepage_*.png/jpg` — Hero shots, logo, icons
- `about_*.png/jpg` — Ben Hatcher portrait, team photos
- `services_*.jpg` — Service category photos
- `projects_*.jpg` — Before/after project gallery (73 images)
- `outdoor-lighting_*.jpg` — Lighting installation photos
- `water-wise-rebate_*.png` — Rebate program graphics
- `contact_*.png/jpg` — Social icons, background

### Key Assets
- **Logo:** `assets/images/homepage_0.png` (H icon with leaf)
- **Ben Hatcher headshot:** `assets/images/about_10.png`
- **Google Reviews badge:** `assets/images/homepage_4.png`

## Business Information (Quick Reference)
- **Business:** Hatcher Landscape Construction
- **Owner:** Ben Hatcher (veteran, UCSB grad)
- **Phone:** (805) 319-5786
- **Email:** ben@hatcherSB.com
- **Address:** 5534 Capellia Way, Santa Barbara, CA 93111
- **License:** #1074217 (C27 Landscaping, active through 2027)
- **Instagram:** @hatcherlandscape805
- **Service Areas:** Santa Barbara, Montecito, Carpinteria, Goleta, Santa Ynez Valley

## YouTube Videos
1. "Hatcher Landscape Construction BEFORE & AFTER in Goleta, CA" — `ZOdyt7qwVT4`
2. "Before and After Landscape: Atascadero St., Santa Barbara, CA" — `SD3q2DrMdTU`

## Site Architecture (New)
Based on analysis in `content/index.md`:

| Page | Route | Content Source |
|------|-------|---------------|
| Home | `/` | `content/pages/home.md` |
| Services | `/services` | `content/pages/services.md` + `outdoor-lighting.md` |
| Projects | `/projects` | `content/pages/projects.md` + `videos.md` |
| About | `/about` | `content/pages/about.md` |
| Contact | `/contact` | `content/pages/contact.md` |
| Water-Wise Rebate | `/water-wise-rebate` | `content/pages/water-wise-rebate.md` |

### Key Design Decisions
- Merge Outdoor Lighting into Services (was standalone page, not enough content)
- Merge Work Videos into Projects gallery
- Drop Book Online page (was empty/broken on original site)
- Simplify the 24-checkbox contact form
- Add testimonials as a homepage section + standalone page
- Fix "Santa Ynez Vally" typo → "Santa Ynez Valley"
- Update copyright from ©2021

## Brand Colors — "Coastal Agrarian Luxury" Palette (New)
- Deep Slate Navy: `#2C3E50` (primary — headers, nav, dark backgrounds)
- Cloud Dancer: `#F0EEE9` (backgrounds — warm off-white)
- Olive Grove: `#7D8471` (accent — native foliage tones)
- Warm Bronze: `#A8896C` (interactive — buttons, CTAs, hover states)
- Legacy Steel Blue: `#4C7FA7` (retained for logo usage only)
- See `content/design/design-system.md` for full color system with semantic tokens

## Typography (New)
- **Headlines:** Playfair Display (editorial serif)
- **Body:** DM Sans (geometric sans-serif)
- Loaded via `next/font/google` with CSS variables
- See `content/design/design-system.md` for full type scale

## Conventions
- Server components by default; `'use client'` only for interactivity
- Use `@/` path alias for all imports
- Use `next/image` for all images with proper width/height
- Add shadcn/ui components via CLI, never create manually in `components/ui/`
- Run `npm run build` before pushing
- Never commit `.env.local`

# Hatcher Landscape Construction — Website Rebuild

Modern website rebuild for [Hatcher Landscape Construction](https://www.hatchersb.com), a veteran-owned landscaping company serving Santa Barbara, Montecito, Carpinteria, Goleta, and Santa Ynez Valley.

## Current development status — December 2, 2026

The Next.js frontend is implemented. The earlier checklist below describes historical planning and is superseded by this status. Local improvements are on `development/coastal-estate-audit`; nothing has been committed, pushed or deployed in this audit.

- [Audit, design direction and file-level roadmap](docs/coastal-estate-audit.md)
- [Bespoke design plan: page treatments, content, interactions and build sequence](docs/bespoke-design-plan.md)
- [Implemented pages, source corrections and verification](docs/bespoke-implementation.md)
- Local desktop/mobile review gallery: `output/bespoke/index.html` (generated artifacts, not committed).
- [Content editing and inquiry workflow](docs/content-workflow.md)
- Run `npm install`, `npm run dev` for local development; `npm run build` and `npm start` for a production-mode preview.
- The inquiry form prepares an email for the visitor to review and send. There is no backend delivery, CMS or lead store yet.
- The Coastal Estate palette and existing-photo permissions were confirmed by the user on December 2, 2026. The existing H silhouette is preserved. See [Adobe Stock candidates](docs/adobe-stock-shortlist.md) for supplemental asset research.

## Historical planning status

- [x] Scrape original Wix site (all 9 pages)
- [x] Download all images (138 assets)
- [x] Capture YouTube videos (2 embeds)
- [x] Take full-page screenshots (9 pages)
- [x] Organize content into structured files
- [x] Create brand guide
- [x] Strategic Digital Transformation Report
- [x] Technical Architecture Plan
- [x] Design System Specification
- [x] Content Strategy & Sitemap Plan
- [ ] Build new Next.js site
- [ ] Deploy to Vercel

## Project Structure

```
hatcher-landscaping/
├── CLAUDE.md                    # Project instructions for AI-assisted development
├── README.md                    # This file
├── content/                     # Organized content for the new site
│   ├── index.md                 # Master content index & site architecture
│   ├── pages/                   # Page-by-page website copy (markdown)
│   │   ├── home.md
│   │   ├── about.md
│   │   ├── services.md
│   │   ├── projects.md
│   │   ├── contact.md
│   │   ├── outdoor-lighting.md
│   │   ├── testimonials.md
│   │   ├── videos.md
│   │   └── water-wise-rebate.md
│   ├── data/                    # Structured JSON data
│   │   ├── company.json         # Business info, contact, license, socials
│   │   ├── services.json        # 12 services with descriptions
│   │   ├── projects.json        # 6 featured projects
│   │   └── testimonials.json    # 4 client testimonials
│   ├── brand/
│   │   └── brand-guide.md       # Colors, fonts, logo, visual style
│   ├── strategy/                # Strategic planning documents
│   │   ├── digital-transformation-report.md  # Full strategic report
│   │   └── content-strategy-sitemap.md       # Content plan, SEO, redirects
│   ├── architecture/            # Technical implementation plans
│   │   └── technical-architecture.md         # Next.js architecture, components, build sequence
│   └── design/                  # Design system specifications
│       └── design-system.md     # Colors, typography, components, animations, a11y
├── assets/                      # Media assets
│   ├── images/                  # 138 downloaded images from original site
│   ├── screenshots/             # 9 full-page screenshots of original site
│   └── raw-data/                # Raw JSON from Playwright scrape
├── scraped-content/             # Original scrape output (reference only)
└── scripts/                     # Playwright scraping scripts
    ├── scrape.js
    ├── scrape-remaining.js
    └── scrape-missing-images.js
```

## Content Summary

| Content | Count | Location |
|---------|-------|----------|
| Pages scraped | 9 | `content/pages/` |
| Services | 12 | `content/data/services.json` |
| Featured projects | 6 | `content/data/projects.json` |
| Testimonials | 4 | `content/data/testimonials.json` |
| Images | 138 | `assets/images/` |
| YouTube videos | 2 | IDs: `ZOdyt7qwVT4`, `SD3q2DrMdTU` |
| Screenshots | 9 | `assets/screenshots/` |

## Tech Stack (Planned)

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Vercel deployment

## Original Site

- **URL:** https://www.hatchersb.com
- **Platform:** Wix (Thunderbolt)
- **Pages:** 9
- **Last updated:** February 13, 2025

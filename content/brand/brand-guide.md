# Hatcher Landscape Construction -- Brand Reference Guide

> Design reference for the modern website redesign. All values extracted from the existing Wix site (hatchersb.com), scraped CSS, and downloaded assets.

---

## 1. Logo

### Primary Logo Mark
A stylized serif capital **"H"** with an integrated **leaf motif** curving through the right vertical stroke. The leaf conveys landscaping/nature while the strong serif H communicates solidity and professionalism.

- **Icon only:** `assets/images/homepage_0.png` -- Blue "H" with leaf on transparent/white background
- **Full lockup:** "HATCHER" in bold serif caps, with "landscape construction" in lighter spaced-out lowercase beneath it
- **On dark apparel:** White/light version of the H-leaf icon + "HATCHER landscape construction" text (visible on Ben's navy shirt in `assets/images/about_10.png`)
- **Color:** The logo appears in the primary steel blue (`#4C7FA7`) throughout the site

### Logo Text Hierarchy
```
  [H-leaf icon]   HATCHER
                   landscape construction
```
- "HATCHER" is set in a bold serif/slab font, all uppercase, larger
- "landscape construction" is set in a light, widely-spaced lowercase sans-serif

### Usage Notes
- The logo always appears centered at the top of every page
- On the contact page, a lighter/white version of the full lockup is used over a soft gradient background
- The H-leaf icon is used as a standalone favicon/brand mark
- A decorative left sidebar with landscaping tool icons (shovel, rake, hose, etc.) in a muted tone appears on the About page portrait photo

---

## 2. Color Palette

### Primary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Steel Blue** | `#4C7FA7` | `rgb(76, 127, 167)` | Logo, header nav buttons, section backgrounds, primary brand color |
| **Dark Charcoal** | `#303030` | `rgb(48, 48, 48)` | Primary body text |
| **Rich Black** | `#080808` | `rgb(8, 8, 8)` | Headings, high-contrast text |

### Secondary Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Warm Gray** | `#5D564C` | `rgb(93, 86, 76)` | Earthy accent, secondary text, warm contrast |
| **Slate Green-Gray** | `#5F6360` | `rgb(95, 99, 96)` | Subtle text, muted UI elements |
| **Medium Gray** | `#606060` | `rgb(96, 96, 96)` | Secondary text, form labels |

### Accent Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Wix Blue** | `#116DFF` | `rgb(17, 109, 255)` | Links, interactive elements (Wix platform default) |
| **Link Blue** | `#0000EE` | `rgb(0, 0, 238)` | Standard hyperlink blue |

### Background / Neutral Colors

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **White** | `#FFFFFF` | `rgb(255, 255, 255)` | Page backgrounds, card backgrounds, light text on dark |
| **Pure Black** | `#000000` | `rgb(0, 0, 0)` | Footer background, maximum contrast |
| **Light Gray** | `#E2E2E2` | `rgb(226, 226, 226)` | Borders, dividers, subtle backgrounds |
| **Silver** | `#D4D4D4` | `rgb(212, 212, 212)` | Input borders, secondary dividers |
| **Mid Gray** | `#8F8F8F` | `rgb(143, 143, 143)` | Disabled states, placeholder text |

### Color Strategy for Redesign
- The dominant palette is **blue + white + gray** with warm earthy undertones from the `#5D564C` brown-gray
- Steel Blue (`#4C7FA7`) should remain the hero brand color -- it reads as trustworthy, professional, and pairs well with landscape photography
- Consider replacing the Wix Blue (`#116DFF`) with a custom accent that better complements the steel blue
- The warm gray (`#5D564C`) adds an earthy, organic feel that ties into the landscaping brand identity
- On the About page, a deeper teal-blue gradient is used for the testimonial/review section backgrounds, creating depth

---

## 3. Typography

### Font Families (extracted from site CSS)

| Role | Font | Fallback Stack |
|------|------|----------------|
| **Primary Heading** | DIN Next W01 Light | `din-next-w01-light, sans-serif` |
| **Body / UI Text** | Open Sans | `"open sans", sans-serif` |
| **Accent / Serif** | EB Garamond | `"eb garamond", serif` |
| **Secondary Heading** | Helvetica W01 Bold | `helvetica-w01-bold` |
| **Light Weight Heading** | Helvetica W01 Light | `helvetica-w01-light, sans-serif` |
| **Standard Body** | Helvetica W01 Roman | `helvetica-w01-roman` |
| **Display / Italic** | Didot W01 Italic | `didot-w01-italic` |
| **Navigation / Clean** | Nobile | `nobile, sans-serif` |
| **System Fallback** | Arial | `Arial, Helvetica, sans-serif` |
| **Traditional Serif** | Georgia | `georgia, palatino, "book antiqua", "palatino linotype", serif` |

### Typography Hierarchy (observed from screenshots)

- **Logo "HATCHER":** Bold serif, all uppercase, large size -- likely a custom or Didot-family weight
- **Logo "landscape construction":** Light sans-serif, widely letter-spaced lowercase -- consistent with DIN Next Light or Helvetica Light
- **Navigation buttons:** Clean sans-serif (Nobile or Open Sans), lowercase, inside bordered pill buttons
- **Section headings (e.g., "Some of our services include:"):** Script/cursive display font -- appears as a decorative italic serif (Didot Italic)
- **Service card titles (e.g., "HARDSCAPE", "SOFTSCAPE"):** Bold sans-serif, all uppercase
- **Body copy:** Open Sans or Helvetica Roman, regular weight, dark gray on white
- **Owner name "BEN HATCHER":** Bold serif, with "OWNER" as a colored accent line beneath
- **Testimonial reviewer names (e.g., "BETH M."):** Bold, colored in a reddish/coral accent tone
- **Footer text:** Light weight, smaller size, on dark background

### Typography Notes for Redesign
- The current site uses Wix-hosted web fonts (W01 variants). For the redesign, map to equivalent Google Fonts or self-hosted alternatives:
  - DIN Next Light --> Inter Light, DM Sans Light, or self-host DIN
  - Open Sans --> Open Sans (available on Google Fonts)
  - EB Garamond --> EB Garamond (available on Google Fonts)
  - Didot Italic --> Playfair Display Italic (closest Google Fonts match)
  - Nobile --> available on Google Fonts
- The site uses a fairly large number of fonts. Consider consolidating to 2-3 for the redesign

---

## 4. Visual Style

### Overall Aesthetic
The site presents a **clean, professional, photography-forward** design. The visual identity leans toward trustworthy and approachable rather than flashy or trendy.

### Key Visual Characteristics

**Layout:**
- Centered, single-column layout with generous vertical spacing
- Logo always centered at the very top of every page
- Horizontal navigation bar with pill-shaped bordered buttons beneath the logo
- Service pages use a grid/card layout (3 columns) with photos and descriptions
- Before/after project photos are a major content element

**Photography Style:**
- High-quality landscape photography dominates -- lush gardens, hardscape projects, outdoor lighting at dusk
- Before/after comparison shots are a signature content format
- Photos are full-bleed or large within content sections
- Natural light, California coastal aesthetic -- bright greens, earth tones, blue skies
- Outdoor lighting photos are dramatic (shot at twilight for maximum effect)

**Color Application:**
- Steel blue used for: nav button borders/fills, section background panels, sidebar decorative elements, the testimonial section
- White used for: page backgrounds, card backgrounds, text on dark panels
- The blue sections create horizontal visual "bands" that break up the white content areas
- A decorative blue organic/botanical shape appears at the bottom of some pages (visible in the footer area of the homepage)

**Decorative Elements:**
- Blue wave/organic shape dividers at section transitions (visible at bottom of homepage)
- Landscaping tool icon sidebar strip (shovels, rakes, hoses, plants) on the About page portrait, rendered in light gray/blue
- Quotation marks as large decorative elements in the testimonial section (in coral/red accent)
- Subtle floral photography used as side-panel accents on the contact page (pink cosmos flowers)

**Content Tone:**
- Personal and approachable -- Ben's photo and bio are prominent
- Testimonials displayed with real names and detailed quotes
- Emphasis on local, veteran-owned identity
- Service descriptions are practical and informative, not overly salesy

---

## 5. Image Inventory

### Downloaded Images: 138 total

| Category | Count | File Pattern | Content |
|----------|-------|-------------|---------|
| **Projects** | 73 | `assets/images/projects_*.{png,jpg}` | Project gallery, before/after shots, completed landscapes |
| **Services** | 13 | `assets/images/services_*.{png,jpg}` | Service category illustrations (hardscape, softscape, irrigation, etc.) |
| **Water Wise Rebate** | 9 | `assets/images/water-wise-rebate_*.png` | Rebate program visuals |
| **Outdoor Lighting** | 9 | `assets/images/outdoor-lighting_*.{png,jpg}` | Lighting installation photos (twilight/dusk shots) |
| **Homepage** | 9 | `assets/images/homepage_*.png` | Hero shots, logo, project previews |
| **Book Online** | 7 | `assets/images/book-online_*.png` | Booking page backgrounds |
| **Contact** | 7 | `assets/images/contact_*.{png,jpg}` | Background imagery, floral accents, maps |
| **Work Videos** | 6 | `assets/images/work-videos_*.png` | YouTube video thumbnails |
| **About** | 5 | `assets/images/about_*.{png,jpg}` | Ben Hatcher portrait, team photos, project shots |

### Key Brand Images

| Image | Path | Usage |
|-------|------|-------|
| **Logo (H with leaf)** | `assets/images/homepage_0.png` | Primary brand mark, blue on white |
| **Ben Hatcher portrait** | `assets/images/about_10.png` | Owner photo with branded shirt, About page |
| **Ben headshot (casual)** | `assets/images/about_9.jpg` | Alternative owner photo |

### Full-Page Screenshots (9 pages)

All saved in `assets/screenshots/`:

| Page | File |
|------|------|
| Homepage | `assets/screenshots/homepage.png` |
| About & Reviews | `assets/screenshots/about.png` |
| Services | `assets/screenshots/services.png` |
| Projects | `assets/screenshots/projects.png` |
| Contact | `assets/screenshots/contact.png` |
| Work Videos | `assets/screenshots/work-videos.png` |
| Outdoor Lighting | `assets/screenshots/outdoor-lighting.png` |
| Water Wise Rebate | `assets/screenshots/water-wise-rebate.png` |
| Book Online | `assets/screenshots/book-online.png` |

### Original Image Hosting
All images originally hosted on Wix static CDN: `static.wixstatic.com/media/ba8980_*`
Site ID prefix: `ba8980`

### YouTube Videos

| Title | Video ID | URL |
|-------|----------|-----|
| "Hatcher Landscape Construction BEFORE & AFTER in Goleta, CA" | `ZOdyt7qwVT4` | https://www.youtube.com/watch?v=ZOdyt7qwVT4 |
| "Before and After Landscape: Atascadero St., Santa Barbara, CA" | `SD3q2DrMdTU` | https://www.youtube.com/watch?v=SD3q2DrMdTU |

---

## 6. Social Media

| Platform | Handle / URL |
|----------|-------------|
| **Instagram** | [@hatcherlandscape805](https://www.instagram.com/hatcherlandscape805/) |
| **Facebook** | Linked in footer (icon present on all pages) |
| **LinkedIn** | [Ben Hatcher](https://www.linkedin.com/in/ben-hatcher-37058083/) |
| **YouTube** | Linked in footer (icon present on all pages); hosts before/after project videos |

### Social Icons Placement
- Four social media icons (Instagram, Facebook, LinkedIn, YouTube) appear in the site footer on every page
- Icons are displayed as large, dark circular buttons on the dark footer background
- Positioned center-right in the footer row

---

## 7. Key Brand Elements

### Veteran-Owned Identity
- The site prominently identifies as "locally and Veteran owned"
- Ben Hatcher's Coast Guard service is mentioned in his bio
- This is a key differentiator and trust signal -- should be prominently featured in the redesign
- No specific veteran badge/seal image was found on the current site, but the language appears in the homepage hero copy and About page

### "Review Us on Google" Badge
- A Google Reviews badge with 5 gold stars and "REVIEW US ON Google" text appears on the About & Reviews page
- Links to the Google Business listing for review submission
- Positioned prominently alongside a call-to-action paragraph requesting reviews
- The badge uses the standard Google branding (multi-color "Google" wordmark with star rating)

### Wix Chat Widget
- A dark circular chat bubble icon appears in the bottom-right corner of every page
- Standard Wix chat widget for live communication
- For the redesign, consider replacing with a modern alternative (e.g., Intercom, Crisp, or a custom contact drawer)

### License Number Display
- **License #1074217** (C27 -- Landscaping classification)
- Displayed in the footer on every page: "phone: 805-319-5786 | license #1074217"
- Important for credibility and legal compliance -- must remain visible in the redesign

### BBB and Ratings
- **BBB Rating:** A+ (not accredited, 0 complaints)
- **BuildZoom Score:** 93/100 (top 27% of CA contractors), 5/5 stars
- These ratings are strong trust signals that should be featured in the redesign

### Footer Structure (current site)
```
Hatcher Landscape Construction
phone: 805-319-5786 | license #1074217
LOCATION OF SERVICES: Santa Barbara, Montecito, Carpinteria, Goleta, and Santa Ynez Valley
---
(c)2021 Hatcher Landscape Construction    [veteran badge]    [IG] [FB] [LI] [YT]
```

### Navigation Structure (current site)
8 main pages with pill-shaped bordered nav buttons:
1. Home
2. Services
3. Outdoor Lighting
4. Projects
5. Videos
6. About & Reviews
7. Contact
8. SB Rebate Program

Plus: "Book Online" page (accessible but not in main nav -- used as a CTA destination)

---

## Summary: Brand DNA for the Redesign

| Attribute | Current Expression |
|-----------|--------------------|
| **Core color** | Steel Blue `#4C7FA7` -- trustworthy, professional, pairs with landscape photography |
| **Warm accent** | Brown-Gray `#5D564C` -- earthy, organic, ties to landscaping identity |
| **Typography feel** | Clean sans-serif body (Open Sans) + refined serif accents (EB Garamond, Didot) |
| **Visual weight** | Photography-heavy, content-forward, minimal decorative elements |
| **Brand personality** | Professional but approachable, veteran-owned, locally rooted, hands-on |
| **Key differentiators** | Veteran-owned, 20+ years experience, water-wise focus, on-site design collaboration |
| **Trust signals** | License number, A+ BBB, Google reviews, BuildZoom 93/100, Coast Guard veteran |
| **Geographic identity** | Santa Barbara, Montecito, Carpinteria, Goleta, Santa Ynez Valley |

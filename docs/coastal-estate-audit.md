# Hatcher website audit and implementation direction

December 2, 2026 · Branch: `development/coastal-estate-audit` · Baseline: `2267e39`

## Recommendation

Keep Next.js App Router, React, TypeScript, Tailwind and the existing structured content. Improve the site in place. The repository contains six implemented public pages, not just the planned rebuild described in README. The public hatchersb.com site still exposes Wix content; a Vercel production deployment, environment configuration and account ownership have not been verified. Fetching origin confirmed the local baseline matches origin/master. No push, deployment or live-site edits are authorized or performed.

This document records the proposal before implementation. First deliver a local Coastal Estate preview, fix misleading inquiry behavior, improve mobile navigation and portfolio links, and establish metadata, accessibility and build checks. Backend delivery and editorial publishing require operational configuration before launch.

## Evidence and findings

| ID | Priority | Evidence at baseline | Consequence and response |
|---|---|---|---|
| H01 | P0 | `src/components/contact-form.tsx:29` sets submitted without a request; success claims receipt | Leads disappear. Replace false success with a clearly labeled email preparation flow and visible phone/email fallback. A delivered inquiry requires a real server integration. |
| H02 | P0 | npm audit reports 17 affected packages: 2 critical, 11 high, 3 moderate, 1 low | Review and update supported dependencies within Next 16; verify with a fresh audit/build. Package findings do not prove exploitation. |
| H03 | P1 | `src/components/navbar.tsx` has no expanded state, Escape handling or active-page indicator; crowded mobile CTA | Use one navy masthead, preserve H silhouette, accessible disclosure navigation, 44px targets and clear current route. |
| H04 | P1 | `src/app/page.tsx` invents display names absent from project JSON and presents non-linked hover cards | Use canonical project names and stable anchors into the existing portfolio; do not invent scope or map new photos without evidence. |
| H05 | P1 | `src/components/reveal.tsx` initially hides content until JS runs; carousel auto-advances without pause | Keep content visible without JS; remove compulsory animation and automatic testimonial rotation. |
| H06 | P1 | `src/app/globals.css` low-contrast accent labels; tiny carousel controls; no skip link | Separate decorative palette from readable foreground roles; add focus styles, skip link, reduced-motion support. |
| H07 | P1 | No sitemap/robots routes, canonical URLs or business schema | Add consistent route metadata and schema using existing company data, without rating claims. Preserve redirects. |
| H08 | P1 | `public/images/`: 236 files, about 49 MiB; most fill images omit sizes | Add responsive sizes. Keep originals and next/image transformations; do not destructively purge assets. Image-to-project assignments predate this audit and still need owner review. |
| H09 | P1 | No API, database, CMS, authentication or administrative interface | Do not describe these as existing services to optimize. Begin with validated JSON and an editing checklist; add hosted editing only when needed. |
| H10 | P2 | Global ESLint rejects CommonJS in historical scraping tools; unused imports/variables | Scope the CommonJS exception to existing scraper scripts and clear app warnings. Baseline build passes; baseline lint fails. |
| H11 | P1 | Framework infers parent workspace from an unrelated lockfile | Set build/tracing roots to this repository. |
| H12 | P1 | License, ratings and rebate details are dated scraped data | Verify with owner and official sources before launch. Do not promote stale reviews or expand service claims. |

Reusable: all six routes, company/service/project/testimonial JSON, original photography, next/image, shared header/footer, native contact fields, and four legacy redirects. Framer Motion is installed but not used by the source. There is no reason to change frameworks or introduce a custom dashboard now.

## Brand evidence and design direction

The user-specified palette supersedes the old “Coastal Agrarian Luxury” proposal. Navy `#14283F`, white `#FFFFFF`, limestone `#F3F0E8`, sage `#858D7B`, sand `#B5A18A`. Navy carries the masthead, footer and primary actions. Limestone and white alternate quiet content surfaces. Sage and sand are accents, not default small text on light surfaces. Use darker derived foreground tones where contrast requires them.

The actual alpha PNG `public/images/homepage_0.png` is 155 × 124. Counting fully opaque pixels found dominant RGB (47,114,168), `#2F72A8`, across 4,525 pixels. This differs from the historical guide’s `#4C7FA7`. Visual inspection of `about_10.png` confirms a white H mark on navy workwear. Preserve the original asset; display its existing alpha silhouette white on navy using CSS, without redrawing the mark. No truck paint specification was found in the inspected brand files or homepage/about/contact image set. `#14283F` is provisional for digital use, not a certified paint match. Obtain the truck paint code or original brand guide before final sign-off.

Keep Playfair Display and DM Sans, which are already integrated. Use a calm editorial hierarchy, generous but responsive margins, photographs with readable captions, fine rules, and a visible contact route. No custom cursor, scroll hijacking, introductory loader or autoplay hero video. Mobile content must remain useful at 320px and under reduced motion.

Reference research, December 2:
- [Jardins Tramuntana](https://www.jardinstramuntana.com/en/): prominent completed projects and a clear separation between design and construction. Adopt project-led organization; do not copy claims or identity.
- [Bart Kolenda](https://bartoszkolenda.com/): named featured gardens, service explanations and an explicit inquiry path. Adopt clear project names and useful service context.
- [ERA Residence](https://webflow.com/made-in-webflow/website/era-residence): residential presentation reference. Web retrieval initially failed; subsequent browser inspection succeeded at www.era-residence.com and showed large editorial typography over residential imagery and a day/night control. Borrow the photographic scale without copying the identity or adding a day/night interaction. Animation performance was not measured.
- [Current Hatcher site](https://www.hatchersb.com/): retained identity, geographic coverage and source copy. The public site remains separate from this local preview.

## Proposed architecture and operations

Public routes stay statically rendered where possible. `content/data/*.json` remains the content source, exposed through `src/lib/data.ts`. Centralize portfolio image mappings beside that data adapter, reuse them on the homepage and portfolio, and retain source filenames for traceability. Each project needs a stable slug, location, confirmed scope, image association, descriptive alt text, permission record and optional before/after pairing. Do not label photographs before/after without evidence.

Immediate inquiry flow: validate native fields, prepare an encoded email to the existing company address, keep entered data visible and explicitly state that nothing has been sent. Do not store personal information in URLs on the website, logs, localStorage or analytics. The mailto URI is handed to the visitor’s mail client only after their action. Keep direct phone and email links for visitors without a configured mail client.

Production inquiry architecture: a same-origin POST route validates allowlisted fields, length and content type; rejects cross-origin requests and oversized bodies; uses a honeypot and durable rate limiting; writes an inquiry to a managed durable store; queues notification delivery; returns a receipt only after durable acceptance. Separate notification failures from saved inquiries. Add idempotency, bounded retry, monitoring and a manual recovery queue. Keep provider credentials server-side. Configure one provider and a retention policy with Ben before implementing this infrastructure. No file uploads initially.

CMS: start with reviewed JSON edits and previews. If Ben needs independent weekly editing, evaluate a hosted CMS with project/image schemas, alt-text requirements, focal points, draft preview, role-based publishing and an audit trail. Avoid a bespoke admin app. Confirm workflow and budget before selecting a paid vendor. A draft cannot publish solely because AI produced it.

Lead workflow: New → Reviewed → Contacted → Site visit → Estimate → Won/Lost. Track received time, assigned owner, source, next action and due date. Use a restricted existing CRM if available; do not introduce several automation services for a low-volume inbox. Verify incoming receipt and owner notification independently.

AI: useful for draft alt text, project-copy drafts from approved facts, inquiry summaries and suggested service tags. Human review is required for factual claims, estimates and replies. No autonomous outreach, invented project stories, generated “completed work” imagery or public chatbot initially. Pilot only after measuring inquiry volume, response time and missed follow-ups; log acceptance/correction rates and time saved. Do not send customer details to a model without a configured privacy policy and provider agreement.

## File-level implementation roadmap

| Priority | Files | Work / acceptance |
|---|---|---|
| P0 | `src/components/contact-form.tsx`, `src/app/contact/page.tsx` | Honest email handoff; no false receipt, no data loss on preparation; required fields and fallback tested. |
| P0 | `package.json`, `package-lock.json` | Supported same-major upgrades; fresh audit, lint, TypeScript and production build. |
| P1 | `src/app/globals.css`, `src/components/navbar.tsx`, `src/app/layout.tsx` | Coastal Estate tokens, white H, responsive navigation, active route, skip/focus behavior and reduced motion. |
| P1 | `src/app/page.tsx`, `src/app/projects/page.tsx`, `src/lib/data.ts` | Canonical portfolio names, working links and anchors, responsive image sizes; retain six projects and videos. |
| P1 | `src/components/reveal.tsx`, `src/components/testimonial-carousel.tsx` | Visible server-rendered content, manual accessible testimonials. |
| P1 | `src/app/sitemap.ts`, `src/app/robots.ts`, page metadata, `next.config.ts` | Canonical URLs, social metadata, business schema, safe headers, correct build root and preserved redirects. |
| P1 before launch | `content/data/company.json`, `content/data/projects.json`, new `content/data/media.json` | Owner verifies truck navy, image assignments/rights, business details, dated rebates, claims and address-display preference. |
| P1 before launch | Proposed `src/app/api/inquiries/route.ts`, `src/lib/inquiries.ts`, deployment secrets | Configured durable delivery, anti-abuse, idempotency, retention and end-to-end receipt checks with permission to send test messages. |
| P2 | Proposed CMS schemas and preview route | Add only after editor-frequency/workflow decision; enforce alt text and publication review. |
| P2 | Deployment project and CI | Confirm existing Vercel project/domain owner; isolated preview, branch checks and rollback to previous deployment. No automatic production deploy from this branch. |
| P3 | CRM integration and optional AI draft helper | Measure operational benefit first; human review and private data controls. |

## Release checks and holds

Run lint, TypeScript, build, dependency audit, route/redirect checks, desktop/mobile screenshots, keyboard navigation, no-JS content visibility and inquiry-preparation checks. Automated accessibility checks supplement manual review. Do not call the site WCAG-conformant or Core Web Vitals-passing without appropriate evidence. Field LCP/INP/CLS require production measurements.

No production changes, commits, pushes, customer messages, paid integrations or live inquiry tests. Hatcher is not mapped in the current AI-Workspace project registry; this branch and report serve as the task handoff without registering an unrelated COO editing session.

## Implemented and verified — December 2, 2026

The first local implementation is complete on `development/coastal-estate-audit`. It includes the provisional Coastal Estate palette, unchanged H silhouette rendered white, a navy masthead, accessible mobile disclosure navigation, active-page state, visible focus and a skip link. Homepage cards now use existing project names and link to stable portfolio anchors. Shared image mappings remove homepage/portfolio drift. Existing pages, scope lists, videos, contact links and four redirects remain.

The inquiry form now validates required fields and prepares an encoded email for review; it never claims receipt. Editing a field clears the prepared draft so a visitor cannot accidentally open stale details. Content renders without JavaScript. Testimonials use manual 44px controls, and reduced-motion preferences suppress animation. Responsive image sizes, lazy privacy-enhanced YouTube embeds, canonical URLs, sitemap, robots, business JSON-LD and baseline response headers are in place. The app has no untrusted HTML rendering beyond escaped JSON-LD from local company data. No API, auth, upload, SQL or command-execution surface was found in application source. A deployment-specific CSP and edge protection remain launch work; no infrastructure security certification is implied.

Next.js and its ESLint configuration are now 16.5.0; React/React DOM are 19.2.9. The production dependency audit reports zero vulnerabilities. The full audit reports seven moderate development-only findings in the TypeScript ESLint/minimatch dependency chain after compatible fixes; these remain open. No forced major-version override was applied.

Verification:
- Production build and TypeScript check pass. All public routes remain statically rendered.
- ESLint exits successfully with zero errors and five pre-existing unused-catch-variable warnings in historical scraping scripts.
- `git diff --check` passes; all literal source image references resolve to local files.
- Playwright plus axe-core checked all six pages at 320, 390, 768 and 1440px, with images decoded and reduced motion enabled: zero horizontal overflows and zero detected WCAG 2 A/AA or 2.1 AA violations across 24 combinations. This is automated evidence, not a full accessibility certification.
- Mobile menu expanded state, Escape close and focus restoration pass. Required form fields prevent invalid preparation. Encoded text/newlines survive in the mailto draft; status remains truthful; editing clears stale drafts. Zero POST requests occurred in the interaction test and no mail client was opened.
- Homepage project navigation reaches `/projects#isabella-lane`; the target exists. Homepage portfolio content remains visible with JavaScript disabled.
- Four legacy redirects return 308 to their intended destinations; sitemap and robots return 200; an unknown route returns 404. Response headers were checked in the production-mode preview.
- Desktop and mobile screenshots were inspected. Local rendering has not been measured as field Core Web Vitals, and a real iOS/Android device was not tested.

Evidence and preview:
- `output/playwright/home-before.png`
- `output/playwright/home-desktop.png`
- `output/playwright/home-mobile.png`
- `output/playwright/contact-mobile.png`
- `output/playwright/accessibility-and-layout.json`
- `output/playwright/interaction-checks.json`
- Local production-mode preview: http://127.0.0.1:3109 (running at handoff).

Next outstanding item: verify the truck navy, original white-logo master and project-to-photo associations with Ben, then configure durable inquiry delivery and confirm the existing deployment account/domain. These require business assets or operational access; they are not completed by the local preview. No commits, pushes, messages or deployments were made.


## Planning follow-up — December 2, 2026

Adrian requested a plan to make the experience bespoke throughout. `docs/bespoke-design-plan.md` defines the content evidence, three-page design trial, distinct page compositions, interaction states and file-level build order. This follow-up made no application changes. The next design deliverable is a desktop/mobile homepage, project detail and contact package grounded in verified project assets; production delivery and brand-verification holds remain.

## Subsequent bespoke implementation — December 2, 2026

The full-site design pass is now implemented locally, including six project detail pages and corrected portfolio sources. See [implementation record](bespoke-implementation.md) for changed files, browser evidence and remaining launch requirements. Earlier implementation notes describe the first pass. No commit, push or deployment occurred.

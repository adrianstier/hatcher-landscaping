# Bespoke implementation — December 2, 2026

Implemented locally on `development/coastal-estate-audit`. No commit, push or deployment was performed. The instruction “for ecru page” was interpreted as every page with limestone/ecru backgrounds after clarification remained unanswered.

## Review

- Production-mode local preview: http://127.0.0.1:3109
- [Review gallery](../output/bespoke/index.html): 26 full-page screenshots, desktop and mobile, covering 12 public pages and the 404 page.
- [Design plan](bespoke-design-plan.md) and [architecture audit](coastal-estate-audit.md) explain the direction and priorities.

## Implemented design and architecture

The existing Next.js application remains in place. Shared typography, spacing, colors and editorial components give the site a consistent identity while each page has its own composition. The original H silhouette is white against navy; backgrounds use the requested limestone/ecru. Playfair Display headings and DM Sans body text are retained.

| Files | Result |
|---|---|
| `src/app/globals.css`, `src/components/editorial.tsx` | Coastal Estate tokens, responsive editorial layouts, project cards and inquiry bands |
| `src/app/page.tsx` | Photographic opening, selected projects, three construction disciplines, founder introduction and attributed testimonial |
| `src/app/projects/page.tsx`, `src/app/projects/[slug]/page.tsx`, `src/lib/projects.ts` | Six individual project pages, source-backed scopes, preserved index anchors and next-project navigation |
| `src/components/project-gallery.tsx`, `src/components/project-video.tsx` | Keyboard-operable photo dialogs and two preserved videos loaded on request |
| `src/app/services/page.tsx` | Three photographic chapters and all 12 original services in expandable sections |
| `src/app/about/page.tsx` | Founder story, working approach and all four attributed testimonials |
| `src/app/contact/page.tsx`, `src/components/contact-form.tsx` | Direct contact options and an email draft containing project reference, area and optional timing |
| `src/app/water-wise-rebate/page.tsx` | Practical guide with dated information and links to the City’s official terms |
| `src/components/navbar.tsx`, `src/components/footer.tsx`, `src/app/not-found.tsx` | Responsive navigation, contact/social links and recovery for missing pages |
| `src/app/layout.tsx`, `src/app/sitemap.ts` | Verified project image for social metadata and all 12 public URLs in the sitemap |
| `content/data/projects.json`, `content/data/media.json`, `src/lib/media.ts` | Project source references and image provenance, dimensions, descriptions and permission status |

## Source corrections and brand evidence

The old portfolio data mixed scopes and photographs between projects. All six scopes were reconciled against the standalone sections in `assets/raw-data/projects.json`, with source section indices recorded per project. Images were matched to completed-work sections on [the original project page](https://www.hatchersb.com/projects), using the page’s heading/image sequence. Ten originals were downloaded for five projects; nine are used. The second Isabella image is retained as a source asset but excluded from display because of its orientation.

Mesa has no verified photograph. Its project-notes cover and scope page avoid attributing another property’s work to it. Website association is evidence of project identity, not confirmation of publication rights. Owner confirmation remains required.

The original logo asset’s dominant blue is #2F72A8, which differs from both the historical brand guide and the requested navy. A photograph shows the white H on navy workwear, but no authoritative truck paint specification was available. #14283F is the requested provisional navy, not a verified paint match. The H geometry is preserved.

## Verification

- Production build, TypeScript and lint passed. Lint retains five historical unused-variable warnings in scraper scripts.
- Browser checks covered 13 routes at 320, 390, 768 and 1440 pixels: 52 checks with no horizontal overflow or automated axe WCAG A/AA violations.
- Interaction checks passed for gallery opening, navigation, Escape closing and focus restoration; mobile menu; all 12 expandable services; project-reference transfer; email-draft content; clearing stale drafts; and both video facades.
- Video testing verified iframe creation after a click; external playback requests were blocked during the test. No email was sent and no inquiry POST request occurred.
- All 12 public pages returned 200 with canonical metadata; missing routes returned 404. The sitemap contains 12 public URLs.
- Final captures were generated after the typography correction. Representative desktop and mobile layouts were visually reviewed. Automated checks do not establish full accessibility conformance, physical-device behavior or field Core Web Vitals.
- Machine-readable results are in `output/bespoke/browser-checks.json`, `interaction-checks.json` and `route-checks.json`. `git diff --check` passed.
- Dependencies were unchanged during this design pass. The preceding audit found zero production vulnerabilities and seven moderate development-only findings; see the audit for scope.

## Remaining work, in priority order

- Confirm the truck navy specification and image publication rights; supply a verified Mesa photograph if desired.
- Configure durable inquiry storage and delivery using an agreed provider. The current form prepares an email; it does not submit, store or confirm receipt of an inquiry.
- Verify hosting/domain ownership, redirect behavior on the deployment host and rollback. Complete a physical-phone and production-performance check before launch.
- Keep local JSON as the editorial source until an authenticated CMS would solve an observed editing need. The updated content workflow covers project and image edits.
- Consider AI only for staff-reviewed content drafts and lead summaries after a real lead workflow exists. Do not invent project claims or automate customer promises.

Commit, push, publication and external test messages remain subject to explicit approval. This repository has no matching AI-Workspace registry entry, so no activity session was created under the unrelated COO project; this record and the README/CLAUDE status notes provide the handoff.

## User confirmation and asset research — December 2, 2026

Adrian confirmed the outstanding brand and existing-photo permission items. The requested #14283F is now user-approved navy; physical paint measurement remains unperformed. Existing company-photo publication permission is user-confirmed. No draft was sent. See [Adobe Stock shortlist](adobe-stock-shortlist.md) for five visually reviewed candidates; none has been licensed or added to the website.

## Licensed photography integrated — December 3, 2026

Five Adobe Stock photographs are now integrated into Services and the water-wise guide, with reference-image captions and optimized WebP copies. The project portfolio remains company photography. See [asset implementation and verification](adobe-stock-shortlist.md#website-implementation--december-3-2026). Local preview is now http://localhost:3110. Build, TypeScript, lint and eight route/viewport checks passed; no deployment.

## GitHub push and hosting — December 3, 2026

User-authorized implementation commit `921b853` was pushed to `development/coastal-estate-audit`. Vercel authentication completed and the first deployment succeeded, with production alias https://hatcher-landscaping.vercel.app. Vercel treated the initial deployment as production for this new project; the existing hatchersb.com domain was not changed. The remote build completed successfully, including TypeScript and static page generation. GitHub is connected to the Vercel project. Deployment success was verified through CLI output; no hosted browser audit or physical-phone check has been performed. Inquiry delivery remains email preparation only.

## Visible stock credits removed — December 3, 2026

At Adrian’s request, removed Adobe Stock/contributor labels from Services and the water-wise guide. Descriptive inspiration captions remain; licensing and provenance records are unchanged. TypeScript and diff checks passed. Adrian authorized push/deployment on December 5, 2026. The production build passed before release; image licensing records remain unchanged.

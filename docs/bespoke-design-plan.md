# Bespoke Hatcher website plan

December 2, 2026 · Proposal only · `development/coastal-estate-audit`

## Direction

Build the site around how Hatcher constructs outdoor spaces in Santa Barbara: the places, site conditions, materials, decisions and people behind the finished work. The existing white H and truck navy remain the identifying elements. Coastal Estate supplies the supporting palette. This is an evolution of Hatcher's identity, not a new luxury persona.

The current implementation improves usability but still relies on familiar patterns: a broad aspirational hero, repeated label/serif-heading combinations, uniform service cards, an image mosaic and a long testimonial carousel. It does not yet explain enough about individual projects or how Ben works. More animation and decorative sections would not resolve that gap.

The central design test: if another contractor could replace the logo and keep a section unchanged, make its content more specific or remove it. Shared navigation, forms and accessible controls should still follow familiar conventions.

## Phase A — Establish the source material

Create a media/contact sheet and a concise project dossier for each of the six existing projects. Reconcile existing image assignments against source galleries; the current mappings are not verified facts. Capture location at an owner-approved level, original condition, client brief, construction scope, materials, drainage/irrigation decisions, planting decisions, collaborators, completion date and photograph permissions. Leave unknown fields empty. Do not invent budgets, square footage, results or design authorship.

Select two or three projects with enough evidence to become full case studies. A project without sufficient information can remain an honest photo collection until its story is documented.

Verify the truck navy from a paint specification or original brand artwork. The requested digital navy is provisionally #14283F; the blue logo asset sampled in the audit is #2F72A8. Obtain an original white H/vector master if available, preserving its contours and proportions. Do not redraw it or infer paint color from a shaded photograph.

Prepare a targeted photography brief from the asset gaps: a finished site in its surroundings, a human-scale outdoor space, a construction detail, useful before/after views, Ben and the crew at work, and the branded truck on an actual job. Request original-resolution files before commissioning new photography. No stock estate images or AI-generated completed projects.

Deliverables: verified asset ledger, project dossiers, gap list, brand evidence sheet. Asset gaps can delay a specific case study without blocking design-system work.

## Phase B — Define a visual language across three page types

Design the homepage, one project story and contact page together at desktop and mobile sizes. This tests the direction against an editorial page, a photographic page and a practical interaction before extending it across the site.

| Element | Proposed treatment | Constraint |
|---|---|---|
| Identity | Original white H and considered wordmark spacing on navy | Preserve logo shape; no repeated decorative H motifs |
| Palette | Navy for identity and structure; limestone/white for reading; sage and sand in material captions, rules and accents | Readable semantic foregrounds remain distinct from decorative swatches |
| Typography | Test the existing Playfair/DM Sans pair with tighter roles, restrained italics and less uppercase tracking | Change fonts only if composition trials demonstrate a real benefit; check licensing and loading cost first |
| Composition | A consistent editorial grid with varied image spans, deliberate margins and aligned captions | Variation follows content; avoid arbitrary asymmetry |
| Photography | Site-wide, inhabited-space and construction-detail views arranged as a sequence | Set focal points and separate mobile crops; keep materials and vegetation truthful |
| Graphic detail | Fine rules, project metadata and occasional factual construction annotations | No invented plans, ornamental topography or generic luxury emblems |
| Motion | Brief link/hover feedback and optional image transitions | No hidden content, scroll hijacking or required animation; support reduced motion |
| Voice | Concrete descriptions of work, place and decisions | Replace interchangeable “vision,” “transformation” and “luxury” claims only with verified specifics |

Create a small component reference showing typography, palette, link treatments, buttons, captions, form fields, focus states, errors and mobile behavior. The purpose is consistency, not a large component-library project.

## Phase C — Give every page a distinct job

| Page | Bespoke composition and content | Visitor outcome |
|---|---|---|
| Home | One verified project as the opening image, a shorter factual proposition, a visible project credit, two contrasting project stories, a concise explanation of Hatcher's construction work, Ben/crew context and one relevant client quote | Understand what Hatcher does, see evidence, choose a project or inquiry |
| Projects index | Curated cover photographs with visible project names, location and confirmed scope; vary scale to establish hierarchy | Choose a relevant project without opening every gallery |
| Project detail | Dedicated `/projects/[slug]` route: opening view, brief/site constraints, decisions and scope, a photographic sequence, selected details, verified before/after if available, credits and a contextual inquiry link | Understand what was built and why it matters to a similar property |
| Services | Group the twelve existing services into a few comprehensible disciplines while retaining all coverage; pair each with relevant work, construction details and practical questions | Determine whether Hatcher can handle the work and find proof |
| About | Ben's actual path, current crew/work photographs, a factual account of site collaboration and clearly attributed credentials | Know who will be involved and how they work |
| Water-wise rebate | A useful local guide with a visible checked date, official program source, preapproval sequence and links to confirmed water-wise work | Understand the next step without mistaking old amounts for current eligibility |
| Contact | A brief introduction, property area, project type, needs and optional timing; explain the real next step and provide direct contact | Make an informed inquiry with little friction |
| Footer / 404 | Compact contact, service geography and useful navigation; a restrained 404 with paths to projects and contact | Recover and continue without dead ends |

Do not add filtering for six projects unless visitor testing shows a need. Keep existing project anchors working when detail routes are introduced. Avoid a dozen thin service/location pages created for search rankings. A new page must have distinct, verified content.

## Phase D — Design the complete experience

Specify each component beyond its desktop resting state: hover, keyboard focus, active route, expanded menu, loading, empty content, invalid field, submission in progress, recoverable failure, durable acceptance and image fallback. Keep captions and essential information available on touch screens.

For image viewing, favor an accessible, user-initiated gallery with visible previous/next controls and Escape close. Only add a before/after comparison when matching views exist; a simple side-by-side presentation may be more useful than a slider. Preserve meaningful image dimensions to prevent layout shifts.

Mobile layouts should have deliberate image crops, fewer competing elements in the opening screen, comfortable reading widths and a short route to contacting Ben. A sticky contact affordance is a design option to test, not a default addition; it must not obscure fields, keyboard focus or browser controls. Check 320px, landscape orientation, zoom and long text.

Keep the inquiry interface proportionate to the information Ben actually needs. No compulsory budget threshold without his input. Introduce production receipt/error states only when a durable backend exists; the current email-preparation flow remains truthful until then. Do not promise response times without an operational commitment.

## Phase E — Make the bespoke design maintainable

Extend structured project content with stable slug, curated cover, optional story sections, scope, media references and credits. Store asset dimensions, alt text, focal point, optional mobile crop and rights/source status in a media manifest. Distinguish unpublished drafts from public content. A missing optional section should disappear gracefully.

Build a small set of reusable visual components with bounded options: project cover, media figure, project facts, story section, attributed quote and inquiry link. Use these to compose different page structures. Avoid a free-form page builder that lets later edits destroy the hierarchy.

The choice of CMS depends on who edits and how often. A CMS, if needed, should expose these specific content fields, provide preview and require review before publishing. Keep Next.js, TypeScript and Tailwind. Do not introduce a custom CMS, CRM or AI service as a condition of achieving the visual design.

AI may assist with first drafts from the project dossiers, alt-text suggestions and internal lead summaries after privacy boundaries are established. It must not create portfolio facts, replace actual photography or send client replies automatically.

## Implementation order and file map

| Sequence | Files | Completion criterion |
|---|---|---|
| A: evidence | `content/data/projects.json`, proposed `content/data/media.json`, `assets/`, `public/images/` | Cover images and story claims trace to owner/source evidence; unknowns are explicit |
| B: design trial | `src/app/globals.css`, `src/app/layout.tsx`, `src/components/navbar.tsx`, `src/components/footer.tsx`; design boards in `docs/` or `output/` | Desktop/mobile homepage, project and contact compositions reviewed together; original identity intact |
| C: project model | `src/lib/data.ts`, `src/lib/project-images.ts`, proposed `src/lib/projects.ts` and project types | One typed project source supports index, detail and homepage; existing anchors preserved |
| C: portfolio | `src/app/projects/page.tsx`, proposed `src/app/projects/[slug]/page.tsx`, proposed project/media components | Two or three evidence-backed stories; all six existing projects remain reachable; invalid slugs return 404 |
| C: homepage | `src/app/page.tsx`, `src/components/testimonial-carousel.tsx` or replacement attributed-quote component | Every prominent section has Hatcher-specific evidence and a clear destination |
| C: supporting pages | `src/app/services/page.tsx`, `src/app/about/page.tsx`, `src/app/water-wise-rebate/page.tsx` | Distinct compositions; full service coverage retained; dated claims verified |
| D: inquiry | `src/app/contact/page.tsx`, `src/components/contact-form.tsx`; API/storage adapter only after provider configuration | Useful fields, honest status, retained values after failure and operationally verified delivery |
| E: search and maintenance | `src/app/sitemap.ts`, metadata, `next.config.ts`, `docs/content-workflow.md` | Detail URLs discoverable; image/social metadata and redirects correct; editing instructions match implementation |

## Review and release criteria

Approve the design direction using the three-page desktop/mobile trial before rolling it across the site. This is a creative review of concrete work; it does not authorize production publication.

Then inspect every route and interaction at phone, tablet and desktop widths, with keyboard navigation, zoom, reduced motion, slow loading, missing optional content and invalid inputs. Run automated accessibility checks, TypeScript, lint, build, dependency audit and internal-link/asset checks. Check gallery focus restoration, image-loading behavior, metadata and old-route compatibility.

Set image and JavaScript budgets after measuring representative pages, then compare against the current baseline. Prefer shipping less media and interaction code over adding effects that do not help visitors. Validate on a physical phone before launch. Production Core Web Vitals and inquiry conversion require actual field data; do not infer them from screenshots or a local build.

The release should have no fabricated project claims, unexplained generic sections, broken routes, invisible keyboard states or false inquiry confirmations. Document any retained limitations. Commit, push, publication, paid services and external test messages remain separate explicit holds.

## Immediate next deliverable

A three-page art-direction package: homepage, one verified project detail and contact, each at desktop and mobile sizes, accompanied by the image/claim ledger. Begin with the asset contact sheet and select the strongest documented project; request only the missing facts needed for that story. This planning turn changes no application code.

## Implementation update — December 2, 2026

The subsequent instruction to proceed was interpreted as applying the design to every page with limestone/ecru backgrounds. The full local implementation and review captures are complete; see [implementation record](bespoke-implementation.md). The immediate deliverable above records the earlier planning state. Publication and production inquiry delivery remain outstanding.

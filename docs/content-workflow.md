# Editing projects and handling inquiries

The website currently reads local JSON. There is no authenticated CMS or lead inbox in this repository.

## Publish a project

- Add the verified name, location and scope to `content/data/projects.json`. Use a unique, stable `slug` for its detail URL and index anchor; retain redirects and old anchors if names change. Include the source section and URL for each scope.
- Save approved photographs in `public/images/`. Keep source originals in `assets/`; record the photographer, permission and project association. Prefer landscape-oriented cover images and remove private identifying details before publication.
- Add image paths to the project’s `images` array and provenance, dimensions, alt text and permission status to `content/data/media.json`. `src/lib/project-images.ts` derives its compatibility mapping from this data. The homepage explicitly selects Isabella Lane, Montros Place and Dolores Ave in `src/app/page.tsx`. Check crops on desktop and phone.
- Keep project descriptions limited to confirmed work. Missing scope stays absent; do not fill it with AI-generated details. The current five photographed projects were matched to their completed-work sections on the original site. Mesa has no verified photograph and uses a project-notes cover. Website association does not establish publication rights; confirm those with the owner.
- Review `content/data/company.json` when contact information or service coverage changes. Reviews belong in `content/data/testimonials.json` and must retain their original attribution.
- Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Inspect `/`, `/projects`, `/contact` at 320px and desktop widths. Follow a project card and prepare an inquiry without sending it.
- Obtain approval before committing, pushing or publishing. Deployment identity, domain ownership and rollback must be verified before the first release.

## Inquiry handling

The local preview prepares a mailto draft with contact details, area, optional timing and project reference when supplied by a project-page link. It does not save or deliver leads, and cannot verify whether a visitor sends the email. The phone and direct email links remain available. No customer data are stored by this form.

Until durable form delivery is configured, Ben's email inbox is the operational source. Assign a next action and date to each received inquiry; distinguish receipt, response, site visit, estimate and outcome. Do not claim automatic notifications, reminders or CRM synchronization exist.

Before implementing a production form, choose the receiving mailbox/provider and durable storage, define retention and deletion, configure anti-abuse protection, and approve an end-to-end test message. The required boundaries are described in `docs/coastal-estate-audit.md`.

# Project memory

## Product intent & audience

- **BrightWest Case Management** — a professional Australian NDIS disability case-management organisation website.
- Marketing/brochure site (frontend only, Vite + React + Tailwind, lucide-react icons), six routed pages: Home, About Us, Services, Resources, Careers, Contact.
- Audience: NDIS participants, families, carers, support coordinators, and prospective employees.
- Tone must read as an Australian disability-support organisation, not a generic medical site.

## Brand personality & voice

- Professional, warm, person-centred, trustworthy.
- Australian English spelling and NDIS terminology (participant, support coordination, recovery coach).
- Footer includes an Acknowledgement of Country on every page.

## Visual design & UX direction

- **Strict palette cap: max 4 solid colors across the entire project** (user-requested). Current scheme: white base, navy-blue primary, green accent, light-blue highlight (for active nav). Do not add new hues.
- Clean white background, generous whitespace, rounded corners used sparingly.
- Typography: Public Sans (loaded in the HTML shell).
- Header: BrightWest logo upper-left (proportions preserved, not recreated), "I support the NDIS" badge upper-right; centred navigation below branding.
- Active nav state: light-blue background + blue text + small blue underline; smooth hover transitions.
- Mobile: hamburger menu with a call button; responsive across desktop/laptop/tablet/mobile.
- Imagery: real stock photos of disability inclusion and professional support (fetched via stock URLs), optimized for loading.
- Accessibility: skip-to-content link, semantic HTML, labelled forms, accessible nav.
- SEO: per-page titles/descriptions via a custom SEO hook; 404 page exists.

## Decisions, constraints & rationale

- Rebuilt header/nav as real components (not a flat screenshot image).
- Routing with per-page components + shared layout/data modules; `@/` alias for imports.
- Working forms on Careers (application with résumé attach), Contact (enquiry), and Services — client-side validation, sending state, thank-you confirmation. Frontend only; no backend, so submissions are simulated.
- Contact page embeds a Google Maps iframe of the office; phone/email are clickable links.
- Global instructions in `.bolt/prompt` (JSX/Tailwind/lucide-react only, `@/` alias, production-quality design) are followed and not restated here.
- No extra UI/icon packages installed beyond lucide-react and the router.

## Open questions & assumptions

- Exact brand colors were inferred from the reference screenshot (navy/green/light-blue); confirm hex values against official BrightWest branding.
- Logo and NDIS badge are referenced as supplied assets — confirm final asset files/paths.
- Staff photos/bios, job listings, downloadable forms, and office address are placeholder/professional sample content; real content needs to be supplied.
- Form submissions need a backend/email endpoint eventually; currently frontend-only.
- Confirm the four-color cap holds even for subtle tints/shades of the base palette (currently using light-blue tint of the blue).
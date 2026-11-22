# Portfolio audit and implementation report

## Current project

This is a Next.js 16.2.2 App Router project using React 19, `next-intl` for Arabic/English routes, Tailwind CSS v4, Framer Motion, GSAP, Lucide icons, and a theme provider. The main portfolio is assembled from client components under `app/components`, with localized content in `messages/en.json` and `messages/ar.json`.

Verified assets include a portrait (`public/images/m.jpg`), three project screenshots, service imagery, and supporting avatar images. Verified project URLs are the three Vercel links in the localized project data. No CV file or contact backend exists in the repository.

## Findings

- Existing: localized home/about/projects/contact routes, dark/light/night themes, responsive navigation, project cards with detail modal, contact-to-Gmail flow, responsive service carousel, Arabic RTL attributes, and real project screenshots/links.
- Missing before this pass: a cinematic GSAP project board, a dedicated profile photo handoff, a downloadable CV asset, a server-backed contact form, and evidence-backed case-study metadata such as role, outcomes, or repository URLs.
- UX issues: hash links from inner pages previously stayed on the inner route; visual hierarchy was section-by-section rather than system-wide; project cards exposed only a generic “Details” action; project images lacked responsive `sizes`; the photo alt text was not localized.
- Content risk: review/testimonial entries and some service claims are present as copy but have no supporting evidence in the repository. They were not expanded or relied on for new claims.
- Performance: the portrait and screenshots are large raster assets; `next/image` is used, but further compression/WebP conversion would be worthwhile once the source assets are confirmed.

## Prioritized plan

- [P0] Keep all links and localized routes valid; preserve the existing contact behavior; verify the production build.
- [P1] Fix cross-page anchor navigation, add accessible focus states and localized image alt text, and add reduced-motion handling.
- [P2] Establish a consistent visual rhythm, improve project image treatment and contact discoverability, and add a restrained GSAP reveal/progress layer.
- [P3] Add real case-study fields, a real CV file, repository URLs, and a server-backed form only after the owner provides those assets/details.

## Updated implementation checklist

- [x] Preserve localized routes, theme switching, verified project URLs, and Gmail compose behavior.
- [x] Add reusable GSAP ScrollTrigger reveals and scroll progress with cleanup and reduced-motion support.
- [x] Redesign the project gallery as large editorial panels with a full presentation board.
- [x] Add project-board Escape handling, focus restoration, focus trapping, and body-scroll locking.
- [x] Add a clear portrait handoff location and instructions without fabricating a face.
- [x] Keep optional GitHub/category fields data-driven; do not render fake actions.
- [ ] Add the owner-supplied `profile.webp` portrait.
- [ ] Add owner-supplied CV, GitHub links, project roles, outcomes, and verified testimonial sources.
- [ ] Replace Gmail compose with a backend/form provider after the owner selects one.

## Remaining owner inputs

To finish the portfolio as a factual case-study site, provide the CV file, confirmed project descriptions/roles/features, GitHub URLs for each project, and permission or source for any testimonials. A form provider or API endpoint is also needed if Gmail compose should be replaced with direct submission.

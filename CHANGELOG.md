# Changelog

All substantive changes to the Nexora Media website are tracked in GitHub pull requests and tagged source releases.

## [Unreleased]

### Added (Search)
- Every page's text is now written into its HTML at build time (`scripts/prerender.mjs`). Before, search engines and link previews received an empty page until JavaScript ran.
- Four new pages: `/social-media-management`, `/reels-production`, `/meta-ads-management` and `/social-media-marketing-faisalabad`, each with the package prices from `src/lib/packages.ts`.
- Links to the service pages from the services section and the footer. Footer links are now real links.
- Site name in structured data, shorter home page title and description, and all eight pages in the sitemap.
- `tests/seo.test.mjs` checks titles, descriptions, canonical addresses, sitemap, links and prices on every build.

### Added (Industry pages)
- Three new pages, each with its own address, title, description and share image: `/dental-clinic-marketing`, `/beauty-brand-marketing` and `/restaurant-marketing`.
- Each page answers that industry's customer questions with sample posts, writes out a sample month of Standard Growth, and ends in a WhatsApp or email message the visitor builds with a few taps.
- Links to the pages from the industries section and the footer, and all four pages in the sitemap.
- Package prices moved to `src/lib/packages.ts`, so every page reads the same figures. Prices are unchanged.

### Changed (Round two)
- Growth planner asks one question at a time, with tap-to-continue answers, full keyboard support and clear messages when an answer is missing. The recommendations are unchanged.
- "What we replace" gains a draggable before and after comparison of one photo as an unplanned and a planned post (a sample, not client work).
- Package cards picture the month's posts, Reels and ad campaigns.
- Dark sections open out from rounded cards on scroll, and the hero leans towards the mouse.
- New social share image matching the site.

### Changed (Motion redesign)
- New visual design in the same palette as the social posts (forest green, ivory, gold), with self-hosted Fraunces and Inter. The previous fonts were named in the config but never loaded.
- Hero: concept campaigns orbit a phone playing sample Reels that end in an inquiry. Draggable, and pausable.
- Services: each service has a short animated demonstration. Illustrations only, no performance figures.
- Industries: expanding photo panels. Showcase: animated filtering and a full-size view of each concept.
- Packages: PKR / USD switch. Visitors on Pakistan time start in PKR, everyone else in USD. Prices are unchanged.
- Process: the logo's swoosh draws itself through the three steps on scroll.
- All motion respects the reduced-motion setting, and no animation library was added.

### Added (Pilot offer)
- Founding Client Pilot section (30 days of Standard Growth at half price, PKR 15,000 / USD 149, in exchange for a case study) with its own WhatsApp message and nav link.

### Added (Phase 1)
- "Who we work with" section for the three launch industries: beauty & cosmetics, dental & aesthetic clinics, restaurants & cafes, each with an industry-specific WhatsApp inquiry.
- Facebook page and email contact links (contact section, footer, structured data).

### Changed (Phase 1)
- Social media management packages listed in ascending price order.
- USD prices for international clients alongside PKR on every package.


### Changed
- Navbar, footer and favicon now use the official Nexora Media logo (exported from the owner's master artwork with its background removed) instead of the hand-built SVG mark.
- Page title and descriptions now reflect Pakistan and international service.

### Added
- Canonical URL, 1200×630 social share image, Twitter large card, ProfessionalService structured data, sitemap.xml, web manifest and apple-touch icon.
- Vercel Web Analytics component (collects data only once Web Analytics is enabled on the Vercel project) and a matching privacy notice line.

### Security
- Refreshed lockfile to resolve the cross-spawn (critical, dev-only) and minimatch (low) advisories.

## [0.1.0] — 2026-11-22 (pre-release source candidate)

### Added
- Responsive Nexora Media agency site with services, pricing, FAQ, WhatsApp contact links, and a questionnaire-driven preliminary growth planner.
- Six distinct **fictional/illustrative** creative portfolio samples; no repeated collage and no invented client results.
- Accessible category filters, mobile navigation, basic SEO and a website privacy notice.
- Custom Nexora Media SVG logo and favicon; automated checks guard against Bolt/StackBlitz attribution in the built website.
- Vercel Vite project configuration and baseline HTTP security response headers.
- Dependency audits, TypeScript checks, lint, growth planner tests, branding tests, and mobile/tablet/desktop Playwright browser checks.

### Changed
- Removed the unused public-facing Supabase browser integration; inquiries are initiated by users through WhatsApp.
- Updated dependency versions and the project package name from the generic starter.
- Added security and launch documentation; see [deployment checklist](docs/DEPLOYMENT.md).

### Known limitations / pending before production
- This repository release is a **code/build pre-release**, not proof of a live Vercel deployment or a verified domain.
- Legacy Supabase `audit_leads` access may still be open independently of the website. The revocation migration is in Git but has **not been confirmed applied to the actual project**.
- Pricing, verified contact workflow, Vercel account 2FA and final production URL must be checked before public launch.
- `GitHub Packages` is intentionally unused. This is a private static website application, **not a published reusable npm library or container package**.

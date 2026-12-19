# Changelog

All substantive changes to the Nexora Media website are tracked in GitHub pull requests and tagged source releases.

## [Unreleased]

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

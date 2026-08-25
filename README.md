# Yadhava Convention Centre — Website

Astro + TypeScript + Tailwind CSS v4 + React (for the Gallery lightbox and
Contact form) + GSAP/ScrollTrigger (for scroll reveals).

## Status: complete through Phase 10 of the build plan

- **Home** — Hero, Introduction, Venue Spaces, Occasions/Experiences,
  Venue Details, Gallery Preview, Testimonials, Location, Final CTA
- **About** — story / architecture / philosophy / facilities, editorial
  layout, closing CTA
- **Gallery** — full page with category filtering, fullscreen lightbox
  (keyboard arrows + Escape, touch swipe on mobile), lazy-loaded images
- **Contact** — enquiry form (name, phone, email, event type, date, guest
  count, message) plus phone/WhatsApp/email/address sidebar
- Navigation — transparent-over-hero, solidifies on scroll, full-screen
  mobile menu, official emblem integrated (sized only — no filters,
  gradients, or effects applied to the artwork)
- Footer with emblem, contact details, and site nav
- Scroll-triggered reveals via a single shared utility
  (`src/components/ui/ScrollReveal.astro`), fully disabled under
  `prefers-reduced-motion`
- SEO: per-page titles/descriptions, canonical URLs, Open Graph tags,
  `EventVenue` JSON-LD, sitemap (`@astrojs/sitemap`), `robots.txt`
- Production build verified clean (`astro build`), all 4 routes render,
  no unused dependencies

## Brand name

The site uses **Yadhava Convention Centre** consistently (page titles,
nav, footer, SEO metadata, JSON-LD). This is centralized in
`src/config/venue.ts` — change it in exactly one place if it needs to
change again.

## Official logo

`public/media/logo/yadhava-emblem.png` is the supplied artwork, used
as-is (original proportions and colors, no redesign, no filters/effects)
in the Navigation and Footer. Swap the file at that path to update it
sitewide.

## Replacing placeholders before launch

Search the codebase for `PLACEHOLDER` — the main places are:

- `src/config/venue.ts` — phone, WhatsApp, email, address, Google Maps
  link, `venueDetails` (capacities), `testimonials`, and the hero media
  asset
- `public/media/placeholders/*.svg` — every one of these stands in for a
  real photograph; replace the file at the same path (keep the filename)
  and no component code needs to change
- `src/pages/about.astro` — the venue's real history, architecture
  credit, and philosophy statement are flagged inline
- `src/components/ContactForm.tsx` — currently submits via `mailto:` as
  a zero-backend fallback; wire up a real form handler (Formspree,
  Getform, or a small serverless function) before launch
- `astro.config.mjs` — `site` is a placeholder production domain

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Deploying to Vercel

The project is a standard static Astro site (`output: "static"`, the
default) — connect the repo in Vercel with no extra configuration
needed. Build command `npm run build`, output directory `dist`.

## Iteration 2 changes (polish pass)

- Brand name locked to **Yadhava Convention Centre** everywhere (verified — no stray "Hall"/"Center" variants in the build output)
- "Make an Enquiry" now jumps to the enquiry form on the existing Contact page (`/contact#enquiry`) instead of duplicating it — "Contact" still opens the full page
- Per-page SEO titles updated to match the agreed pattern (e.g. "About Yadhava Convention Centre", "Contact Yadhava Convention Centre | Make an Enquiry")
- Contact form: added required-field, email, and phone validation with inline error messages, a submit guard against duplicate submissions, and a disabled/"Sending…" state — same visual structure, same `mailto:` fallback (still flagged for a real backend before launch)
- `tel:`/`wa.me` links now strip spaces/punctuation from the placeholder phone number so they resolve correctly once real numbers are added
- Hero eyebrow now reads the venue name directly instead of an awkward "Hosted in Yadhava"

## Iteration 3 — Home & About restructuring (verified client facts)

**Home page** — shortened from 9 sections to 6:
- Removed: Testimonials (no verified quotes exist — not replaced with fakes), standalone Venue Details section
- Merged: Location + Final CTA → one `LocationCta` closing section
- Rewritten: Introduction (now states established year, acreage, mandapam size, guest capacity, plus a compact 4-fact strip instead of a full standalone details section), Venue Spaces (six items now reflect real spaces — Mandapam, Dining Hall, VIP Dining, Rooms, VIP Lounge, Parking — replacing invented ones like "Stage"/"Outdoor Lawn"), Experiences (event categories now match the client's actual list: weddings/receptions, engagements/mehandi/sangeet, corporate/conferences, anniversaries/religious functions, political functions)
- New structure: Hero → Introduction → Venue Spaces → Experiences → Gallery Preview → Location + Enquiry → Footer

**About page** — all three placeholder sections replaced with verified content, no invented history/architecture/philosophy:
- "The Story" → **Overview**: factual intro (established 2024, 2.5 acres, mandapam scale, guest capacity)
- "Architecture" (was inventing stone/teak/brass material claims) → **Scale & Spaces**: a verified stat list (mandapam sq ft, guest capacity, main/VIP dining, rooms, VIP lounge, parking)
- "Philosophy" (was a placeholder statement) → **Occasions & Services**: the real event types and services the venue offers
- Facilities section updated to the real six spaces, plus a new "Also on-site" amenities row (AC, CCTV/security, generator backup, lift, accessibility)
- Kept a single Final CTA (no duplicate enquiry sections)

**Client facts incorporated:** established 2024; 2.5-acre property; ~40,000 sq. ft. mandapam; ~1,000 guest capacity; 600 main dining; 100 VIP dining; 14 rooms; 100+ vehicle parking; VIP lounge for 50; AC, CCTV/security, generator backup, lift, accessibility; weddings, receptions, engagements, mehandi, sangeet, corporate events, conferences, anniversaries, religious functions, political functions; catering, decoration, lighting, sound, DJ/music, photography/videography, event planning; landmark location (near Nallur Tollgate, Pine Tree Hotel compound, NH – Kolkata Highway); both phone numbers (7397787232, 9150629746).

**Still intentionally placeholder:** exact street address / city / PIN, Google Maps link, official email address, and all photography (every image is still a labeled SVG placeholder under `/public/media/placeholders`).

**Preserved unchanged:** Fraunces/Work Sans, color tokens, threshold-rule motif, navigation (desktop + mobile), footer design, Gallery page (layout, filtering, lightbox), Contact page structure, scroll-reveal system and reduced-motion handling, responsive grid patterns (single-column mobile, breakpoints at 640/768/1024px matching the rest of the site).

Build verified clean (`astro build`), all 4 routes return 200.

## Iteration 4 — Final design/UX refinement (deep royal blue + gold, hero video-readiness)

**Visual system:** replaced the brown/material palette with deep royal blue + gold + warm white/cream. All color tokens renamed in `src/styles/global.css` (`navy-950/900/800/700`, `gold-300/400/500/600`); every component's scoped CSS updated to match. Gold is now the primary text color for headings, key facts, and eyebrows on navy sections (Hero headline, Navigation venue-name/CTA, Footer venue-name, Experiences heading, Testimonials, LocationCta heading + contact values, FinalCta, About's dark "Scale & Spaces" section). White/cream remains for supporting body text on those same sections for readability. On light/cream sections, headings and body ink use the navy scale, gold is a restrained accent (rules, labels, hover states). All 20 placeholder illustrations, the hero placeholder, and the favicon were regenerated in the new palette — no brown hex values remain anywhere in the codebase (verified by full-repo search).

**Hero:** rebuilt for a future cinematic video. The headline is now the venue name itself (gold), with a short supporting line and two CTAs (gold "Make an Enquiry" + text "View Gallery"). Text position is configurable via `heroContent.align` in `venue.ts` (left/right/center) rather than hardcoded, and mobile always forces center regardless of that setting. A new `HeroMediaLayer` component supports an optional `heroMedia.mobile` asset (separate video/image for small screens) — only one asset loads per device (the other is `display:none` with `preload="none"` on video). The scrim is lighter and only shades the very top/bottom, so the footage itself stays visible.

**Testimonials:** reinstated on Home (between Gallery Preview and Location+Enquiry, matching the "Trust" step before conversion) and added to About as "What People Say." Backed by centralized demo data in `venue.ts` — every entry marked `isDemo: true`, excluded from JSON-LD/structured data (verified), with a code comment flagging it as temporary.

**Gallery:** grid changed from a fixed-ratio cropped layout to a CSS-columns masonry, so each image keeps its own intrinsic aspect ratio — no cropping, no distortion, no single forced ratio, ready for real photography of any orientation. The lightbox already used `object-fit: contain`; unchanged.

**Mobile spacing:** every section's vertical padding trimmed for mobile specifically (roughly 5–6.5rem → 3.25–4rem at the base/mobile breakpoint, scaling back up at 1024px+), `PageIntro` banner height reduced (was 62–68svh, now 46–68svh across three breakpoints instead of two), Hero/PageIntro remain the only intentional `min-height` uses.

**Verified in this pass:** no stale brown/teak/basalt/brass/oxide references anywhere in the repo; a real button-hover contrast bug fixed (gold background was keeping white text); every editorial image container uses `object-fit: cover` with a fixed aspect-ratio (cannot stretch); Gallery images use intrinsic ratios via masonry; no fixed pixel widths that could overflow at 320px; all flex button/filter rows wrap; production build is clean and all 5 routes (`/`, `/about`, `/gallery`, `/contact`, `/contact#enquiry`) return 200 with no missing assets.

**Note on responsive testing:** this sandbox has no network access to a headless-browser binary (Playwright's browser download is blocked by the environment's domain allowlist), so the breakpoint sweep was done by static analysis — auditing every layout rule at each target width (320/375/390/430/768/820/1024/1280/1440/1920px) for fixed widths, missing `flex-wrap`, unclamped text, and unconstrained images — rather than by rendering actual screenshots. Recommend a manual pass in a real browser before launch to catch anything static analysis can't (e.g. actual font-metric line breaks).

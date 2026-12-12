# Olseda Events Website - Static HTML, Tailwind CSS and JavaScript Build

**Client:** Olseda Events  
**Production domain:** `https://olsedaevents.co.uk/`  
**Staging domain:** To be created on the selected host  
**Delivery:** Static semantic HTML, locally compiled Tailwind CSS and vanilla JavaScript  
**Build output:** `dist/site/`  
**Specification status:** Static transition complete and locally verified on 2026-10-16; client content, form-provider configuration and production launch gates remain open

This file is the single source of truth for the build. A newer explicit instruction from the project owner overrides this document and must be incorporated into it and recorded in the decision log.

## 1. Project Goal

Build a beautiful, modern, high-performance website that positions Olseda Events as a UK-wide event and hospitality provider and converts qualified visitors into enquiries or phone calls.

The site must:

- Communicate five services clearly: Event Decoration, Private Catering, Drinks Services, Kids' Experiences, and Event Rentals.
- Make `Plan your event` the primary conversion action and `Call +44 7523 288220` the immediate alternative.
- Establish a strong organic-search foundation with useful service pages, service photography, internal linking, structured data, and technically sound static HTML output.
- Use real client work and verified client proof. Do not invent claims, prices, awards, locations, testimonials, venues, dates, or response times.
- Be maintainable without a proprietary page builder.

## 2. Approved Source Material

Treat these files as read-only source material:

- `Eventsbyolseda Brand Style Guidlines.pdf` - brand identity, service description, logo usage, palette, typography, phone, and email.
- `IMG_5615.HEIC`, `IMG_5858.HEIC`, `IMG_5858 (1).HEIC`, `IMG_6371.PNG`, `IMG_6374.PNG`, and `IMG_6375.PNG` - client event photography.
- `references/design/olseda-home-hero.png` - approved header and hero direction.
- `references/design/olseda-services-portfolio.png` - approved services and portfolio direction.
- `references/design/olseda-enquiry-footer.png` - approved enquiry form and footer direction.
- `https://tastehaven.co.uk/` - inspiration for immersive hospitality photography, service-led content, and detailed enquiries; it is not a pixel-perfect target.
- `https://olsedaevents.co.uk/` and the client's Google Business Profile - legacy URL, contact, review, and locality sources once access is available.

Conflict order:

1. This specification and recorded owner decisions.
2. Verified client content, contact information, and URL-preservation inventory.
3. Approved Olseda design concepts.
4. Brand guideline.
5. Taste Haven and other inspiration.
6. Legacy site content.

Never publish an unverified statement merely because it appears in a reference.

## 3. Brand, Audience, and Positioning

### Public identity

- Use **Olseda Events** in page headings, body copy, SEO titles, metadata, and structured data.
- Retain the supplied `EVENTSBYOLSEDA` logo artwork until the client provides an updated vector mark.
- Brand promise: `Creating beautiful moments, one celebration at a time.`
- Core positioning: one team bringing styling, food, drinks, and children's experiences together for celebrations across the UK.

### Primary audiences

- Couples and families planning weddings, birthdays, children's parties, and private celebrations.
- Organisations planning corporate events and staff or client occasions.
- Visitors who value a coordinated service, elegant presentation, and a tailored proposal rather than fixed online packages.

### Voice

Warm, composed, celebratory, and specific. Prefer plain UK English, short sentences, and useful detail. Avoid generic luxury language, exaggerated superlatives, and unsupported claims.

## 4. Information Architecture

Create these canonical public routes:

- `/` - Home
- `/about/` - About Us
- `/services/` - Services overview
- `/services/event-decoration/`
- `/services/private-catering/`
- `/services/drinks-services/`
- `/services/kids-experiences/`
- `/how-it-works/` - Enquiry and delivery process
- `/reviews/` - Curated Google review excerpts
- `/faq/`
- `/book-your-event/` - Full enquiry page
- `/privacy-policy/`
- `/cookie-policy/`

Do not create packages, pricing, venue, county, city, or event-type landing pages until approved source content justifies them. Do not create thin location doorway pages.

### Navigation

Desktop and mobile navigation:

- Home
- Services
- About
- Contact
- Primary CTA: `Plan your event`

The primary CTA links to `/book-your-event/`. `Contact` may anchor to the enquiry section on the current page or link to `/book-your-event/` depending on context. Use `aria-current="page"` for the active page.

## 5. Page Requirements

### Home

Use this order:

1. Quiet header with supplied logo, essential navigation, and one black `Plan your event` button with gold text.
2. Image-led hero with H1 `Beautiful moments, thoughtfully created.`
3. Supporting copy: `Event styling, catering, drinks and kids' experiences for celebrations across the UK.`
4. Primary `Plan your event` and secondary `Call +44 7523 288220` actions.
5. Four-service overview headed `One team, every detail.`
6. Featured case studies headed `Recent celebrations`.
7. Four-step process headed `From idea to celebration.`
8. Curated review excerpts headed `Kind words from our clients`.
9. FAQ preview.
10. Full enquiry section headed `Tell us about your event.`
11. Black footer with contact, navigation, social links, and legal links.

### Service pages

Each service page must contain:

- Unique H1 and search-focused introduction.
- Clear explanation of what the service covers.
- Client-approved deliverables or options.
- Relevant original photography.
- Service-specific FAQs based on real client answers.
- Links to related services where combining services helps the visitor.
- `Plan your event` and click-to-call actions.

Do not duplicate paragraphs across service pages.

### Reviews

Publish at least six client-approved excerpts from the Google Business Profile. Include the approved reviewer display name, source label, and a link to the full Google profile. Do not use a live review widget or output `AggregateRating` markup for self-serving reviews.

## 6. Design System

### Colour tokens

- `base`: `#FFFFFF`
- `contrast`: `#000000`
- `gold`: `#D2B162`
- `gold-dark`: a darker derived gold used only where needed to meet WCAG contrast
- `muted`: a neutral dark grey selected during implementation for secondary text with AA contrast
- `error`: an accessible dark red for validation messages
- `success`: an accessible dark green for confirmation messages

Keep primary page backgrounds true white. Do not substitute cream, beige, ivory, or warm grey. Use black for normal text. Use gold for borders, rules, emphasis, and controls; do not use small gold text on white.

Primary CTAs use a black background with gold text. On black sections, add a fine gold border so the control remains distinct; hovering fills the button with gold and changes the text to black.

### Typography

- Display: self-hosted Cormorant Garamond, weights 400 and 500.
- Body/UI: self-hosted Manrope, weights 400, 500, and 600.
- Use compact display-heading line height, readable body line length, and deliberately sized form/control typography.
- Use fluid `clamp()` scales with moderate mobile sizes. Do not reproduce oversized headings that clip or dominate small screens.

### Layout and components

- Mobile-first 12-column desktop system with consistent content and wide-media widths.
- Generous whitespace, fine gold rules, open section layouts, and varied image-to-copy rhythm.
- Square or subtly rounded media frames; minimal shadows.
- No default bento grids, nested cards, decorative badges, pills, fake stats, or icon rows.
- Use a restrained edge gradient on image-led heroes where required for readable white type.
- Buttons, links, inputs, checkbox groups, accordion rows, navigation, and media frames must use shared variants.
- Motion must be restrained, progressive, and disabled under `prefers-reduced-motion`.
- Use locally bundled Lenis for smooth wheel and anchor scrolling; preserve native touch scrolling. Use section reveals, subtle hero parallax, scroll progress, and small control feedback as progressive enhancements.

## 7. Static Architecture

- `scripts/build-static.mjs` owns reusable page components, approved routes, metadata and static HTML generation.
- `src/styles.css` imports Tailwind CSS v4, declares the brand tokens and holds the small shared component layer.
- `src/site.js` provides progressive mobile navigation and enquiry-form behaviour without a framework.
- `src/assets/` contains the self-hosted fonts and approved photography required by the build.
- `dist/site/` is the complete deployment root. It contains only static HTML, CSS, JavaScript, fonts, images, `robots.txt`, `sitemap.xml` and the custom 404 page.
- `tests/static-crawl.mjs` verifies generated pages, metadata, headings, alt text and internal links.
- `tests/static-e2e.mjs` verifies rendered desktop/mobile behaviour, form submission and overflow in Chromium.

Tailwind must be compiled locally; do not load it from a CDN in production. The deployed site consists only of static HTML, CSS, JavaScript, fonts and images.

## 8. Enquiry and Phone Conversion

### Contact details

- Display phone: `+44 7523 288220`
- Phone URI: `tel:+447523288220`
- Display and recipient email: `info@olsedaevents.co.uk`

Show click-to-call access in the hero, enquiry section, booking page, mobile header treatment, and footer without crowding the primary navigation.

### Form contract

Required fields:

- `full_name`
- `email`
- `phone`
- `event_type`
- `event_date`
- `venue_or_postcode`
- `estimated_guest_count`
- `services[]` with at least one selected service
- `event_details`
- `privacy_consent`

Optional field:

- `estimated_budget` as free text until the client approves budget bands

Event-type options:

- Wedding
- Birthday
- Children's party
- Private celebration
- Corporate event
- Other

Service options:

- Event Decoration
- Private Catering
- Drinks Services
- Kids' Experiences
- Event Rentals

Submit label: `Send my enquiry`.

Provide persistent labels, required indicators, accessible descriptions, inline errors associated with fields, focus management after submission, a non-ambiguous success state, and preservation of non-sensitive values after validation failure.

### Processing and privacy

- The production form uses a configurable static-form or serverless endpoint that accepts `multipart/form-data` and returns a normal success status.
- Until that endpoint is configured, the form provides a functional `mailto:` fallback containing the completed enquiry.
- Validate required fields and at least one selected service in the browser, then repeat validation, sanitisation, spam protection and rate limiting at the selected endpoint.
- Set the verified site inbox as sender and the visitor email as `Reply-To` when the provider permits it.
- Do not commit API keys, personal data or submitted content.
- Do not add CAPTCHA unless measured spam shows lighter controls are insufficient.
- The client must approve the selected form processor, final privacy wording and retention policy before launch.

## 9. SEO Requirements

### Search architecture

- Create a keyword-to-page map before writing final copy so one primary page owns each core intent.
- Target UK-wide service intent through complete service pages, useful FAQs and service photography.
- Use the verified Google Business Profile town/region consistently while keeping the street address private.
- Do not guess a locality or publish thin location pages.
- Use descriptive anchors between services, case studies, FAQs, and the booking page.

### Technical SEO

- Generate titles, descriptions, canonicals, Open Graph metadata, schema, `robots.txt` and the XML sitemap during the static build.
- Keep exactly one indexable canonical URL for each item of content.
- Add `LocalBusiness` with UK `serviceArea`, `Service`, and `BreadcrumbList` graph pieces where the visible page supports them.
- Add `FAQPage` structured data only when its questions and answers exactly match visible content.
- Do not add review stars or unsupported structured-data claims.
- Use one H1 per page, logical headings, descriptive link text, crawlable pagination, useful 404/search/no-results states, and canonical trailing-slash behaviour.
- Verify Open Graph images, favicons, robots directives, sitemap contents, and social sharing before launch.

### Legacy URLs

The current domain was unavailable during discovery, so do not assume it has no valuable URLs. Before launch, build a URL inventory from:

- Existing CMS export, hosting backup or static page inventory.
- Existing XML sitemap and robots file.
- Google Search Console pages and backlinks.
- Hosting access logs where available.
- An external crawl after the current site becomes reachable.

Every previously indexable URL must resolve to retained content or a deliberate 301 redirect to the closest relevant replacement. Avoid redirecting unrelated URLs to the homepage.

## 10. Content and Media Gate

Before content freeze, obtain:

- At least three complete, named event case studies.
- At least six approved Google review excerpts and attribution format.
- At least twenty strong original photographs spanning the five services.
- Verified Google Business Profile town/region and profile link.
- Approved social profile URLs.
- Approved About story and founder/team information.
- Client answers for service-specific and general FAQs.
- Approved privacy wording and mailbox retention policy.

For all media:

- Preserve originals outside generated variants.
- Correct orientation, crop intentionally, and remove duplicates or weak frames.
- Export responsive AVIF/WebP with a JPEG fallback where required.
- Use meaningful filenames, width/height attributes, `srcset`, and `sizes`.
- Preload only the final LCP image; lazy-load below-the-fold media.
- Write contextual alt text. Use empty alt for decorative images.

## 11. Accessibility, Performance, and Security

### Accessibility

Target WCAG 2.2 AA:

- Landmarks, skip link, logical headings, keyboard-operable navigation, current-page state, and visible focus.
- Minimum 44px interactive targets.
- Accessible mobile menu, accordion, validation summary, labels, errors, and success message.
- Colour contrast that does not rely on gold on white or colour alone.
- Reduced-motion support and no autoplaying distracting media.

### Performance

Target representative mobile results:

- Lighthouse Performance: 90 or higher.
- Lighthouse Accessibility, Best Practices, and SEO: 90 or higher.
- LCP below 2.5 seconds.
- CLS below 0.1.
- INP below 200 milliseconds.

Use self-hosted subset fonts, minimal font weights, responsive images, no render-blocking third-party scripts, deferred progressive JavaScript and minified Tailwind output.

### Security

- Escape generated output and sanitise all data received by the selected form endpoint.
- Keep build dependencies current and commit the lockfile.
- Store secrets only in server configuration.
- Keep staging blocked from indexing and protected from casual access.
- Avoid unnecessary third-party scripts and overlapping SEO, form, analytics or schema systems.

## 12. Delivery Sequence

1. **Discovery:** recover current site content and URL inventory; verify contact, locality, social, review, and privacy inputs.
2. **Content model:** configure static pages, service data, URL slugs, redirect map, and keyword map.
3. **Design system:** encode the approved palette, typography, spacing, widths, components, and image treatment in Tailwind tokens and shared component classes.
4. **Foundation:** build the HTML generator, header, footer, shared sections, metadata, sitemap and progressive JavaScript.
5. **Core pages:** implement Home, Services, five service pages, About, How It Works, Reviews, FAQ, and Book Your Event.
6. **Conversion:** connect the static form endpoint, server-side validation, spam controls, click-to-call paths, privacy consent, and success/failure states.
7. **Content:** optimise and import approved images, case studies, reviews, FAQs, and service copy.
8. **SEO and migration:** generate metadata, schema, sitemap and canonicals, then configure redirects at the selected host.
9. **QA:** run visual fidelity, responsive, functional, accessibility, performance, SEO, security, static crawl and content checks.
10. **Launch:** back up production, verify rollback, perform the approved cutover, test production, submit sitemap, and monitor.

## 13. Acceptance Tests

### Visual and responsive

- Compare desktop implementation screenshots directly with all three approved concepts.
- Verify hero balance, exact above-the-fold copy, palette, typography, image treatment, controls, spacing, service layout, form, and footer.
- Test 390px mobile, tablet, small laptop, and 1440px desktop without clipping, overflow, accidental wrapping, or poor image crops.

### Functional

- Test desktop and mobile navigation with mouse, touch, and keyboard.
- Test every primary and secondary CTA on every template.
- Test all enquiry fields, invalid formats, missing consent, missing services, success, endpoint failure and the email-app fallback.
- Verify production form delivery to `info@olsedaevents.co.uk`, safe formatting and visitor `Reply-To` after selecting the form provider.
- Test click-to-call links on supported mobile devices.
- Test service routes, the custom 404 page and future routes as they are added.

### Accessibility and quality

- Complete keyboard-only testing and automated accessibility checks.
- Verify focus order, skip link, mobile-menu focus containment, accordion semantics, form announcement, headings, landmarks, alt text, and reduced motion.
- Run the static crawl, generated-file checks, Tailwind build and browser console checks.
- Verify the deployment ZIP contains only the contents intended for the public document root.

### SEO and launch

- Crawl staging and verify status codes, canonicals, title/H1 uniqueness, metadata, indexability, internal links, sitemap, breadcrumbs, schema, images, and redirect targets.
- Validate structured data without errors and confirm visible copy matches marked-up content.
- Keep staging `noindex`; remove production indexing blocks only at cutover.
- Verify Search Console ownership and submit the production sitemap.
- Review forms, redirects, indexing, Core Web Vitals, crawl errors, and 404s immediately after launch and again after 24 hours, 7 days, and 28 days.

## 14. Launch Assumptions and Exclusions

- Launch uses a qualified enquiry form and click-to-call. It does not include calendar scheduling, real-time availability, deposits, checkout, or online payments.
- Olseda Events serves customers across the UK and is presented as a service-area business. Only its verified base town/region is public.
- Packages and prices remain unpublished until the client supplies approved figures.
- Reviews are curated and approved manually; there is no live Google review widget.
- The website has no application database and does not store enquiry contents itself.
- Search Console verification is required. GA4 remains disabled until the client supplies a measurement ID and approves the required consent implementation.
- Production must not be changed until staging approval, backup, redirect map, form-delivery test, privacy approval, and rollback steps are complete.

## 15. Decision Log

| Date | Decision |
| --- | --- |
| 2026-10-15 | Public-facing name is `Olseda Events`; retain the supplied Eventsbyolseda logo artwork until a revised vector is provided. |
| 2026-10-15 | Use the approved image-led editorial white/black/gold visual direction shown in `references/design/`. |
| 2026-10-16 | Use `#FFFFFF`, `#000000`, and `#D2B162`; Cormorant Garamond display type; self-hosted Manrope body/UI type. |
| 2026-10-15 | Target customers across the UK without thin location landing pages. Show only the verified Google profile town/region. |
| 2026-10-15 | Launch with a service-led information architecture, four dedicated service pages, case-study portfolio, reviews, FAQ, and booking page. |
| 2026-10-15 | Conversion path is a qualified enquiry form plus click-to-call, using `+44 7523 288220` and `info@olsedaevents.co.uk`. |
| 2026-10-15 | Use curated client-approved Google review excerpts rather than a live review widget. |
| 2026-10-15 | Require at least 3 case studies, 6 approved reviews, and 20 strong original images before content freeze. |
| 2026-10-15 | Refined the visual system after client review: reduced display type, tightened spacing, removed decorative arrow icons, rebuilt the service and process layouts, aligned the hero, grouped the enquiry form, and simplified the footer. |
| 2026-10-15 | Rebuilt the homepage hero around a shorter landscape crop, top-aligned editorial copy, compact service cues, and a tighter mobile CTA layout so the main offer and photography read together in the first viewport. |
| 2026-10-15 | Reduced the horizontal page margins by widening the shared containers and tightening the side gutter across desktop and mobile layouts. |
| 2026-10-16 | Adopted pre-rendered semantic HTML, locally compiled Tailwind CSS and vanilla JavaScript. The complete deployable site is generated in `dist/site/`. |
| 2026-10-16 | Replaced the prior layout with a full-width photographic home hero, alternating editorial service stories, image-led inner-page headers, and an asymmetric portfolio. |
| 2026-10-16 | Added a local Lenis bundle and a reduced-motion-aware interaction system: anchor scrolling, section reveals, hero parallax, page progress, mobile-menu motion, and button/form feedback. |
| 2026-10-16 | Removed the Journal route and navigation item. Primary CTAs now use black with gold text, with a gold outline on dark sections. |
| 2026-10-16 | Centered the home-hero copy (kicker, H1, intro, CTAs) on mobile below 768px; kept the left-aligned editorial hero from 768px up. Determined H1/intro max-widths so lines balance without overflowing on 320–430px screens. |
| 2026-10-16 | Moved the desktop three-column header layout from the `md` to the `lg` breakpoint so tablet widths (768–1023px) use the compact logo-plus-menu-toggle header; fixed the right-edge CTA clipping and horizontal page overflow there. Extended the E2E mobile overflow sweep to 320–1440px. |
| 2026-10-20 | Added an eleven-image drinks-services gallery with three enhanced low-resolution photographs, reused the accessible lightbox interaction, and replaced the generic Drinks Services card image with a dedicated garden drinks-table thumbnail. |
| 2026-10-20 | Added a twelve-image Kids' Experiences gallery with four enhanced low-quality photographs, omitted one exact duplicate source, reused the accessible lightbox interaction, and introduced a dedicated blue-bow gift-bag service thumbnail. |
| 2026-10-20 | Added Event Rentals as a fifth service with chair and table hire, a dedicated `/services/rentals/` page, service card, enquiry option, schema entry and updated service counts. |
| 2026-10-20 | Replaced the Event Rentals placeholder photography with client-supplied gold Chiavari table and reception-room images, and added the branded chair-and-table rental options flyer with accessible HTML rental details. |
| 2026-10-20 | Loosened the shared display and section heading typography by reducing negative tracking, increasing line-height, and widening the narrow heading containers so titles wrap less aggressively across the site. |
| 2026-10-20 | Removed the drinks-services hero height cap so its portrait photograph displays at full natural height, matching the Kids' Experiences and Event Rentals heroes instead of being cropped. |
| 2026-10-20 | Revamped the Event Decoration page with client-supplied styling photography: a full-height emerald ceremony hero, an updated service card and detail image, and an eleven-image lightbox gallery covering backdrops, tablescapes and place settings. |
| 2026-10-22 | Updated the rentals flyer and options to remove basic chairs and 4ft/6ft tables, replacing them with adult and kids' Chiavari chairs, kids' party tables, and small, medium and kids' event bundles. |
| 2026-10-22 | Removed the Portfolio page, primary and footer navigation links, and the homepage portfolio link; retained the selected-work showcase on the homepage without a separate archive. |
| 2026-10-24 | Replaced the selected-work catering image and private catering detail image with the new party feast platter photograph. |
| 2026-10-24 | Updated the Google reviews links to open the verified EventsbyOlseda review listing directly. |
| 2026-10-24 | Replaced the homepage “Elegant table styling” selected-work image with the new gold and black banquet table photograph. |
| 2026-10-24 | Removed the booking-page hero image and rebuilt the “Let’s plan something memorable.” section as a full-width typographic enquiry introduction with practical prompts and contact options. |
| 2026-10-26 | Added the verified `@eventsbyolseda` Instagram and TikTok profiles to the footer and enquiry contact panel, and included both in the organisation schema as `sameAs` links. |
| 2026-10-26 | Replaced the private catering “Start with the practical details” image with the client-supplied photograph of individual jollof rice and meat meal trays. |
| 2026-10-27 | Reused the jollof rice and meat meal-tray photograph for the homepage selected-work catering tile and renamed the About page heading and page title to “About Us”. |

## 2026-12-12 design revision

The owner requested an audit and redesign under AGENTS.md and UNVIBE.md. The latter supersedes older design directions here: use Cormorant Garamond and locally hosted Free Sans, white and cool blue-grey surfaces, neutral black/white calls to action with a dark blue hover state, no eyebrows or decorative numbers, no gradients, no scroll reveals or parallax. Preserve original logo artwork, photography, routes and verified contact details. See DESIGN-AUDIT.md for findings and calculated contrast ratios.

## 2026-12-12 second visual direction

Owner requested another completely different look. Current direction is a celebration album: bold Free Sans display, one Cormorant Garamond italic accent, full-width headline, asymmetric photo introduction, staggered service grid, pale lilac surfaces (`#ece8f3`), dark plum hover/focus (`#583868`), bold typographic wordmark, arched inner-page photos and a light enquiry panel. This supersedes the earlier split-hero layout.

Native browser scrolling replaces Lenis in this direction; reduced-motion preferences disable smooth scrolling.

## 2026-12-12 owner correction: original logo and gold

Owner requested restoration of the original logo, a return to gold, completion of every page and removal of weird lines. This supersedes the substitute wordmark and lilac/plum palette. Current palette: original gold `#d2b162`, derived dark gold `#85651f`, white, black and neutral `#f4f4f2`; small text never uses light gold on white. Original supplied logo appears in header and white footer. Removed decorative section, booking, contact and footer dividers and ruled related-service grids. FAQ, About, process, reviews, privacy, 404 and all service templates now receive explicit layout treatment. Input boundaries and keyboard focus remain. See DESIGN-AUDIT.md for current details.

## 2026-12-12 selective editorial halftone

Owner invoked the editorial-halftone skill, then clarified that texture should be selective. Apply gold-ink halftone to page introductions (home, service, informational and booking heroes), the homepage work gallery and 404. Keep body sections, service details, forms, header and footer plain. Preserve the logo, layouts and typography. The requested dot geometry, broad elliptical masking and low-opacity tonal washes explicitly allow radial gradients for this effect only. Dots remain stationary at 7px pitch with a 0.8px radius.

Owner extended the selective gold halftone to “Kind words, verified at source.” and the shared “Tell us about your event.” section on every page where it appears. Form panels and fields retain opaque white backgrounds. These use the previously verified neutral-ground contrast bounds (minimum 4.55:1 for body text).

## Redundancy reduction

Owner requested removal of repeated content. Full enquiry forms now appear only on Home and Booking; other applicable pages use a short halftone enquiry prompt linking to Booking. Booking has one introduction and its form, rather than a separate hero, repeated practical prompts and a second heading. Social links remain in the footer rather than being repeated beside the form. Removed process blocks from Services and About; Home and How It Works retain the steps. Removed repeated FAQ subheading, reviews explanation/photo block, related-service introduction, filler hero captions and repeated service enquiry instructions. Preserved useful service options, galleries, contact details, consent and the requested halftone sections.

## Footer and reading-flow revision

Owner clarified that the image/text pairings were disliked, and asked for supporting text under its heading plus a different footer background and organised links. Footer now uses charcoal `#1c2220`, with a white-backed supplied logo and aligned Services, Explore and Contact groups. Links include readable social labels and 44px targets. No divider lines were added. Page and gallery introductions now stack their headings and supporting copy. Service-page introductions, wide photographs and story content appear in separate horizontal bands rather than repeating side-by-side pairings. The homepage review section is text-only. The final service card no longer switches to a side-by-side layout.

Footer contrast:
- Heading: `#ffffff` on `#1c2220`, 16.17:1.
- Links and body: `#c4c9c6` on `#1c2220`, 9.64:1.
- Booking, hover and focus: `#d2b162` on `#1c2220`, 7.86:1.

## Vector identity, quiet hero and event wizard

Owner requested an SVG version of the supplied logo, removal of the hero collage, a consistent celebration-section background and a wizard enquiry. The SVG traces the original single-colour artwork into paths with a transparent background; no raster image is embedded. Both header and footer now use it, and the footer logo has no white tile. `scripts/vectorize-logo.py` documents the trace process; the supplied raster original remains available. The local test server now sends SVG with the correct MIME type.

The homepage hero contains typography and actions only. “Celebrations, beautifully considered.” uses the same neutral-ground gold halftone as other textured sections. Enquiry forms on Home and Booking have four validated stages: event, services, contact and review. Back and review Edit preserve entries; optional date, guests and budget remain optional. Review values are inserted as text, consent is required before sending, submissions lock controls while sending, and failures retain the form for retry. Successful endpoint submission displays confirmation. Without an endpoint, the existing prepared-email fallback remains explicit. Without JavaScript, all fields and the submit control remain visible.

Owner rejected the button-style and dotted step indicators. Current progress is a slim, functional gold track with “Step 1 of 4”; it has no tab-style controls. Owner also requested a plain white background for “Kind words, verified at source.”, superseding its earlier halftone treatment.

Wizard UI uses the existing contrast-verified tokens: gold text on black is 10.21:1, dark-gold progress on white is 5.41:1 and on the neutral track is 4.92:1. Selected service tiles use black text on gold. Layout, wizard validation/review/editing/failure/retry, no-JavaScript fallback and SVG decoding are covered in tests/wizard-e2e.mjs at 390px and 1440px.

## Scroll-unfolding planning cards

Owner explicitly requested stacked cards with imprinted illustrations and scroll parallax for “From first idea to final detail.” This overrides the default no-parallax direction for the process deck only. The four stages use custom, decorative SVG line illustrations: invitation, open proposal, confirmation calendar and styled celebration table. Gold, neutral-paper and charcoal surfaces retain the existing brand palette and typography. Cards stick at progressively offset positions; earlier cards retreat by at most 3.5% scale and 10px, while illustrations shift at most 16px. Scrolling remains native and no content is gated by an animation. Updates are requestAnimationFrame-batched and visibility-scoped.

Reduced motion (including changes while viewing), viewports shorter than 640px and no JavaScript produce ordinary static cards. The same component is used on Home and How It Works. `tests/process-e2e.mjs` covers sticky positions, transforms, overflow and fallbacks at phone and desktop widths.

Body-text contrast:
- `#101010` on `#d2b162`: 9.25:1.
- `#101010` on `#f4f4f2`: 17.28:1.
- `#57544d` on `#f4f4f2`: 6.86:1.
- `#ffffff` on `#1c2220`: 16.17:1.
- `#e0e3e1` on `#1c2220`: 12.50:1.

## Christmas identity

Owner requested a Christmas cap on the SVG logo. A separate transparent seasonal SVG layers a cranberry-red cap and white trim over the original gold mark. The unchanged base SVG remains available. `scripts/create-christmas-logo.mjs` reproduces the seasonal asset; `siteLogo` in the static generator selects it for header, footer, favicon and organisation metadata. A quiet gold seasonal greeting appears in the footer. No movement, new tracking or layout changes were added.

## Full first viewport and sitewide motion

Owner requested a full-screen homepage hero, page animations and Lenis smooth scrolling. The hero min-height is the small viewport height minus the measured header height; it grows naturally if content needs more space. Header sizing updates through ResizeObserver. Lenis is locally bundled and initialises only without reduced motion; wheel scrolling is smoothed, touch scrolling remains native and nested form controls retain normal scrolling. Anchor handling explicitly resynchronises current native position and dimensions before scrolling to a numerical destination, preventing the earlier short-anchor problem. Gallery and menu interactions stop/resume Lenis.

All templates have one-time 350ms, 12px opacity/transform entrances. Observer-driven animation is progressive; no JavaScript or reduced motion leaves content visible. Keyboard focus immediately reveals its containing block. Reduced-motion changes at runtime tear down or restore Lenis and reveal effects. The process-deck effect remains independently scoped. `tests/motion-e2e.mjs` checks all 14 routes, first-viewport coverage, anchors, entrance visibility, overflow and runtime reduced-motion changes on phone and desktop.

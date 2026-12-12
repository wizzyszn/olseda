# Olseda design audit: gold album direction

Quality means a celebration album that clearly belongs to Olseda, with an original logo, a gold-led identity and a deliberate layout for every page.

## Current owner direction

Restore the original supplied logo. Keep gold as the primary brand colour, retain the newer album layout, finish the inner pages and remove decorative lines sitewide. This instruction overrides UNVIBE.md’s cool-accent default and the superseded lilac/plum direction. Neutral grounds stay white and light grey; the main photographic work section and inset photo frame use the supplied gold.

## Audience and page purposes

Couples, families and organisations compare five services, inspect original photographs, understand the process and make an enquiry. Service pages explain the offering and preserve their original galleries. About presents the team’s work and story. Process explains the booking stages. FAQ gives practical answers. Reviews links to verified feedback. Booking collects an enquiry. Privacy is a focused reading layout. The 404 page offers routes home and to services.

## Findings and corrections

- Shared header and footer — brand identity — restored the supplied EventsbyOlseda image with intrinsic dimensions and responsive sizing; removed the substitute wordmark.
- Colour system — owner brief — replaced lilac and plum with original gold `#d2b162`, white, black and neutral grey. Gold text sits on black controls; gold-filled hover controls use black text. Dark derived gold provides accessible small active links and focus rings.
- Booking introduction — rule 5 — removed an empty heading block that rendered a stray line and removed the prompt divider.
- Contact lists and footer — rule 5 — removed the repeated horizontal borders.
- Navigation and service links — rule 5 — removed permanent decorative underlines; active navigation uses accessible dark gold and weight, with `aria-current` preserved. Inline links within prose retain conventional underlines.
- Related services — rule 5 — removed the ruled grid and replaced it with spaced neutral panels.
- FAQ — purpose and content — replaced generic photo header with a dedicated typographic introduction; questions use separated background panels rather than lines.
- Reviews — purpose — added a dedicated introduction and an editorial photo/verified-source section; no review excerpts or claims were invented.
- How it works — content hierarchy — added a dedicated introduction and larger two-column process panels, stacked on phones.
- About — content hierarchy — gave the story its own typographic introduction and portrait composition rather than repeating the same hero photograph.
- Privacy — content hierarchy — aligned each heading with its text in a readable two-column layout, stacked on phones.
- 404 — wayfinding — applied the shared surface and typography with direct home and services actions.
- All service pages — consistency — use shared gold controls, neutral hero surfaces, arched photographs, styled detail lists and revised related-service panels. Galleries remain functional.
- Controls — accessibility — retained field boundaries, checkbox target areas and keyboard focus rings. Decorative line removal does not remove these useful affordances.

## Typography

Self-hosted Free Sans leads the album-cover-style headings and readable body copy; Cormorant Garamond supplies one invitation-like italic emphasis. Fonts use `font-display: swap`, and the display assets are preloaded.

## Colour tokens and calculated contrast

`--text: #101010`, `--text-muted: #57544d`, `--bg: #ffffff`, `--surface: #f4f4f2`, `--line: #81796a` (field boundaries), `--accent: #d2b162`, `--color-gold-dark: #85651f` (small links and focus), `--danger: #991b1b`.

| Use | Foreground | Background | Contrast |
| --- | --- | --- | --- |
| Main text / white | `#101010` | `#ffffff` | 19.03:1 |
| Main text / neutral surface | `#101010` | `#f4f4f2` | 17.28:1 |
| Muted / white | `#57544d` | `#ffffff` | 7.55:1 |
| Muted / neutral surface | `#57544d` | `#f4f4f2` | 6.86:1 |
| Black text / gold hover | `#000000` | `#d2b162` | 10.21:1 |
| Gold button text / black | `#d2b162` | `#000000` | 10.21:1 |
| Text / gold section | `#101010` | `#d2b162` | 9.25:1 |
| Active link and focus / white | `#85651f` | `#ffffff` | 5.41:1 |
| Focus / neutral surface | `#85651f` | `#f4f4f2` | 4.92:1 |
| Field outline / white | `#81796a` | `#ffffff` | 4.31:1 |
| Error / white | `#991b1b` | `#ffffff` | 8.31:1 |
| Success / success surface | `#14532d` | `#f0fdf4` | 8.70:1 |
| Error / error surface | `#7f1d1d` | `#fef2f2` | 9.16:1 |

## Verification and limits

The generated build and static crawl cover all 14 routes. Rendered checks verify the original logo in both header and footer, absence of decorative borders and no horizontal overflow at 390px and 1440px on every page. The regression suite covers navigation, native anchors, service galleries and lightboxes, enquiry submission, reduced motion and homepage widths from 320px to 1440px. See the completion message for final test results.

The form endpoint is unconfigured, so the existing email-app fallback remains. No production deployment or form delivery verification is included.

## Selective gold editorial halftone

Applied via the editorial-halftone skill to the home and inner-page introductions, homepage celebration gallery and 404. Other content sections, forms, header and footer remain plain. Each field uses 7px dot pitch, 0.8px radius, two restrained washes and one section-sized nonrepeating elliptical mask. Pseudo-elements are isolated behind content with pointer events disabled. No motion or layout changes were introduced. Uniform delicate dots remain if masks are unsupported; forced-colour mode removes decoration. This user-requested treatment allows radial gradients for dot geometry, washes and masking only.

Contrast bounds conservatively combine both washes at maximum alpha and dot opacity at the full 0.24 (the actual mask further reduces it). Lightest and darkest resulting colours all pass body-text AA:

| Surface extreme | Text | Composite background | Contrast |
| --- | --- | --- | --- |
| White: base | `#101010` | `rgb(255, 255, 255)` | 19.03:1 |
| White: base | `#57544d` | `rgb(255, 255, 255)` | 7.55:1 |
| White: double wash | `#101010` | `rgb(246.5, 240.2, 225.2)` | 16.77:1 |
| White: double wash | `#57544d` | `rgb(246.5, 240.2, 225.2)` | 6.66:1 |
| White: darkest dot | `#101010` | `rgb(219.2, 206.8, 178.6)` | 12.30:1 |
| White: darkest dot | `#57544d` | `rgb(219.2, 206.8, 178.6)` | 4.88:1 |
| Neutral: base | `#101010` | `rgb(244, 244, 242)` | 17.28:1 |
| Neutral: base | `#57544d` | `rgb(244, 244, 242)` | 6.86:1 |
| Neutral: double wash | `#101010` | `rgb(237.5, 231.3, 214.6)` | 15.46:1 |
| Neutral: double wash | `#57544d` | `rgb(237.5, 231.3, 214.6)` | 6.13:1 |
| Neutral: darkest dot | `#101010` | `rgb(212.5, 200.0, 170.6)` | 11.47:1 |
| Neutral: darkest dot | `#57544d` | `rgb(212.5, 200.0, 170.6)` | 4.55:1 |
| Gold: base | `#101010` | `rgb(210, 177, 98)` | 9.25:1 |
| Gold: double wash | `#101010` | `rgb(216.9, 189.0, 122.1)` | 10.43:1 |
| Gold: darkest dot | `#101010` | `rgb(196.8, 167.9, 100.2)` | 8.29:1 |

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

# Design system

The shared source of truth is `src/design-system.css`. The HTML links `src/site.css`, which imports the shared rules after the base, cinematic and mobile layers. Performance, home theme and hero layout follow them. Route styles own their component layout. The shared `#root` selectors give semantic typography priority as those route styles load.

## Typography

All visible HTML and sampled particle lettering use **Roboto**. The self-hosted variable face covers weights 100–900. The HTML preloads `public/fonts/roboto-ui-wght.woff2` (25,940 bytes) for English copy and common punctuation. The original `roboto-latin-wght-normal.woff2` (43,136 bytes) provides additional Latin characters when needed, including accented names in an enquiry. The two Unicode ranges are listed in `src/design-system.css`. Both faces use `font-display: swap` and share the original outlines, metrics and variable weight axis. Arial and the system sans-serif are the fallbacks. The font licence is included beside the files.

To regenerate the UI subset with Python FontTools and Brotli installed, run this from the project directory. If you change the character set, update the two CSS Unicode ranges and confirm the font requests on a cold page load.

```sh
python -m fontTools.subset public/fonts/roboto-latin-wght-normal.woff2 --output-file=public/fonts/roboto-ui-wght.woff2 --flavor=woff2 "--layout-features=*" "--unicodes=U+0020-007E,U+00A0,U+00A9,U+00B0,U+00B7,U+2010-2015,U+2018-201D,U+2022,U+2026" --no-recalc-timestamp
```

| Role | Token | Desktop / responsive size | Weight / line height |
| --- | --- | --- | --- |
| Page hero, H1 | `--type-hero` | 44–80 px; phones 36–48 px | 500 / 1.08 |
| Section, H2 | `--type-section` | 32–48 px; phones 28–36 px | 500 / 1.15 |
| Compact section heading | `--type-section-compact` | 28–36 px | 500 / 1.2 |
| Card, H3; legal subsections | `--type-card` | 24 px; phones 22 px | 500 / 1.3 |
| H4 and nested card headings | `--type-subhead` | 18 px | 1.4 line height |
| Body, paragraphs and list copy | `--type-body` | 16 px | 400 / 1.65 |
| Supporting copy, footer links | `--type-small` | 14 px | 400 / context |
| Eyebrows and metadata | `--type-label` | 12 px | 400 / 1.6 |
| Form fields | fixed accessibility baseline | 16 px | 400 / 1.5 |
| Navbar wordmark | branding exception | 28 px; phones 23–25 px | 750 / 1.2 |
| Footer signature | static wordmark | 36 px desktop, 26 px phone | 600 |

Headings use modest negative tracking; body copy does not use tight display tracking. Italic serif treatments were removed. Small metadata and logos are intentional role-based exceptions, not alternative fonts. `--mono` and `--font-mono` now alias Roboto; avoid introducing a separate monospace download. Native browser controls also inherit the family. SVG illustrations and text baked into the existing company video are assets, not live website typography.

### Type at common viewport widths

All values are CSS pixels at the default browser zoom. The compact H2 is used for the research domains, collaboration proposal and platform principles. Short supporting descriptions and legal navigation can use the small role.

| Viewport | Hero H1 | Standard H2 | Compact H2 | Card H3 | H4 | Body | Small | Label |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 320 | 36 | 28 | 28 | 22 | 18 | 16 | 14 | 12 |
| 390 | 39 | 29.25 | 28 | 22 | 18 | 16 | 14 | 12 |
| 768 | 44 | 32 | 28 | 24 | 18 | 16 | 14 | 12 |
| 1440 | 80 | 48 | 36 | 24 | 18 | 16 | 14 | 12 |

Between these examples the desktop hero scales with 5.7vw, the standard section heading with 3.6vw and the compact heading with 2.5vw. Below 768 px, the hero and standard heading use 10vw and 7.5vw within the phone limits in the table above. Set sizes on the semantic heading. Reveal wrappers inherit typography so line breaks and reading order survive hover, hydration and animation.

## Colour and surfaces

| Use | Values |
| --- | --- |
| Homepage background / text | `#050505` / `#f7f7f5` |
| Homepage supporting copy / divider | `#b3b3ad` / `#303030` |
| Detail pages | `#000000`–`#0a0a0a`, with `#f7f7f5` text |
| Dark supporting copy | approximately `#a6a6a6`–`#bec0bb` |
| Accent violet / cyan | `#7c3aed` / `#06b6d4` |
| Selection | white text on `#5b21b6` |
| Offering cards | translucent violet-to-cyan gradient over `#0b0b10` |

Footer variables (`--footer-bg`, `--footer-ink`, `--footer-muted`, `--footer-rule`) use the dark theme across all pages. The homepage uses charcoal surfaces and silver artwork; `src/home-theme.css` scopes its control, divider and text colours. Its WebGL particles use lighter materials for dark-background contrast. The initial HTML and return-home transition are also dark. Partnerships retains the specifically requested purple/black Plasma background; other offering accents use violet/cyan. Services has no repeating bar background.

## Layout and rhythm

- Desktop and mobile menus, footer groups and related-policy links retain the current page. A small dot precedes its label and its active menu group. The exact page link uses `aria-current="page"`. The wordmark links to Home. The keyboard skip link moves focus to the main content.
- Shared content width: at most **1280 px**, centred. Gutters: 32 px desktop, 24 px tablet, 20 px phone, 16 px below 360 px.
- Shared body sections use 28?44 px of vertical padding on desktop, 24?36 px on tablets and 20?30 px on phones. Spacing scales with viewport height. Heading gaps are 22 px on desktop and 16 px on phones.
- Featured Products share equal columns and aligned actions. Service cards form three columns from 768 px, two down to 521 px, and one on smaller phones. All six services show their descriptions and capability lists on initial render. Hover adds visual feedback.
- Institutional pathways use four upright panels on desktop. Selecting a panel opens its details inside the card. At 900 px and below, the panels stack as an accordion. Titles read horizontally at every width.
- Pathway expansion takes 520 ms and the incoming details fade in over 320 ms. Pausing motion or enabling reduced motion switches panels immediately.
- On the AI page, the support and audience headings sit above manually controlled carousels. Each shows three cards on desktop, two on tablet and one on phones. Swipe, arrow keys and previous/next buttons move the strip. All six workflow stages and the three illustrated examples remain in page order.
- The homepage Observatory scales its artwork with viewport height. The AI approach section caps its illustrations at 240 px and pairs each thumbnail with its caption on phones.
- On fine pointers, a soft diagonal highlight sweeps across each card once on hover (320 ms). Cards with a lift interaction rise by 3 px with a subtle neutral shadow and retain their resting border colour. The shared effect respects reduced-motion settings and the site motion switch. Touch navigation uses the same links, buttons and disclosures.
- Hero text has no horizontal parallax and no negative margins. Home artwork occupies its own column; phones stack copy, artwork and controls in normal document order.
- Main hero and content heights follow content on mobile. No full-height scroll runway is required to read a section.
- Most page heroes fill the visible screen below the sticky navbar. On Home at 768–1024 px in portrait, the two-column composition sizes to its content with 24 px above the row and 16 px below. Artwork reserves a separate area above the phase controls. Both rules live in `hero-layout.css` and allow larger text to expand the section.
- The footer starts with four link columns. Below 768 px the groups form two columns with a 6 px row gap. Links have a minimum height of 30 px on desktop and 44 px on phones and touch devices. The NavQriti wordmark is centered below the copyright row in a 176 × 50 px slot, or 120 × 32 px on phones.
- Semantic headings are allowed to wrap; grids use `minmax(0, 1fr)`. Do not fix text-card heights or suppress overflow to conceal a broken layout.
- Card disclosures preserve their title and button; expanded content stays in document flow.

## Responsive behaviour

The desktop menu switches to a themed native dialog below 1200 px. Tablet columns collapse by component; main phone breakpoints are 768 and 360 px. Touch controls remain at least 44–48 px where possible, inputs stay at 16 px, and dialogs follow the visual viewport when the keyboard opens.

Phones use responsive posters, subject-specific line illustrations, CSS gradients and a text footer signature. All copy, navigation, card details, capability choices, forms, slideshow and privacy controls remain available. Use the section's reserved graphic area and update the illustration with the selected subject. Keep the research slider and carousel operable by touch and keyboard. The [mobile artwork inventory](performance.md#mobile-artwork) covers each surface and the desktop enhancement boundary.

## Motion and visibility

`animations/reveal.js` owns one IntersectionObserver for entrance reveals. Text is visible in the underlying DOM; a brief 420 ms fade from 65% opacity and 12 px translation never leaves hidden styles behind. `ScrollRevealText`, `ScrollReveal` and `[data-reveal]` use it without multiplying nested effects. Copy does not disappear again while the visitor reads or reverses direction.

Desktop visual motion remains: 3D scenes, continuous tickers, background shaders and the homepage slideshow. Scene construction is near-viewport and idle-scheduled. System reduced motion suppresses these effects. Do not add a typewriter or scroll-opacity controller to a heading already using a reveal wrapper.

The brief homepage headline uses the existing `TextHoverEffects` letter ripple. Fine-pointer hover lifts nearby letters and applies violet/cyan colour; leaving resets the letters and pausing motion removes the effect. Its short service sentence and single explore link remain plain readable text. Header/section controls have dark-theme hover feedback; no information depends on hovering.

## Accessibility conventions

Keep one H1 per route, meaningful H2/H3 structure, visible focus styles, native links for routes, accessible names for icon buttons, and `aria-expanded`/`aria-controls` on disclosures. Decorative canvas/images must not be the only source of a message. Native dialogs support Escape and restore document scrolling. Respect reduced motion and preserve accessible image descriptions.

The research-domain title uses the compact heading role. The detail title uses the card role. All four options remain visible, with two columns below 900 px and stacked capability cards on phones.

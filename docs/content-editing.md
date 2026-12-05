# Content and asset editing

## Editing workflow

Find the active route in `src/data/routes.js`, then its page composition in `src/pages`. Update the data module where possible; page-level introductory copy is sometimes inline. Preview the affected page and its phone layout before release. Keep changes to copy separate from animation/layout changes unless both are requested.

## Content ownership

| Content | Edit here |
| --- | --- |
| Homepage headline and description | `src/components/hero/HeroText.jsx` |
| Homepage orbit labels/captions | `src/components/hero/HeroVisual.jsx` |
| Homepage organisation introduction | `src/components/sections/About.jsx` |
| Nav / Q / Kriti meanings | `src/components/sections/NameStory.jsx` |
| Homepage technology cards | `src/data/solutions.js` |
| Discover/Create/Deploy slideshow | `src/components/sections/StorySlides.jsx` |
| Homepage stakeholder names | `src/data/industries.js` |
| AI support, audiences and learning pathway | `src/data/aiPageContent.js` |
| AI ribbon imagery and labels | `src/data/aiCapabilities.js` |
| AI introduction and approach cards | `src/pages/ArtificialIntelligence.jsx` |
| Research domains, process and principles | `src/data/researchContent.js` |
| Products, platforms, services and detail records | `src/data/offerings.js` |
| Products audience ecosystem | Audience descriptions in `audiences` in `src/data/offerings.js`; three group mappings in `src/components/offerings/AudienceEcosystem.jsx`; responsive layout in `audience-ecosystem.css` alongside it |
| Platforms approach cards (Learn / Understand / Apply) | `principles` in `src/pages/Platforms.jsx`; scoped layout in `src/offerings.css` |
| Collaboration proposal timeline and enquiry action | `proposalSteps` and proposal section in `src/pages/Partnerships.jsx`; scoped `.org-proposal-*` styles in `src/organisation.css` |
| About, institutions, partnership and enquiry categories | `src/data/organisation.js` |
| Legal documents | `src/data/legalContent.js` |
| Official email | `src/data/contact.js` |
| Route paths, titles and aliases | `src/data/routes.js` |
| Header/mobile navigation | `src/data/navigation.js` |
| Footer columns and introduction | `src/components/layout/Footer.jsx` |
| Liquid preset parameters | `src/data/liquidPresets.js` |

`components/sections/CTA.jsx`, `VisionMission.jsx`, `Impact.jsx` and other older designs are not the current homepage composition. Editing an unused component will not change the live page. Follow imports from `Home.jsx` first.

## Copy rules

Use short, informative sentences. Maintain a single H1 and a coherent H2/H3 hierarchy. Give each card one clear purpose; move secondary focus areas into existing disclosures. Preserve service and availability qualifications. Keep prices and costs out of public copy, in line with the current website direction. Do not restore the removed AI prototyping product card or the repeated “Bring your next idea into focus” section.

Use `TextHoverEffects` only for short display text, not body paragraphs. It supplies accessible text plus decorative letter spans. Keep a space between ordinary text nodes or separate words inside its `text` property. Never style every nested heading `span` as an icon: target a specific icon class, such as `.ai-approach-icon`, to avoid compressing text into an icon-sized box.

## Images, fonts and visual assets

Assets in `public/` are referenced with root-relative URLs, for example `/images/approach/discover.webp`. Assets imported from source are handled by Vite. Keep filename case consistent: a Windows preview may conceal a case mismatch that breaks on a Linux host.

| Directory | Role |
| --- | --- |
| `public/images/hero/` | Homepage desktop/mobile orbit posters |
| `public/images/ai/` | AI artwork, posters and closing image |
| `public/images/approach/` | Homepage and earlier approach imagery |
| `public/fonts/` | Self-hosted font and licence files |
| `public/icons/`, `public/logos/` | Favicons and branding assets |
| `public/models/`, `public/vendor/` | Existing scene assets and local runtime |
| `public/videos/` | Existing media files; presence does not imply active use |

Use appropriate image dimensions and compressed formats. Keep the critical hero poster eager/high-priority; use `loading="lazy"` for below-fold content images. Retain aspect ratios to avoid layout shift. Meaningful images need descriptive alt text; purely decorative images use empty alt text. Do not embed important copy only in an image or canvas.

Changing a stable public filename can leave cached content at the host. Version the filename or adjust its cache policy. Do not delete assets solely because a simple text search misses them: vendor JSON and dynamic scene paths may reference them.

## Add an offering or route

For a card, copy a record from the same collection, keep its identifier unique and supply the fields consumed by that page. Check the rendered detail and card link rather than assuming the registry creates the destination automatically.

For a new route:

1. Add its path, title and kind in `data/routes.js`.
2. Create the page or extend the appropriate detail record.
3. Add a cached loader and `preloadPage` dispatch in `pages/pageLoaders.js`.
4. Add the lazy component mapping or branch in `App.jsx`.
5. Add relevant header/footer links without duplicating unrelated calls to action.
6. Build and verify generated `dist/<path>/index.html`, direct refresh, internal links, Back/Forward and mobile navigation.
7. Extend the route list in `tests/launch.spec.js` and document the new content owner.

## Legal and contact changes

Update the policy content only from owner-approved text. Confirm the storage/runtime behaviour still matches it. Cookie Preferences cannot enable analytics or marketing that the application has not integrated. Changing the email address updates the draft recipient and footer through the shared data module.

If email delivery is later moved to an API, implement server-side validation, error handling and a genuine delivery status, then update the form wording and privacy documentation. Do not relabel the current mail-draft behaviour as a successful submission.

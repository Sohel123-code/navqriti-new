# Testing and troubleshooting

## Repeatable validation

```sh
npm run lint
npm run build
npm run test:ui
```

Playwright is configured in `playwright.config.js`: installed Chrome, headless, two workers, a local production preview on `127.0.0.1:4191`, failure screenshots and retained failure traces. The server must be free to bind this port. Rebuild after application changes; otherwise tests exercise an older `dist`.

| Suite | Checks |
| --- | --- |
| `tests/launch.spec.js` | 16 routes at 320/390/768/1440 px; visible text, font, clipping, request/runtime failures; mobile navigation/form typing; reduced motion, history, selection; home slideshow and hover feedback |
| `tests/research-domains.spec.js` | Four sizes, all domain choices, focus details, capabilities, keyboard navigation, compact typography and removed campaign across routes |
| `tests/ai-approach.spec.js` | Heading/description separation and text bounds at four widths |
| `tests/hero-layout.spec.js` | All 16 opening sections at 1920×1080 and 844×390; navbar offset, viewport coverage, content bounds and resize behaviour |
| `tests/loading.spec.js` | Initial HTML and hydration on all 16 routes, mobile menu, route-specific hints, responsive posters, deferred slideshow and AI images, font fallback, enquiry parameters, stored motion and unavailable WebGL |
| `tests/mobile-artwork.spec.js` | Illustrated frontier choices, research hero, interference and orbital controls, AI carousel, touch tablet and mobile device with mouse. Checks scene requests, canvas elements and WebGL context calls. |
| `tests/text-layout.spec.js` | Heading and description bounds across routes at 360, 600, 1024 and 1280 px |
| `tests/control-contrast.spec.js` | Homepage icon contrast after hover/focus transitions, shared navigation/footer/action contrast, and the collaboration timeline/enquiry link at four widths |

Use `npx playwright test --list` to list the current tests. Successful mobile artwork captures and failure artifacts appear under `test-results/`. Later runs replace those files. Performance reports are kept separately in the ignored `performance-results/` directory.

Target a feature while iterating:

```sh
npx playwright test tests/ai-approach.spec.js
npx playwright test tests/research-domains.spec.js
npx playwright test tests/launch.spec.js --grep "Home hover"
```

For performance use `npm run test:performance -- 3` after building. The script launches its own preview, applies mobile viewport/CPU conditions and writes JSON. Read [Performance](performance.md): its long-task measure is a blocking proxy, not Lighthouse TBT, and historical values predate subsequent content/theme changes.

## Manual acceptance review

Review phone portrait/landscape, tablet and desktop. Confirm all text is legible against the actual background and animated artwork, not just the nominal CSS colour. Check zoom, keyboard navigation, open menus, expanded cards, forms with long input, validation messages and the on-screen keyboard. Confirm every information choice can be reached without hover.

Test initial loading, refresh on a nested URL, internal navigation, browser Back/Forward and returning home. Check reduced motion, manually paused animation, blocked local storage and unavailable WebGL. Confirm fallbacks show useful content. Inspect physical iOS Safari and Android Chrome before launch; Chromium emulation is not a substitute for those devices.

Do not send a real enquiry while testing layout. Form submission launches the visitor's email application and cannot confirm delivery. Do not assume the desktop preview is externally accessible: the default bind address is loopback.

## Common issues

| Symptom | Check / action |
| --- | --- |
| Localhost does not open | Run `npm run dev` in the app directory; use the port printed by Vite; keep that terminal running |
| Browser shows an old design | Ensure the right project/server; production preview needs a fresh build; inspect hosting cache headers |
| Nested page refresh returns 404 | Deploy generated route directories and configure directory index serving; verify root-relative assets |
| Text overlaps an icon or paragraph | Inspect computed sizes; target the icon class, not every nested `span`; allow heading height to follow wrapping |
| Dark text disappears | Inspect inherited colours and late-loaded page CSS; homepage overrides belong in `home-theme.css` |
| Text disappears after scrolling | Check reveal ownership and leftover inline opacity/transform; content must remain readable without JS animation |
| Hover does nothing | Check fine-pointer capability, paused motion and OS reduced-motion setting; touch interaction should use controls |
| Canvas is missing on a phone | Expected progressive enhancement: verify poster/SVG and controls rather than forcing desktop WebGL |
| Desktop scene is blank | Check WebGL/context errors, asset requests, eligibility and scene fallback; verify after scrolling into view |
| Page cannot scroll after a dialog closes | Confirm native dialog closure and `useLenis` lock cleanup, including removed lazy dialogs |
| Font looks wrong | Check WOFF2 request, MIME type and computed Roboto; keep font preload and face URLs identical |
| Tests fail to start Chrome | Ensure Chrome is installed and available to Playwright; see deployment setup instructions |
| Tests show `EADDRINUSE` on 4191 | Stop the known preview process occupying that port or consistently change test configuration |
| Vite reports `spawn EPERM` | Check execution permissions/security software; do not treat a process-launch denial as a source-code error |
| Email app does not open | Configure a mail handler or use the visible official email; the site has no delivery backend |
| Motion setting is not saved | Enable functional preferences; otherwise it intentionally remains session-only |
| Large-chunk build warning | Inspect optional Three.js chunk and loading gates; a warning is not a failed build, but monitor requests and main-thread cost |

## Maintenance and release evidence

Keep dependency changes intentional and use the lockfile. Review `npm audit` findings without blindly applying breaking upgrades. Record the commands, environment, date and actual result for a release; never carry forward an old pass count as evidence for changed code. Store only generated reports locally unless they are deliberately selected as release artifacts.

There is no production monitoring integration in the current source. Add error reporting or analytics only after deciding privacy requirements, consent enforcement and data handling. Follow [Deployment](deployment.md) for cache/HTTPS checks, smoke tests and rollback.

## Latest local verification — 3 December 2026

- After reorganizing the collaboration proposal section and fixing homepage hover/focus contrast, the production build and ESLint passed; **all 90 browser tests passed (3.0 minutes)**. Coverage includes all routes at four widths, mobile navigation, form input, reduced motion, deferred media, density-aware posters, WebGL fallbacks and the six new control/timeline checks. Hover contrast is measured after CSS transitions settle.
- The earlier mobile-optimization audit on this date returned **98–99 performance / 100 accessibility / 100 best practices / 100 SEO**, with median LCP 2.295 s and TBT 8.5 ms. It predates the later Platforms/collaboration layout edits; it was not rerun for those styling changes. See [Performance](performance.md) for the measured revision's reports and limitations.
- Local Markdown links were checked and resolved. Desktop and 320 px collaboration screenshots and the slideshow hover state were visually reviewed. The known optional Three.js chunk-size warning remains; it does not stop the build.
- These results cover the local production preview, not a deployed domain or a physical-device certification. No GitHub push or deployment was performed.

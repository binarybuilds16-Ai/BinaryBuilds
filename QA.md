# Verification record

The final TypeScript check and Vite production build passed using Node 24. Playwright ran against Vite preview with system Chromium. Eleven existing tests passed. Two new calculator tests passed on a targeted rerun after correcting an assertion to check the inert attribute of the mounted phone panel. See tests/site.spec.ts for exact assertions.

- Tested the story anchor, portfolio CTA, all four detail links and feature lists, return navigation and both placeholder profiles. Checked console errors and uncaught exceptions during this desktop journey.
- Tested mobile dialog Escape, focus return, menu selection, system color changes, manual override and reload persistence.
- Tested copy-only contact behavior with clipboard permission and invalid page and product paths.
- Tested HTTPS screening with example values. No official external destinations were supplied for live verification.
- Checked heading count, title presence, JSON-LD presence and horizontal overflow on the ten top-level routes at 320, 390, 768, 1024 and 1440 CSS pixels.
- Automated axe checks on the homepage reported no violations for the configured WCAG 2 A/AA and 2.1 A/AA tags in either theme. This is limited automated coverage.
- Reviewed Chromium screenshots. Checked absent product images and founder photos with visual fallbacks. Actual remote image failures, real profile data and live launches remain unverified.
- A temporary origin produced a 14-entry sitemap. The default build omits the sitemap until the domain is configured. Initial production JS is about 98 kB gzip, CSS about 13 kB gzip and the separate WebGL geometry module about 31 kB gzip.
- Verified grid/list switching and product access. Chromium software WebGL tests check drawing during load, rotation and scrolling, plus a live switch to reduced motion. These checks do not measure hardware performance.

No Lighthouse scores, real-device tests, screen reader certification, Safari or Firefox coverage, external platform import, live backend or deployment verification. The legal templates and empty states need review. The client-side 404 requires host support for an HTTP 404 response. Social crawlers that skip JavaScript may only see static homepage metadata.

The standalone HTML was served as the only response in an isolated browser test with subsequent resource requests blocked. The interactive model initialized and the Products CTA navigated to the portfolio. Local file security settings can vary by browser.

The additional gallery checks verified typography selection, layer separation, keyboard rotation, reset, logo loading, technology disclosure and studio stage selection. At 360 CSS pixels the gallery was checked for overflow while selecting all four products and opening a product detail model.

## Motion review

Captured five progress points in light and dark at 1440 × 900 and 390 × 844. The desktop test checks sticky positioning at the blue edge. Both desktop and reduced-motion mobile tests exercise multiplication, recalling a result, division by zero, clearing history, returning to the studio and reaching the full portfolio. In the isolated HTML check, AC reset the example to zero. The video uses sampled scroll positions and does not benchmark frame rate.

## Guided project brief

All 14 Playwright tests passed in Chromium after adding the brief. Checked required fields, changing service, review, clipboard copy, editing, consent reset and the encoded WhatsApp URL with window.open intercepted. Reviewed the dark desktop and light mobile layouts. The standalone contact preview reached review with all additional network requests blocked via browser routing. Local file navigation was blocked by the managed browser. WhatsApp client behavior, message delivery and a verified studio recipient remain untested.

# Binary Builds · 3D website direction
Design proposal for the next iteration · No application changes

## Decision

Make the portfolio the destination of the opening animation. The existing site offers a rotating WebGL monogram, a separate CSS product gallery and a separate block sculpture. The strongest improvement is to make those three things feel related. Keep the corporate site easy to navigate even if someone never interacts with the scene.

**Signature transition** — A polished blue edge of the monogram becomes the edge of the selected product. The camera moves along the edge, the new object turns face-on and the visitor sees a meaningful product action. The remaining three products stay one click away. The same edge returns as a thin blue rule in the studio section.

## What informed the decision

| Reference | Evidence | Implication for Binary Builds |
| --- | --- | --- |
| [Peach](https://peachweb.io/) | Its initial page text describes a WebGL builder, a short scroll invitation and three onboarding steps. The live page then failed with a connection message, including on retry. | Pair a clear next action with the scene. Never make the first useful content depend on canvas startup. No conclusion about Peach's production typeface or animation timing. |
| [Mobbin 3D](https://mobbin.com/explore/sites/styles/3d-websites) | In the public motion previews, Lightship shifts from a warm exterior to an interior with a small persistent view selector. Basement uses red-orange screen graphics in a near-black physical console. Mobbin's own gallery uses Saans, a 56px heading, 20px supporting copy, #141414 and #707070 on white at the reviewed size. | Borrow the persistent controls and framing. Keep environmental color inside the artwork. The previews are video, so their underlying site engines cannot be inferred from playback. |
| [DappaSol](https://dappasol.com/guides/3d-website-examples/) | Hanken Grotesk Var, about 56px title and 18px body, #1C1C1C on #FCFCFB. Its guide distinguishes live manipulation from fixed scroll sequences and recommends HTML text and mobile budgets. | Give visitors real control over objects worth inspecting. Use inexpensive transitions for fixed movements. |
| [Lusion](https://lusion.co/) | The live page exposed a canvas, Aeonik regular, a roughly 30px headline and a black loading state with oversized white numerals. The scene stayed at 000. [DappaSol's account](https://dappasol.com/guides/3d-website-examples/#3-lusion) describes weighted pointer response. | Use a small, damped response to input. Keep text and links available during loading. The physics description is secondary evidence. |
| [Webflow collection](https://webflow.com/made-in-webflow/3d%20animation) | WF Visual Sans, 60px/600 heading, 18px body, black, white and #146EF5 links. Creator notes distinguish an interactive Spline scene, a rotating tablet and perspective applied to flat objects. | One shared visual language can use several rendering methods. Keep the existing portable stack. |

Additional project references: [tablet rotation](https://webflow.com/made-in-webflow/website/3d-tablet-scroll-animation-in-webflow-or-free-template) · [perspective](https://webflow.com/made-in-webflow/website/3d-scroll-animation-in-webflow) · [Spline scene](https://webflow.com/made-in-webflow/website/iridescent-ai) · [carousel tagged GSAP ScrollTrigger](https://webflow.com/made-in-webflow/website/3d-carousel-scroll).

## Homepage storyboard

| Position | Composition and motion | Visitor control |
| --- | --- | --- |
| First paint | Slim header, black or white field, left-aligned Think. Build. Evolve, one sentence and two actions. One large blue and silver monogram opposite. Remove orbit lines, beads, status dot and instructional clutter. | Products and Story work immediately. Use the existing fallback until WebGL draws. |
| Arrival | Starting from its static pose, the mark settles by 8–12 degrees over about 700ms. One edge catches light. Keep the type still. | Pointer movement tilts at most 5 degrees. No full-screen loader or forced intro. |
| First scroll | Within the final 60% of the hero's travel, ease the mark to a side view. Align the edge with the product in the same screen position. Match silhouettes during the swap, then reveal the product face. | Native scrolling, fully reversible. A click on Explore bypasses the transition. |
| Selected products | One large product scene with a name, one sentence and a detail link. Keep four product choices visible. Default to FlowCalc as the first configured entry. Preserve the grid and list as alternative views. | Selection changes the scene in 450–600ms. Offer previous, next, keyboard and touch controls. No autoplay. |
| Technology and process | Turn the blue product edge into a divider. Retain the technology disclosures. Reuse the 27 blocks as the process visual with the same surface finish and light source as the monogram. | Think separates the blocks, Build aligns them, Evolve reorganizes them. Each choice has an associated paragraph. |
| Roadmap, story and founders | Reduce visual activity. Use a plain product index, open editorial text and equal founder columns. Keep unconfirmed data out. | Rows link to detail pages. Names and profiles remain easy to read without pointer effects. |
| Contact and footer | Use a quiet closing field with one oversized invitation and the small flat monogram. | Keep the current draft-only behavior until delivery exists. |

## Product art direction

Build one distinctive action for each product. Continue labeling concept imagery appropriately until real screenshots are approved.

- **FlowCalc** — A slim dark device turns from its blue edge toward the visitor. A calculation moves into the history panel. Offer an explicit Show history control. Concept artwork only.
- **ResumeCraft AI** — An ivory sheet unfolds from a stack. A small teal check aligns with the supplied resume symbol. A second view reveals the hierarchy of sections without invented scores or outcomes.
- **RegIntel** — Navy document layers separate into a readable index. A white connection line resolves into the supplied hexagonal symbol. Keep illustrative records generic and omit regulatory claims.
- **Raw Torque: Offroad** — Contours lift into a compact terrain mesh. A low camera angle reveals elevation. Let the visitor switch between contour and terrain views. Use a static relief on constrained devices.

Keep FlowCalc and Raw Torque marks provisional. Preserve the supplied corporate monogram. Products retain their own palettes inside their scenes.

## Visual and interaction specifications

- Fraunces 450–500 for headings, 88–112px desktop and 48–64px phone. Reserve italics for Evolve. Use normal spacing around punctuation. Preserve the slogan exactly.
- Plus Jakarta Sans 16–19px for copy, 14–16px for controls. IBM Plex Mono 11–13px for useful indices and numerical data only.
- #0A0A0E, #FFFFFF, #2563FF and #CBD5E1 remain the corporate palette. Use accessible alternate blue shades for small text. Slate is for supporting elements on dark surfaces and lines on white.
- Use one soft key light above left, a cool rim and a short contact shadow across scenes. Keep surfaces matte except for the shared edge. Avoid continuous floating, unrelated gradients and simultaneous section tilts.
- Buttons respond in 120–180ms, panels in 220–300ms. Use visible focus and 44px touch targets. Preserve the browser cursor. Important text must remain legible through every frame.
- On narrow screens, stack copy above artwork. Shorten the edge transition to a small turn or crossfade. Preserve vertical touch scrolling. Provide tap alternatives to dragging. Reduced motion uses static poses and immediate selection changes.

## Engineering sequence

1. **Prove the transition.** Use the existing React and Vite app. Build only the monogram-to-FlowCalc transition first. Capture start, edge match and final pose at 390px and 1440px in both themes. Stop here for visual review before producing the other models.
2. **Unify the portfolio.** Reuse the existing WebGL module and Three.js geometry. Use one canvas for the active scene, real geometry for silhouettes and HTML for headings, navigation and product controls. Use CSS perspective for documents. Derive scroll progress from a sticky region with native scrolling, cache geometry and dispose of idle GPU resources. Keep explicit product selection independent of scrolling.
3. **Connect the studio.** Match lighting and movement in the process sculpture. Remove redundant tilts from text, founder cards and navigation. Reuse the selected product pose on its detail page and restore selection on Back.
4. **Validate.** Test fast reverse scroll, deep links, touch, keyboard, theme changes, loss of WebGL, reduced motion and low-power phones. Verify a real iPhone and a mid-range Android in addition to Chromium. Keep the offline review file and normal production build.

### Proposed acceptance targets

The first viewport identifies the company and offers a product path before 3D loads. All four products are directly selectable. Slow devices get still artwork if rendering cannot stay responsive. Target 60fps on capable desktops and a stable 30fps mobile minimum while moving. Aim for LCP at or below 2.5s, INP at or below 200ms and CLS at or below 0.1 at the 75th percentile. These are targets, not measured results.

The first design review should answer one question. Can a first-time visitor follow the mark into a product, immediately understand what it does and choose another product without instruction?

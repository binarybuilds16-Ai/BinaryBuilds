# Phase 1 implementation blueprint

## Information architecture

| Surface | URL | Purpose |
| --- | --- | --- |
| Home | / | Introduce the studio and lead to products |
| Products | /products | Portfolio, features and future work |
| Product | /products/:slug | Reusable overview, optional launch, features and contact |
| Projects | /projects | Experimental work and roadmap |
| About | /about | Story, domains and process |
| Team | /team | Equal co-founder profiles |
| Contact | /contact | Draft and copy a collaboration message |
| Footer and contextual links | /roadmap, /updates | Development focus and announcements |
| Legal | /privacy, /terms | Templates awaiting approval |
| Fallback | unmatched routes and slugs | Recovery link to home |

The main navigation exposes Home, Products, Projects, About, Team and Contact. The footer includes secondary routes and legal links. Product details live below Products.

## Home wireframe

1. Sticky wordmark, primary navigation, theme toggle and contact action.
2. Studio positioning, company name, slogan, concise vision, two actions and interactive extruded monogram. Explore opens the portfolio. Discover scrolls to the story.
3. Four product tiles with editable art and a future-work link.
4. Seven focus areas with icons and a short explanation of the studio model.
5. Three stages of development with a progressive scroll reveal.
6. Product focus list linking to details and updates.
7. Founding story and two equally weighted profiles.
8. Collaboration prompt and corporate footer.

## Implementation map

- index.html sets the initial theme before React renders. src/main.tsx hosts BrowserRouter, error boundary, route table and lazy page import.
- src/components/Shell.tsx contains Brand, Header, native dialog, theme control, Footer and PageEffects for navigation, metadata and JSON-LD.
- src/pages/Home.tsx composes the primary route. src/pages/Pages.tsx holds secondary templates, draft interaction, details and 404.
- src/components/Portfolio.tsx shares the grid, badge, image fallback, launch control and art. Terrain.tsx draws the game illustration. Studio.tsx holds the domains, philosophy, roadmap, story, founders and contact CTA.
- src/data/site.ts holds routes and descriptions. Products use slug, name, category, description and features plus optional status, url, logo, image and alt. Slugs should be unique lowercase URL segments. Add a tone and fallback icon for each new entry. Founder records require title and support photo, name, bio, skills, linkedin, github, portfolio and email.
- src/mark.svg and public/brand contain static assets. tests contains browser checks. vite.config.ts uses React and Tailwind v4 plugins plus an optional sitemap generator.

## Visual language

The supplied colors are #0A0A0E, #2563FF, #FFFFFF and #CBD5E1. Interactive text uses contrast-adjusted variants. A thin border separates surfaces. Product hues are secondary. Use Fraunces for major headings, Plus Jakarta Sans for body copy and controls, and IBM Plex Mono for labels and numeric text. The container caps at 1280px with fluid gutters. The compact layout stacks the hero and cards, adds a two-column founder row from 640px, splits the hero above 740px and switches to desktop navigation and two product columns at 900px. Match existing focus, button and spacing rules.

Use CSS transforms and opacity for motion. The canvas renders four extrusions that assemble on load, react to dragging and turn edge-on during the scroll into FlowCalc. The Rotate control offers keyboard interaction. WebGL2 is optional. Reduced-motion and unsupported contexts get a static render. The 3D module imports only geometry from Three.js and renders on demand with local shaders. The portfolio switches between visual cards, compact rows and an interactive model gallery. Depth.tsx coordinates viewport-aware transforms with IntersectionObserver and requestAnimationFrame. Product illustrations use layered CSS 3D, including a separated view and pointer or keyboard rotation. Studio.tsx assembles 27 six-sided blocks with three selectable arrangements. Keep information readable without animation. Scroll timelines are progressive enhancements. Reduced motion disables animations, transitions and smooth scrolling. Native dialog supplies modal focus containment and Escape. Page changes reset focus to main or the story anchor. Use semantic links, visible focus and decorative art hidden from assistive technology.

React 19, TypeScript 5, Vite 7, React Router 7, Tailwind 4, Lucide React and Fontsource are the runtime and build foundation. Playwright, axe and Prettier support QA. No external motion service, paid service or remote font is needed. Route metadata is applied client-side. Use prerendering for crawlers that require static per-route tags.

## Homepage transition

Sequence.tsx measures native scroll travel with ResizeObserver. One animation frame updates the WebGL pose and CSS custom properties on the sticky panel. The brand mark turns to a blue edge, then a CSS perspective phone rotates from that same line. Keep the travel spacer as a generated block in sequence.css so the sticky panel has room to move. Inactive content is inert. Reduced motion switches directly between the two endpoints. The screen uses HTML buttons and an output element. FlowDemo.tsx holds up to ten results in component state and starts with an illustrative calculation. Leaving the route resets it. It uses JavaScript numbers and sequential operations with ten significant digits of precision.

## Client requirements

The Contact route offers a three-step brief and an independent quick message. Edit project examples, feature sets, timing options and the receiving WhatsApp number in src/data/brief.ts. Brief.tsx keeps local React state and resets feature selections on service changes. A project type and a goal are required. All other details can stay open for discussion. Consent is reset after edits. The copy action does not require WhatsApp consent. No draft is submitted to a server. Opening WhatsApp exposes the encoded draft to that service before the user sends it.

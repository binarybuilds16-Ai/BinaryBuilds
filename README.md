# Binary Builds

**Think. Build. Evolve**

Phase 1 corporate portfolio. Start with [the brief](PROJECT_CONTEXT.md), [architecture and blueprint](ARCHITECTURE.md), [QA](QA.md) and [remaining work](DEVELOPMENT_ROADMAP.md).

## Motion review

Open Home and scroll through the monogram, or select Scroll to explore. Try the working FlowCalc concept, recall a result from History and choose All products. Back to studio reverses the transition. This review covers the first transition only. The other products retain their independent gallery models. The sample calculations stay in memory. No product service is connected.

## Run locally

Use Node 22.12+ or Node 24 and npm from the directory containing package.json.

```sh
npm ci
npm run dev
```

Open the address Vite prints. For networked development environments use `npm run dev -- --host 0.0.0.0`. The site needs no keys, API server or data services.

```sh
npm run build
npm run preview
```

Build type-checks the app and tests, then writes dist. Preview serves a local production build. Deploy at the host root with fallback to index.html for client routes. Keep assets and generated text files outside that rewrite. Set VITE_SITE_URL to the confirmed HTTPS origin in .env.local before building to generate a sitemap and reference it in robots.txt. No domain is assumed. Never store secrets in VITE_ variables.

## Test

```sh
npx playwright install chromium
npm run build
npm test
```

Tests start their own Vite preview on 4173. Leave that port free. An installed Chromium can be selected with `CHROMIUM_PATH=/usr/bin/chromium npm test` on Linux. Use `npm run format` to format app code.

## Edit

- Use the **3D** button beside the grid and list icons. Choose a product, drag horizontally or use the arrow keys, then try Separate layers and Reset. The same controls work on individual product pages. In the studio section, choose Think, Build or Evolve to rearrange the 27-part cube. System reduced motion disables automatic motion.
- ResumeCraft AI and RegIntel use traced SVG symbols in public/brand. FlowCalc and Raw Torque retain fallback pictograms. Add the remaining two files there and set each product's logo field to /brand/filename.svg. Include each new asset in the inline list in scripts/portable.mjs for offline use.
- Products and optional HTTPS destinations live in src/data/products.ts. Omit unverified values. Include descriptive alt text when adding screenshots.
- Set both profiles and contactEmail in src/data/founders.ts. Confirm consent for photos, biographies and public contact details.
- The reference monogram is traced in src/mark.svg. The light variant, app icon and two static WebP renderings live in public/brand. See identity/index.html for the lockups and color palette. Keep the four paths and their order when adjusting the model. The path reader in src/components/model.ts supports uppercase M, H, V, C and Z with absolute positive coordinates. Update fallback renders when changing geometry.
- Tokens live at the top of src/style.css. Fraunces, Plus Jakarta Sans and IBM Plex Mono are served locally from Fontsource. Font definitions are in src/type.css and interaction styles in src/experience.css. The animated hero uses a lazy-loaded Three.js geometry module and WebGL2. Motion is optional.
- Run `node scripts/portable.mjs` for the self-contained review/Binary-Builds.html with hash routing and embedded assets. Use npm run build for deployment.
- Drafts stay in memory. Copy needs clipboard permission, usually on localhost or HTTPS. Set whatsappNumber in src/data/brief.ts to the confirmed studio number including country code, digits only (8–15 digits). Until configured, the wa.me link opens the recipient chooser. Consent is required to open WhatsApp. The draft appears in the URL and may enter browser history. The visitor sends the message in WhatsApp. Verify the destination and review privacy terms before launch.

## Transfer

1. Extract the archive. Keep the project root, package-lock.json, public assets, dotfiles and docs together. No node_modules or generated dist is required.
2. In Google AI Studio use a React/Vite web workspace with project import if available. If ZIP import is unavailable, transfer the extracted tree via a supported repository or file workflow. Preserve the source structure and binary asset. Avoid regenerating from screenshots.
3. Provide GEMINI.md and PROJECT_CONTEXT.md as context. Run npm ci and npm run build. Configure the preview to use the Vite dev command and the port assigned by the environment. Verify the homepage and a direct product URL. Run browser checks locally if the environment lacks Chromium.
4. Open the same version-controlled project folder in Google Antigravity. Read AGENTS.md and the roadmap, install from the lockfile and repeat the build and test baseline before making integration changes. Review the changes against the supplied desktop and phone images.

The migration workflow is documented. No external project, upload or deployment was performed.

## Hosting

The GitHub repository is `binarybuilds16-Ai/BinaryBuilds`. The Vercel project is `binarbuilds`. The brand remains Binary Builds. Import the root of the main branch. Use Node 24, npm ci, npm run build and the dist directory. Vercel and Netlify configuration files provide client-side routing. Cloudflare Pages can serve the same dist directory using its default SPA fallback. Verify direct links to /products/flowcalc and /contact after deployment. Set VITE_SITE_URL to the verified canonical origin before indexing. Keep secondary previews private.

Provider configuration files do not provision services. The site does not require a Supabase project. Keep the corporate site separate from product databases. Never put service credentials in VITE variables.

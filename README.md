# Interactive 3D portfolio

[![Portfolio CI](https://github.com/Austin-Vilakazi/Threejs_portfolio/actions/workflows/portfolio.yml/badge.svg?branch=main)](https://github.com/Austin-Vilakazi/Threejs_portfolio/actions/workflows/portfolio.yml)

[View the live portfolio](https://austin-vilakazi.pages.dev/) · [LinkedIn](https://www.linkedin.com/in/austin-vilakazi/)

A React portfolio featuring a 3D desktop, an experience timeline and a rotating globe. I built the scenes with Three.js and React Three Fiber, bundled the site with Vite and deployed it on Cloudflare Pages.

## Investigating disappearing models

After scrolling between the introduction and contact sections, the computer and globe sometimes disappeared. Repeated scroll tests showed WebGL context loss. The site created a separate canvas for each of 13 technology icons and unmounted the main scenes when they left the viewport.

I made three changes:

- Replaced the technology canvases with lightweight images.
- Loaded each main scene near the viewport and kept it mounted after its first appearance.
- Paused globe rotation offscreen and adjusted the camera framing for phones.

The trade-off is that both scenes stay in memory once loaded. This avoids rebuilding them during repeated scrolling.

## Verification

| Check | Result |
| --- | --- |
| Desktop at 1366 × 768 | Computer and globe visible |
| Mobile at 390 × 844 | Full computer visible, globe above contact form |
| Scroll to Contact and back | Computer remained visible |
| Cloudflare production assets | 89 files matched the deployment package |

Across the revision, the deployment ZIP decreased from 14.7 MB to 9.9 MB. This measures the archive size, not page load time.

## Model credits

[Gaming Desktop PC](https://sketchfab.com/3d-models/gaming-desktop-pc-d1d8282c9916438091f11aeb28787b66) by Yolala1232 and [Stylized planet](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by cmzw are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Run locally

Use Node.js 22 or 24. From the repository root run the following commands.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. The email link works without configuration. To enable the form, copy `.env.example` to `.env.local`, supply your own EmailJS settings and restart Vite. Vite exposes these values to clients. Never put private keys in them.

## Build and verify

Run `npm run build`, then `npm run preview`. In a WebGL-enabled browser, open Work and Contact, scroll back to the top and repeat. Check both models at the viewport sizes above and look for context loss in the console. Delivering email requires separate testing with EmailJS configured.

For Cloudflare Pages use the build command `npm run build` and output directory `dist`. Serve at the domain root. Configure the three public EmailJS settings before building if needed.

## Source guide

- `src/components/canvas/VisibleScene.jsx` controls scene loading.
- `src/components/canvas/Computers.jsx` and `Earth.jsx` configure the models and cameras.
- `src/constants/index.js` contains work history and tools.


## Production model compression

The desktop used to fetch a JSON file containing 51 base64 textures plus a separate geometry buffer. Vite now packs each scene into one GLB with WebP textures (quality 90, original resolution) and Meshopt geometry compression. The globe still loads near the contact section. Development uses the source glTF files. Both model credits remain in the production build.

| Scene | Original assets | Production GLB | Reduction |
| --- | ---: | ---: | ---: |
| Desktop | 11,599,368 bytes | 3,200,640 bytes | 72.4% |
| Globe | 3,011,887 bytes | 781,400 bytes | 74.1% |

These are file sizes before HTTP compression. CI checks the GLB headers, embedded WebP images and budgets of 3.6 MB for the desktop and 0.95 MB for the globe. Run the browser tests against the production preview to exercise the packed assets.

## Continuous integration and deployment

On pushes and pull requests to main, GitHub Actions installs locked dependencies, builds the production site and checks the JavaScript, CSS, model buffers, textures and model licences. ESLint must finish with zero errors and zero warnings. Playwright tests the production build at 1366 × 768 and 390 × 844 in Chromium. It checks navigation, horizontal overflow, visible WebGL output, and whether the original desktop canvas survives a round trip to Contact. On main, the suite also checks form validation without sending an email. Pull requests only run checks.

After the checks pass on a push or manual run on main, a separate job downloads the verified artifact and publishes it with Wrangler. The job reads the project's production branch from Cloudflare. Setting the repository variable `PAGES_PRODUCTION` to `enabled` selects production. Any other value sends subsequent deployments to the `ci-preview` branch. Changing this variable does not roll back a live deployment.

GitHub Actions stores the Cloudflare token and account ID as repository secrets. The form uses a separate `PORTFOLIO_FORM` JSON secret with the fields `service`, `template` and `publicKey`. These three client settings are included in the compiled site. Missing form settings block the main build.

### Run the browser checks locally

1. Run `npm ci`, then `npm run lint -- --max-warnings=0` and `npm run build`.
2. Run `npx playwright install chromium --only-shell`.
3. In one terminal, start `npm run preview -- --host 127.0.0.1 --strictPort`.
4. In a second terminal, run `npx playwright test --workers=1`. Set `CHECK_FORM=yes` when using an EmailJS-configured build. Screenshots go to `test-results/`.

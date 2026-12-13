# Interactive 3D portfolio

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

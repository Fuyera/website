# Public asset sources

Product references checked 20 September 2026. Local graphics and web fonts updated 22 December 2026.

## Anchor

The three unaltered product images are from the [official Fuyera Anchor App Store listing](https://apps.apple.com/gb/app/fuyera-anchor/id6761323790), via Apple’s public lookup response (ID 6761323790, UK storefront). Listed seller: Fuyera Intelligence Limited. The downloaded JPEGs are locally served. The website applies CSS presentation, not edits to the product interface.

| Local asset | Source |
| --- | --- |
| `public/images/anchor-1.jpg` | [Apple screenshot 1](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/c3/84/63/c38463a2-19ab-7f8a-292a-224eb2fa6900/ASC-01-active-overview.png/640x960bb.jpg) |
| `public/images/anchor-2.jpg` | [Apple screenshot 2](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/3c/6b/5b/3c6b5be1-0e0d-5f47-1c03-fa78953ebe84/ASC-02-record-intent.png/640x960bb.jpg) |
| `public/images/anchor-3.jpg` | [Apple screenshot 3](https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cb/52/16/cb5216ca-829d-bb5c-05cb-28f882be9cb7/ASC-03-active-intent.png/640x960bb.jpg) |

These images show the listed app, not a website-generated product concept. Store availability and product behaviour are separate from this website’s validation.

## laofu canvas

`public/images/laofu-canvas-scenes.webp` (converted from `design/source/laofu-canvas-scenes.png`) is the approved English scene illustration from the laofu canvas 0.3.0 launch materials, reused without changes to the picture. It illustrates supported screen-annotation scenarios; it is a marketing illustration, not a captured application session. Product behaviour is cross-checked against the current product materials and [official support page](https://laofuai.com/products/laofu-canvas/support).

## Hardware renders

`public/images/controller.webp`, `controller-angle.webp` and `hardware-kit.webp` are Fuyera's own 3D renders, taken from the hardware store. They are not photographs, and the pages say so. The console, device screen and phone in the solution illustration are HTML with fictional vehicles and data.

## Professional system diagrams

The capability maps and interactive demonstrations are authored in HTML/CSS/SVG for this website. They illustrate documented processing concepts: mission corrections, operator-confirmed fields and a separate annotation layer. All events, transcript text and underlying document content are synthetic examples. These are labelled illustrations, not captured product interfaces or live AI services. They contain no real mission, patient, call, customer or deployment data.

## Typography

- Manrope 600/700: [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/manrope), SIL Open Font License. Licence retained at `public/fonts/manrope-OFL.txt`.
- Source Sans 3 400/600: [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/sourcesans3), SIL Open Font License. Licence retained at `public/fonts/sourcesans3-OFL.txt`.

The four self-hosted WOFF2 files in `src/fonts/` were converted from the corresponding TTF files using FontTools and Brotli. Vite fingerprints them under `/assets/`. The TTF originals remain under `public/fonts/` for earlier URLs and local graphics generation.

## Brand graphics

The logo files (`favicon.svg`, `favicon.ico` and `images/fuyera-reverse.svg`) come from the Fuyera brand kit of December 2026. The 512 × 512 PNG logo is derived from the favicon. The 1200 × 630 PNGs under `public/images/social/` cover thirteen topics in English, Simplified Chinese and Traditional Chinese. The two prototype pages, project contact page and product support page each have a dedicated card. The captions and image descriptions share the copy in `scripts/social-copy.mjs`. The legacy `social-card.png` URL serves a copy of the English home card. The static build references these checked-in files and requires no external font service.

To refresh these graphics locally on a Mac with the licensed Hiragino Sans GB typeface, edit the copy and run the following command. Only the rendered graphics are included in the site.

```sh
node scripts/social-cards.mjs --cjk-font '/System/Library/Fonts/Hiragino Sans GB.ttc'
```

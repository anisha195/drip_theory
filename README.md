# Drip Theory

Interactive Gen Z fashion website built with React, Vite, Tailwind CSS, Motion, GSAP and Lenis.

## Run locally

    npm install
    npm run dev

## Build

    npm run build
    npm run preview

## Where to edit content

- `src/data/site.json`: copy, navigation, SEO metadata, colour themes, editorial collections, footer details.
- `src/data/products.json`: garments, prices, descriptions and colour options. Set `"image"` to a transparent PNG/WebP path (for example `/images/oversized-tee.png`) to replace the placeholder vector garment.

## SEO

- Per-page title, meta description, keywords, canonical, Open Graph and Twitter tags via `react-helmet-async`.
- JSON-LD structured data (Organization, WebSite, Product with offers) generated from the JSON files.
- `public/robots.txt` and `public/sitemap.xml`. Replace `driptheory.example` with your domain.
- Semantic landmarks, one `h1`, labelled sections, descriptive alt text, and a `<noscript>` fallback.
- Add `public/og-image.png` (1200×630) for social previews.

Note: this is a client-rendered single-page app. Search engines that run JavaScript index it well. For stronger SEO on slower crawlers, pre-render the output or move to a framework with server rendering.

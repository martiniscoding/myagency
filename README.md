# Skybench Labs — agency site

A pixel-faithful build of the `Desktop — 1440` design, in **Next.js 16 (App Router)** +
**Tailwind CSS v4**. One static page, no client-side data fetching, no CMS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static prerender of every route
npm start
```

## Where to change things

Almost everything you'll want to edit lives in **`lib/site.ts`**:

| What | Key |
| --- | --- |
| Studio name (header, table, footer, wordmark, metadata) | `siteConfig.name` |
| Production domain — canonical URLs, sitemap, robots, structured data | `siteConfig.url` |
| Email, booking link, socials, location, founding year | `siteConfig.*`, `siteConfig.socials` |
| SEO description + keywords | `siteConfig.description`, `siteConfig.keywords` |
| Case studies in the marquee | `projects` |
| "The usual agency" comparison rows | `comparison` |
| Pricing tiers, features, prices | `plans` |

Change `siteConfig.name` once and it propagates to the nav, the comparison
header, the footer, the oversized wordmark, the `<title>`, Open Graph tags and
the schema.org graph.

Colour, type scale, shadows and the animation timings are design tokens at the
top of **`app/globals.css`** (`@theme`). The brand blue is `--color-blue`.

## Structure

```
app/
  layout.tsx            fonts, full metadata, JSON-LD, skip link
  page.tsx              the one page: hero → work → why us → pricing → CTA
  opengraph-image.tsx   1200×630 social card, rendered at build time
  sitemap.ts robots.ts manifest.ts not-found.tsx
  fonts/                TTFs used only by the OG image renderer
components/             header, hero, work, why-us, pricing, cta, footer, icons, mockups
lib/site.ts             all copy + brand config
lib/structured-data.tsx schema.org @graph
public/                 favicon.ico, icon.svg, apple-icon.png
```

## SEO

Already in place:

- Per-page `<title>`, meta description, canonical, keywords, author/publisher.
- Open Graph + Twitter `summary_large_image`, with a generated 1200×630 card.
- schema.org `@graph`: `Organization`/`ProfessionalService`, `WebSite`,
  `WebPage`, `ItemList` of work, `FAQPage`, and an `Offer` per pricing tier.
- `sitemap.xml`, `robots.txt`, web manifest, favicon set, theme colour.
- Semantic landmarks, one `<h1>`, a real `<table>` for the comparison,
  `aria-hidden` on the duplicated marquee copies so no copy is indexed twice.
- Self-hosted fonts with `display: swap` and preload, no render-blocking JS,
  every route statically prerendered, security + caching headers in
  `next.config.ts`.

Before launch:

1. Set `siteConfig.url` to the real domain (everything else derives from it).
2. Add search-console tokens in `metadata.verification` in `app/layout.tsx`.
3. Replace the placeholder prices, email, booking link and social URLs.
4. Submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Accessibility & motion

Skip link, visible focus rings, `aria-expanded` mobile menu, labelled sections,
and a full `prefers-reduced-motion` branch that stops the marquee, the hero
mission clock and every transition.

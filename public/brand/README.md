# Skybench Labs — brand assets

Everything here is generated from the site's own design tokens, so the logo and
the social art stay in step with the page. The wordmark is **Schibsted Grotesk
Bold, converted to outlines** — the SVGs carry no font dependency and render the
same in Figma, Keynote, Canva or a browser.

## Colours

| Token  | Hex       | Use                                    |
| ------ | --------- | -------------------------------------- |
| Blue   | `#2b55f5` | the mark's tile, accents, the CTA pill |
| Carbon | `#111310` | the wordmark and headlines             |
| Ink    | `#0a1428` | dark backgrounds                       |
| White  | `#ffffff` | the glyph inside the blue tile         |

## The mark

| File               | What it is                                        |
| ------------------ | ------------------------------------------------- |
| `mark-blue.svg`    | **primary** — white orbit on the blue tile        |
| `mark-carbon.svg`  | on light backgrounds that already carry blue      |
| `mark-white.svg`   | white tile, blue glyph — for photos and dark art  |
| `mark-glyph.svg`   | the orbit alone, `currentColor` — inherits colour |

## The lockup

Mark + wordmark, 346 × 64 at native size.

| File                      | Background it sits on       |
| ------------------------- | --------------------------- |
| `lockup-light.svg`        | **primary** — light/white   |
| `lockup-dark.svg`         | dark — white tile, blue glyph |
| `lockup-mono-white.svg`   | one colour, over photos or dark |
| `lockup-mono-carbon.svg`  | one colour, print and single-ink use |
| `lockup-stacked.svg`      | square-ish slots, 210 × 112 |

**Clear space:** keep a margin of one quarter of the mark's height on all four
sides. **Minimum size:** 24 px for the mark, 120 px wide for the lockup — below
that the orbit ring closes up and reads as a blob.

PNG exports of each live in `png/`, with transparent backgrounds.

## X / Twitter

| File                           | Where it goes       | Size       |
| ------------------------------ | ------------------- | ---------- |
| `x-banner-1500x500.png`        | profile header      | 1500 × 500 |
| `x-banner-dark-1500x500.png`   | header, dark variant | 1500 × 500 |
| `x-avatar-400.png`             | profile picture     | 400 × 400  |

The banners keep the whole lower-left quadrant empty, which is where X lays the
profile picture over the header, and all type sits inside the middle 55% so the
narrower mobile crop never cuts a word. The avatar is the glyph alone rather
than the rounded tile, since X crops avatars to a circle and would shave the
tile's corners off.

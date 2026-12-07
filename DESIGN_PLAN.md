# The Weeknight Table — Design Plan

Brand (from `~/workspace/pinterest-launch/brand.md`): "Quick, dreamy recipes for busy
home cooks — dinner in 30 minutes or less." Cream `#FFF7ED`, terracotta `#D95D39`,
deep forest green `#1E4D3B`, warm charcoal `#26221F`, gold `#E9B44C`.
Fonts: Fraunces (display) + Inter (body). Banner = hero art, profile picture = logo mark.

## Conflict notes (brief wins over skill defaults)
- `landing-page-design` bans Inter and two-font pairings; the brand brief pins
  Fraunces + Inter, so the brief wins. Everything else from that skill applies
  (Tailwind scale snapping, spacing tokens, no background gradients, tagline reveal,
  named text styles, 390px check).
- `senior-uiux-designer` / `frontend-design` flag cream + serif + terracotta as a
  generic tell. The brief pins the palette, so distinctiveness comes from layout,
  not colour: asymmetric hero with the banner as a framed plate, a time-ribbon on
  every recipe card, board-coloured spines, and a word-by-word tagline reveal.
  No purple/blue gradients, no glassmorphism, no identical card grids with one radius.

## Tokens
- Base cream `#FFF7ED`; surface white `#FFFDF9`; ink charcoal `#26221F` (14.9:1 on cream)
- Forest `#1E4D3B` primary actions, white text 9.6:1; forest text on cream 9.1:1
- Terracotta `#D95D39` decorative + large text only (3.6:1, large-text pass);
  darker terracotta `#B44426` for small terracotta text (5.2:1) and terracotta
  buttons with white text (5.5:1)
- Gold `#E9B44C` decorative only on cream (1.8:1); gold text only on forest (5.1:1)
- Muted text `#57504A` (7.5:1 on cream); hairline border `#E7DCCB`

## Type scale (Tailwind steps only)
- Hero `text-5xl md:text-6xl` Fraunces semibold, `text-balance`
- H2 `text-3xl md:text-4xl`, H3 `text-2xl`, card titles `text-xl`, body `text-base`,
  meta/captions `text-sm` / `text-xs`. Line length capped ~70ch on recipe intros.

## Layout
- Max width 1200px (`max-w-6xl`), 16px gutters mobile, 32px desktop.
- Homepage: sticky header (logo mark + nav + "Browse recipes" CTA) → hero
  (banner image right in an arched frame, promise + proof line left, one CTA)
  → tagline reveal → "This week's table" recipe grid (14 cards, time ribbon,
  board chip) → board browse (8 boards, 2 marked "coming soon") → how it works
  (3 steps, real sequence) → about teaser → newsletter (placeholder, client-side
  validation + success state, no backend) → footer.
- Recipe page: breadcrumb, title, description, time/serving chips, interactive
  ingredient checklist, numbered steps, affiliate slot (clearly marked),
  related recipes from the same board.
- Board page: board description + keywords as honest copy, recipe list,
  empty state for the two boards with no week-1 recipes.

## Signature element
The time ribbon: every recipe card carries a terracotta tab with the total time
("Ready in 15 min"), and the hero banner sits in a soft arch frame echoing a
dinner plate. One orchestrated moment per page: the tagline reveal.

## SEO / performance / a11y gates
- Unique title + meta description per page, OG/Twitter, canonical, sitemap,
  robots, Recipe JSON-LD on all 14 recipe pages, BreadcrumbList JSON-LD.
- next/font (Fraunces + Inter, `display: swap`), next/image with dimensions,
  lazy below fold, no JS animations beyond transform/opacity, reduced-motion respected.
- Skip link, semantic landmarks, one h1 per page, visible focus rings,
  44px touch targets, labelled form controls, `aria-live` on newsletter status.

# Brew & Co. Design System

A warm, appetite-first system built from [`coffee-shop.webp`](./coffee-shop.webp) for **Next.js 16 (App Router), React 19 and Tailwind CSS v4**.

**The core idea is that everything is served on a plate.** Each drink, bake and event sits on a flat colored disc. Stock photos are cropped into a circle on the disc; cut-out art may spill over its rim. Everything else stays calm: Poppins, espresso-brown ink, crema and milk grounds, and pill-shaped controls.

## Contents
| Path | What |
|---|---|
| [`style-guide.md`](./style-guide.md) | Principles, color, type, layout, shape, imagery, motion, voice, accessibility |
| [`tokens/tokens.css`](./tokens/tokens.css) | Tailwind v4 `@theme` tokens: primitives, semantic (light/dark/on-photo) and utility bridge |
| [`tokens/tokens.json`](./tokens/tokens.json) | Same tokens in W3C Design Tokens format (Figma, other platforms) |
| [`specs/`](./specs) | One spec per component: anatomy, props, states, accessibility, copy |
| [`../../components/ui/`](../../components/ui) | The component code, used by the app and exported from `index.ts` |

The specs are the reference. If a component's code and its spec disagree, the code is wrong unless the spec is updated on purpose.

### Components
| Component | Spec | Kind |
|---|---|---|
| `Plate` (signature primitive) | [plate.md](./specs/plate.md) | Server |
| `Button`, `PlayGlyph` | [button.md](./specs/button.md) | Server |
| `Badge` | [badge.md](./specs/badge.md) | Server |
| `Price` | [product-card.md](./specs/product-card.md#price) | Server |
| `ProductCard` | [product-card.md](./specs/product-card.md) | Server |
| `MenuSection` | [menu-section.md](./specs/menu-section.md) | Server |
| `EventCard` | [event-card.md](./specs/event-card.md) | Server |
| `Hero` (`plate` and `photo` variants) | [hero.md](./specs/hero.md) | Server |
| `SiteHeader`, `Logo` | [site-header.md](./specs/site-header.md) | Client |
| `SiteFooter` | [site-footer.md](./specs/site-footer.md) | Server |
| `ReserveProvider`, `ReserveButton` | [reserve-dialog.md](./specs/reserve-dialog.md) | Client |
| `CategoryLink` | [category-link.md](./specs/category-link.md) | Server (not used on the site yet) |
| `SearchField` | [search-field.md](./specs/search-field.md) | Server (not used on the site yet) |
| `Flourish` | [flourish.md](./specs/flourish.md) | Server (not used on the site yet) |

## How the app uses it
1. **Tokens:** `app/globals.css` imports `tailwindcss` and then `docs/design/tokens/tokens.css`. `tokens.css` resets Tailwind's default palette (`--color-*: initial`), so `bg-zinc-*` and similar utilities don't exist. That's intentional.
2. **Font:** `app/layout.tsx` loads Poppins with `next/font/google` (snippet in [style guide §3](./style-guide.md#3-typography)).
3. **Components:** imported from `@/components/ui/...`.
4. **Images:** photos live under `public/images/` (credits in [`docs/image-credits.md`](../image-credits.md)). Menu photos are found by item name: `/images/menu/<slug>.jpg`.

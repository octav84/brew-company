# Plate

The signature primitive: a flat colored disc that every product, event and category image sits on. Hero, ProductCard, MenuSection, EventCard and CategoryLink are all built on it.

**Source:** [`components/ui/plate.tsx`](../../../components/ui/plate.tsx) · Server component

## Two ways to fill a plate

| | `photo` prop | `children` |
|---|---|---|
| For | Rectangular stock photography (what the site uses) | Transparent cut-out art (PNG/WebP/SVG) |
| Rendering | Cropped to a circle at **88%** of the disc (`object-cover`), so a ring of the tone color shows around it | Centred and allowed to **overflow** the rim (`max-w-none`) |
| Image | `next/image` with `fill` and `sizes` set per plate size | Your own `next/image`, ~120–125% of the diameter |

Use one or the other on a given plate, not both.

## Anatomy
```
 ╭─────────────────────────────╮
 │ disc (tone, aria-hidden)    │
 │   ╭───────────────────╮     │   photo: circle at 88%, object-cover
 │   │      photo        │     │   or children: art centred, may spill over the rim
 │   ╰───────────────────╯     │
 │   optional rings (hero only)│
 ╰─────────────────────────────╯
```

## Props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `"honey" \| "mustard" \| "sage" \| "coral" \| "berry" \| "roast"` | — | Required. Choose by category (style guide §2). |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Sizes are below. |
| `photo` | `{ src, alt }` | — | A stock photo cropped to a circle. |
| `children` | `ReactNode` | — | Cut-out art. |
| `rings` | `boolean` | `false` | Hero only. Two concentric hairlines in `espresso/40`. |
| `animate` | `boolean` | `false` | Plays `animate-plate-in` once. Hero only. |

## Sizes
| Size | Diameter | Used by |
|---|---|---|
| `sm` | 80 → 96px (`size-20 sm:size-24`) | EventCard, CategoryLink |
| `md` | 144 → 168px (`size-36 sm:size-42`) | ProductCard, MenuSection |
| `lg` | 288 → 384 → 416px | Plate hero |

## Rules
- Never place text on the disc.
- At most one `lg` plate per view.
- The disc is `aria-hidden`. The photo's `alt` carries the meaning; use `alt=""` when the item's name is printed right next to it (style guide §6).

## Tokens
`--color-plate-*`, `--animate-plate-in`, `--ease-pour`.

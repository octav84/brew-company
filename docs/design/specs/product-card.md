# ProductCard

A listing item: a photo on a medium plate, with an optional badge, the name and the price beside it. It has **no card box**, because the plate acts as the container. Used for "Popular right now" on the home page.

**Source:** [`components/ui/product-card.tsx`](../../../components/ui/product-card.tsx) · Server component

## Anatomy
```
 ╭──────────╮    [Popular]            Badge (optional)
 │  photo   │    Flat White           text-title 600, balanced
 ╰──────────╯    £3.80                Price: text-lede 600, rust, tabular
  plate md
```
There's a `gap-6` between the plate and the text, and a `gap-2` between badge, name and price. The text block is vertically centered on the plate.

## Props
| Prop | Type | Notes |
|---|---|---|
| `href` | `string` | The whole item is one link. The site links to `/menu#<item-slug>`. |
| `name` | `string` | Rendered as `<h3>`, so the section needs an `<h2>`. |
| `amountMinor` | `number` | Pence. Formatted by `<Price>`. |
| `currency` | `string` | Default `"GBP"`. |
| `tone` | `PlateTone` | Matches the product's category. |
| `photo` | `{ src, alt }` | Use `alt=""`: the name is printed next to it. |
| `badge` | `"Popular" \| "House favourite"` | Optional. Omit it in a section that already says "Popular". |

## States
| State | Treatment |
|---|---|
| Hover | Plate tilts −3° (250ms `ease-pour`) |
| Focus | 2px focus outline (`rounded-panel`) around the whole item |
| Sold out | Add "Sold out today" in `text-small text-ink-muted` under the price and set the plate to `opacity-60` |

## Grid
`grid gap-10 sm:grid-cols-2 lg:grid-cols-3` on the milk ground. Use `<ul>` and `<li>`.

## Price
**Source:** [`components/ui/price.tsx`](../../../components/ui/price.tsx). It renders a `<data value="3.80">£3.80</data>` element using `Intl.NumberFormat` (default `GBP`, `en-GB`). Store amounts in minor units (pence), and don't format prices by hand.

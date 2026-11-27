# MenuSection

One category of the menu page, laid out like a café menu board: a heading, then the items as photo-on-plate rows.

**Source:** [`components/ui/menu-section.tsx`](../../../components/ui/menu-section.tsx) · Server component

## Anatomy
```
Espresso drinks                                   h2 text-heading 700

 ╭──────╮  Flat White             £3.80          ╭──────╮  Cappuccino    £3.80
 │photo │  [Popular]                             │photo │  [Popular]
 ╰──────╯  A double ristretto with a thin…       ╰──────╯  Espresso with…
 plate md  text-small, ink-muted, pretty
```
- Items sit in a list, `grid lg:grid-cols-2`, with `gap-x-12 gap-y-10`.
- The name (`text-title` 600) and price (`text-lede`, rust) share a baseline row. The price wraps under the name on narrow screens.
- Each section has `id={slug}` and each item has `id={item.slug}`, both with `scroll-mt-28` so they clear the sticky category bar. An item that's the URL target (`/menu#flat-white`, linked from "Popular right now") gets a crema highlight (`target:` variant).

## Props
| Prop | Type | Notes |
|---|---|---|
| `slug` | `string` | The section id and anchor. |
| `title` | `string` | The category name. |
| `tone` | `PlateTone` | One tone per category: Espresso drinks → mustard, Pastries → berry, Sandwiches → sage, Cold drinks → coral. |
| `items` | `MenuSectionItem[]` | `slug, name, description, priceMinor, badge?, image, imageAlt`. |

## The menu page around it
- A sticky category bar, `MenuCategoryBar` ([`components/ui/menu-category-bar.tsx`](../../../components/ui/menu-category-bar.tsx), client component): `<nav aria-label="Menu categories">` with pill-shaped anchor links, `bg-surface/95` with backdrop blur, scrolling horizontally on small screens.
  - **Current category:** an `IntersectionObserver` watches the sections. The first section crossing a band just below the bar is current. Its pill is filled (`bg-action text-on-action`) and gets `aria-current="true"`. Clicking a pill makes it current straight away.
  - On narrow screens the bar scrolls sideways to keep the current pill visible.
- Sections are separated by **husk hairlines** (`divide-y divide-line`). This is the one place hairlines separate sections, because a menu board is a single surface; elsewhere use ground changes (style guide §4).
- Items aren't links, because there are no item pages yet.
- Photos use `alt=""` because the name is printed next to each one.

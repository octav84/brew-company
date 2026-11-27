# SiteHeader (+ Logo)

Top bar on the crema ground: the logo on the left, the nav in the center, "Reserve table" on the right, and a husk hairline underneath.

**Source:** [`components/ui/site-header.tsx`](../../../components/ui/site-header.tsx) · Client component (`usePathname`, menu state)

## Anatomy (≥ md)
```
[cup] Brew & Co.          Home   Menu   About us          ( Reserve table )
──────────────────────────────────────────────────────────────────────────── husk
```
Height is 80px (`h-20`), or 96px from `lg` (`h-24`), with `gap-10` between nav items. Nav items are `text-body` 600. "Reserve table" is a `ReserveButton` (md, **secondary**/outline). Pages put their own primary "Reserve table" in the body (the photo hero, the About page), and style guide §1 allows one filled button per view.

## Below md
The nav is replaced by a 44px menu button (`aria-expanded`, `aria-controls="site-menu"`). "Reserve table" stays in the bar from `xs` (26rem). Below `xs` it moves into the open menu as a full-width button. Choosing a link closes the menu.

## Props
| Prop | Type | Default |
|---|---|---|
| `nav` | `{ href: string; label: string }[]` | `defaultNav`: Home, Menu, About us |

The header must be inside `ReserveProvider` (see [reserve-dialog.md](./reserve-dialog.md)). The root layout does this.

## Current page
The current item gets `aria-current="page"` and a 2px ember underline (an `after:` pseudo-element drawn left to right). Hovering previews the same underline. Nested routes mark their parent.

## Logo
A takeaway-cup stroke mark (2.2px stroke) followed by "Brew & Co." in `text-heading` 700. The period belongs to the wordmark. The logo always links home and never wraps.

## Accessibility
- `<header>` landmark and `<nav aria-label="Main">`. Only one of the two navs is visible at a time; the other is `display:none`, so screen readers announce one.
- The menu button has a visually hidden label that switches between "Open menu" and "Close menu".

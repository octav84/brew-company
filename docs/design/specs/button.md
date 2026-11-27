# Button

Pill-shaped action. Renders `next/link` `<Link>` when given `href`, otherwise a `<button type="button">`.

**Source:** [`components/ui/button.tsx`](../../../components/ui/button.tsx) · Server component (no client JS)

## Anatomy
```
╭───────────────────────────────╮
│  Label            ( ● icon )  │   icon disc: 32px, bg-accent, white glyph
╰───────────────────────────────╯
```

## Props
| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary" \| "secondary" \| "ghost"` | `"primary"` | |
| `size` | `"md" \| "lg"` | `"md"` | |
| `icon` | `ReactNode` | — | Trailing ember disc. Use with primary/lg. Decorative. |
| `href` | `string` | — | Switches to `<Link>`. All `Link` props pass through. |
| …rest | native `<button>` / `Link` props | | `type` defaults to `"button"`. |

## Variants
| Variant | Rest | Hover | Use |
|---|---|---|---|
| primary | `bg-action` / `text-on-action` | `bg-action-hover` | The one main action per view |
| secondary | 2px `border-action`, `text-ink` | fills with action | Alternative actions |
| ghost | `text-ink` | `bg-ink/5` | Toolbars, low emphasis |

## Sizes
| Size | Height | Padding | Type |
|---|---|---|---|
| md | 44px (`h-11`) | `px-6` | `text-small` 600 |
| lg | 56px (`h-14`) | `px-8`, or `pr-3` when the icon disc is present | `text-lede` 600 |

## States
- **Focus:** 2px `outline-focus` with a 3px offset.
- **Active:** `shadow-press` (inset).
- **Disabled:** `disabled` or `aria-disabled="true"` gives 45% opacity and no pointer events. Links can't be truly disabled, so render a `<button disabled>` in that case.
- **Loading:** keep the label, add `aria-busy="true"`, and swap the icon disc for a spinner. Don't change the width.

## Copy
Verb first, sentence case, 1–3 words: "See the menu", "Add to order". No trailing arrows or exclamation marks. The resulting toast reuses the verb ("Added to order").

## Example
```tsx
<Button href="/menu" size="lg" icon={<PlayGlyph />}>See the menu</Button>
<Button variant="secondary" onClick={save}>Save address</Button>
```

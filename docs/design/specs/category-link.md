# CategoryLink

A small plate with an illustration and an uppercase caption. It's used in the hero rail and category menus.

**Source:** [`components/ui/category-link.tsx`](../../../components/ui/category-link.tsx) · Server component

## Anatomy
```
   ( ◉ )     plate sm (80–96px), illustration at 60% of diameter
  COFFEE     text-caption 600, uppercase, +0.06em
```

## Props
| Prop | Type | Notes |
|---|---|---|
| `href` | `string` | |
| `label` | `string` | Becomes the accessible name. Keep it to 1–2 words. |
| `tone` | `PlateTone` | Fixed per category, using the map in style guide §2. |
| `image` | `string \| StaticImageData` | Rendered with `alt=""` (decorative). |
| `current` | `boolean` | Sets `aria-current="page"` and adds a 2px ink ring offset by 4px. |

## States
| State | Treatment |
|---|---|
| Hover | Plate lifts 4px (250ms `ease-pour`) |
| Focus | 2px focus outline around the whole tile (`rounded-panel`) |
| Current | Ink ring around the plate |

## Layout in the hero rail
The tiles sit in a vertical list (≥ lg) with every second item offset by `translate-x-14`, which recreates the zig-zag in the reference. Below lg they wrap into a centered horizontal row. Wrap the list in `<nav aria-label="Categories"><ul>`, with each item in an `<li>`.

## Notes
This caption is the **only** uppercase text in the system.

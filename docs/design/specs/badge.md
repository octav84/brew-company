# Badge

A small pill that marks a menu item as **Popular** or **House favourite**. Values come from the `badge` column of `docs/menu-items.csv`.

**Source:** [`components/ui/badge.tsx`](../../../components/ui/badge.tsx) · Server component

| Label | Style | Contrast |
|---|---|---|
| Popular | Filled: `bg-action text-on-action` | Foam on espresso, 13:1+ |
| House favourite | Outline: `border border-ink text-ink` | Ink on the page ground |

- 24px tall (`h-6`), `px-2.5`, `text-caption` 600, **sentence case**, normal letter spacing. This is not the uppercase category caption.
- Badges use ink colors only. Plate tones never carry text (style guide §2).
- Only these two labels exist. `isBadgeLabel()` drops any other value in the CSV, so a typo shows no badge instead of the wrong one.
- One badge per item at most. Don't add a badge to items in a section that is already titled "Popular".

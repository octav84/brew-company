# SearchField

Pill search input. Not used on the site yet (the header has no search); kept for when there is something to search.

**Source:** [`components/ui/search-field.tsx`](../../../components/ui/search-field.tsx) · Uses `next/form`

## Anatomy
```
╭──────────────────────────────────╮
│ ⌕  Search drinks and bakes       │   white, shadow-float, 44px tall
╰──────────────────────────────────╯
```

## Props
| Prop | Type | Default |
|---|---|---|
| `action` | `string` | `"/search"` (receives `?q=`) |
| `placeholder` | `string` | `"Search drinks and bakes"` |
| `defaultValue` | `string` | — |
| `className` | `string` | Width is `max-w-72` by default. |

## Behaviour
- It's a real `<form role="search">` with `name="q"`, so it works without JS. `next/form` adds prefetching and client-side navigation.
- The label is visually hidden ("Search the menu"), and the placeholder is a hint, not the label.
- The native cancel button is hidden for visual consistency. Esc still clears it in most browsers.

## States
| State | Treatment |
|---|---|
| Rest | `bg-surface-raised`, `shadow-float`, placeholder `text-ink-subtle` |
| Focus | 2px `outline-focus`, 3px offset |
| No results (page) | "No drinks match 'x'. Try a shorter word or browse a category." |

## Tokens
`--shadow-float`, `--color-surface-raised`, `--color-ink-subtle`, `--text-small`.

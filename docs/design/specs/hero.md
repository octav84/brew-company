# Hero

The page opener, and the system's single load-time motion moment. It has two variants:

- **`photo`** (used on the home page): copy over a full-bleed stock photo with an espresso scrim.
- **`plate`**: copy on the left, cut-out art on a ringed roast plate, and a category rail on the right.

**Source:** [`components/ui/hero.tsx`](../../../components/ui/hero.tsx) · Server component

## Photo variant

```
┌──────────────────────────────────────────────────────────────┐
│ photo (fill, object-cover, preload)                          │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▒▒▒▒▒▒▒▒░░░░░░░  espresso scrim, strongest left │
│  h1 text-display 700 (foam)                                  │
│  p  text-lede (on-photo muted)                               │
│  ( Reserve table )  ( See the menu )                         │
└──────────────────────────────────────────────────────────────┘
min-h 34rem → 40rem (lg); copy bottom-aligned on mobile, centred on lg
```

- **Color scope:** the section has the `.on-photo` class (tokens.css). It swaps the semantic roles locally: `ink` becomes foam, the primary action becomes crema with espresso text, and the focus ring becomes crema. Normal `Button`s and focus styles then read correctly on the dark photo, with no special variants.
- **Scrim:** a gradient from `espresso/90`. On mobile it runs from the bottom (copy sits at the bottom); from `lg` it runs from the left (copy sits on the left). Never use `.on-photo` without the scrim.
- **Photo choice:** landscape (at least 3:2), with a darker or quieter area where the copy sits. Avoid identifiable faces next to invented copy.
- **Motion:** `animate-hero-settle`, a slow 1.06 → 1 zoom-out over 1400ms, inside `motion-safe:`.

## Plate variant

```
┌ copy (max-w-prose) ─────┐  ┌ Plate lg, rings, animate ┐  ┌ rail ┐
│ h1 text-display 700     │  │   art 125% tall, preload │  │ (◉)  │
│ p  text-lede cocoa      │  │   brown drop-shadow      │  │   (◉)│
│ actions (Button lg)     │  │                          │  │ (◉)  │
│        ~♡~ Flourish     │  └──────────────────────────┘  │   (◉)│
└─────────────────────────┘                                └──────┘
```
Motion: the plate scales in (`animate-plate-in`), then the art drops on (`animate-art-drop`).

## Props
| Prop | Type | Notes |
|---|---|---|
| `variant` | `"photo" \| "plate"` | Default `"plate"`. |
| `headline` | `string` | Becomes the page `<h1>`. 3–8 words, sentence case, no accented single words. |
| `lede` | `string` | 1–2 sentences, ≤ 60ch. |
| `actions` | `ReactNode` | One primary `Button size="lg"` (or `ReserveButton`), optionally one secondary. |
| `art` | `{ src, alt }` | Photo variant: the background photo. Plate variant: transparent cut-out. Loaded with `preload` (Next 16 replacement for `priority`). |
| `plateTone` | `PlateTone` | Plate variant only. Default `"roast"`. |
| `rail` | `ReactNode` | Plate variant only. `<li><CategoryLink/></li>` items. |

# Brew & Co. — Style Guide

Reference: [`coffee-shop.webp`](./coffee-shop.webp). This guide turns that reference into rules. Token values live in [`tokens/tokens.css`](./tokens/tokens.css) (Tailwind v4) and [`tokens/tokens.json`](./tokens/tokens.json) (W3C format).

---

## 1. The idea

**Everything is served on a plate.** Each drink, pastry and event sits on a flat colored disc, either as a photo cropped into it or as cut-out art spilling over its rim. The plate is the one bold move in the system. Everything around it stays calm: one typeface, one dark ink, warm paper grounds and pill-shaped controls.

Principles:

1. **The plate is the container.** Product art never goes inside a card, box or bordered tile. If something needs grouping, use space first, then a ground change (crema → milk), and only then a panel.
2. **Warm, never grey.** Every neutral is a brown and every shadow is tinted brown. Pure black, cool grey and `rgba(0,0,0,.1)` shadows aren't allowed.
3. **One loud thing per view.** One hero plate, one primary (filled) button, and at most one flourish per screen. When the page body has its own primary action, the header's matching button is secondary (outline).
4. **Appetite over ornament.** Imagery does the selling. Copy is short and plain, and type is bold only where it carries hierarchy.

---

## 2. Color

### Grounds
| Token | Hex | Use |
|---|---|---|
| `crema` | `#F5E6DA` | Hero and header ground (`bg-surface-hero`) |
| `milk` | `#FDF3EF` | Page ground and listings (`bg-surface`) |
| `foam` | `#FFFAF7` | Text on espresso, raised areas on crema |
| `husk` | `#E3D0C2` | Hairlines (`border-line`) |
| white | `#FFFFFF` | Inputs only (`bg-surface-raised`) |

### Ink
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `espresso` | `#2A1A13` | Headings, body, primary button | 13.7:1 on crema |
| `mocha` | `#4A3329` | Hover state of espresso | — |
| `cocoa` | `#6E5B52` | Lede, secondary text | 5.3:1 on crema |
| `chicory` | `#9A8679` | Placeholders, disabled (never essential text) | 2.9:1 on crema |

### Accents
| Token | Hex | Use |
|---|---|---|
| `roast` | `#D2692B` | Hero plate, large fills |
| `ember` | `#EF7B52` | CTA icon disc, active nav underline |
| `rust` | `#8C3A1C` | Prices (`text-price`), 7.0:1 on milk |

### Plate tones
`honey #F0BF68`, `mustard #D3BC55`, `sage #2F7D5C`, `coral #EF7B52`, `berry #D45E6E`, `roast #D2692B`.

Rules:
- Plates are **decorative only**. Never put text on a plate.
- Pick tones by **category, not at random**, so returning visitors learn the map. The menu's map: espresso drinks → mustard, pastries → berry, sandwiches → sage, cold drinks → coral. Events: Open Mic → roast, Coffee Tasting → mustard. Featured or seasonal → honey.
- In a row of items, adjacent plates should differ unless they share a category.

### Proportion
Roughly 70% grounds, 20% ink, 10% plates and accents. Ember and rust never fill large areas.

### Dark mode ("dark roast")
The semantic tokens (`surface`, `ink`, `action`…) swap under `prefers-color-scheme: dark`. Plate tones stay the same, and they look even warmer on the dark ground. Always style with semantic utilities (`bg-surface`, `text-ink`) instead of primitives (`bg-milk`, `text-espresso`) so dark mode keeps working.

### On photos (`.on-photo`)
Content placed over a darkened photo (the photo hero) goes inside an element with the `.on-photo` class. It swaps the semantic roles locally: `ink` becomes foam, `ink-muted` becomes a pale crema, the primary action becomes crema with espresso text, and the focus ring becomes crema. Components need no special variants. Always pair it with an espresso scrim of at least 70% behind the text. Then even over a pure white area of the photo, foam text stays above 4.5:1 (about 6:1) and the muted lede color about 5:1.

---

## 3. Typography

**Poppins** is the only typeface. It's geometric, round-shouldered and friendly, matching the round plates and pills. Load it with `next/font/google`:

```tsx
// app/layout.tsx
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Poppins is not a variable font — weights are required
  variable: "--font-poppins",
  display: "swap",
});

// <html lang="en" className={`${poppins.variable} h-full antialiased`}>
```

### Scale (16px base, ~1.25 ratio)
| Utility | Size / line-height | Weight | Use |
|---|---|---|---|
| `text-display` | 60 / 1.12, −0.02em | 700 | Hero headline ≥ lg |
| `text-headline` | 36 / 1.15, −0.015em | 700 | Hero headline < lg |
| `text-heading` | 28 / 1.2, −0.01em | 700 | Section headings, wordmark |
| `text-title` | 22 / 1.25, +0.01em | 600 | Product and event names |
| `text-lede` | 18 / 1.7 | 400 | Hero lede, prices, lg buttons |
| `text-body` | 16 / 1.65 | 400–600 | Body, nav (600) |
| `text-small` | 14 / 1.5 | 400–600 | md buttons, inputs, meta |
| `text-caption` | 12 / 1.4, +0.06em | 600 | Category labels |

Rules:
- Headlines use `text-balance` and body text uses `text-pretty`. Keep measure under 60ch (`max-w-prose`).
- Hierarchy comes from **size and weight only**. Don't color a single word in a headline or italicize it.
- Uppercase is allowed **only** for category captions under a plate, as in the reference. Don't use it for eyebrows, buttons or headings.
- Prices use `tabular-nums` so they line up in lists.

---

## 4. Layout

```
┌──────────────────────────────────────────────────────────────┐
│ [cup] Brew & Co.      Home   Menu   About us   ( Reserve table ) │  crema
│ ──────────────────────────────────────────────────────────── │  husk hairline
│▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▒▒▒▒▒▒▒▒▒▒▒░░░░░░░░░░  full-bleed photo  │
│▓ Big bold headline                                ░░░░░░░░░░ │  photo hero,
│▓ over two or three lines                          ░░░░░░░░░░ │  espresso scrim,
│▓ Lede, ≤60ch                                      ░░░░░░░░░░ │  .on-photo
│▓ ( Reserve table ) ( See the menu )               ░░░░░░░░░░ │
├──────────────────────────────────────────────────────────────┤
│  Popular right now                        See the full menu  │  crema
│  (◉) Name        (◉) Name         (◉) Name                    │
│      £3.80           £3.80            £3.20                   │
├──────────────────────────────────────────────────────────────┤
│  What's on                                                   │  milk
│  (◉) Friday 5 December…       (◉) Tuesday 9 December…        │
├──────────────────────────────────────────────────────────────┤
│  Footer: logo, address, opening hours                        │  crema
└──────────────────────────────────────────────────────────────┘
```

The `plate` hero variant (cut-out art on a ringed plate with a category rail) is still available. See [specs/hero.md](./specs/hero.md).

- **Container:** `max-w-page` (76rem), padding `px-6` on mobile and `lg:px-12` on desktop.
- **Alignment:** text is **left aligned**. Only the category rail and plates are centered.
- **Hero grid:** `lg:grid-cols-[1fr_auto_auto]` holds copy, the plate and the rail. The rail zig-zags (every second item shifts right by `translate-x-14`), echoing the reference.
- **Rhythm:** 4px base (Tailwind spacing). Section padding is `py-16`/`lg:py-20`, and the hero bottom is `pb-20`/`lg:pb-28`.
- **Breakpoints:** Tailwind defaults plus `xs` (26rem). The header nav folds into a menu below `md`. The plate hero stacks copy → plate → rail below `lg`.
- **Grounds change between sections** (photo hero → milk listing → crema events). Don't put a hairline between sections. Hairlines appear only under the header, above the footer's credit line, and between categories on the menu page, which reads as one menu board (see [specs/menu-section.md](./specs/menu-section.md)).

---

## 5. Shape and elevation

| Shape | Where |
|---|---|
| `rounded-full` | Buttons, badges, category pills, plates, icon discs |
| `rounded-panel` (24px) | Menus, the reservation dialog, focus area of linked items |
| `rounded-frame` (32px) | Large rectangular photos (About page) |
| `rounded-field` (12px) | Non-pill inputs (textarea, select) |

| Shadow | Where |
|---|---|
| `shadow-float` | Search field, dropdowns |
| `shadow-lift` / brown drop-shadow | Hero product art, the reservation dialog |
| `shadow-press` | Active (pressed) buttons |

Cards don't get shadows.

---

## 6. Imagery

There are two kinds of image, and both sit on plates:

- **Stock photography** (what the site uses, from Pexels): warm, natural light, the food clearly recognisable, and no visible third-party branding, price signs or currency. On a plate, the photo is cropped to a circle at 88% of the disc (`Plate photo`), so a ring of the tone color frames it. Any aspect ratio works, because the crop is `object-cover`. Keep the subject near the center.
- **Cut-out art** (transparent PNG/WebP/SVG): ~120–125% of the plate's diameter and centered, so it breaks the rim (`Plate` children).

Rules for both:

- **Hero photo:** landscape (at least 3:2), with a quieter, darker area where the copy will sit.
- **People:** avoid identifiable faces next to invented copy (the founders' story, testimonials). Use hands, food and spaces instead.
- **Delivery:** always use `next/image`, with local files under `public/images/`. Set `preload` on the hero image only (`priority` is deprecated in Next 16), and give `sizes` on responsive images.
- **Alt text** describes the food, not the picture: "Mocha freeze topped with cream and a strawberry". When the item's name is printed right beside the photo (menu rows, product cards, category links), use `alt=""` so screen readers don't hear the name twice.
- **Credits** go in `docs/image-credits.md`, with the Pexels photo URL for each file.

---

## 7. Motion

There is one orchestrated moment, on the hero. In the photo hero, the photo settles from 1.06 to 1 (`animate-hero-settle`, 1400ms). In the plate hero, the plate scales in (`animate-plate-in`, 700ms) and the art drops onto it (`animate-art-drop`, 150ms later). All of them use `ease-pour`. Nothing else animates on load, including the reservation dialog.

Responsive motion (hover, press) is small and quick (150–250ms): plates lift by 4px or tilt −3°, and the nav underline draws in from the left. All load motion is wrapped in `motion-safe:`, and the base layer shortens every animation under `prefers-reduced-motion`.

---

## 8. Voice and copy

- Speak like the person behind the counter: warm, plain and specific. Name the drink, the bean and the day it was roasted.
- Use sentence case everywhere except the category captions.
- A button names its action: "See the menu", "Reserve table". The result says plainly what happened ("Request noted: a table for 4…" while nothing is stored; "Table reserved…" once bookings are real). Don't append arrows to labels.
- Write for London: prices in pounds (£3.80) and British spelling (courgette, favourite).
- **Times** use the 24-hour clock with a leading zero and a colon: 07:30, 19:30. Write ranges with "to": "07:30 to 18:00". Never use "7am", "7.30pm" or a dash between times.
- **Dates** are written in words, weekday first, with the day before the month and no ordinal or comma: "Friday 5 December". Add the year only when it isn't the current one. Code always formats them with `formatDate()` in `lib/hours.ts` (en-GB). The browser's date picker shows its own format (dd/mm/yyyy for UK settings).
- Never promise what the site can't do yet. For example, the reservation confirmation doesn't mention an email.
- Error messages say what happened and what to do next ("We couldn't find 'chai latte'. Try 'chai' or browse Tea."). They don't apologize.
- Empty states invite an action ("Your order is empty. Start with today's roast.").

---

## 9. Accessibility floor

- Text contrast is ≥ 4.5:1 (body) or ≥ 3:1 (≥ 24px bold). The palette above is checked, and `chicory` is for non-essential text only.
- Focus is a visible 2px `focus` outline (espresso, or crema in dark mode) with a 3px offset on every interactive element. Don't use `outline-none` without a replacement.
- Touch targets are ≥ 44px (`h-11`).
- Every linked item (product, category) is a single link with one accessible name.
- Landmarks: `<header>`, `<nav aria-label>` (Main, Menu categories), `<main>`, `<footer>`.
- Dialogs use the native `<dialog>` with `showModal()`, a labelled heading, a 44px close button, and Esc to close. Focus returns to the button that opened it.
- Form fields have visible labels. Errors are linked with `aria-describedby` and fields marked `aria-invalid`.
- Use `aria-current="page"` for the current nav item and category.

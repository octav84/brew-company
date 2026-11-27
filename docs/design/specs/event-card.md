# EventCard

One upcoming event in the home page's "What's on" list.

**Source:** [`components/ui/event-card.tsx`](../../../components/ui/event-card.tsx) · Server component

## Anatomy
```
 ╭────╮  Friday 5 December, 19:30 to 21:30     text-small 600, rust, <time>
 │ ◉  │  Open Mic Night                       h3 text-title 600
 ╰────╯  Songs, poems and the odd stand-up…   text-body, ink-muted, max-w-prose
 plate sm (photo)
```
It's an `<article>` with no box, in a `grid md:grid-cols-2 gap-10` list.

## Props
| Prop | Type | Notes |
|---|---|---|
| `title` | `string` | |
| `date` | `string` | `YYYY-MM-DD`. Shown with `formatDate()` as "Friday 5 December". |
| `start`, `end` | `string` | `HH:MM`, 24-hour, as London cafés write it. |
| `description` | `string` | What happens, and whether it's free or needs a seat. |
| `photo` | `{ src, alt }` | The alt describes the photo, because the title doesn't. |
| `tone` | `PlateTone` | Open Mic → roast, Coffee Tasting → mustard. |

## Data
Events are defined in `lib/events.ts` as weekly recurring entries. `getUpcomingEvents(n)` returns the next `n` dates in Europe/London, skipping an event that has already ended today. The home page renders the list in a `'use cache'` component with `cacheLife('hours')`, so it moves forward on its own without a rebuild.

## Copy
Dates and times follow style guide §8: "Friday 5 December, 19:30 to 21:30". No middle-dot meta strings. The tone comes from each event's `tone` field in `lib/events.ts`.

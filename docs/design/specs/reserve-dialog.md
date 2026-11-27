# Reserve dialog (ReserveProvider + ReserveButton)

The "Reserve table" flow: any `ReserveButton` opens one shared modal form with name, party size, date and time.

**Source:** [`components/ui/reserve.tsx`](../../../components/ui/reserve.tsx) · Client component. Server check in [`app/actions/reserve.ts`](../../../app/actions/reserve.ts), and opening hours in [`lib/hours.ts`](../../../lib/hours.ts).

## Structure
- **`ReserveProvider`** wraps the whole page in `app/layout.tsx` and renders the single native `<dialog>`. It sits at the top of the tree so the dialog never inherits a local color scope such as `.on-photo` in the hero.
- **`ReserveButton`** is a normal `Button` (it takes `variant`, `size`, `icon`) that calls `open()` and has `aria-haspopup="dialog"`. Default label: "Reserve table".

## Anatomy
```
╭──────────────────────────────────────────╮
│ Reserve a table                      ( ✕ )│  h2 text-heading, close button 44px
│ Tables are held for 15 minutes. Book…     │  text-small ink-muted
│ Name            [                      ]  │
│ Party size      [ 2 people           ▾ ]  │
│ Date [ dd/mm/yyyy ]   Time [ 19:30   ▾ ]  │  side by side from sm
│ ( Reserve table )                         │  Button lg, primary
╰──────────────────────────────────────────╯
bg-surface (milk) with white bg-surface-raised fields (border ink-subtle, about 3.5:1), rounded-panel, shadow-lift, backdrop espresso/60, max width 32rem
```

## Behaviour
- **Opening:** `showModal()` makes the rest of the page inert and moves focus into the dialog. **Esc**, the ✕ button or a click on the backdrop closes it, and the browser returns focus to the button that opened it.
- **Today's date** is read when the dialog opens, never during render, so the prerendered page can't contain a stale date.
- **Time options** come from `slotsFor(date)`: 30-minute slots from opening time until an hour before closing. For today, only future slots are offered. The time select stays disabled until a date is chosen.
- **Submitting** calls the `reserveTable` server action through `useActionState`. The button shows "Reserving…" with `aria-busy` while pending.
- **Validation** happens twice. The browser checks first (`required`, `minLength`, `min`/`max` on the date), and the server action checks again with the same rules (name 2–60 characters, party 1–10, date from today up to 60 days ahead, time a valid slot). Server errors appear under each field (`aria-invalid` and `aria-describedby`), and the entered values are kept.
- **Success:** the dialog shows "Request noted: a table for 4 on Friday 5 December at 19:30." and a "Done" button, and focus moves to the message. Nothing is stored yet, so the wording says the request was noted, not that a table is booked, and adds nothing beyond that line: no email, no "call us to change it".
- **Errors from the server** move focus to the first rejected field. Error text uses the semantic `text-error` (dark-mode aware) and rejected fields get a 2px `border-error`.
- **Closing** resets the form, so the next time it opens it starts empty.

## Copy
Errors say what's wrong and how to fix it: "That date has passed. Choose today or a later date." Groups larger than 10 are pointed to the phone number. The button that opens the dialog and the submit button both say "Reserve table", and the confirmation starts "Request noted". When real bookings exist, change it to "Table reserved".

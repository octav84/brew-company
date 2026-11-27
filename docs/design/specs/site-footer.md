# SiteFooter

The closing band on every page, on the crema ground.

**Source:** [`components/ui/site-footer.tsx`](../../../components/ui/site-footer.tsx) · Server component

## Anatomy (≥ lg)
```
[cup] Brew & Co.                  Find us                 Opening hours
Specialty coffee, fresh…          Arch 7, Tanner's Yard   Monday to Thursday   07:30 to 18:00
                                  Bermondsey, London SE1  Friday               07:30 to 22:00
                                  020 7946 0321           Saturday and Sunday  08:30 to 17:00
──────────────────────────────────────────────────────────────────────── husk
Photography from Pexels.
```
- The columns are `lg:grid-cols-[1.5fr_1fr_1fr]`, two columns at `sm`, and stacked on mobile.
- Column headings are `<h2>` in `text-body` 600. The address uses `<address>`, and the hours use a `<dl>` with `tabular-nums`.
- The hours come from `HOURS_SUMMARY` in `lib/hours.ts`, which is built from `OPENING_HOURS`, the same data the reservation slots use, so the two can't disagree. Times follow style guide §8: 07:30 to 18:00.
- Links are underlined (`underline-offset-4`), turn rust on hover, and have the standard focus outline.
- `mt-auto` pins the footer to the bottom on short pages (the body is a flex column).

The phone number is in Ofcom's range reserved for TV and film (020 7946 0xxx), so it can't ring a real person.

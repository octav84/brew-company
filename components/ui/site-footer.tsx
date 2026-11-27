import { HOURS_SUMMARY } from "@/lib/hours";
import { Logo } from "./site-header";

/** Address, opening hours, contact and photo credit. Sits on the crema ground. */
export function SiteFooter() {
  return (
    <footer className="mt-auto bg-surface-hero">
      <div className="mx-auto grid max-w-page gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-12">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-small text-ink-muted">
            Specialty coffee, fresh pastries and light lunches under a railway arch in Bermondsey.
          </p>
        </div>

        <div>
          <h2 className="text-body font-semibold text-ink">Find us</h2>
          <address className="mt-3 text-small text-ink-muted not-italic">
            Arch 7, Tanner&apos;s Yard
            <br />
            Bermondsey, London SE1
            <br />
            <a href="tel:+442079460321" className="mt-1 inline-flex min-h-11 items-center rounded-field text-ink underline underline-offset-4 hover:text-price focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">
              020 7946 0321
            </a>
          </address>
        </div>

        <div>
          <h2 className="text-body font-semibold text-ink">Opening hours</h2>
          <dl className="mt-3 grid gap-1 text-small text-ink-muted">
            {HOURS_SUMMARY.map((row) => (
              <div key={row.days} className="flex justify-between gap-4">
                <dt>{row.days}</dt>
                <dd className="tabular-nums">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="mx-auto max-w-page px-6 pb-8 lg:px-12">
        <p className="border-t border-line pt-6 text-small text-ink-muted">
          Photography from{" "}
          <a href="https://www.pexels.com" className="rounded-field text-ink underline underline-offset-4 hover:text-price focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">
            Pexels
          </a>
          .
        </p>
      </div>
    </footer>
  );
}

"use client";

import { createContext, useActionState, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { reserveTable, type ReserveField, type ReserveState } from "@/app/actions/reserve";
import { BOOKING_WINDOW_DAYS, MAX_PARTY, addDays, londonToday, slotsFor } from "@/lib/hours";
import { Button, type ButtonProps } from "./button";
import { cn } from "./cn";

type ReserveContextValue = { open: () => void };
const ReserveContext = createContext<ReserveContextValue | null>(null);

/**
 * Renders the one reservation dialog for the page, at the top of the tree so it
 * never inherits a local color scope (e.g. `.on-photo`). Any <ReserveButton> opens it.
 */
export function ReserveProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [today, setToday] = useState<string | null>(null);
  const [formKey, setFormKey] = useState(0);
  const titleId = useId();

  const open = () => {
    // "Today" is read when the dialog opens, never during render, so the
    // prerendered page can't carry a stale date.
    setToday(londonToday());
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <ReserveContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // Start fresh each time it closes (the native dialog returns focus to the opener).
        onClose={() => setFormKey((k) => k + 1)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // click on the backdrop
        }}
        className={cn(
          "m-auto w-[min(32rem,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto",
          "rounded-panel bg-surface p-0 text-ink shadow-lift",
          "backdrop:bg-espresso/60",
        )}
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-heading font-bold text-ink">
              Reserve a table
            </h2>
            <button
              type="button"
              onClick={close}
              className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus"
            >
              <span className="sr-only">Close</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-5">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          {today && <ReserveForm key={formKey} today={today} onDone={close} />}
        </div>
      </dialog>
    </ReserveContext.Provider>
  );
}

/** A Button that opens the reservation dialog. Accepts Button's variant and size. */
export function ReserveButton({
  children = "Reserve table",
  variant,
  size,
  icon,
  className,
}: Pick<ButtonProps, "variant" | "size" | "icon" | "className"> & { children?: ReactNode }) {
  const ctx = useContext(ReserveContext);
  if (!ctx) throw new Error("ReserveButton must be inside ReserveProvider");
  return (
    <Button variant={variant} size={size} icon={icon} className={className} onClick={ctx.open} aria-haspopup="dialog">
      {children}
    </Button>
  );
}

const initialState: ReserveState = { status: "idle" };

const fieldClass =
  "h-11 w-full rounded-field border border-ink-subtle bg-surface-raised px-4 text-body text-ink " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus " +
  "aria-invalid:border-2 aria-invalid:border-error disabled:opacity-45";

function ReserveForm({ today, onDone }: { today: string; onDone: () => void }) {
  const [state, formAction, pending] = useActionState(reserveTable, initialState);
  const values = state.status === "error" ? state.values : undefined;
  const errors = state.status === "error" ? state.errors : {};
  const [date, setDate] = useState(values?.date ?? "");
  const slots = slotsFor(date);
  const ids = { name: useId(), party: useId(), date: useId(), time: useId() };
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLParagraphElement>(null);

  // Move focus to what changed: the confirmation, or the first field the server rejected.
  useEffect(() => {
    if (state.status === "success") messageRef.current?.focus();
    if (state.status === "error") formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="mt-6">
        <p ref={messageRef} tabIndex={-1} className="rounded-field text-lede text-ink focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus">
          {state.message}
        </p>
        <Button className="mt-8" onClick={onDone}>
          Done
        </Button>
      </div>
    );
  }

  const error = (field: ReserveField) =>
    errors[field] ? (
      <p id={`${ids[field]}-error`} className="mt-2 text-small text-error">
        {errors[field]}
      </p>
    ) : null;
  const describedBy = (field: ReserveField) => (errors[field] ? `${ids[field]}-error` : undefined);

  return (
    <form ref={formRef} action={formAction} className="mt-6 grid gap-5">
      <p className="text-small text-ink-muted">
        Tables are held for 15 minutes. Book up to {BOOKING_WINDOW_DAYS} days ahead for up to {MAX_PARTY} people. For
        larger groups, call us on 020 7946 0321.
      </p>

      <div>
        <label htmlFor={ids.name} className="mb-2 block text-small font-semibold text-ink">
          Name
        </label>
        <input
          id={ids.name}
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={60}
          defaultValue={values?.name}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
          className={fieldClass}
        />
        {error("name")}
      </div>

      <div>
        <label htmlFor={ids.party} className="mb-2 block text-small font-semibold text-ink">
          Party size
        </label>
        <select
          id={ids.party}
          name="party"
          required
          defaultValue={values?.party ?? "2"}
          aria-invalid={!!errors.party}
          aria-describedby={describedBy("party")}
          className={fieldClass}
        >
          {Array.from({ length: MAX_PARTY }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "person" : "people"}
            </option>
          ))}
        </select>
        {error("party")}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.date} className="mb-2 block text-small font-semibold text-ink">
            Date
          </label>
          <input
            id={ids.date}
            name="date"
            type="date"
            required
            min={today}
            max={addDays(today, BOOKING_WINDOW_DAYS)}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!!errors.date}
            aria-describedby={describedBy("date")}
            className={fieldClass}
          />
          {error("date")}
        </div>
        <div>
          <label htmlFor={ids.time} className="mb-2 block text-small font-semibold text-ink">
            Time
          </label>
          <select
            id={ids.time}
            name="time"
            required
            disabled={slots.length === 0}
            defaultValue={values?.time ?? ""}
            key={date}
            aria-invalid={!!errors.time}
            aria-describedby={describedBy("time")}
            className={fieldClass}
          >
            <option value="" disabled>
              {date ? (slots.length ? "Choose a time" : "No times left") : "Choose a date first"}
            </option>
            {slots.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {error("time")}
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-2 w-full sm:w-auto sm:justify-self-start" aria-busy={pending} disabled={pending}>
        {pending ? "Reserving…" : "Reserve table"}
      </Button>
    </form>
  );
}

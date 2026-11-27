import Form from "next/form";
import { useId } from "react";
import { cn } from "./cn";

export type SearchFieldProps = {
  /** Route that receives `?q=`. Uses next/form for client-side navigation + prefetch. */
  action?: string;
  placeholder?: string;
  defaultValue?: string;
  className?: string;
};

/**
 * Pill search box from the site header. A real <form role="search"> so it works
 * without JavaScript; next/form upgrades it to a soft navigation.
 */
export function SearchField({
  action = "/search",
  placeholder = "Search drinks and bakes",
  defaultValue,
  className,
}: SearchFieldProps) {
  const id = useId();
  return (
    <Form action={action} role="search" className={cn("relative w-full max-w-72", className)}>
      <label htmlFor={id} className="sr-only">
        Search the menu
      </label>
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-ink"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="m13.5 13.5 3.5 3.5" />
      </svg>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        autoComplete="off"
        className={cn(
          "h-11 w-full rounded-full bg-surface-raised pr-5 pl-12 text-small text-ink shadow-float",
          "placeholder:text-ink-subtle",
          "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
          "[&::-webkit-search-cancel-button]:appearance-none",
        )}
      />
    </Form>
  );
}

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-3 rounded-full font-semibold whitespace-nowrap " +
  "transition-colors duration-150 ease-press select-none " +
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 " +
  "active:shadow-press";

const variantClass: Record<Variant, string> = {
  primary: "bg-action text-on-action hover:bg-action-hover",
  secondary: "border-2 border-action text-ink hover:bg-action hover:text-on-action",
  ghost: "text-ink hover:bg-ink/5",
};

const sizeClass: Record<Size, string> = {
  md: "h-11 px-6 text-small",
  lg: "h-14 pl-8 pr-8 text-lede has-[[data-slot=icon-disc]]:pr-3",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  /**
   * Trailing icon shown in an ember disc (the reference "Get Promo" treatment).
   * Primary + lg only; decorative, so the label must stand alone.
   */
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

type AsButton = CommonProps & Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: undefined };
type AsLink = CommonProps & Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps> & { href: string };

export type ButtonProps = AsButton | AsLink;

function Inner({ icon, children }: Pick<CommonProps, "icon" | "children">) {
  return (
    <>
      <span>{children}</span>
      {icon && (
        <span
          data-slot="icon-disc"
          aria-hidden="true"
          className="grid size-8 place-items-center rounded-full bg-accent text-white [&_svg]:size-3.5"
        >
          {icon}
        </span>
      )}
    </>
  );
}

/**
 * Pill button. Renders a next/link <Link> when `href` is given, otherwise a <button>.
 * Default `type` is "button" so it never submits a form by accident.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", icon, children, className, ...rest } = props;
  const classes = cn(base, variantClass[variant], sizeClass[size], className);

  if (rest.href !== undefined) {
    return (
      <Link {...(rest as Omit<AsLink, keyof CommonProps>)} className={classes}>
        <Inner icon={icon}>{children}</Inner>
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = rest as Omit<AsButton, keyof CommonProps>;
  return (
    <button type={type} {...buttonRest} className={classes}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}

/** Small solid play glyph used in the promo CTA disc. */
export function PlayGlyph() {
  return (
    <svg viewBox="0 0 12 12" fill="currentColor">
      <path d="M3 1.8v8.4a.6.6 0 0 0 .9.5l6.6-4.2a.6.6 0 0 0 0-1L3.9 1.3a.6.6 0 0 0-.9.5Z" />
    </svg>
  );
}

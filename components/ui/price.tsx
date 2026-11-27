import { cn } from "./cn";

export type PriceProps = {
  /** Amount in minor units (pence) to avoid float rounding. */
  amountMinor: number;
  currency?: string;
  locale?: string;
  className?: string;
};

/** Price in rust, semibold. Always formatted with Intl so currency rules stay correct. */
export function Price({ amountMinor, currency = "GBP", locale = "en-GB", className }: PriceProps) {
  const formatted = new Intl.NumberFormat(locale, { style: "currency", currency }).format(amountMinor / 100);
  return (
    <data value={(amountMinor / 100).toFixed(2)} className={cn("font-semibold text-price tabular-nums", className)}>
      {formatted}
    </data>
  );
}

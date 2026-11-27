import Link from "next/link";
import { Badge, type BadgeLabel } from "./badge";
import { cn } from "./cn";
import { Plate, type PlatePhoto, type PlateTone } from "./plate";
import { Price } from "./price";

export type ProductCardProps = {
  href: string;
  name: string;
  amountMinor: number;
  currency?: string;
  tone: PlateTone;
  /** Stock photo, cropped to a circle on the plate. Alt describes the food. */
  photo: PlatePhoto;
  badge?: BadgeLabel;
  className?: string;
};

/**
 * Product listing item: photo on a colored plate, name and price beside it.
 * No card container — the plate is the container. One link wraps the whole item.
 */
export function ProductCard({ href, name, amountMinor, currency, tone, photo, badge, className }: ProductCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-6 rounded-panel p-2",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
        className,
      )}
    >
      <Plate
        tone={tone}
        size="md"
        photo={photo}
        className="transition-transform duration-250 ease-pour group-hover:-rotate-3"
      />
      <div className="flex min-w-0 flex-col items-start gap-2">
        {badge && <Badge label={badge} />}
        <h3 className="text-title font-semibold text-ink text-balance">{name}</h3>
        <Price amountMinor={amountMinor} currency={currency} className="text-lede" />
      </div>
    </Link>
  );
}

import { Badge, type BadgeLabel } from "./badge";
import { cn } from "./cn";
import { Plate, type PlateTone } from "./plate";
import { Price } from "./price";

export type MenuSectionItem = {
  slug: string;
  name: string;
  description: string;
  priceMinor: number;
  badge?: BadgeLabel;
  image: string;
  imageAlt: string;
};

export type MenuSectionProps = {
  /** Used as the section id, so the category bar can link to `#slug`. */
  slug: string;
  title: string;
  tone: PlateTone;
  items: MenuSectionItem[];
  className?: string;
};

/**
 * One category of the menu board: heading, then items as photo-on-plate rows.
 * Two columns from `lg`. Items aren't links (there are no item pages yet).
 */
export function MenuSection({ slug, title, tone, items, className }: MenuSectionProps) {
  const headingId = `${slug}-heading`;
  return (
    <section id={slug} aria-labelledby={headingId} className={cn("scroll-mt-28", className)}>
      <h2 id={headingId} className="text-heading font-bold text-ink">
        {title}
      </h2>
      <ul className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {items.map((item) => (
          <li key={item.slug} id={item.slug} className="flex scroll-mt-28 items-center gap-5 rounded-panel target:bg-surface-hero target:ring-8 target:ring-surface-hero sm:gap-6">
            <Plate tone={tone} size="md" photo={{ src: item.image, alt: item.imageAlt }} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-title font-semibold text-ink">{item.name}</h3>
                <Price amountMinor={item.priceMinor} className="text-lede" />
              </div>
              {item.badge && <Badge label={item.badge} className="mt-2" />}
              <p className="mt-2 text-small text-ink-muted text-pretty">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

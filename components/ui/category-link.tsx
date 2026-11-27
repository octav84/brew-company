import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "./cn";
import { Plate, type PlateTone } from "./plate";

export type CategoryLinkProps = {
  href: string;
  label: string;
  tone: PlateTone;
  /** Illustration; decorative because the label names the category. */
  image: string | StaticImageData;
  /** Marks the category the visitor is currently browsing. */
  current?: boolean;
  className?: string;
};

/**
 * Small plate + caption used in the hero rail and category menus.
 * The whole tile is one link; the caption is the accessible name.
 */
export function CategoryLink({ href, label, tone, image, current = false, className }: CategoryLinkProps) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "group inline-flex flex-col items-center gap-2 rounded-panel p-1",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
        className,
      )}
    >
      <Plate
        tone={tone}
        size="sm"
        className="transition-transform duration-250 ease-pour group-hover:-translate-y-1 group-aria-[current=page]:ring-2 group-aria-[current=page]:ring-ink group-aria-[current=page]:ring-offset-4 group-aria-[current=page]:ring-offset-surface-hero rounded-full"
      >
        <Image src={image} alt="" width={64} height={64} className="size-3/5 object-contain" />
      </Plate>
      <span className="text-caption font-semibold text-ink uppercase">{label}</span>
    </Link>
  );
}

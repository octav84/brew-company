import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "./cn";

export type PlateTone = "honey" | "mustard" | "sage" | "coral" | "berry" | "roast";
export type PlateSize = "sm" | "md" | "lg";

const toneClass: Record<PlateTone, string> = {
  honey: "bg-plate-honey",
  mustard: "bg-plate-mustard",
  sage: "bg-plate-sage",
  coral: "bg-plate-coral",
  berry: "bg-plate-berry",
  roast: "bg-plate-roast",
};

const sizeClass: Record<PlateSize, string> = {
  sm: "size-20 sm:size-24", // category links
  md: "size-36 sm:size-42", // product cards, menu items
  lg: "size-72 sm:size-96 lg:size-104", // hero
};

/** Rendered widths, for next/image `sizes`. */
const photoSizes: Record<PlateSize, string> = {
  sm: "96px",
  md: "168px",
  lg: "(min-width: 1024px) 416px, (min-width: 640px) 384px, 288px",
};

export type PlatePhoto = { src: string | StaticImageData; alt: string };

export type PlateProps = {
  tone: PlateTone;
  size?: PlateSize;
  /** Thin concentric rings drawn inside the disc (hero only). */
  rings?: boolean;
  /** Plays the one-time plate-in reveal. Use on the hero plate only. */
  animate?: boolean;
  /**
   * A rectangular photo, cropped to a circle at 88% of the disc so a ring of the
   * plate tone shows around it. Use for stock photography; use `children` for
   * transparent cut-out art that should spill over the rim.
   */
  photo?: PlatePhoto;
  /** Cut-out product art, centred and allowed to overflow the rim. */
  children?: ReactNode;
  className?: string;
};

/**
 * The colored disc that sits behind every piece of product art.
 * The disc itself is decorative and hidden from assistive tech;
 * the photo or art inside supplies its own alt text.
 */
export function Plate({ tone, size = "md", rings = false, animate = false, photo, children, className }: PlateProps) {
  return (
    <div className={cn("relative isolate grid shrink-0 place-items-center", sizeClass[size], className)}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 rounded-full",
          toneClass[tone],
          animate && "motion-safe:animate-plate-in",
        )}
      >
        {rings && (
          <svg viewBox="0 0 100 100" className="size-full text-espresso/40" fill="none">
            <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="0.3" />
          </svg>
        )}
      </span>
      {photo && (
        <span className="relative size-[88%] overflow-hidden rounded-full">
          <Image src={photo.src} alt={photo.alt} fill sizes={photoSizes[size]} className="object-cover" />
        </span>
      )}
      {children}
    </div>
  );
}

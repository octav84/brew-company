import { formatDate } from "@/lib/hours";
import { cn } from "./cn";
import { Plate, type PlatePhoto, type PlateTone } from "./plate";

export type EventCardProps = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  start: string;
  end: string;
  description: string;
  photo: PlatePhoto;
  tone?: PlateTone;
  className?: string;
};

/**
 * One upcoming event: photo on a small plate, a date block, then title, time and description.
 * Like ProductCard it has no box; it's an <article> in a list.
 */
export function EventCard({ title, date, start, end, description, photo, tone = "honey", className }: EventCardProps) {
  return (
    <article className={cn("flex gap-5 sm:gap-6", className)}>
      <Plate tone={tone} size="sm" photo={photo} />
      <div className="min-w-0">
        <p className="text-small font-semibold text-price">
          <time dateTime={`${date}T${start}`}>{formatDate(date)}</time>, {start} to {end}
        </p>
        <h3 className="mt-1 text-title font-semibold text-ink">{title}</h3>
        <p className="mt-2 max-w-prose text-body text-ink-muted text-pretty">{description}</p>
      </div>
    </article>
  );
}

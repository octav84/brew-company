import { cn } from "./cn";

/**
 * Hand-drawn heart-on-a-string line from the reference. Decorative.
 * At most one per screen, placed in negative space near the hero CTA.
 */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      className={cn("h-16 w-56 text-ink-muted", className)}
    >
      <path d="M2 56c18 2 30-4 44-8 6-2 8 6 2 6-5 0-2-8 8-8 22 0 44 0 60-10 8-5 9-18 1-22-7-3-12 4-12 9 0-6-6-12-13-8-8 4-6 16 4 22 16 10 38 15 58 13 10-1 12-7 7-8-5 0-6 8 4 9 16 2 32 0 52 4" />
    </svg>
  );
}

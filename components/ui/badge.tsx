import { cn } from "./cn";

export type BadgeLabel = "Popular" | "House favourite";

const styles: Record<BadgeLabel, string> = {
  Popular: "bg-action text-on-action",
  "House favourite": "border border-ink text-ink",
};

/** Small pill marking a menu item. Sentence case, never uppercase. */
export function Badge({ label, className }: { label: BadgeLabel; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full px-2.5 text-caption font-semibold tracking-normal whitespace-nowrap",
        styles[label],
        className,
      )}
    >
      {label}
    </span>
  );
}

export function isBadgeLabel(value: string | undefined): value is BadgeLabel {
  return value === "Popular" || value === "House favourite";
}

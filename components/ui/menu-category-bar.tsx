"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "./cn";

export type MenuCategoryBarProps = {
  categories: { slug: string; name: string }[];
};

/**
 * Sticky row of category pills for the menu page. Highlights the category
 * currently in view (scroll-spy) and keeps that pill visible on narrow screens.
 */
export function MenuCategoryBar({ categories }: MenuCategoryBarProps) {
  const [active, setActive] = useState(categories[0]?.slug);
  const listRef = useRef<HTMLUListElement>(null);

  // Scroll-spy: a section is "current" while it crosses a band just below the sticky bar.
  useEffect(() => {
    const visible = new Set<string>();
    const order = categories.map((c) => c.slug);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = order.find((slug) => visible.has(slug));
        if (first) setActive(first);
      },
      { rootMargin: "-120px 0px -55% 0px" },
    );
    for (const slug of order) {
      const el = document.getElementById(slug);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [categories]);

  // Keep the active pill in view when the bar scrolls sideways (small screens).
  useEffect(() => {
    const list = listRef.current;
    const pill = list?.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!list || !pill) return;
    const left = pill.offsetLeft - list.offsetLeft;
    if (left < list.scrollLeft || left + pill.offsetWidth > list.scrollLeft + list.clientWidth) {
      list.scrollTo({ left: left - 24, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav aria-label="Menu categories" className="sticky top-0 z-10 border-b border-line bg-surface/95 backdrop-blur">
      <ul ref={listRef} className="mx-auto flex max-w-page gap-2 overflow-x-auto px-6 py-3 lg:px-12">
        {categories.map((cat) => {
          const current = cat.slug === active;
          return (
            <li key={cat.slug} className="shrink-0">
              <a
                href={`#${cat.slug}`}
                data-slug={cat.slug}
                aria-current={current ? "true" : undefined}
                onClick={() => setActive(cat.slug)}
                className={cn(
                  "inline-flex h-11 items-center rounded-full border px-5 text-small font-semibold transition-colors duration-150 ease-press",
                  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
                  current ? "border-action bg-action text-on-action" : "border-line text-ink hover:border-ink",
                )}
              >
                {cat.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

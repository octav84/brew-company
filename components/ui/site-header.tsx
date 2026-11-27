"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "./cn";
import { ReserveButton } from "./reserve";

export type NavItem = { href: string; label: string };

export const defaultNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About us" },
];

/** Takeaway-cup mark + wordmark. The period is part of the wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 rounded-field text-ink",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 24 28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" className="h-7 w-6">
        <path d="M3 6h18M5 6l2 19h10l2-19M7 6V3h10v3" />
      </svg>
      <span className="text-heading font-bold whitespace-nowrap">Brew &amp; Co.</span>
    </Link>
  );
}

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Top bar: logo left, nav centred, "Reserve table" right, hairline underneath.
 * Below `md` the nav folds into a disclosure menu; the reserve button stays visible.
 */
export function SiteHeader({ nav = defaultNav }: { nav?: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = nav.map((item) => {
    const current = isCurrent(pathname, item.href);
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={current ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={cn(
            "relative inline-flex h-11 items-center rounded-field px-1 text-body font-semibold text-ink",
            "after:absolute after:inset-x-1 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-accent after:transition-transform after:duration-250 after:ease-pour",
            "hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
            "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus",
          )}
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return (
    <header className="bg-surface-hero">
      <div className="mx-auto max-w-page px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between gap-6 border-b border-line lg:h-24">
          <Logo />

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-10">{links}</ul>
          </nav>

          <div className="flex items-center gap-2">
            <ReserveButton variant="secondary" className="hidden xs:inline-flex" />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus md:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="size-6">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>

        <div id="site-menu" hidden={!open} className="border-b border-line py-4 md:hidden">
          <nav aria-label="Main">
            <ul className="flex flex-col">{links}</ul>
          </nav>
          <ReserveButton variant="secondary" className="mt-4 w-full xs:hidden" />
        </div>
      </div>
    </header>
  );
}

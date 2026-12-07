"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/recipes", label: "All recipes" },
  { href: "/#boards", label: "Boards" },
  { href: "/about", label: "About" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    // Focus the first menu link on open so keyboard users land inside the
    // menu; Escape closes and returns focus to the toggle (was already).
    firstLinkRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Close the menu on route change (e.g. back/forward), so it never stays
  // open over a new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  function isCurrent(href: string) {
    if (href === "/#boards") return false;
    if (href === "/recipes") return pathname === "/recipes" || pathname.startsWith("/recipes/") || pathname.startsWith("/boards/");
    return pathname === href;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6">
        <Link href="/" className="brand-link flex min-h-11 min-w-0 items-center gap-2 sm:gap-3" aria-label="The Weeknight Table — home">
          <Image
            src="/profile-picture.jpg"
            alt=""
            width={40}
            height={40}
            loading="eager"
            decoding="async"
            className="size-9 shrink-0 rounded-full border border-line object-cover sm:size-10"
          />
          {/* 390px fit, verified by width math: avatar 36 + gap 8 +
              wordmark ≈ 175px at text-base + burger 44 + gaps ≈ 271px of
              the 358px available, so the wordmark holds one line and
              truncate is only a safety net, never the plan. leading-tight
              keeps Fraunces descenders clear of the underline draw
              (globals.css .brand-wordmark); pb-0.5 gives the line room. */}
          <span className="brand-wordmark truncate pb-0.5 font-display text-base font-semibold leading-tight sm:text-xl">
            The Weeknight Table
          </span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 sm:gap-2">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-ink transition-colors hover:bg-surface hover:text-forest aria-[current=page]:bg-surface aria-[current=page]:font-semibold aria-[current=page]:text-forest sm:px-4"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          {/* Hidden below sm: it duplicates the "All recipes" nav link, and
              at 390px there is no room for wordmark + CTA + burger. The
              same action appears inside the mobile menu instead. */}
          <Link
            href="/recipes"
            className="hidden min-h-11 items-center rounded-full bg-forest px-4 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96] sm:inline-flex sm:px-5"
          >
            Cook tonight
          </Link>
          <button
            type="button"
            ref={buttonRef}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-[color,background-color,transform] duration-150 ease-out hover:text-forest active:scale-[0.96] md:hidden"
          >
            {/* Both icons stay in the DOM and cross-fade (globals.css
                .menu-icon): scale 0.25 → 1, opacity, blur — never a swap. */}
            <span className="relative block size-5" aria-hidden="true">
              <svg
                className={`menu-icon absolute inset-0 size-5 ${open ? "is-hidden" : ""}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg
                className={`menu-icon absolute inset-0 size-5 ${open ? "" : "is-hidden"}`}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </span>
          </button>
        </div>
      </div>
      {open ? (
        /* Full-height panel, not a small dropdown (landing-page-design B7 /
           taste-skill 390px rule): links arrive staggered, the primary
           action is a full-width button below a divider, and the panel
           scrolls if a small screen cannot fit it. Rows are full-bleed
           (panel px-0, links px-4) so link text sits on the same 16px edge
           as the header wordmark; the current link gets a background as
           well as a colour change, so state is never colour-only. The
           bottom padding respects the iPhone home-indicator safe area. */
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto overscroll-contain border-t border-line bg-cream pb-[max(2rem,env(safe-area-inset-bottom))] pt-6 md:hidden"
        >
          <ul className="space-y-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="menu-link-enter">
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="flex min-h-12 items-center rounded-none px-4 font-display text-2xl font-semibold text-ink transition-colors hover:bg-surface hover:text-forest aria-[current=page]:bg-surface aria-[current=page]:text-forest"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="menu-link-enter mt-5 border-t border-line px-4 pt-5">
              <Link
                href="/recipes"
                onClick={() => setOpen(false)}
                className="flex min-h-12 w-full items-center justify-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96]"
              >
                Cook tonight — browse all 28 recipes
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

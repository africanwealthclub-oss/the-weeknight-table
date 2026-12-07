import type { Metadata } from "next";
import Link from "next/link";

// The 404 inherited the layout's default (home) title and description,
// so a missing page showed up in tabs/history as the home page.
export const metadata: Metadata = {
  title: "Page Not Found — The Weeknight Table",
  description:
    "This dish is not on the menu — the page you are looking for is not here. Head back to the table for tonight's dinner.",
  // No robots field: Next.js already emits noindex on the 404 route;
  // adding one here produced a duplicate robots meta tag.
};

export default function NotFound() {
  // min-h + flex centering: with the footer now pinned to the viewport
  // bottom (layout.tsx), a short 404 page centres its content instead of
  // hugging the header. The 404 numeral is text-6xl terra (3.6:1) —
  // large-text pass, and aria-hidden so it is not read aloud.
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-display text-6xl font-semibold text-terra" aria-hidden="true">404</p>
      <h1 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
        This dish is not on the menu
      </h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-7 text-muted">
        The page you are looking for is not here — it may have moved, or the
        link may be out of date. Tonight&rsquo;s dinner is still waiting.
      </p>
      <p className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96]"
        >
          Back to the table
        </Link>
        <Link
          href="/recipes"
          className="inline-flex min-h-12 items-center rounded-full border-2 border-ink/15 bg-surface px-6 text-base font-semibold text-ink transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-forest hover:text-forest active:scale-[0.96]"
        >
          Browse all recipes
        </Link>
      </p>
    </div>
  );
}

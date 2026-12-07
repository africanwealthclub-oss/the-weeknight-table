import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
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
          className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
        >
          Back to the table
        </Link>
        <Link
          href="/recipes"
          className="inline-flex min-h-12 items-center rounded-full border-2 border-ink/15 bg-surface px-6 text-base font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
        >
          Browse all recipes
        </Link>
      </p>
    </div>
  );
}

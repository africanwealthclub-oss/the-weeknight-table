import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL } from "@/data/recipes";

export const metadata: Metadata = {
  title: "About — The Weeknight Table",
  description:
    "The Weeknight Table is a recipe blog for busy home cooks: every recipe is 30 minutes or less, timed from a cold pan to the plate, and written for real weeknights.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link href="/" className="hover:text-forest hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">About</li>
        </ol>
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Dinner should not need a second shift
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">
            The Weeknight Table started with a simple frustration: most
            &ldquo;quick&rdquo; recipes are not quick. They say 20 minutes and
            mean 20 minutes of cooking plus 25 minutes of prep, shopping, and
            washing up you were supposed to have done already.
          </p>
          <p className="mt-4 text-lg leading-8 text-muted">
            So here is the rule this table runs on: every recipe is timed from
            the moment you start — cold pan, unwashed vegetables, no
            head start — to the moment you sit down to eat. If it takes
            longer than 30 minutes, it does not make the table.
          </p>
          <h2 className="mt-10 font-display text-2xl font-semibold">What you will find here</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-muted marker:text-terra-dark">
            <li>
              <strong className="font-semibold text-ink">Twenty-eight recipes so far</strong> — fourteen
              a week, two a day, Monday to Sunday — planned so you never have
              to decide what is for dinner at 5:45pm.
            </li>
            <li>
              <strong className="font-semibold text-ink">Honest times.</strong> Prep, cook, and
              total, printed on every recipe, and a rest note when a dish
              needs one.
            </li>
            <li>
              <strong className="font-semibold text-ink">One pan where possible.</strong> One-pot
              pastas, skillet dinners, sheet pan meals, and air fryer
              favourites — because the washing up is part of the cooking time.
            </li>
            <li>
              <strong className="font-semibold text-ink">The tools that earn their keep.</strong>{" "}
              When a recipe depends on a pan or a gadget, we say so, and we
              link to the one we actually use.
            </li>
          </ul>
          <h2 className="mt-10 font-display text-2xl font-semibold">Who cooks here</h2>
          <p className="mt-4 text-lg leading-8 text-muted">
            A home cook with a full-time job, a small kitchen, and a firm
            belief that a Tuesday deserves better than toast. No culinary
            school, no test kitchen — just a lot of weeknights, a notebook,
            and a timer that does not lie.
          </p>
          <p className="mt-6">
            <Link
              href="/recipes"
              className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
            >
              Browse all 28 recipes
            </Link>
          </p>
        </div>
        <aside className="lg:pt-2">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface">
            <Image
              src="/banner.jpg"
              alt="The Weeknight Table banner — a warm weeknight dinner spread"
              width={1200}
              height={675}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-auto w-full object-cover"
            />
            <div className="p-6">
              <p className="font-display text-xl font-semibold">The promise, in one line</p>
              <p className="mt-2 text-base leading-7 text-muted">
                &ldquo;Quick, dreamy recipes for busy home cooks — dinner in 30
                minutes or less.&rdquo;
              </p>
              <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Recipes so far</dt>
                  <dd className="font-semibold tabular-nums">28</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Boards</dt>
                  <dd className="font-semibold tabular-nums">8</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Longest recipe</dt>
                  <dd className="font-semibold tabular-nums">30 minutes</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">New recipes</dt>
                  <dd className="font-semibold">Every Monday</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

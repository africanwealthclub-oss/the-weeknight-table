import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BOARDS, RECIPES, SITE_URL, recipesForBoard } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";
import TaglineReveal from "@/components/TaglineReveal";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "The Weeknight Table — Quick Recipes for Busy Home Cooks",
  // Trimmed to ~158 chars (was 176, over the ~155–160 display limit).
  description:
    "Quick, dreamy recipes for busy home cooks — dinner in 30 minutes or less. 28 recipes across two weeks of 15-minute, one-pot and air fryer favourites.",
  alternates: { canonical: `${SITE_URL}/` },
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/* Section eyebrow: a short gold rule + a sentence-case label in
   terra-dark. One quiet device, used the same way on every cream
   section, so the eye learns it means "a new part of the week" — and
   deliberately not a tracked-out ALL-CAPS label above every heading
   (the template tell senior-uiux-designer §3 / frontend-design warn
   about). On the forest boards band the same component renders in gold. */
function SectionEyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-semibold ${onDark ? "text-gold" : "text-terra-dark"}`}>
      <span className="h-px w-8 bg-gold" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function HomePage() {
  const featured = RECIPES[0];
  // The grid shows all 28 recipes, including the featured one — the old
  // slice(1) showed 13 under a heading and link that both promise 14.
  // Duplicating the featured recipe here is the normal blog pattern
  // (hero pick + full grid) and matches DESIGN_PLAN.md.

  return (
    <>
      {/* Hero — issue framing first, then the promise. The left column
          carries the words, the right column the arch-framed banner with
          tonight's pick underneath it; the two columns are deliberately
          uneven in weight (wide text, tighter visual) rather than a
          mirrored 50/50 split. */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="hero-enter-item flex items-center gap-3 text-sm font-semibold text-terra-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              Weeks 1–2 · Monday to Sunday · 28 recipes
            </p>
            <h1 className="hero-enter-item mt-5 font-display text-5xl font-semibold leading-none sm:text-6xl">
              Dinner, decided. On the table in 30 minutes.
            </h1>
            <p className="hero-enter-item mt-5 max-w-xl text-lg leading-7 text-muted">
              Quick, dreamy recipes for busy home cooks. No 45-minute
              &ldquo;quick&rdquo; dinners, no washing-up mountain — just food
              that tastes like you had all evening, made in the time you
              actually have.
            </p>
            <div className="hero-enter-item mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/recipes"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 text-base font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96] sm:w-auto"
              >
                Browse all 28 recipes
                <ArrowIcon />
              </Link>
              <Link
                href="#boards"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 border-ink/15 bg-surface px-6 text-base font-semibold text-ink transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-forest hover:text-forest active:scale-[0.96] sm:w-auto"
              >
                Pick a board
              </Link>
            </div>
            <p className="hero-enter-item mt-6 text-sm leading-6 text-muted">
              <strong className="font-semibold text-ink">28 recipes across two weeks</strong> — 5
              fifteen-minute dinners, 4 one-pot meals, 4 air fryer favourites,
              3 five-ingredient dinners, 3 meal prep lunches, 3 desserts,
              3 sheet pan dinners, 3 high-protein dinners.
            </p>
          </div>
          <div className="hero-enter-item hero-arch relative overflow-hidden border border-line bg-surface shadow-sm">
            <Image
              src="/banner.jpg"
              alt="The Weeknight Table — a warm weeknight dinner spread, ready in 30 minutes or less"
              width={1200}
              height={675}
              priority
              decoding="async"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full object-cover"
            />
            <div className="flex items-center gap-3 border-t border-line bg-surface px-5 py-4">
              <Image
                src="/profile-picture.jpg"
                alt=""
                width={40}
                height={40}
                loading="eager"
                decoding="async"
                className="size-10 rounded-full border border-line object-cover"
              />
              <div>
                <p className="font-display text-base font-semibold leading-tight">
                  Tonight&rsquo;s pick: {featured.title}
                </p>
                <p className="text-sm text-muted">
                  Ready in {featured.totalMinutes} minutes · Serves {featured.servings}
                </p>
              </div>
              <Link
                href={`/recipes/${featured.slug}`}
                className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-terra-dark px-4 text-sm font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-terra-deep active:scale-[0.96]"
              >
                Cook it
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tagline reveal — the page's one large-type moment, kept on its
          own surface band so it reads as a pause, not another section. */}
      <section aria-label="Our promise" className="border-y border-line bg-surface py-16 sm:py-20">
        <TaglineReveal text="Real food, real evenings. If it takes longer than thirty minutes, it does not make the table." />
        <p className="mx-auto mt-6 max-w-xl text-center text-base leading-6 text-muted">
          Every recipe is cooked, timed, and written for a weeknight — after
          work, after school runs, after the day has already taken enough.
        </p>
      </section>

      {/* The recipes grid — the photo grid is the page's workhorse, so
          it gets the most air: the widest section padding on the page and
          a looser grid gap at desktop. First row of cards loads eager. */}
      <section aria-labelledby="week-recipes" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionEyebrow>Two a day, Monday to Sunday</SectionEyebrow>
            <h2 id="week-recipes" className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Two weeks at the table
            </h2>
            <p className="mt-2 max-w-xl text-base leading-6 text-muted">
              Twenty-eight recipes across two weeks, two a day, Monday to
              Sunday. Each one timed from the moment you start to the moment
              you sit down.
            </p>
          </div>
          <Link
            href="/recipes"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-ink/15 bg-surface px-5 text-sm font-semibold text-ink transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-forest hover:text-forest active:scale-[0.96]"
          >
            See all 28 recipes
            <ArrowIcon />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {RECIPES.map((recipe, i) => (
            <RecipeCard key={recipe.slug} recipe={recipe} priority={i < 3} />
          ))}
        </div>
      </section>

      {/* Boards — the one dark band on the page. The forest background
          does the separating, so the cards inside stay quiet: a hairline
          cream border, no shadow, and the gold count line as the only
          accent. */}
      <section id="boards" aria-labelledby="boards-heading" className="bg-forest py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6">
          <SectionEyebrow onDark>Eight ways in</SectionEyebrow>
          <h2 id="boards-heading" className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Browse by board
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-6 text-cream/80">
            Eight boards, each one named the way people actually search for
            dinner. Start with 15-minute dinners — the fastest way to find
            tonight&rsquo;s meal.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BOARDS.map((board) => {
              const count = recipesForBoard(board.slug).length;
              return (
                <li key={board.slug}>
                  <Link
                    href={`/boards/${board.slug}`}
                    className="group block h-full rounded-2xl border border-cream/25 bg-forest-deep/60 p-5 transition-colors hover:border-gold hover:bg-forest-deep"
                  >
                    <p className="font-display text-xl font-semibold leading-snug">{board.name}</p>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-cream/80">{board.description}</p>
                    <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-gold">
                      {count > 0 ? `${count} recipe${count === 1 ? "" : "s"}` : "Recipes coming soon"}
                      <span className="transition-transform duration-150 ease-out group-hover:translate-x-0.5" aria-hidden="true">
                        <ArrowIcon />
                      </span>
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works — this IS a sequence (pick, cook, plan), so it gets
          real numbering and hairline top rules instead of three identical
          boxed cards. No boxes, no shadows: the numbers and the white
          space do the structuring. */}
      <section aria-labelledby="how-heading" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionEyebrow>Three steps, no fuss</SectionEyebrow>
        <h2 id="how-heading" className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
          How a weeknight works here
        </h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {[
            {
              title: "Pick by time, not by mood",
              text: "Every recipe shows its real total time up front. Fifteen minutes tonight? Filter to the 15-minute board and choose in seconds.",
            },
            {
              title: "Cook from one page",
              text: "Ingredients you can tick off as you go, steps in order, and the pan or pot the recipe was written around — no scrolling through a life story first.",
            },
            {
              title: "Eat, then plan the week",
              text: "Two recipes a day, Monday to Sunday. Come back Monday for the next week's fourteen, or get them in one email with the weekly menu.",
            },
          ].map((step, i) => (
            <li key={step.title} className="border-t-2 border-line pt-6">
              {/* terra-dark (5.2:1) not terra (3.6:1): the numeral is
                  decorative and large, but the darker terracotta costs
                  nothing and passes AA even at small sizes. */}
              <p className="font-display text-5xl font-semibold leading-none text-terra-dark" aria-hidden="true">
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* About teaser — a quiet surface card between two open sections;
          the portrait and the short story do the work, so the padding
          stays generous but the copy stays short. */}
      <section aria-labelledby="about-teaser" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center sm:p-10">
          <Image
            src="/profile-picture.jpg"
            alt="The Weeknight Table logo mark"
            width={96}
            height={96}
            loading="lazy"
            decoding="async"
            className="size-24 shrink-0 rounded-full border border-line object-cover"
          />
          <div>
            <p className="flex items-center gap-3 text-sm font-semibold text-terra-dark">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              About the table
            </p>
            <h2 id="about-teaser" className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
              Cooked by someone who also has a 6pm deadline
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-6 text-muted">
              The Weeknight Table started with one rule: if a recipe cannot be
              finished between getting home and sitting down to eat, it does
              not belong here. Read the full story.
            </p>
            <Link
              href="/about"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-forest hover:underline"
            >
              About the table
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter — the closing dark band, mirroring the boards band so
          the page opens and closes on forest. A single gold rule above
          the heading is the only ornament. */}
      <section id="newsletter" aria-labelledby="newsletter-heading" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6">
        <div className="rounded-3xl bg-forest px-6 py-12 text-center text-cream sm:px-12 sm:py-16">
          <span className="mx-auto block h-px w-10 bg-gold" aria-hidden="true" />
          <h2 id="newsletter-heading" className="mx-auto mt-5 max-w-2xl font-display text-3xl font-semibold text-balance sm:text-4xl">
            The weekly menu, in your inbox
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-6 text-cream/80">
            Twenty-eight recipes so far, with fourteen new ones every week,
            plus the one pan worth buying next. Leave your email below and
            the menu will land in your inbox once the list is live.
          </p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}

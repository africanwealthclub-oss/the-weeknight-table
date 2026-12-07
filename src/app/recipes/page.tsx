import Link from "next/link";
import type { Metadata } from "next";
import { RECIPES, SITE_URL } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";

export const metadata: Metadata = {
  title: "All Recipes — 28 Quick Dinners in 30 Minutes or Less",
  description:
    "Every Weeknight Table recipe: 28 dinners in 30 minutes or less — 15-minute dinners, one-pot meals, air fryer favourites, 5-ingredient dinners, meal prep lunches and desserts.",
  alternates: { canonical: `${SITE_URL}/recipes` },
};

export default function RecipesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            {/* Was a plain <a>: a full page reload for a same-site hop. */}
            <Link href="/" className="hover:text-forest hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">All recipes</li>
        </ol>
      </nav>
      {/* Same header language as the homepage grid: gold-rule eyebrow,
          display heading, one specific line about the week. */}
      <p className="mt-8 flex items-center gap-3 text-sm font-semibold text-terra-dark">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        Weeks 1–2 · Monday to Sunday
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">All recipes</h1>
      <p className="mt-3 max-w-2xl text-lg leading-7 text-muted">
        Twenty-eight dinners across two weeks, two a day, Monday to Sunday.
        Every one is 30 minutes or less from the moment you start to the
        moment you sit down.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted">
        <strong className="font-semibold text-ink">Both weeks:</strong> 5
        fifteen-minute dinners, 4 one-pot meals, 4 air fryer favourites,
        3 five-ingredient dinners, 3 meal prep lunches, 3 desserts,
        3 sheet pan dinners, 3 high-protein dinners.
      </p>
      {/* Same grid as the homepage (gap-6, lg:gap-8) and the same
          first-row eager loading, so the two grids read as one system. */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {RECIPES.map((recipe, i) => (
          <RecipeCard key={recipe.slug} recipe={recipe} priority={i < 3} />
        ))}
      </div>
    </div>
  );
}

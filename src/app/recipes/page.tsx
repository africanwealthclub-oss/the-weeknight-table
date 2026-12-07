import Link from "next/link";
import type { Metadata } from "next";
import { RECIPES, SITE_URL } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";

export const metadata: Metadata = {
  title: "All Recipes — 14 Quick Dinners in 30 Minutes or Less",
  description:
    "Every Weeknight Table recipe: 14 dinners in 30 minutes or less — 15-minute dinners, one-pot meals, air fryer favourites, 5-ingredient dinners, meal prep lunches and desserts.",
  alternates: { canonical: `${SITE_URL}/recipes` },
};

export default function RecipesIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
      <h1 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">All recipes</h1>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">
        Fourteen dinners, Monday to Sunday, two a day. Every one is 30
        minutes or less from the moment you start to the moment you sit down.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {RECIPES.map((recipe) => (
          <RecipeCard key={recipe.slug} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

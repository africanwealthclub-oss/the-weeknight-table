import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RECIPES, SITE_URL, getBoard, getRecipe, isoDuration, recipesForBoard } from "@/data/recipes";
import IngredientChecklist from "@/components/IngredientChecklist";
import AffiliateSlot from "@/components/AffiliateSlot";
import RecipeCard from "@/components/RecipeCard";

export function generateStaticParams() {
  return RECIPES.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) return {};
  return {
    title: `${recipe.title} — Ready in ${recipe.totalMinutes} Minutes`,
    description: recipe.metaDescription,
    alternates: { canonical: `${SITE_URL}/recipes/${recipe.slug}` },
    openGraph: {
      title: `${recipe.title} | The Weeknight Table`,
      description: recipe.metaDescription,
      type: "article",
      images: [{ url: "/banner.jpg", width: 1200, height: 675, alt: recipe.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${recipe.title} | The Weeknight Table`,
      description: recipe.metaDescription,
      images: ["/banner.jpg"],
    },
  };
}

/* Per-recipe cuisine for the Recipe JSON-LD. recipes.ts has no cuisine
   field (another worker owns it), so the character is read from each
   recipe's own title/description: the chickpea bowls are Mediterranean,
   the stir-fry is Chinese-inspired, the taco casserole is Mexican, the
   pastas and scampi are Italian / Italian-American, and so on. The old
   hardcoded "American" was wrong for most of the list. */
const RECIPE_CUISINE: Record<string, string> = {
  "15-minute-garlic-butter-chicken": "American",
  "5-ingredient-creamy-tomato-pasta": "Italian",
  "air-fryer-honey-garlic-salmon": "American",
  "one-pot-lemon-herb-chicken-rice": "Mediterranean",
  "15-minute-beef-broccoli-stir-fry": "Chinese",
  "mediterranean-chickpea-meal-prep-bowls": "Mediterranean",
  "one-pot-creamy-garlic-parmesan-orzo": "Italian",
  "air-fryer-crispy-parmesan-chicken-tenders": "American",
  "5-ingredient-sausage-peppers-skillet": "Italian-American",
  "30-minute-skillet-chocolate-chip-cookie": "American",
  "one-pot-beef-taco-casserole": "Mexican",
  "honey-lime-chicken-meal-prep-rice-bowls": "Mexican",
  "15-minute-shrimp-scampi-pasta": "Italian-American",
  "30-minute-mixed-berry-crumble": "British",
};

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();
  const board = getBoard(recipe.board);
  const related = recipesForBoard(recipe.board).filter((r) => r.slug !== recipe.slug);

  const recipeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description,
    // NOTE: no per-recipe food photos exist in public/ — only the generic
    // banner — so the JSON-LD image stays the banner for all 14 recipes.
    // Do not invent per-recipe image URLs until real photos are shot.
    image: `${SITE_URL}/banner.jpg`,
    author: { "@type": "Organization", name: "The Weeknight Table", url: SITE_URL },
    datePublished: "2026-12-07",
    prepTime: isoDuration(recipe.prepMinutes),
    cookTime: isoDuration(recipe.cookMinutes),
    totalTime: isoDuration(recipe.totalMinutes),
    recipeYield: `${recipe.servingsCount} servings`,
    recipeCategory: board?.name ?? "Dinner",
    recipeCuisine: RECIPE_CUISINE[recipe.slug] ?? "American",
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // 4 items, matching the visible breadcrumb exactly (Home → All
    // recipes → board → recipe). The old JSON-LD skipped the board.
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "All recipes", item: `${SITE_URL}/recipes` },
      ...(board
        ? [{ "@type": "ListItem", position: 3, name: board.name, item: `${SITE_URL}/boards/${board.slug}` }]
        : []),
      { "@type": "ListItem", position: board ? 4 : 3, name: recipe.title, item: `${SITE_URL}/recipes/${recipe.slug}` },
    ],
  };

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link href="/" className="hover:text-forest hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/recipes" className="hover:text-forest hover:underline">All recipes</Link>
          </li>
          <li aria-hidden="true">/</li>
          {board ? (
            <>
              <li>
                <Link href={`/boards/${board.slug}`} className="hover:text-forest hover:underline">
                  {board.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
            </>
          ) : null}
          <li aria-current="page" className="font-medium text-ink">{recipe.title}</li>
        </ol>
      </nav>

      <header className="mt-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-terra-dark">
          {board?.name} · {recipe.day}
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-tight sm:text-5xl">
          {recipe.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted">{recipe.description}</p>
        <dl aria-label="Recipe times and servings" className="mt-6 flex flex-wrap gap-3">
          {[
            { term: "Prep", value: `${recipe.prepMinutes} min` },
            { term: "Cook", value: `${recipe.cookMinutes} min` },
            { term: "Total", value: `${recipe.totalMinutes} min${recipe.restNote ? ` ${recipe.restNote}` : ""}` },
            { term: "Serves", value: recipe.servings },
          ].map((item) => (
            <div
              key={item.term}
              className="flex min-h-11 items-baseline gap-2 rounded-full border border-line bg-surface px-4 py-2"
            >
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{item.term}</dt>
              <dd className="text-sm font-semibold tabular-nums">{item.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Ingredients</h2>
          <div className="mt-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <IngredientChecklist ingredients={recipe.ingredients} />
          </div>
          <div className="mt-6">
            <AffiliateSlot product={recipe.affiliateProduct} />
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Method</h2>
          <ol className="mt-4 space-y-4">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-white"
                >
                  {i + 1}
                </span>
                <p className="pt-1 text-base leading-7">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 rounded-2xl bg-forest/10 p-5 text-sm leading-6 text-ink">
            <strong className="font-semibold">Cook&rsquo;s note:</strong> times are
            timed from a cold pan to the plate. If your hob runs hot, pull the
            pan a minute early — everything here is better slightly under than
            over.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-12">
          <h2 id="related-heading" className="font-display text-3xl font-semibold">
            More from {board?.name}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </div>
        </section>
      ) : null}

      <p className="mt-12 text-center">
        <Link href="/recipes" className="inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96]">
          Back to all recipes
        </Link>
      </p>
    </article>
  );
}

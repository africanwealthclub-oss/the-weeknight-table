import Image from "next/image";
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
      images: [{ url: recipe.image, width: 1200, height: 900, alt: recipe.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${recipe.title} | The Weeknight Table`,
      description: recipe.metaDescription,
      images: [recipe.image],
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
  "sheet-pan-lemon-herb-chicken-asparagus": "Mediterranean",
  "15-minute-garlic-butter-shrimp-spinach": "American",
  "air-fryer-lemon-pepper-chicken-wings": "American",
  "high-protein-beef-quinoa-power-bowls": "American",
  "sheet-pan-honey-mustard-salmon-green-beans": "American",
  "5-ingredient-pesto-chicken-pasta": "Italian",
  "one-pot-chicken-fajita-pasta": "Mexican",
  "high-protein-mediterranean-tuna-white-bean-skillet": "Mediterranean",
  "sheet-pan-sausage-peppers-potatoes": "American",
  "15-minute-strawberry-shortcake-cups": "American",
  "buffalo-chicken-meal-prep-bowls": "American",
  "high-protein-turkey-sweet-potato-skillet": "Mexican",
  "air-fryer-garlic-butter-steak-bites": "American",
  "15-minute-veggie-lo-mein": "Chinese",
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
    // Real per-recipe Pexels photo (recipes.ts `image`, 1200x900), not
    // the generic banner — the JSON-LD image matches the visible hero.
    image: `${SITE_URL}${recipe.image}`,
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
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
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

      {/* Photo-led hero: the dish leads. On mobile the photo sits above
          the title (visual order); in the DOM the title still comes
          first so the h1 stays early for readers and search. The board
          and day move out of the old eyebrow above the h1 and into a
          byline under the description, where they read as metadata. */}
      <div className="mt-8 grid items-start gap-8 lg:mt-10 lg:grid-cols-2 lg:gap-12">
        <header className="order-last lg:order-first">
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {recipe.title}
          </h1>
          <p className="mt-4 max-w-[65ch] text-lg leading-8 text-muted">{recipe.description}</p>
          {board ? (
            <p className="mt-4 text-sm leading-6 text-muted">
              From{" "}
              <Link href={`/boards/${board.slug}`} className="font-semibold text-forest hover:underline">
                {board.name}
              </Link>
              {" · "}
              {recipe.day}
            </p>
          ) : null}
          {/* Facts strip: hairline-ruled, not pills — the total is the
              promise, so it reads larger and in forest. Tabular numerals
              keep the strip steady. */}
          <dl
            aria-label="Recipe times and servings"
            className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-4"
          >
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Prep</dt>
              <dd className="mt-1.5 text-xl font-semibold tabular-nums">{recipe.prepMinutes} min</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Cook</dt>
              <dd className="mt-1.5 text-xl font-semibold tabular-nums">{recipe.cookMinutes} min</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Total</dt>
              <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-forest">
                {recipe.totalMinutes} min
              </dd>
              {recipe.restNote ? (
                <dd className="mt-0.5 text-xs leading-5 text-muted">{recipe.restNote}</dd>
              ) : null}
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Serves</dt>
              <dd className="mt-1.5 text-xl font-semibold tabular-nums">{recipe.servings}</dd>
            </div>
          </dl>
        </header>

        {/* No caption under the photo (taste-skill): the picture is the
            dish, the title beside it already names it. The arched frame
            echoes the home hero's dinner-plate frame. */}
        <figure className="hero-arch order-first overflow-hidden border border-line bg-surface shadow-sm lg:order-last">
          <Image
            src={recipe.image}
            alt={recipe.title}
            width={1200}
            height={900}
            priority
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="aspect-[4/3] w-full object-cover"
          />
        </figure>
      </div>

      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        {/* Ingredients stay in view while the cook scrolls the method:
            sticky on desktop (top-24 clears the 64px sticky header),
            normal flow on mobile where the column stacks first. */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-display text-2xl font-semibold">Ingredients</h2>
          <div className="mt-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <IngredientChecklist ingredients={recipe.ingredients} />
          </div>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold">Method</h2>
          {/* Ruled steps, not identical cards: the numbers are a real
              sequence, so large serif numerals carry it — one quiet
              hairline between steps instead of a box per step. */}
          <ol className="mt-2 border-t border-line">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-5 border-b border-line py-6">
                <span
                  aria-hidden="true"
                  className="w-7 shrink-0 pt-0.5 font-display text-2xl font-semibold leading-none text-terra-dark tabular-nums"
                >
                  {i + 1}
                </span>
                <p className="text-base leading-7">{step}</p>
              </li>
            ))}
          </ol>
          {/* The affiliate slot sits at the natural stopping point: the
              cook has just read how to make it, so "the pan we cook this
              with" is the next question — not buried under the shopping
              list. Copy unchanged; it is still an honest placeholder. */}
          <div className="mt-8">
            <AffiliateSlot product={recipe.affiliateProduct} />
          </div>
          <p className="mt-6 rounded-2xl border border-line bg-forest/10 p-5 text-sm leading-6 text-ink">
            <strong className="font-semibold">Cook&rsquo;s note:</strong> times are
            timed from a cold pan to the plate. If your hob runs hot, pull the
            pan a minute early — everything here is better slightly under than
            over.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="related-heading" className="font-display text-3xl font-semibold">
              More from {board?.name}
            </h2>
            {board ? (
              <Link
                href={`/boards/${board.slug}`}
                className="text-sm font-semibold text-forest hover:underline"
              >
                See all {board.name} recipes
              </Link>
            ) : null}
          </div>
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

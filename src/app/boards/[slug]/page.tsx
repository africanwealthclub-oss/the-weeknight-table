import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOARDS, SITE_URL, getBoard, recipesForBoard } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";

export function generateStaticParams() {
  return BOARDS.map((board) => ({ slug: board.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const board = getBoard(slug);
  if (!board) return {};
  return {
    title: `${board.name} — Quick Recipes in 30 Minutes or Less`,
    description: board.description,
    alternates: { canonical: `${SITE_URL}/boards/${board.slug}` },
    openGraph: {
      title: `${board.name} | The Weeknight Table`,
      description: board.description,
      type: "website",
      url: `${SITE_URL}/boards/${board.slug}`,
      images: [{ url: "/banner.jpg", width: 1200, height: 675, alt: `${board.name} — The Weeknight Table` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${board.name} | The Weeknight Table`,
      description: board.description,
      images: ["/banner.jpg"],
    },
  };
}

export default async function BoardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const board = getBoard(slug);
  if (!board) notFound();
  const recipes = recipesForBoard(board.slug);

  // Boards worth pointing an empty board's visitors at: every board
  // that actually has recipes, minus this one and minus 15-minute
  // dinners, which already gets the dedicated button below.
  const otherPopulatedBoards = BOARDS.filter(
    (b) => b.slug !== board.slug && b.slug !== "15-minute-dinners" && recipesForBoard(b.slug).length > 0,
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "All recipes", item: `${SITE_URL}/recipes` },
      { "@type": "ListItem", position: 3, name: board.name, item: `${SITE_URL}/boards/${board.slug}` },
    ],
  };

  // ItemList of the board's recipes, matching the visible grid exactly.
  // Omitted when the board has no recipes yet (no honest items to list).
  const itemListJsonLd =
    recipes.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: board.name,
          itemListElement: recipes.map((recipe, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: recipe.title,
            url: `${SITE_URL}/recipes/${recipe.slug}`,
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      {itemListJsonLd ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      ) : null}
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
          <li aria-current="page" className="font-medium text-ink">{board.name}</li>
        </ol>
      </nav>

      {/* Board header: the name carries the page, a short gold rule
          (the pin signature) sets it off from the description, and the
          count + keywords sit in their own ruled meta block instead of
          trailing as loose lines. */}
      <header className="mt-8 max-w-3xl">
        <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{board.name}</h1>
        <div aria-hidden="true" className="mt-5 h-1 w-16 bg-gold" />
        <p className="mt-5 text-lg leading-8 text-muted">{board.description}</p>
        <div className="mt-6 border-t border-line pt-5">
          {recipes.length > 0 ? (
            <p className="text-sm font-semibold text-terra-dark">
              {recipes.length} recipe{recipes.length === 1 ? "" : "s"} this week
            </p>
          ) : null}
          <p className="mt-2 text-sm leading-6 text-muted">
            People also search for: {board.keywords.join(", ")}.
          </p>
        </div>
      </header>

      {recipes.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-line bg-surface px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="font-display text-2xl font-semibold sm:text-3xl">No recipes on this board yet</p>
          <p className="mx-auto mt-3 max-w-md text-base leading-7 text-muted">
            {board.name} is one of our next boards to fill. New recipes land
            every Monday — until then, the 15-minute board has tonight covered.
          </p>
          <Link
            href="/boards/15-minute-dinners"
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-[color,background-color,transform] duration-150 ease-out hover:bg-forest-deep active:scale-[0.96]"
          >
            See 15-minute dinners
          </Link>
          {otherPopulatedBoards.length > 0 ? (
            <div className="mx-auto mt-10 max-w-lg border-t border-line pt-8">
              <p className="text-sm font-semibold text-ink">Meanwhile, these boards are cooking</p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {otherPopulatedBoards.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/boards/${b.slug}`}
                      className="inline-flex min-h-11 items-center rounded-full border border-line bg-cream px-4 text-sm font-semibold text-ink transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-forest hover:text-forest active:scale-[0.96]"
                    >
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}

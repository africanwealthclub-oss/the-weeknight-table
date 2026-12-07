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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
      <h1 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">{board.name}</h1>
      <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">{board.description}</p>
      {recipes.length > 0 ? (
        <p className="mt-4 text-sm font-semibold text-terra-dark">
          {recipes.length} recipe{recipes.length === 1 ? "" : "s"} this week
        </p>
      ) : null}
      <p className="mt-4 text-sm leading-6 text-muted">
        People also search for: {board.keywords.join(", ")}.
      </p>

      {recipes.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
          <p className="font-display text-2xl font-semibold">No recipes on this board yet</p>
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
        </div>
      )}
    </div>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BOARDS, getBoard, recipesForBoard } from "@/data/recipes";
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
  };
}

export default async function BoardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const board = getBoard(slug);
  if (!board) notFound();
  const recipes = recipesForBoard(board.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
            className="mt-6 inline-flex min-h-12 items-center rounded-full bg-forest px-6 text-base font-semibold text-white transition-colors hover:bg-forest-deep"
          >
            See 15-minute dinners
          </Link>
        </div>
      )}
    </div>
  );
}

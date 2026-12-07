import Link from "next/link";
import type { Recipe } from "@/data/recipes";
import { getBoard } from "@/data/recipes";

function ClockIcon() {
  return (
    <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const board = getBoard(recipe.board);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3 border-b-4 border-forest px-5 pt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-terra-dark">
          {board?.name ?? recipe.board}
        </p>
        <p className="text-xs font-medium text-muted">{recipe.day}</p>
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="font-display text-xl font-semibold leading-snug">
          <Link
            href={`/recipes/${recipe.slug}`}
            className="after:absolute after:inset-0 hover:text-forest focus-visible:text-forest"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{recipe.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="time-ribbon inline-flex min-h-8 items-center gap-1.5 rounded-full px-3">
            <ClockIcon />
            Ready in {recipe.totalMinutes} min
            {recipe.restNote ? ` ${recipe.restNote}` : ""}
          </span>
          <span className="inline-flex min-h-8 items-center rounded-full border border-line px-3 text-ink">
            Serves {recipe.servings}
          </span>
          <span className="inline-flex min-h-8 items-center rounded-full border border-line px-3 text-ink">
            Prep {recipe.prepMinutes} min
          </span>
        </div>
      </div>
    </article>
  );
}

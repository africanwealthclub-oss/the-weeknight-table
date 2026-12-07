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

/* Board-coloured spines (DESIGN_PLAN.md): the top rule of each card takes
   its board's colour, so boards are recognisable at a glance across the
   grid. Decorative only — no text depends on these colours. Forest is the
   default; terracotta and gold are the other two brand accents. */
const BOARD_SPINE: Record<string, string> = {
  "15-minute-dinners": "border-terra-dark",
  "5-ingredient-dinners": "border-gold",
  "air-fryer-recipes": "border-terra",
  "meal-prep-lunches": "border-forest",
  "one-pot-dinners-casseroles": "border-forest-deep",
  "easy-desserts-in-30-minutes": "border-terra-dark",
  "sheet-pan-dinners": "border-gold",
  "high-protein-dinners": "border-forest",
};

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const board = getBoard(recipe.board);
  const spine = BOARD_SPINE[recipe.board] ?? "border-forest";
  return (
    <article className="recipe-card group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <div className={`flex items-start justify-between gap-3 border-b-4 px-5 pt-5 ${spine}`}>
        <p className="text-xs font-semibold uppercase tracking-wide text-terra-dark">
          {board?.name ?? recipe.board}
        </p>
        <p className="text-xs font-medium text-muted">{recipe.day}</p>
      </div>
      <div className="flex flex-1 flex-col px-5 py-5">
        <h3 className="font-display text-xl font-semibold leading-snug">
          <Link
            href={`/recipes/${recipe.slug}`}
            className="after:absolute after:inset-0 hover:text-forest hover:underline hover:underline-offset-4 hover:decoration-2 focus-visible:text-forest"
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

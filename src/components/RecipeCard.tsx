import Image from "next/image";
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

/* Board-coloured spines (DESIGN_PLAN.md): a 4px rule under each card's
   photo takes its board's colour, so boards are recognisable at a glance
   across the grid. Decorative only — no text depends on these colours.
   Forest is the default; terracotta and gold are the other two brand
   accents. Background (not border) colours here, so the rule reads as a
   solid bar rather than fighting the card's hairline border. */
const BOARD_SPINE: Record<string, string> = {
  "15-minute-dinners": "bg-terra-dark",
  "5-ingredient-dinners": "bg-gold",
  "air-fryer-recipes": "bg-terra",
  "meal-prep-lunches": "bg-forest",
  "one-pot-dinners-casseroles": "bg-forest-deep",
  "easy-desserts-in-30-minutes": "bg-terra-dark",
  "sheet-pan-dinners": "bg-gold",
  "high-protein-dinners": "bg-forest",
};

export default function RecipeCard({ recipe, priority = false }: { recipe: Recipe; priority?: boolean }) {
  const board = getBoard(recipe.board);
  const spine = BOARD_SPINE[recipe.board] ?? "bg-forest";
  return (
    <article className="recipe-card group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      {/* Real food photo leads the card (4:3 crop). First-row cards are
          eager/priority so the grid's LCP images load with the page;
          everything below the fold is lazy. The photo zooms 1.03 inside
          its frame on hover (taste-skill rule 5) — transform only, so it
          stays cheap; the stretched link below still covers the card. */}
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <Image
          src={recipe.image}
          alt={recipe.title}
          width={1200}
          height={900}
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className={`h-1 shrink-0 ${spine}`} aria-hidden="true" />
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-terra-dark">
            {board?.name ?? recipe.board}
          </p>
          <p className="shrink-0 text-xs font-medium text-muted">{recipe.day}</p>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug">
          <Link
            href={`/recipes/${recipe.slug}`}
            className="after:absolute after:inset-0 hover:text-forest hover:underline hover:underline-offset-4 hover:decoration-2 focus-visible:text-forest"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{recipe.description}</p>
        {/* mt-auto pins the chips to the card's foot, so every card in a
            row ends on the same line whatever the description length. */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5 text-xs font-medium">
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

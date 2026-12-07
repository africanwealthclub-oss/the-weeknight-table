"use client";

import { useState } from "react";

/**
 * Interactive ingredient checklist. Tapping an ingredient crosses it off
 * so cooks can track what is already in the pan. State is local to the
 * page visit; nothing is stored.
 */
export default function IngredientChecklist({ ingredients }: { ingredients: string[] }) {
  const [checked, setChecked] = useState<boolean[]>(() => ingredients.map(() => false));
  const doneCount = checked.filter(Boolean).length;

  function toggle(index: number) {
    setChecked((prev) => prev.map((value, i) => (i === index ? !value : value)));
  }

  function reset() {
    setChecked(ingredients.map(() => false));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-muted" aria-live="polite">
          {doneCount === 0
            ? `${ingredients.length} ingredients — tap each one as you add it.`
            : `${doneCount} of ${ingredients.length} ingredients checked off.`}
        </p>
        {doneCount > 0 ? (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-8 items-center rounded-full border border-line bg-cream px-3 text-xs font-semibold text-forest transition-[color,background-color,border-color] duration-150 ease-out hover:border-forest active:scale-[0.96]"
          >
            Clear checks
          </button>
        ) : null}
      </div>
      {/* Slim progress track: how far through the shopping list the cook
          is. Transform-only (scaleX), so checking an item never shifts
          layout; the count line above stays the accessible equivalent. */}
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div
          className="h-full origin-left rounded-full bg-forest transition-transform duration-200 ease-out"
          style={{ transform: `scaleX(${doneCount / ingredients.length})` }}
        />
      </div>
      <ul className="mt-2 divide-y divide-line">
        {ingredients.map((ingredient, index) => (
          <li key={index}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5 transition-colors duration-150 ease-out hover:bg-cream">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={() => toggle(index)}
                className="mt-0.5 size-5 shrink-0 accent-forest"
              />
              <span
                className={`text-base leading-6 ${checked[index] ? "text-muted line-through" : "text-ink"}`}
              >
                {ingredient}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

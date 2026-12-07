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

  return (
    <div>
      <p className="text-sm font-medium text-muted" aria-live="polite">
        {doneCount === 0
          ? `${ingredients.length} ingredients — tap each one as you add it.`
          : `${doneCount} of ${ingredients.length} ingredients checked off.`}
      </p>
      <ul className="mt-4 space-y-1">
        {ingredients.map((ingredient, index) => (
          <li key={index}>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2 hover:bg-cream">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={() => toggle(index)}
                className="mt-1 size-5 shrink-0 accent-[#1e4d3b]"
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

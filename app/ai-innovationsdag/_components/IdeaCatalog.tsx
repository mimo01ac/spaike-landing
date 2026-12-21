"use client";

import { useState } from "react";
import { IDEAS, IDEA_CATEGORIES, type IdeaCategory } from "../_data/ideas";

type Filter = "Alle" | IdeaCategory;

const chip =
  "px-3.5 py-2 font-sans text-[15.5px] border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

export default function IdeaCatalog() {
  const [filter, setFilter] = useState<Filter>("Alle");
  const chips: Filter[] = ["Alle", ...IDEA_CATEGORIES];
  const items = filter === "Alle" ? IDEAS : IDEAS.filter((i) => i.kategori === filter);

  return (
    <div>
      {/* Kategori-vælger: et rigtigt filter, derfor knapper. */}
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => {
          const active = c === filter;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`${chip} ${
                active
                  ? "bg-ink text-white border-ink font-semibold"
                  : "bg-transparent text-ink border-ink/30 hover:border-ink"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* Idéerne som rækker: titel, hvad det er, og hvad man får ud af det. */}
      <ul className="list-none m-0 p-0 mt-8 md:mt-10 border-t-2 border-ink">
        {items.map((idea) => (
          <li
            key={idea.titel}
            className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_minmax(0,1fr)] gap-x-12 gap-y-3 py-7 lg:py-8 border-b border-ink/15 items-baseline"
          >
            <div>
              <h3 className="font-display font-semibold tracking-[-0.01em] text-ink text-[1.35rem] md:text-[1.5rem] leading-[1.2]">
                {idea.titel}
              </h3>
              <p className="font-sans text-[14.5px] leading-[1.5] text-muted mt-1.5">
                {idea.kategori}, {idea.byggetid}
              </p>
            </div>
            <p className="font-sans text-[16.5px] leading-[1.6] text-ink-soft max-w-[38rem]">{idea.beskrivelse}</p>
            <p className="font-sans text-[16px] leading-[1.55] text-ink max-w-[38rem]">
              <span className="font-semibold">Udbytte:</span> {idea.udbytte}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

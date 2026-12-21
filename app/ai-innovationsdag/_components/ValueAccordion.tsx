"use client";

import { useState } from "react";
import { stil } from "@/app/components/stil";

interface Item {
  titel: string;
  tekst: string;
}

interface Group {
  label: string;
  items: Item[];
}

/**
 * Værdi-accordion. Ét klik på et hvilket som helst plus folder ALLE punkter ud
 * på én gang (fælles open-state på tværs af begge spalter); klik igen lukker
 * alle. Lader en interesseret læser åbne hele sektionen med ét klik.
 */
export default function ValueAccordion({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
      {groups.map((g) => (
        <div key={g.label}>
          <h3 className={stil.h3}>{g.label}</h3>
          <div className="mt-4 border-t-2 border-ink">
            {g.items.map((item) => (
              <div key={item.titel} className="border-b border-ink/15">
                <button
                  type="button"
                  onClick={toggle}
                  aria-expanded={open}
                  className="group w-full flex items-baseline justify-between gap-6 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="font-sans text-[17.5px] font-semibold leading-[1.35] text-ink underline decoration-transparent underline-offset-4 group-hover:decoration-ink/40 transition-colors">
                    {item.titel}
                  </span>
                  <span aria-hidden="true" className="font-sans text-[22px] leading-none text-ink shrink-0 w-5 text-center">
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open && <p className={`${stil.broed} pb-5 pr-11 -mt-1`}>{item.tekst}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

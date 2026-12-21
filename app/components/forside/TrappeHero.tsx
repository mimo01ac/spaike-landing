"use client";

import { useState } from "react";
import { TRAPPE_TRIN, BOOKING_URL, KVALITET } from "@/lib/trappen";

/*
 * Forsidens første skærm. Trappen er selve grunden, siden står på: fire trin,
 * der går fra kant til kant og fortsætter ned i det navy bånd under. Man kan
 * vælge et trin og se den samme opgave (opfølgningen efter et kundemøde) på
 * netop det trin. Det valgte trin er amber.
 */

const HOEJDE = ["lg:h-[6.5rem]", "lg:h-[10rem]", "lg:h-[13.5rem]", "lg:h-[19rem]"];
const BREDDE = ["w-[62%]", "w-[74%]", "w-[87%]", "w-full"];
const FORSINKELSE = ["0ms", "70ms", "140ms", "210ms"];

export default function TrappeHero() {
  const [valgt, setValgt] = useState(4);
  const trin = TRAPPE_TRIN.find((t) => t.n === valgt) ?? TRAPPE_TRIN[TRAPPE_TRIN.length - 1];

  return (
    <section id="top">
      <div className="relative lg:min-h-[44rem] overflow-hidden">
        <div className="relative z-10 px-6 md:px-14 pt-12 md:pt-16 lg:pt-[4.5rem] pb-12 lg:pb-0 pointer-events-none">
          <h1 className="pointer-events-auto font-display font-semibold tracking-[-0.025em] text-ink text-[2.6rem] leading-[1.02] md:text-[3.6rem] lg:text-[clamp(3.4rem,4.7vw,4.6rem)] lg:leading-[1] lg:max-w-[min(60%,60rem)]">
            Få de opgaver, der tager mest af jeres tid, til at køre af sig selv.
          </h1>
          <p className="pointer-events-auto font-sans text-[17px] md:text-[19px] leading-[1.5] text-ink-soft mt-6 max-w-[35rem]">
            Til virksomheder, der vil lade AI tage sig af opgaver, men ikke har en udviklingsafdeling. Jeg finder den
            opgave, der koster jer mest tid, og bygger løsningen i jeres egne systemer. Fast pris, og en medarbejder
            godkender, før noget går ud.
          </p>
          <div className="pointer-events-auto flex flex-wrap items-center gap-x-7 gap-y-4 mt-8">
            <a
              href="/tjek"
              data-track-event="snapshot_forside_click"
              data-track-placering="top"
              className="bg-ink text-white px-6 py-4 font-sans text-[17px] font-semibold hover:bg-ink-soft active:scale-[0.97] transition-[background-color,transform] duration-150"
            >
              Få overblik over jeres tidsrøvere
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location="hero"
              className="font-sans text-[17px] text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              Eller book et møde på 30 minutter
            </a>
          </div>
          <p className="pointer-events-auto font-sans text-[15px] text-muted mt-4">
            Cirka 2 minutter. I ser resultatet med det samme, og I skal ikke oplyse en mailadresse.
          </p>
        </div>

        <ol
          aria-label="Trappen: vælg et trin, og se den samme opgave på det trin"
          className="list-none m-0 p-0 flex flex-col lg:absolute lg:inset-x-0 lg:bottom-0 lg:grid lg:grid-cols-4 lg:items-end"
        >
          {TRAPPE_TRIN.map((t, i) => {
            const aktiv = t.n === valgt;
            return (
              <li key={t.n} className={`${BREDDE[i]} lg:w-auto ${HOEJDE[i]} flex`}>
                <button
                  type="button"
                  aria-pressed={aktiv}
                  onClick={() => setValgt(t.n)}
                  style={{ animationDelay: FORSINKELSE[i] }}
                  className={`trin-op w-full text-left px-6 md:px-14 lg:px-7 py-4 lg:pt-5 lg:pb-0 flex flex-col justify-start cursor-pointer transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 ${
                    aktiv
                      ? "bg-amber text-ink focus-visible:outline-ink"
                      : "bg-ink text-white hover:bg-[#1b2a4a] focus-visible:outline-amber"
                  }`}
                >
                  <span className={`font-sans text-[14px] ${aktiv ? "text-ink/70" : "text-white/65"}`}>Trin {t.n}</span>
                  <span className="font-display font-semibold text-[20px] md:text-[22px] xl:text-[26px] leading-[1.15] mt-1">
                    »{t.sagt}«
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="bg-ink text-white px-6 md:px-14 py-8 md:py-10" aria-live="polite">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,17rem)_minmax(0,1.5fr)_minmax(0,1fr)] gap-x-12 gap-y-5 items-start">
          <p className="font-sans text-[15px] leading-[1.5] text-white/65">
            Vælg et trin i trappen ovenfor, og se opfølgningen efter et kundemøde på netop det trin.
          </p>
          <p className="font-display font-medium text-[22px] md:text-[27px] leading-[1.25]">
            <span className="text-amber">Trin {trin.n}.</span> {trin.eksempel}
          </p>
          <p className="font-sans text-[15.5px] leading-[1.55] text-white/80">
            <span className="block text-white/65">Det flytter opgaven et trin op</span>
            {trin.op}
          </p>
        </div>
        <p className="font-sans text-[15.5px] leading-[1.5] text-white/75 mt-8 pt-5 border-t border-white/15">
          Ved siden af alle fire trin løber kvaliteten: »{KVALITET.sagt}.«{" "}
          <a
            href="/trappen"
            data-track-event="trappen_forside_click"
            data-track-placering="baand"
            className="text-white underline decoration-amber decoration-2 underline-offset-4 hover:decoration-white"
          >
            Læs om de fire trin og kvaliteten
          </a>
        </p>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import { trackEvent } from "../../components/track";

interface Props {
  navn: string;
  tekst: string;
  trin: number;
}

/** En prompt med kopiér-knap. Sender `holiday_prompt_kopi` {trin, navn} til Umami. */
export default function PromptBlok({ navn, tekst, trin }: Props) {
  const [kopieret, setKopieret] = useState(false);
  const ref = useRef<HTMLPreElement>(null);

  function faerdig() {
    setKopieret(true);
    trackEvent("holiday_prompt_kopi", { trin, navn });
    setTimeout(() => setKopieret(false), 1800);
  }

  async function kopier() {
    try {
      await navigator.clipboard.writeText(tekst);
      faerdig();
    } catch {
      // Ældre browsere og indlejrede visninger uden clipboard-adgang.
      if (!ref.current) return;
      const range = document.createRange();
      range.selectNode(ref.current);
      const valg = window.getSelection();
      valg?.removeAllRanges();
      valg?.addRange(range);
      document.execCommand("copy");
      valg?.removeAllRanges();
      faerdig();
    }
  }

  return (
    <div className="my-5 border border-rule bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2.5">
        <p className="font-sans text-[14px] font-semibold text-ink">{navn}</p>
        <button
          type="button"
          onClick={kopier}
          aria-live="polite"
          className="shrink-0 bg-ink px-3 py-1.5 font-sans text-[13px] font-medium text-cream hover:bg-ink/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
        >
          {kopieret ? "Kopieret" : "Kopiér"}
        </button>
      </div>
      <pre
        ref={ref}
        className="whitespace-pre-wrap break-words px-4 py-4 font-sans text-[14.5px] leading-[1.6] text-ink"
      >
        {tekst}
      </pre>
    </div>
  );
}

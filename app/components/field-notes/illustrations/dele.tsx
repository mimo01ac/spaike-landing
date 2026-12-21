import type { ReactNode } from "react";

/*
 * Fælles dele til illustrationerne i field notes (designretning dec. 2026).
 * Figurerne er HTML i stedet for SVG, så teksten har læsbar størrelse på mobil:
 * under lg stables kasserne lodret, fra lg står de på række. Farver: hvide
 * kasser på dybere mineralgrund, navy til det, der kører af sig selv, amber
 * kun som fyld på det ene sted, et menneske tager over.
 */

export function Figur({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="font-sans text-ink">
      {children}
    </div>
  );
}

/** Række fra lg, stak på mobil. */
export function Forloeb({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col w-full max-w-[26rem] mx-auto lg:max-w-none lg:flex-row lg:items-center ${className}`}>
      {children}
    </div>
  );
}

/** Forbindelse mellem to kasser. Peger mod højre på række og nedad i en stak. */
export function Pil({ taet = false }: { taet?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 10"
      className={`shrink-0 self-center w-8 h-2.5 text-ink rotate-90 my-4 lg:rotate-0 lg:my-0 ${taet ? "lg:mx-1" : "lg:mx-2"}`}
    >
      <path d="M0 5h25" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <path d="M24 1l8 4-8 4z" fill="currentColor" />
    </svg>
  );
}

const toner = {
  lys: { kasse: "bg-papir text-ink", note: "text-muted" },
  moerk: { kasse: "bg-ink text-white", note: "text-white/75" },
  amber: { kasse: "bg-amber text-ink", note: "text-ink" },
};

export function Kasse({
  titel,
  note,
  tone = "lys",
  className = "",
}: {
  titel: string;
  note?: string;
  tone?: keyof typeof toner;
  className?: string;
}) {
  const t = toner[tone];
  return (
    <div className={`px-4 py-3 ${t.kasse} ${className}`}>
      <p className="text-[15px] font-semibold leading-[1.3]">{titel}</p>
      {note && <p className={`text-[13.5px] leading-[1.35] mt-0.5 ${t.note}`}>{note}</p>}
    </div>
  );
}

/** Lille overskrift inde i en figur. Sætningsform, aldrig versaler. */
export const figurEtiket = "text-[13.5px] font-medium text-muted";

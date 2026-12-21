import { TRAPPE_TRIN, KVALITET } from "@/lib/trappen";

/*
 * Trappen som stillestående grafik (til /trappen og /tjek): fire trin uden
 * mellemrum, det øverste i amber. På mobil ligger trinene under hinanden og
 * bliver bredere for hvert trin. Forsiden bruger TrappeHero, hvor man kan
 * vælge et trin.
 */

const HOEJDE = ["md:h-[6.5rem]", "md:h-[10rem]", "md:h-[13.5rem]", "md:h-[17rem]"];
const LILLE_HOEJDE = ["md:h-[5rem]", "md:h-[7rem]", "md:h-[9rem]", "md:h-[11rem]"];
const BREDDE = ["w-[62%]", "w-[74%]", "w-[87%]", "w-full"];

export default function Trappe({
  medKvalitet = true,
  lille = false,
}: {
  medKvalitet?: boolean;
  lille?: boolean;
}) {
  return (
    <div>
      <ol
        aria-label="Trappen: fire trin fra chat til selvkørende"
        className="list-none m-0 p-0 flex flex-col md:grid md:grid-cols-4 md:items-end"
      >
        {TRAPPE_TRIN.map((t, i) => {
          const top = i === TRAPPE_TRIN.length - 1;
          return (
            <li
              key={t.n}
              className={`${BREDDE[i]} md:w-auto ${lille ? LILLE_HOEJDE[i] : HOEJDE[i]} flex flex-col justify-start px-4 py-3 md:px-4 md:pt-3.5 ${
                top ? "bg-amber text-ink" : "bg-ink text-white"
              }`}
            >
              <span className={`font-sans text-[13px] ${top ? "text-ink/70" : "text-white/65"}`}>Trin {t.n}</span>
              <span className={`font-display font-semibold leading-[1.15] mt-1 ${lille ? "text-[15.5px]" : "text-[17px] md:text-[18px]"}`}>
                »{t.sagt}«
              </span>
              <span className={`font-sans text-[13px] mt-1 ${top ? "text-ink/70" : "text-white/65"}`}>{t.etiket}</span>
            </li>
          );
        })}
      </ol>
      {medKvalitet && (
        <p className="bg-ink text-white/85 px-4 py-3 font-sans text-[14.5px] leading-relaxed">
          Ved siden af alle trin: »{KVALITET.sagt}.«
        </p>
      )}
    </div>
  );
}

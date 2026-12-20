import { TRAPPE_TRIN, KVALITET } from "@/lib/trappen";

/*
 * Trappen som grafik: fire trin, det øverste i amber. På mobil ligger trinene
 * under hinanden og bliver bredere for hvert trin. Ren visning uden tilstand,
 * så den kan bruges i både server- og klientkomponenter.
 */

const HOEJDE = ["md:min-h-[6.5rem]", "md:min-h-[9.5rem]", "md:min-h-[12.5rem]", "md:min-h-[15.5rem]"];
const LILLE_HOEJDE = ["md:min-h-[4.5rem]", "md:min-h-[6rem]", "md:min-h-[7.5rem]", "md:min-h-[9rem]"];
const BREDDE = ["w-[64%]", "w-[76%]", "w-[88%]", "w-full"];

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
        className="list-none m-0 p-0 flex flex-col gap-1.5 border-l-2 border-ink md:border-l-0 md:border-b-2 md:grid md:grid-cols-4 md:items-end md:gap-2"
      >
        {TRAPPE_TRIN.map((t, i) => {
          const top = i === TRAPPE_TRIN.length - 1;
          return (
            <li
              key={t.n}
              className={`${BREDDE[i]} md:w-auto ${lille ? LILLE_HOEJDE[i] : HOEJDE[i]} flex flex-col justify-end px-3.5 py-3 md:px-4 md:py-4 ${
                top ? "bg-amber text-ink" : "bg-ink text-cream"
              }`}
            >
              <span className={`font-serif font-semibold leading-snug ${lille ? "text-[15px]" : "text-[16px] md:text-[18px]"}`}>
                {t.n}. {t.sagt}
              </span>
              <span className={`font-sans text-[13px] mt-1 ${top ? "text-ink/75" : "text-cream/75"}`}>{t.etiket}</span>
            </li>
          );
        })}
      </ol>
      {medKvalitet && (
        <p className="mt-3 border-l-[3px] border-amber bg-cream-deep px-4 py-2.5 font-sans text-[14px] leading-relaxed text-ink">
          <span className="font-semibold">Ved siden af alle trin:</span> &bdquo;{KVALITET.sagt}.&ldquo;
        </p>
      )}
    </div>
  );
}

import { formaterDato, naesteRaadgivningspulje, puljeStatus } from "@/lib/tilskud/puljer";
import { stil } from "./stil";

/**
 * Smal bjælke øverst på forsiden, der peger på /tilskud, mens en
 * SMV:Digital-pulje med kendt lukkedato er på vej eller åben. Forsvinder af
 * sig selv efter lukning (forsiden revalideres hver time).
 */
export default function TilskudBjaelke() {
  const p = naesteRaadgivningspulje();
  if (!p?.lukker) return null;
  const aaben = puljeStatus(p) === "aaben";
  const tekst = aaben
    ? `SMV:Digital-puljen er åben til ${formaterDato(p.lukker)}.`
    : `SMV:Digital-puljen åbner ${formaterDato(p.aabner)}.`;
  return (
    <a
      href="/tilskud"
      data-track-event="tilskud_bjaelke_click"
      className="group block bg-ink text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber"
    >
      <div
        className={`${stil.kant} pt-2.5 pb-3 font-sans text-[15px] leading-[1.45] flex flex-wrap items-baseline gap-x-3 gap-y-0.5`}
      >
        <span className="text-white/80">{tekst}</span>
        <span className="underline decoration-amber decoration-2 underline-offset-4 group-hover:decoration-white">
          Tjek gratis, om I kan søge
        </span>
      </div>
    </a>
  );
}

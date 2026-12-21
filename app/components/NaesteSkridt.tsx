import { stil } from "./stil";
import { BOOKING_URL } from "@/lib/trappen";

/*
 * Fælles afslutning på alle undersider: samme to veje videre som på forsiden.
 * Testen er den primære handling, mødet er et link. `sted` bruges i målingen,
 * så vi kan se, hvilken side der sendte folk videre.
 */
export default function NaesteSkridt({
  sted,
  overskrift = "Få overblik over jeres tidsrøvere",
  tekst = "Højst 9 spørgsmål og ca. 2 minutter. I ser, hvad jeres største tidsrøver koster om året, hvor langt I er med AI i den opgave, og hvad der skal til for at komme videre. I behøver ikke oplyse en mailadresse for at se resultatet.",
}: {
  sted: string;
  overskrift?: string;
  tekst?: string;
}) {
  return (
    <section id="naeste-skridt" className={`${stil.baandNavy} ${stil.kant} py-16 md:py-20`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-16 gap-y-6">
        <h2 className="font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]">
          {overskrift}
        </h2>
        <div>
          <p className="font-sans text-[17px] leading-[1.6] text-white/80 max-w-[36rem]">{tekst}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-7">
            <a href="/tjek" data-track-event="snapshot_naeste_click" data-track-placering={sted} className={stil.knapMoerk}>
              Få overblik over jeres tidsrøvere
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location={`naeste-${sted}`}
              className={`font-sans text-[17px] ${stil.linkMoerk}`}
            >
              Eller book et møde på 30 minutter
            </a>
          </div>
          <p className="font-sans text-[15px] text-white/65 mt-6">
            Vil I læse mere først?{" "}
            <a href="/trappen" data-track-event="trappen_naeste_click" className="underline underline-offset-4 hover:text-white">
              De fire trin
            </a>{" "}
            og{" "}
            <a href="/ydelser" data-track-event="ydelser_naeste_click" className="underline underline-offset-4 hover:text-white">
              ydelser og priser
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

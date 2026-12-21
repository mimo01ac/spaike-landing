import type { Metadata } from "next";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "Field Notes: AI på tegnestuen | SpAIke",
  description:
    "Hvor AI faktisk flytter noget for arkitekter og tegnestuer, og hvor det stadig er støj. Kildebelagte tal og konkrete cases, kurateret for den danske byggebranche.",
  openGraph: {
    title: "AI på tegnestuen: hvad arkitekter faktisk bruger det til",
    description:
      "Kildebelagte tal (RIBA) og konkrete cases (bl.a. en tegnestue i Orlando fra 40 timer til under 4), kurateret for danske arkitekter og tegnestuer.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/ai-paa-tegnestuen",
  },
  twitter: {
    card: "summary",
    title: "AI på tegnestuen: hvad arkitekter faktisk bruger det til",
    description:
      "Kildebelagte tal og konkrete cases om AI for arkitekter og tegnestuer, kurateret for den danske byggebranche.",
  },
};

/*
 * Skjult brancheside (kun direkte link, se docs/design-retning-2026-12.md).
 * Opbygning som /trappen: smal læsekolonne, tal i display-skrift, cases som
 * rækker med streg imellem på hvid grund. Artiklen har ingen kildelinks
 * (kilderne er kun nævnt ved navn), så her er der ikke noget at linke til.
 */
const kolonne = `${stil.laes} mx-auto w-full`;
const h2 = "font-display text-[1.9rem] md:text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink";
const broed = `${stil.broed} mt-5`;
const talStort =
  "font-display font-semibold text-ink text-[3rem] md:text-[3.25rem] leading-[0.95] tracking-[-0.03em] whitespace-nowrap";
const talTekst = "m-0 mt-3 font-sans text-[16px] leading-[1.55] text-ink";
const caseTitel =
  "font-display font-semibold tracking-[-0.015em] text-ink text-[1.4rem] md:text-[1.7rem] leading-[1.15]";
const kildeRaekke = "py-3 border-b border-ink/15";

const cases = [
  {
    title: "Tidlig skitse og feasibility",
    body: "En tegnestue i Orlando, Baker Barrios, skalerede brugen af Autodesk Forma (tidligere Spacemaker) og fortæller, at arbejde der før tog 40 timer nu tager fire timer eller mindre. Værktøjet lægger sol, vind og støj ind i skitsen fra start, så man rammer færre dyre rettelser sent i forløbet.",
    src: "Kilde: Autodesk-case (Baker Barrios) via Cadalyst, 2024",
  },
  {
    title: "Specifikationer og beskrivelser",
    body: "En stor del af indholdet i bygningsbeskrivelser går igen fra sag til sag. AI kan lave et solidt baseline-udkast, så arkitekten bruger tiden på det unikke i projektet i stedet for at genskrive standardteksten. RIBA fremhæver netop specifikationsskrivning som en af de gevinster, der slår hurtigst igennem.",
    src: "Kilde: RIBA AI Report; AIA om AI i specifikationer",
  },
  {
    title: "Tidlig visualisering",
    body: "Fra idé til stemningsbillede på minutter. Concept-rendering er den mest udbredte AI-anvendelse blandt arkitekter overhovedet, fordi det gør en tidlig dialog med bygherren konkret uden at binde mange timer i et færdigt render.",
    src: "Kilde: RIBA AI Report 2025",
  },
  {
    title: "Sags- og dokumentautomatisering",
    body: "Det er her jeg selv arbejder. For en dansk rådgiver i byggeriet har jeg bygget en løsning, hvor en komplet sags dokumenter nu genereres på sekunder i deres eget SharePoint, udfyldt i deres egne skabeloner. Det der før var timers manuelt arbejde pr. sag. Det rammer typisk præcis det, en digital-ansvarlig skal levere de første måneder.",
    src: "Kilde: egen leverance (dansk byggerådgiver, 2026)",
  },
];

export default function AiPaaTegnestuen() {
  return (
    <article>
      <div className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <h1 className={stil.h1}>AI på tegnestuen: hvad arkitekter faktisk bruger det til</h1>

          <p className={`${stil.lead} mt-6`}>
            Jeg arbejder til daglig med automatisering i den danske byggebranche.
            Her er hvad jeg har samlet om, hvor AI reelt flytter noget for
            arkitekter og tegnestuer, og hvor det stadig mest er støj.
          </p>

          <div className={`${stil.lille} mt-6 space-y-1`}>
            <p>Kurateret af Michael Mortensen · SpAIke · juli 2026 · 4&nbsp;min</p>
            <p>Kilder: RIBA AI Report 2024/2025 · Autodesk Forma (Baker Barrios) · AIA</p>
            <p>
              Med fødderne i byggebranchen, af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>
            </p>
          </div>

          <p className={`${stil.broed} mt-10`}>
            De sidste to år er AI gået fra &ldquo;spændende at følge&rdquo; til
            noget, tegnestuer faktisk lægger i arbejdsgangen. Men billedet er
            skævt: de store er langt fremme, mens mange mellemstore studier stadig
            kigger på. Det er præcis dér, der er en fordel at hente lige nu.
          </p>

          <h2 className={`${h2} mt-16 md:mt-20`}>Adoptionen er tippet på ét år</h2>

          <dl className="m-0 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            <div className="sm:col-span-2">
              <dt className={talStort}>41 til 59%</dt>
              <dd className={talTekst}>Andel af tegnestuer der bruger AI, 2024 til 2025 (RIBA)</dd>
            </div>
            <div>
              <dt className={talStort}>~48%</dt>
              <dd className={talTekst}>
                Mindre studier, mod over 80% hos de store. Adoptionen er skæv efter
                størrelse
              </dd>
            </div>
            <div>
              <dt className={talStort}>15%</dt>
              <dd className={talTekst}>
                Har en formel AI-politik. Næsten ingen har styr på data og
                governance endnu
              </dd>
            </div>
          </dl>

          <p className={`${stil.broed} mt-10`}>
            Tallene kommer fra RIBA (Royal Institute of British Architects), den
            britiske arkitektforening, der udgiver en årlig AI-rapport for
            branchen. Den viser, at brugen mere end steg på ét år, og at de mest
            udbredte anvendelser ikke er det spektakulære generative design, men de
            nære ting: tidlig visualisering og at skrive udbuds- og
            bygningsbeskrivelser. Der hvor tiden reelt bliver ædt.
          </p>
        </div>
      </div>

      <section className={`bg-papir ${stil.kant} py-16 md:py-20`}>
        <div className={kolonne}>
          <h2 className={h2}>Fire steder det rent faktisk rykker</h2>

          <ul className={`${stil.raekker} mt-8`}>
            {cases.map((c) => (
              <li key={c.title} className="py-7 border-b border-ink/15">
                <h3 className={caseTitel}>{c.title}</h3>
                <p className={`${stil.broed} mt-3`}>{c.body}</p>
                <p className={`${stil.lille} mt-3`}>{c.src}</p>
              </li>
            ))}
          </ul>

          <p className={`${stil.udsagn} mt-12`}>
            Det spændende er ikke, at AI kan tegne. Det er, at den kan fjerne
            timerne omkring tegningen, så arkitekterne bruger tiden på det, kun de
            kan.
          </p>
        </div>
      </section>

      <div className={`${stil.kant} pt-16 md:pt-20 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <p className={stil.etiket}>Sådan griber de kloge det an</p>
          <h2 className={`${h2} mt-2`}>Pilot frem for big bang</h2>
          <p className={broed}>
            De studier, det lykkes for, kaster sig ikke ud i en total omlægning.
            De tager én afgrænset proces, som feasibility eller beskrivelser, kører
            den i drift, måler hvad den flytter, og bygger derfra. Og fordi kun
            omkring 15% har en AI-politik, er der en reel fordel i at få styr på
            data, skabeloner og governance tidligt, i stedet for at rydde op
            bagefter.
          </p>

          <p className={`${stil.etiket} mt-16`}>Min holdning</p>
          <h2 className={`${h2} mt-2`}>AI er infrastruktur, ikke magi</h2>
          <p className={broed}>
            Jeg leder med ROI, ikke med hype. Nogle ting egner sig glimrende til
            automatisering i en tegnestue, andre gør ikke, og jeg siger &ldquo;det
            duer ikke her&rdquo; lige så tit som &ldquo;det kan vi løse&rdquo;.
            Pointen er at finde de få steder, hvor det frigør reelle timer, og
            starte der.
          </p>

          <div className="mt-16 pt-10 border-t-2 border-ink">
            <h2 className="font-display text-[1.6rem] md:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              Vil I finde jeres egne tidsrøvere?
            </h2>
            <p className={broed}>
              Hvis I er ved at bygge den digitale side op, viser jeg gerne konkret,
              hvordan sags- og dokumentautomatisering ser ud i praksis, eller sparrer
              på, hvor AI giver mening for netop jeres tegnestue.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="field-notes-ai-paa-tegnestuen"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a
                href="https://spaike.dk"
                data-track-event="field_note_closer_more_click"
                data-track-article="ai-paa-tegnestuen"
                className={`font-sans text-[16px] ${stil.link}`}
              >
                Mere fra SpAIke
              </a>
            </div>
          </div>

          <footer className="mt-16">
            <h2 className="font-display text-[1.25rem] font-semibold text-ink">Kilder</h2>
            <ul className="list-none m-0 p-0 mt-4 border-t border-ink/25 font-sans text-[14.5px] leading-[1.55] text-ink-soft">
              <li className={kildeRaekke}>
                RIBA AI Report 2024 og 2025 (Royal Institute of British
                Architects), adoption 41% til 59%, anvendelser og AI-politik.
              </li>
              <li className={kildeRaekke}>
                Autodesk Forma / Baker Barrios Architects (Orlando), 40 timer til under
                4, via Cadalyst og Autodesk case study.
              </li>
              <li className={kildeRaekke}>
                AIA, &ldquo;Six key benefits of AI in specifications&rdquo;, om
                specifikationsautomatisering.
              </li>
            </ul>
            <p className={`${stil.lille} mt-6`}>
              Kurateret for den danske byggebranche af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>{" "}
              · Commercial impact, drevet af AI.
            </p>
          </footer>
        </div>
      </div>
    </article>
  );
}

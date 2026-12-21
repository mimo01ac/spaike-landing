import type { Metadata } from "next";
import { stil } from "@/app/components/stil";

/**
 * Field Notes № 03: SKREVET MEN IKKE PUBLICERET.
 *
 * Publicér ved at registrere den i ./_articles/index.ts:
 *
 *   import FraPrototypeTilDrift, {
 *     metadata as fraPrototypeTilDriftMetadata,
 *   } from "./fra-prototype-til-drift";
 *   ...
 *   "fra-prototype-til-drift": {
 *     component: FraPrototypeTilDrift,
 *     metadata: fraPrototypeTilDriftMetadata,
 *   },
 *
 * Overvej samtidig at tilføje et link i vibe-coding-guide.tsx
 * (70 %-afsnittet i leden er det naturlige sted).
 */

export const metadata: Metadata = {
  title: "Field Notes: Fra prototype til drift · SpAIke",
  description:
    "I har bygget noget med AI, der virker, og teamet er begejstret. Her er hvad de sidste 30 % består af, og hvordan I beslutter, om appen skal blive, hvor den er, gøres robust eller bygges rigtigt.",
  openGraph: {
    title: "Fra prototype til drift: hvad du gør, når appen virker (næsten)",
    description:
      "De sidste 30 % af en AI-bygget app, forklaret uden teknisk sprog: de tre veje videre, signalerne du skal reagere på, og de fem spørgsmål der afgør vejen.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/fra-prototype-til-drift",
  },
  twitter: {
    card: "summary",
    title: "Fra prototype til drift: hvad du gør, når appen virker (næsten)",
    description:
      "De sidste 30 % af en AI-bygget app, forklaret uden teknisk sprog.",
  },
};

/*
 * Opbygning som /trappen (docs/design-retning-2026-12.md): smal læsekolonne,
 * lister som rækker med streg imellem, de tre veje på hvid grund.
 */
const kolonne = `${stil.laes} mx-auto w-full`;
const h2 = "font-display text-[1.9rem] md:text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink";
const broed = `${stil.broed} mt-5`;
const raekke = "py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft";
const fed = "font-semibold text-ink";

const sidste30 = [
  ["Hvem må se hvad?", "I prototypen kan alle alt. I virkeligheden må sælgeren i Jylland måske ikke se kollegaens provision, og praktikanten skal ikke kunne slette kundelisten."],
  ["Hvad sker der, når 20 kolleger bruger den samtidig?", "Et værktøj, der virker perfekt for tre personer, kan blive langsomt eller ustabilt, når hele afdelingen logger på mandag morgen."],
  ["Hvor ligger jeres data, og hvem passer på dem?", "Så snart der er kundenavne, priser eller personoplysninger i appen, er det ikke længere et legetøj. Så gælder der regler, og nogen skal have ansvaret."],
  ["Hvem fikser den, når den driller en fredag kl. 15?", "Prototyper har en ejer af lyst. Driftsværktøjer skal have en ejer af pligt, ellers dør de stille, når ildsjælen skifter job eller får travlt."],
];

const veje = [
  {
    bogstav: "A",
    navn: "Lad den blive, hvor den er",
    undertitel: "Det undervurderede valg",
    tekst:
      "Langt de fleste hjemmebyggede værktøjer skal bare have lov at leve som det, de er: et internt værktøj, der sparer et par timer om ugen for et lille team. Ingen kundedata, ingen betalinger, begrænset skade hvis den er nede en dag. Så er der ærligt talt ikke mere at gøre. Brug den, vær stolt af den, og byg den næste.",
  },
  {
    bogstav: "B",
    navn: "Gør den robust",
    undertitel: "En teknisk gennemgang, ikke en ombygning",
    tekst:
      "Når appen begynder at betyde noget (flere teams bruger den, der ligger rigtige kundedata i den), er næste skridt ikke at bygge den om. Det er at få en teknisk person til at bruge en dag eller to på at gå den igennem: lukke hullerne, sikre at data behandles ordentligt, sætte adgang op for de rigtige, og aftale hvem der har ansvaret fremover. Det koster typisk en konsulentdag eller to, og det er den bedst forrentede investering i hele forløbet.",
  },
  {
    bogstav: "C",
    navn: "Byg den rigtigt",
    undertitel: "Når prototypen har bevist sit værd",
    tekst:
      "Nogle gange rammer et hjemmebygget værktøj noget så værdifuldt, at det skal være en del af forretningen: kunder skal bruge det, penge skal igennem det, eller hele virksomheden skal arbejde i det. Så skal det bygges af folk, der bygger den slags. Her er prototypen ikke spildt arbejde, tværtimod: den er den bedste kravspecifikation, der findes. I ved allerede præcis, hvad der virker, fordi I har brugt det. Det halverer typisk både pris og misforståelser i det rigtige byggeprojekt.",
  },
];

const signaler = [
  ["Et andet team spørger, om de også må bruge den.", "Glædeligt, og præcis her opstår behovet for adgangsstyring og en ejer. Vej B."],
  ["Der er kundedata eller personoplysninger på vej ind.", "Det er den skarpeste grænse af dem alle. Ingen persondata i appen uden en teknisk gennemgang først. Vej B, uden undtagelse."],
  ["Nogen foreslår, at kunder skal have adgang.", "Så er det ikke længere et internt værktøj, det er en del af jeres produkt. Vej C."],
  ["Én person er blevet uundværlig.", "Hvis appen dør, når en bestemt kollega holder ferie, har I ikke et værktøjsproblem men et ansvarsproblem. Vej B, og få det skrevet ned."],
];

const spoergsmaal = [
  ["Hvad er det værste, der kan ske, hvis appen er nede en hel uge?", "Et træk på skuldrene: vej A. Et reelt problem for forretningen: vej B eller C."],
  ["Ligger der oplysninger i den, som ikke må slippe ud?", "Kundedata, priser, personoplysninger, løn. Ja betyder teknisk gennemgang nu, ikke senere."],
  ["Hvor mange mennesker er afhængige af den?", "Under fem: A. Afdelingen: B. Kunder: C."],
  ["Hvem ejer den, hvis bygherren stopper i morgen?", "Hvis svaret er ingen, er det den første ting, der skal på plads, uanset vej."],
  ["Sparer eller tjener den nok til at retfærdiggøre næste skridt?", "Sæt et groft tal på timerne, den sparer. Det tal fortæller dig, om en konsulentdag eller et byggeprojekt er en god handel."],
];

export default function FraPrototypeTilDrift() {
  return (
    <article>
      <div className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <h1 className={stil.h1}>Fra prototype til drift: hvad du gør, når appen virker (næsten)</h1>

          <p className={`${stil.lead} mt-6`}>
            I har bygget noget med AI. Det virker, teamet bruger det, og nogen har
            allerede spurgt, om resten af afdelingen kan få adgang. Tillykke, I er
            nået længere end de fleste. Nu kommer den del, ingen af demoerne
            forberedte jer på.
          </p>

          <div className={`${stil.lille} mt-6 space-y-1`}>
            <p>Opfølger på Field Notes № 02: guiden til vibe coding-værktøjerne</p>
            <p>
              Skrevet af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>{" "}
              · 6&nbsp;min læsning
            </p>
          </div>

          <p className={`${stil.broed} mt-10`}>
            I{" "}
            <a href="/field-notes/vibe-coding-guide" className={stil.link}>
              guiden til vibe coding-værktøjerne
            </a>{" "}
            skrev jeg, at værktøjerne får dig cirka 70 % af vejen. Det her er
            artiklen om de sidste 30 %. Ikke for at tage modet fra nogen, tværtimod:
            de fleste apps behøver aldrig at komme længere end til de 70 %, og det
            er helt fint. Men i det øjeblik din app bliver vigtig for andre end
            dig selv, er der nogle beslutninger, der er meget billigere at tage
            tidligt end sent.
          </p>
          <p className={broed}>
            Det her er ikke en teknisk artikel. Det er en beslutningsguide for
            dig, der leder et kommercielt team og nu står med et velfungerende
            hjemmebygget værktøj og spørgsmålet: hvad nu?
          </p>

          <section id="sidste-30" className="scroll-mt-24">
            <h2 className={`${h2} mt-16 md:mt-20`}>Hvad de sidste 30 % egentlig består af</h2>
            <p className={broed}>
              En prototype og et driftsklart værktøj ligner hinanden på overfladen.
              Forskellen ligger i alt det, man ikke ser, før det mangler:
            </p>
            <ul className={`${stil.raekker} mt-6`}>
              {sidste30.map((item) => (
                <li key={item[0]} className={raekke}>
                  <span className={fed}>{item[0]}</span> {item[1]}
                </li>
              ))}
            </ul>
            <p className={broed}>
              Ingen af de fire ting er svære at løse. De er kun dyre at opdage for
              sent.
            </p>
          </section>
        </div>
      </div>

      <section id="tre-veje" className={`bg-papir ${stil.kant} py-16 md:py-20 scroll-mt-16`}>
        <div className={kolonne}>
          <h2 className={h2}>De tre veje videre</h2>

          <ul className={`${stil.raekker} mt-8`}>
            {veje.map((v) => (
              <li
                key={v.bogstav}
                className="py-7 border-b border-ink/15 grid grid-cols-[2.25rem_minmax(0,1fr)] md:grid-cols-[3.5rem_minmax(0,1fr)] gap-x-3"
              >
                <p className="font-display font-semibold text-ink text-[1.4rem] md:text-[1.7rem] leading-[1.15]">
                  {v.bogstav}
                </p>
                <div>
                  <h3 className="font-display font-semibold tracking-[-0.015em] text-ink text-[1.4rem] md:text-[1.7rem] leading-[1.15]">
                    {v.navn}
                  </h3>
                  <p className={`${stil.etiket} mt-1.5`}>{v.undertitel}</p>
                  <p className={`${stil.broed} mt-3`}>{v.tekst}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={`${stil.kant} pt-16 md:pt-20 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <section id="signaler" className="scroll-mt-24">
            <h2 className={h2}>Signalerne, der betyder, at det er tid til at rykke</h2>
            <p className={broed}>
              Du behøver ikke overvåge noget. Der er fire helt konkrete øjeblikke,
              hvor du skal stoppe op og vælge vej:
            </p>
            <ul className={`${stil.raekker} mt-6`}>
              {signaler.map((item) => (
                <li key={item[0]} className={raekke}>
                  <span className={fed}>{item[0]}</span> {item[1]}
                </li>
              ))}
            </ul>

            <p className={`${stil.udsagn} mt-12`}>
              Reglen er enkel: jo flere mennesker og jo vigtigere data, jo mere
              voksen skal appen være. Og det er billigere at gøre den voksen i
              etaper end at redde den bagefter.
            </p>
          </section>

          <section id="fem-spoergsmaal" className="scroll-mt-24">
            <h2 className={`${h2} mt-16 md:mt-20`}>De fem spørgsmål, der afgør vejen</h2>
            <p className={broed}>
              Sæt jer sammen en halv time, dig og den, der har bygget appen, og
              svar ærligt på de her fem. Så ved I, hvilken vej I skal:
            </p>
            <ol className={`${stil.raekker} mt-6`}>
              {spoergsmaal.map((item, i) => (
                <li key={item[0]} className={`${raekke} grid grid-cols-[1.75rem_minmax(0,1fr)]`}>
                  <span className={fed}>{i + 1}.</span>
                  <span>
                    <span className={fed}>{item[0]}</span> {item[1]}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-16 pt-10 border-t-2 border-ink">
            <h2 className="font-display text-[1.6rem] md:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              De sidste 30 % er ikke en mur. Det er en beslutning.
            </h2>
            <p className={broed}>
              De fleste går i stå her, ikke fordi det er svært, men fordi ingen
              har fortalt dem, at der findes tre veje, og at den ene af dem er
              bare at lade appen være. Står I med en prototype og er i tvivl om
              vejen, så tag en halv times snak med mig om den. Det er præcis den
              slags beslutninger, jeg hjælper med.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="field-notes-fra-prototype-til-drift"
                className={stil.knap}
              >
                Book en snak
              </a>
              <a
                href="/field-notes/vibe-coding-guide"
                data-track-event="field_note_universe_click"
                data-track-target="guide-fra-drift"
                className={`font-sans text-[16px] ${stil.link}`}
              >
                Læs værktøjsguiden
              </a>
            </div>
          </div>

          <footer className={`${stil.lille} mt-16 space-y-4`}>
            <p>
              Bygger på research-grundlaget fra Field Notes № 02 (24 kilder, 2025-2026),
              heriblandt det tværgående fund at vibe coding-værktøjer bærer et produkt
              til cirka 60-70 % af produktionsklart, og at der findes et kommercielt
              marked for at redde fastkørte projekter. Fuld kildeliste:{" "}
              <a href="/field-notes/vibe-coding-guide" className={stil.link}>
                guiden til vibe coding-værktøjerne
              </a>
              .
            </p>
            <p>
              Skrevet af{" "}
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

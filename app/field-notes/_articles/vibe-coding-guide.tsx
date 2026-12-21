import type { Metadata } from "next";
import { stil } from "../../components/stil";

export const metadata: Metadata = {
  title: "Field Notes: Byg selv med AI, uden at kunne kode · SpAIke",
  description:
    "Du behøver ikke kunne kode for at bygge rigtige værktøjer til dit team. Jeg har gennemgået 20+ uafhængige tests af de fem største vibe coding-værktøjer og kogt det ned til en guide i almindeligt dansk: hvad de kan, hvad de koster, og hvor du skal starte.",
  openGraph: {
    title: "Byg selv med AI, uden at kunne kode: sådan vælger du det rigtige værktøj",
    description:
      "20+ uafhængige tests af Base44, Lovable, Replit, v0 og Bolt, oversat til almindeligt dansk for salgschefer, kundeservicechefer og alle andre uden teknisk baggrund.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/vibe-coding-guide",
  },
  twitter: {
    card: "summary",
    title: "Byg selv med AI, uden at kunne kode: sådan vælger du det rigtige værktøj",
    description:
      "20+ uafhængige tests af Base44, Lovable, Replit, v0 og Bolt, oversat til almindeligt dansk for folk uden teknisk baggrund.",
  },
};

/*
 * Designretning dec. 2026: artikel som /trappen. Smal læsekolonne, h2 pr. afsnit,
 * rækker med streg i stedet for kort, og tabellen på hvid grund. Lokale klasser
 * (bygget oven på stil.ts), fordi artiklerne deler dem, men ikke resten af sitet.
 */
const spalte = `${stil.laes} mx-auto w-full`;
const h2 =
  "font-display font-semibold tracking-[-0.02em] text-ink text-[1.9rem] md:text-[2.4rem] leading-[1.08]";
const afsnit = "mt-20 scroll-mt-24";
const broed = `${stil.broed} mt-5`;
const h3 = `${stil.h3} mt-10`;
const udsagn =
  "font-display font-medium tracking-[-0.01em] text-ink text-[1.35rem] md:text-[1.6rem] leading-[1.3]";

const indhold = [
  { href: "#hvad-kan-man-bygge", text: "Hvad kan man egentlig bygge?" },
  { href: "#base44", text: "Base44: det nemmeste sted at starte" },
  { href: "#lovable", text: "Lovable: det bedste valg for de fleste" },
  { href: "#replit", text: "Replit: mest kraft, mest bøvl" },
  { href: "#v0", text: "v0: kun til flotte skærmbilleder" },
  { href: "#bolt", text: "Bolt: svær at anbefale lige nu" },
  { href: "#sammenligning", text: "Det samlede overblik" },
  { href: "#tre-ting", text: "De tre ting, demoerne ikke fortæller dig" },
  { href: "#kom-i-gang", text: "Sådan kommer I i gang" },
];

const eksempler = [
  ["Mødeforberedelse på ét klik", "Indtast et kundenavn, og få en side der samler alt det vigtige før mødet: hvem de er, hvad der er sket sidst, hvad du bør spørge om."],
  ["Et prioriteringsoverblik til salget", "Et overblik der sorterer jeres kundeemner, så sælgerne ved hvem de skal ringe til først, i stedet for at gætte."],
  ["En tilbudsbygger", "En formular hvor du taster få ting ind og får et færdigt, ensartet tilbud ud i jeres egen skabelon. Slut med copy-paste-fejl."],
  ["Et overblik over sager der er gået i stå", "For kundeservice eller pipeline: se med det samme hvilke sager eller deals der ligger stille, før det bliver et problem."],
];

const kolonner = [
  "Sværhedsgrad (1-5)",
  "En hel app der virker",
  "Kan en udvikler overtage den senere?",
  "Betalt fra (ca.)",
  "Gratis at prøve",
];

const overblik = [
  ["Base44", "1", "Ja", "Nej, reelt ikke", "110 kr./md.", "Ja"],
  ["Lovable", "2", "Ja", "Ja", "175 kr./md.", "Ja"],
  ["Replit", "4", "Ja", "Delvist", "175 kr./md. + forbrug", "Begrænset"],
  ["v0", "4", "Nej, kun skærmbilleder", "Delvist", "210 kr./md.", "Ja"],
  ["Bolt", "3", "Ja, med bøvl", "Ja", "175 kr./md.", "Ja"],
];

const skridt = [
  ["Find 2-3 kolleger, der har lyst.", "Interesse slår titel. De bedste hold blander en, der ejer problemet, med en, der er nysgerrig på værktøjerne."],
  ["Vælg et lille, irriterende hverdagsproblem.", "Ikke jeres største strategiske udfordring, men det dér, der koster en time hver uge. Mangler I inspiration, ligger der 17 konkrete idéer i idékataloget, eller chat med case-finderen og få et bud skræddersyet til jer."],
  ["Beskriv opgaven, som om du forklarer den til en ny kollega.", "Hvad skal værktøjet kunne, hvem skal bruge det, hvordan ser en god dag ud med det? Jo mere konkret beskrivelse, jo bedre resultat. Det var det tydeligste mønster i alle tests."],
  ["Brug en eftermiddag i Base44 og Lovable, gratis.", "Giv begge værktøjer den samme opgave, og se hvad der sker. Det er den hurtigste måde at forstå, hvad det her kan, og det koster ingenting."],
  ["Vil I have flere med: hold en AI-innovationsdag.", "Én dag, ét problem, et lille team, og en fungerende løsning I selv har bygget. Det er den hurtigste måde at få en hel organisation til at forstå, hvad der er muligt."],
];

const kilder = [
  ["Aquavoice: Vibe Coding Showdown (6 værktøjer, samme prompt)", "https://aquavoice.com/blog/vibe-coding-showdown-2025-base44-vs-replit-vs-bolt-vs-loveable-vs-rork-vs-v0"],
  ["Technically.dev: samme app i 4 værktøjer, marts 2026", "https://technically.dev/posts/vibe-coding-tool-comparison"],
  ["Head-to-head: Lovable vs Base44 vs Bolt (video)", "https://www.youtube.com/watch?v=GfnkxLb41ZM"],
  ["The Tool Nerd: 6 måneders hands-on med Replit, Bolt og Lovable", "https://www.thetoolnerd.com/p/replit-vs-bolt-vs-lovable-2025-handson-review-thetoolnerd"],
  ["Zapier: Lovable vs Bolt vs Replit, opdateret juli 2026", "https://zapier.com/blog/lovable-vs-bolt/"],
  ["Anna Arteeva: AI prototyping stack for PM'er og designere", "https://annaarteeva.medium.com/choosing-your-ai-prototyping-stack-lovable-v0-bolt-replit-cursor-magic-patterns-compared-9a5194f163e9"],
  ["InfoWorld: Replits prisproblemer", "https://www.infoworld.com/article/4059876/replit-update-sparks-developers-dissatisfaction-over-pricing.html"],
  ["Superdesign: v0-review med bruger-erfaringer, juni 2026", "https://superdesign.dev/blog/v0-review"],
  ["EntreResource: Lovable efter 100+ timer", "https://entreresource.com/loveable-ai/"],
  ["Altar.io: landskabsoverblik inkl. begrænsninger og sikkerhed", "https://altar.io/lovable-vs-bolt-vs-v0-vs-replit-vs-base44/"],
];

/** Dommen over ét værktøj: hvem det passer til, pris og sværhedsgrad som rækker. */
function Fakta({ hvis, tekst, pris, niveau }: { hvis: string; tekst: string; pris: React.ReactNode; niveau: string }) {
  const raekke = "grid grid-cols-1 sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 gap-y-0.5 py-3.5 border-b border-ink/15";
  return (
    <dl className="m-0 mt-7 border-t-2 border-ink font-sans text-[16px] leading-[1.6]">
      <div className={raekke}>
        <dt className="font-semibold text-ink">{hvis}</dt>
        <dd className="m-0 text-ink-soft">{tekst}</dd>
      </div>
      <div className={raekke}>
        <dt className="font-semibold text-ink">Pris</dt>
        <dd className="m-0 text-ink-soft">{pris}</dd>
      </div>
      <div className={raekke}>
        <dt className="font-semibold text-ink">Sværhedsgrad</dt>
        <dd className="m-0 text-ink-soft">{niveau}</dd>
      </div>
    </dl>
  );
}

export default function VibeCodingGuide() {
  return (
    <article className="pt-12 md:pt-16">
      <div className={stil.kant}>
        <div className={spalte}>
          <h1 className={stil.h1}>Byg selv med AI, uden at kunne kode: sådan vælger du det rigtige værktøj</h1>
          <p className={`${stil.lead} mt-6`}>
            Skriv på almindeligt dansk hvad du gerne vil have, og få et fungerende
            værktøj tilbage. Det er ikke fremtidssnak, det virker nu. Jeg har
            gennemgået 20+ uafhængige tests af de fem største værktøjer og oversat
            det hele til en guide for folk uden teknisk baggrund.
          </p>
          <p className={`${stil.lille} mt-6`}>
            Researchet og skrevet af{" "}
            <a href="https://spaike.dk" className={stil.link}>
              SpAIke
            </a>{" "}
            · 8&nbsp;min læsning
            <span className="block mt-1">
              Research: 24 kilder, heraf 6 sammenlignende hands-on-tests · 2025-2026 · Alle priser tjekket hos
              leverandørerne selv, 11. juli 2026
            </span>
          </p>

          {/* INDLEDNING */}
          <div className="mt-10">
            <p className={broed}>
              Vibe coding er det nye ord for noget ret simpelt: du beskriver med
              dine egne ord, hvad du gerne vil have bygget, og et AI-værktøj
              bygger det for dig, mens du kigger på. Et prioriteringsoverblik til
              salgsteamet. En lille app der laver mødeforberedelsen for dig. Et
              værktøj der samler de tal, du alligevel sidder og klipper sammen i
              Excel hver fredag. Den slags kan du bygge selv nu, på en eftermiddag,
              uden at kunne kode.
            </p>
            <p className={broed}>
              Denne guide er skrevet til dig, der leder eller sidder i et
              kommercielt team: salg, kundeservice, customer success, marketing.
              Du behøver ikke vide noget som helst teknisk på forhånd. Det eneste,
              du skal have med, er et problem fra din egen hverdag, der irriterer
              dig nok til at bruge en eftermiddag på det.
            </p>
            <p className={broed}>
              Én ærlig forventningsafstemning, før vi går i gang, for det er det
              vigtigste fund på tværs af alle tests: værktøjerne får dig cirka 70 %
              af vejen. Den første fungerende version, noget du kan vise kollegerne
              og bruge internt: helt realistisk. Et system, som kunder skal logge
              ind i og betale penge igennem: dér skal du have teknisk hjælp til det
              sidste stykke. Går du i gang med den forventning, bliver du positivt
              overrasket i stedet for skuffet.
            </p>
          </div>

          {/* INDHOLD */}
          <nav aria-label="Indhold" className="mt-14">
            <p className={stil.etiket}>I denne udgave</p>
            <ul className="list-none m-0 p-0 mt-3 border-t-2 border-ink">
              {indhold.map((item) => (
                <li key={item.href} className="border-b border-ink/15">
                  <a
                    href={item.href}
                    className="block py-2.5 font-sans text-[16.5px] leading-[1.4] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ============ HVAD KAN MAN BYGGE ============ */}
          <section className={afsnit} id="hvad-kan-man-bygge">
            <h2 className={h2}>Hvad kan man egentlig bygge?</h2>
            <p className={broed}>
              Det sværeste er ofte at se, hvad der overhovedet er muligt. Her er
              fire eksempler på ting, kommercielle teams har bygget med de her
              værktøjer, typisk på en halv til en hel dag:
            </p>
            <ul className={`${stil.raekker} mt-6`}>
              {eksempler.map((item) => (
                <li key={item[0]} className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
                  <span className="font-semibold text-ink">{item[0]}.</span> {item[1]}
                </li>
              ))}
            </ul>
            <p className={broed}>
              Jeg har samlet 17 konkrete idéer som denne slags, fordelt på salg,
              kundeservice, marketing og onboarding, i{" "}
              <a
                href="/ai-innovationsdag/ideer"
                data-track-event="field_note_universe_click"
                data-track-target="idekatalog"
                className={stil.link}
              >
                idékataloget
              </a>
              . Og er du i tvivl om, hvor I skulle starte, kan du{" "}
              <a
                href="/ai-innovationsdag#vaerktoej"
                data-track-event="field_note_universe_click"
                data-track-target="case-finder"
                className={stil.link}
              >
                chatte med min case-finder
              </a>
              : den stiller dig et par spørgsmål om jeres hverdag og giver dig et
              konkret bud på, hvad der ville give mest værdi at bygge først.
            </p>
          </section>

          {/* ============ BASE44 ============ */}
          <section className={afsnit} id="base44">
            <h2 className={h2}>Base44: det nemmeste sted at starte</h2>
            <p className={broed}>
              Base44 er det mest begyndervenlige værktøj af dem alle. Du skriver,
              hvad du vil have, og alt det praktiske følger bare med: dine kolleger
              kan logge ind, appen kan huske det, I taster ind, og den ligger klar
              på nettet med det samme. I den mest grundige sammenlignende test jeg
              fandt (seks værktøjer fik nøjagtig samme opgave) var Base44 det
              eneste, hvor alt bare virkede i første forsøg.
            </p>
            <p className={broed}>
              Der er én ting, du skal vide, inden du vælger den: en app bygget i
              Base44 bliver boende hos Base44. Hvis den en dag bliver så vigtig,
              at I vil have en udvikler til at bygge videre på den, kan den ikke
              rigtig flytte med. Så skal den bygges forfra. For interne værktøjer,
              der bare skal virke, er det sjældent et problem. For noget, der kan
              vokse sig stort, er det værd at tænke over fra start.
            </p>
            <Fakta
              hvis="Vælg Base44 hvis"
              tekst="Du vil have den nemmeste start overhovedet og bygger et internt værktøj til dig selv eller teamet. Bare gå i gang, det er gratis at prøve."
              pris="Gratis at prøve (25 beskeder om måneden) · Betalt fra ca. 110 kr./md."
              niveau="1 af 5"
            />
          </section>

          {/* ============ LOVABLE ============ */}
          <section className={afsnit} id="lovable">
            <h2 className={h2}>Lovable: det bedste valg for de fleste</h2>
            <p className={broed}>
              Lovable er det værktøj, jeg vil pege på for de fleste. Det laver de
              flotteste og mest gennemførte resultater i testene, og det har én
              afgørende fordel: det, Lovable bygger til dig, er dit. Bliver appen
              en dag vigtig nok til, at en udvikler skal overtage og bygge videre,
              kan det lade sig gøre uden at starte forfra. Et bureau, der testede
              begge, sagde det meget præcist: til alt, der skal leve videre, vender
              de altid tilbage til Lovable.
            </p>
            <p className={broed}>
              Ulemperne er ærligt beskrevet af folk, der har brugt det meget: på
              store projekter kan værktøjet miste overblikket og komme til at
              ødelægge noget, det selv har bygget, og så bruger man penge på at
              rette frem og tilbage. Rådet fra de erfarne: hold dine første
              projekter små og afgrænsede, så er Lovable en fornøjelse.
            </p>
            <Fakta
              hvis="Vælg Lovable hvis"
              tekst="Du vil bygge noget, der skal bruges af flere end dig selv, og som måske skal leve videre og vokse. Den bedste balance mellem nemt nu og frit senere."
              pris="Gratis at prøve (5 forsøg om dagen) · Betalt fra ca. 175 kr./md."
              niveau="2 af 5"
            />
          </section>

          {/* ============ REPLIT ============ */}
          <section className={afsnit} id="replit">
            <h2 className={h2}>Replit: mest kraft, mest bøvl</h2>
            <p className={broed}>
              Replit kan mere end de andre og vandt den grundigste tekniske
              sammenligning. Men det føles som at træde ind i et værksted for
              udviklere, og for dig, der bare vil have noget bygget, er det
              overvældende. Vigtigst: prisen er uforudsigelig. Replit tager
              betaling efter, hvor meget arbejde AI&apos;en laver, og den har det
              med at lave mere, end du bad om. Brugere fortæller om at have brugt
              en tredjedel af månedsbudgettet på en enkelt aften, og aktive brugere
              ender ofte med regninger på 700-2.000 kr. om måneden oveni
              abonnementet.
            </p>
            <Fakta
              hvis="Vælg Replit hvis"
              tekst="Der sidder en i teamet, der har prøvet lidt af det her før og har lyst til mere kraft. Ellers: start et af de andre steder."
              pris="Gratis at prøve (begrænset) · Betalt fra ca. 175 kr./md. plus forbrug, og forbruget skal man holde øje med"
              niveau="4 af 5"
            />
          </section>

          {/* ============ V0 ============ */}
          <section className={afsnit} id="v0">
            <h2 className={h2}>v0: kun til flotte skærmbilleder</h2>
            <p className={broed}>
              v0 laver de flotteste skærmbilleder af dem alle, og det går
              lynhurtigt: fire minutter i en af testene. Men det er også alt, hvad
              den laver. Det, der kommer ud, ser ud som en færdig app, men der er
              ikke noget bagved: den kan ikke huske det, man taster ind, og ingen
              kan logge ind. I den store sammenlignende test blev v0&apos;s
              resultat beskrevet som &ldquo;flot, men virkede overhovedet
              ikke&rdquo;. Skal du overbevise ledelsen om en idé med noget, der
              ligner den færdige løsning, er den perfekt. Skal værktøjet bruges i
              hverdagen, skal du kigge på de andre.
            </p>
            <Fakta
              hvis="Vælg v0 hvis"
              tekst="Du skal sælge en idé internt og vil vise, hvordan løsningen kunne se ud, i stedet for at beskrive den i PowerPoint."
              pris="Gratis at prøve (op til 7 beskeder om dagen) · Betalt fra ca. 210 kr./md."
              niveau="4 af 5"
            />
          </section>

          {/* ============ BOLT ============ */}
          <section className={afsnit} id="bolt">
            <h2 className={h2}>Bolt: svær at anbefale lige nu</h2>
            <p className={broed}>
              Bolt er hurtig at komme i gang med, men den klarede sig konsekvent
              dårligst i de sammenlignende tests: login der ikke virkede, fejl ved
              første forsøg, og ønsker der bare aldrig blev bygget. I en test med
              point fik den 6 ud af 15, hvor Lovable og Base44 begge fik 13. Det
              kan sagtens ændre sig, værktøjerne udvikler sig hurtigt, men lige nu
              er der ingen grund til at starte her, når de andre findes.
            </p>
            <Fakta
              hvis="Vælg Bolt hvis"
              tekst="Du er nysgerrig og vil eksperimentere. Ikke hvis du skal have noget til at virke første gang."
              pris="Gratis at prøve · Betalt fra ca. 175 kr./md."
              niveau="3 af 5"
            />
          </section>
        </div>
      </div>

      {/* ============ SAMMENLIGNING (hvid grund, bredere end læsekolonnen) ============ */}
      <section className={`${stil.baandHvid} ${stil.kant} mt-20 py-16 md:py-20 scroll-mt-16`} id="sammenligning">
        <div className="max-w-[64rem] mx-auto w-full">
          <h2 className={h2}>Det samlede overblik</h2>
          <table className="w-full border-collapse mt-8 font-sans text-left block lg:table">
            <thead className="hidden lg:table-header-group">
              <tr className="border-b-2 border-ink">
                <th scope="col" className="py-3 pr-4 text-[14.5px] font-semibold text-ink align-bottom">
                  <span className="sr-only">Værktøj</span>
                </th>
                {kolonner.map((k) => (
                  <th
                    key={k}
                    scope="col"
                    className={`py-3 px-4 last:pr-0 text-[14.5px] leading-[1.3] font-semibold text-ink align-bottom ${
                      k.length < 24 ? "whitespace-nowrap" : ""
                    }`}
                  >
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="block lg:table-row-group border-t-2 border-ink lg:border-t-0">
              {overblik.map((row) => (
                <tr key={row[0]} className="block lg:table-row py-5 lg:py-0 border-b border-ink/15">
                  <th
                    scope="row"
                    className="block lg:table-cell lg:py-4 pr-4 font-display font-semibold text-[1.35rem] lg:text-[1.25rem] leading-[1.2] text-ink align-baseline"
                  >
                    {row[0]}
                  </th>
                  {row.slice(1).map((cell, j) => (
                    <td
                      key={kolonner[j]}
                      className="flex lg:table-cell justify-between gap-6 pt-2 lg:py-4 lg:px-4 lg:last:pr-0 text-[16px] leading-[1.4] text-ink-soft align-baseline"
                    >
                      <span aria-hidden="true" className="lg:hidden text-muted">
                        {kolonner[j]}
                      </span>
                      <span className="text-right lg:text-left text-ink lg:text-ink-soft">{cell}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`${stil.lille} mt-5`}>
            Priser tjekket hos leverandørerne 11. juli 2026, omregnet fra USD.
            De ændrer sig ofte.
          </p>
        </div>
      </section>

      <div className={stil.kant}>
        <div className={spalte}>
          {/* ============ TRE TING ============ */}
          <section className="mt-16 md:mt-20 scroll-mt-24" id="tre-ting">
            <h2 className={h2}>De tre ting, demoerne ikke fortæller dig</h2>

            <h3 className={h3}>1. Du betaler pr. forsøg, ikke pr. resultat</h3>
            <p className={broed}>
              Alle værktøjerne sælger dig et antal forsøg om måneden, og et forsøg
              tæller, uanset om det lykkedes. Beder du værktøjet rette en fejl, og
              det ikke virker, har det stadig kostet et forsøg. En simpel app
              koster typisk 70-100 kr. at bygge færdig. Men rammer du et problem,
              AI&apos;en ikke kan løse, kan det løbe op. Mit råd: har du prøvet at
              rette det samme problem fem gange uden held, så stop. Det er
              billigere at spørge et menneske end at blive ved med at trykke på
              knappen.
            </p>

            <h3 className={h3}>2. Det nemmeste værktøj at starte i er det sværeste at forlade</h3>
            <p className={broed}>
              Stil ét spørgsmål, før du vælger: hvis det her bliver vigtigt for
              os, kan vi så tage det med os videre? Med Lovable er svaret ja: det
              byggede er jeres og kan overdrages til en udvikler. Med Base44 er
              svaret reelt nej: appen bliver boende hos dem. Det gør ikke Base44
              til et dårligt valg, det er stadig det nemmeste sted at starte. Men
              vælg med åbne øjne: der findes et dokumenteret eksempel, hvor det
              kostede seks ugers arbejde at flytte en app, der var bygget på tre
              måneder.
            </p>

            <h3 className={h3}>3. Persondata og betalinger kræver et ekstra sæt øjne</h3>
            <p className={broed}>
              I en af testene byggede et af værktøjerne en app med et hul, hvor
              uvedkommende i princippet kunne se de data, der lå i den. Værktøjets
              egen kontrolfunktion opdagede det selv bagefter. Konklusionen er
              ikke, at du skal lade være. Byg løs på interne værktøjer med
              ufarlige data. Men skal appen håndtere kundedata, persondata eller
              penge, så få en teknisk person til at kigge den igennem, før den
              slippes løs. Det er en times arbejde, der kan spare dig for en rigtig
              dårlig dag.
            </p>

            <p className={`${udsagn} mt-12`}>
              Der findes firmaer, der lever af at redde folks fastkørte AI-byggede
              apps, til priser op til 50.000 kr. Det siger alt om, hvor de sidste
              30 % af arbejdet ligger, og hvorfor det betaler sig at starte småt.
            </p>
          </section>

          {/* ============ KOM I GANG ============ */}
          <section className={afsnit} id="kom-i-gang">
            <h2 className={h2}>Sådan kommer I i gang</h2>
            <p className={broed}>
              Du behøver ikke et projekt, et budget eller ledelsens godkendelse
              for at tage første skridt. Sådan her ville jeg gøre:
            </p>
            <ol className={`${stil.raekker} mt-6`}>
              {skridt.map((item, i) => (
                <li
                  key={item[0]}
                  className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft"
                >
                  <span className="font-semibold text-ink">{i + 1}.</span>
                  <span>
                    <span className="font-semibold text-ink">{item[0]}</span> {item[1]}
                  </span>
                </li>
              ))}
            </ol>
            <p className={broed}>
              Til punkt 2: se{" "}
              <a
                href="/ai-innovationsdag/ideer"
                data-track-event="field_note_universe_click"
                data-track-target="idekatalog-playbook"
                className={stil.link}
              >
                idékataloget
              </a>{" "}
              eller{" "}
              <a
                href="/ai-innovationsdag#vaerktoej"
                data-track-event="field_note_universe_click"
                data-track-target="case-finder-playbook"
                className={stil.link}
              >
                case-finderen
              </a>
              . Til punkt 5: læs om{" "}
              <a
                href="/ai-innovationsdag"
                data-track-event="field_note_universe_click"
                data-track-target="innovationsdag"
                className={stil.link}
              >
                AI-innovationsdagen
              </a>
              , eller kør den selv med{" "}
              <a
                href="/ai-innovationsdag/guide"
                data-track-event="field_note_universe_click"
                data-track-target="diy-guide"
                className={stil.link}
              >
                min gratis gør-det-selv-guide
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      {/* ============ AFSLUTNING (hvid grund; siden slutter med det fælles navy bånd) ============ */}
      <section className={`${stil.baandHvid} ${stil.kant} mt-20 py-16 md:py-20`}>
        <div className={spalte}>
          <h2 className={h2}>Barrieren er ikke teknik længere. Det er at komme i gang.</h2>
          <p className={broed}>
            Den hurtigste vej til at forstå, hvad det her kan for jeres
            forretning, er ikke flere artikler. Det er en dag, hvor jeres eget
            team bygger en løsning på et problem fra jeres egen hverdag, og går
            hjem med både løsningen og troen på, at de kan. Det er præcis, hvad
            en AI-innovationsdag er.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-8">
            <a
              href="/ai-innovationsdag"
              data-track-event="field_note_universe_click"
              data-track-target="innovationsdag-closer"
              className={stil.knap}
            >
              Se AI-innovationsdagen
            </a>
            <a
              href="https://calendly.com/michael-spaike/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location="field-notes-vibe-coding-guide"
              className={`font-sans text-[17px] ${stil.link}`}
            >
              Book en snak
            </a>
          </div>
        </div>
      </section>

      {/* ============ KILDER ============ */}
      <div className={`${stil.kant} py-14 md:py-16`}>
        <footer className={`${spalte} ${stil.lille}`}>
          <p>
            Guiden bygger på 20+ uafhængige hands-on-kilder fra 2025-2026, heriblandt
            seks tests hvor samme person byggede samme app i flere værktøjer. De
            vigtigste:
          </p>
          <ul className="list-none m-0 p-0 mt-4 space-y-1.5">
            {kilder.map(([label, url]) => (
              <li key={url}>
                <a
                  href={url}
                  data-umami-event="field_note_source_click"
                  data-umami-event-source={label}
                  className="text-ink-soft underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5">
            Researchet, verificeret og skrevet af{" "}
            <a href="https://spaike.dk" className={stil.link}>
              SpAIke
            </a>{" "}
            · Commercial impact, drevet af AI.
          </p>
        </footer>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "AI-agenter til landinspektører · SpAIke",
  description:
    "De sager der stjæler tiden hos en landinspektør, servitutredegørelser, arkivundersøgelser, tilladelser, tilbud, er dem en AI-agent kan tage det tunge i. Konkrete agenter til den matrikulære hverdag.",
  openGraph: {
    title: "AI-agenter til landinspektører",
    description:
      "Konkrete AI-agenter til servitutredegørelser, matrikulære sager, skelforretninger, LER og tilbud. Agenten forbereder, landinspektøren står inde for det.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/brancher/landinspektorer",
  },
};

const tasks = [
  {
    title: "Matrikulære sager",
    body: "Udstykning, arealoverførsel, sammenlægning, ejendomsberigtigelse. Hele sagsgangen fra bestilling til registrering i Matriklen via MIA.",
    pain: "Tungt: arkivundersøgelse, koordinering af tilladelser og erklæringer, gentagen dokumentproduktion.",
  },
  {
    title: "Tinglysning og servitutter",
    body: "Servitutredegørelser, deklarationer, stedfæstelse af servitutter med GML og tinglysningsrids efter 2009.",
    pain: "Tungt: at læse mange scannede, gamle, ofte håndskrevne servitutdokumenter og koge dem ned til et overblik.",
  },
  {
    title: "Skelforretninger",
    body: "Officiel, retligt bindende fastlæggelse af omtvistede skel. Indkaldelse af naboer, gennemgang af kort og gamle opmålinger, skriftlig erklæring.",
    pain: "Tungt: mødeforberedelse, sammenstilling af historisk materiale, formalia med 8-ugers-fristen.",
  },
  {
    title: "Opmåling, drone og 3D",
    body: "GNSS, totalstation, dronefotogrammetri, laserscanning. Terrænmodeller, volumen, as-built, monitorering over tid.",
    pain: "Tungt: efterbehandling af rådata og punktskyer til tegninger, modeller og kundevendte rapporter.",
  },
  {
    title: "Ejerlejligheder og ejendomsdannelse",
    body: "Opdeling i ejerlejligheder, fordelingstal, bygning på fremmed grund, ideelle anparter.",
    pain: "Tungt: arealberegninger, fordelingstal og mange formkrav pr. opdeling.",
  },
  {
    title: "LER og gravegrundlag",
    body: "Ledningsregistrering og graveforespørgsler i LER 2.0. Samle ledningsejersvar til ét gravegrundlag.",
    pain: "Tungt: at tolke og sammenstille svar fra mange ejere i vidt forskellige formater.",
  },
  {
    title: "Rådgivning og myndighed",
    body: "Byggemodning, lokalplaner, ekspropriation, lodsejerforhandling, situationsplaner til projektering.",
    pain: "Tungt: parts- og lodsejeradministration, mange breve og koordination med myndigheder.",
  },
  {
    title: "Det tværgående",
    body: "Tilbud, sagsoprettelse, kvalitetssikring før indsendelse, statusmails, mødereferater, fakturering.",
    pain: "Tungt: tilbud fra bunden hver gang, KS-tjeklister og gentagen kundekommunikation.",
  },
];

type Agent = { kerne?: boolean; live?: string; name: string; rammer: string; what: string; value: string };

const agents: Agent[] = [
  {
    kerne: true,
    name: "Servitut-analytikeren",
    rammer: "servitutredegørelse og servitutundersøgelse",
    what: "Den læser tingbogsattesten og alle de tilknyttede servitutdokumenter, også de gamle, scannede og håndskrevne. Den finder de enkelte byrder og rettigheder, hvem de gælder for, og hvad de betyder for det konkrete projekt, og leverer et struktureret udkast til servitutredegørelse med risikoflag og henvisning til det sted i akten, hvor byrden står. Landinspektøren gennemgår og godkender.",
    value:
      "Timers dokumentlæsning pr. ejendom bliver til minutter, og risikoen for at overse en relevant byrde falder markant. På et større projekt med mange matrikler er det forskellen på dage og uger.",
  },
  {
    name: "Arkiv-graveren",
    rammer: "arkivundersøgelse i Matriklen og Tingbogen",
    what: "Den samler historiske matrikelkort, tidligere sager og målebladsdata for en ejendom til ét sagsresumé med de relevante holdepunkter for skel og rettigheder, så I ikke starter hver gamle sag med at grave manuelt.",
    value:
      "Skærer research-tiden på gamle og landbrugsejendomme, hvor timerne i dag løber løbsk, fordi dokumentationen er ufuldstændig.",
  },
  {
    name: "Sagsstyreren",
    rammer: "hele den matrikulære sagsgang",
    what: "Den opretter sagen ud fra bestillingen, genererer en tjekliste over hvad netop denne sagstype kræver (arkivundersøgelse, tilladelser, erklæringer, underskrifter) målt mod Geodatastyrelsens krav, og holder styr på frister og manglende dokumenter frem til indsendelse i MIA.",
    value:
      "Intet falder mellem stolene, og koordineringsadministrationen på tværs af parter bliver til et levende overblik i stedet for huskesedler.",
  },
  {
    name: "Tilladelses-jægeren",
    rammer: "indhentning af tilladelser og erklæringer",
    what: "Den finder ud af, hvilke myndighedstilladelser en konkret sagstype kræver (kommune efter udstykningsloven, landbrug, vej, panthaver), udkaster ansøgnings- og følgebreve i jeres sprog og holder styr på, hvad der er sendt, og hvad der mangler svar på.",
    value:
      "Fjerner gentagen brevskrivning og manuel opfølgning, som i dag trækker sager i langdrag.",
  },
  {
    name: "Plan- og zone-tjekkeren",
    rammer: "indledende gennemførlighed før udstykning og arealoverførsel",
    what: "Den slår lokalplan, kommuneplan, zonestatus, landbrugspligt og tinglyste byrder op for en ejendom og opsummerer, om den ønskede ændring overhovedet kan lade sig gøre, før der bruges timer på sagen.",
    value:
      "Et hurtigt, kvalificeret ja eller nej til kunden fra dag ét, i stedet for at opdage en showstopper halvvejs inde.",
  },
  {
    name: "Skelforretnings-assistenten",
    rammer: "skelforretninger",
    what: "Den forbereder sagen: indkaldelsesbreve til de berørte naboer, sammenstilling af matrikelkort, luftfotos og tidligere opmålinger til ét beslutningsgrundlag, og et udkast til landinspektørens skriftlige erklæring inklusive formalia om 8-ugers-fristen.",
    value:
      "Mindre manuel mødeforberedelse og dokumentproduktion i en sagstype, der ellers er tung og tidskrævende.",
  },
  {
    name: "LER-tolken",
    rammer: "graveforespørgsler og ledningssvar i LER 2.0",
    what: "Den samler og normaliserer ledningsejersvarene, der kommer i mange forskellige formater, til ét samlet gravegrundlag med risikoflag og en liste over hvem der mangler at svare.",
    value:
      "Fjerner den manuelle sammenstilling og giver en tydeligere, hurtigere gravevejledning.",
  },
  {
    name: "Ejerlejligheds-regnemaskinen",
    rammer: "ejerlejlighedsopdeling og fordelingstal",
    what: "Den beregner fordelingstal og arealer ud fra opmåling og tegninger, tjekker formkravene (mindst to lejligheder, bygning på fremmed grund) og udkaster ejerlejlighedsfortegnelsen.",
    value:
      "Færre regnefejl og hurtigere opdeling, i en opgave hvor formkravene er talrige.",
  },
  {
    name: "Punktsky-rapportøren",
    rammer: "drone, laserscanning og 3D-leverancer",
    what: "Den laver volumen- og mængdeberegninger, resuméer af terrænmodeller og kundevendte målerapporter ud fra de behandlede data, og sammenligner monitoreringsmålinger over tid.",
    value:
      "Skærer efterbehandlings- og rapporttiden på de opmålingsopgaver, der ellers hober sig op efter feltarbejdet.",
  },
  {
    name: "Kvalitetssikreren",
    rammer: "KS af sager før indsendelse i MIA",
    what: "Den kører sagen mod Geodatastyrelsens tjekliste og flagger manglende erklæringer, uunderskrevne dokumenter og inkonsistente arealer, før sagen sendes.",
    value:
      "Færre afviste sager og genindsendelser, og en mere ensartet kvalitet på tværs af medarbejdere.",
  },
  {
    name: "Tilbuds-agenten",
    rammer: "tilbud og prissætning",
    what: "Ud fra kundens forespørgsel, sagstypen og ejendommens kompleksitet (alder, landzone, uklare skel) foreslår den scope, estimat og et færdigt tilbudsudkast i firmaets sprog, og markerer de kompleksitets-røde flag tidligt.",
    value:
      "Hurtigere og mere ensartede tilbud på opgaver, der sjældent er ens, og en tidlig fornemmelse af, hvor de dyre overraskelser gemmer sig.",
  },
  {
    name: "Møde- og markreferenten",
    rammer: "nabo-, lodsejer- og kundemøder samt markbesøg",
    what: "Landinspektøren dikterer efter et møde eller besøg, og agenten laver et struktureret referat med aftaler, ansvar og næste skridt, koblet til den rigtige sag.",
    value:
      "Intet tabes fra marken, og referater skrives ikke længere i hånden om aftenen.",
  },
  {
    name: "Kunde-kommunikatøren",
    rammer: "status og kundekommunikation gennem lange sager",
    what: "Den udkaster proaktive statusmails i firmaets tone (“din sag afventer nu kommunens tilladelse, forventet svar i uge X”), så kunden holdes opdateret uden at I skal huske det.",
    value:
      "Færre “hvor er min sag?”-henvendelser og en mærkbart bedre kundeoplevelse gennem sager, der kan trække ud i måneder.",
  },
];

const steps = [
  {
    etiket: "Data",
    title: "Bliver i jeres systemer",
    body: "Agenterne arbejder oven på jeres egne dokumenter, journal og kortdata. Følsomme data forlader ikke jeres kontrol, og løsningen kan hostes på dansk grund efter behov.",
  },
  {
    etiket: "Kontrol",
    title: "Landinspektøren står inde for det",
    body: "Agenten forbereder, sammenstiller og markerer usikkerhed. Den træffer ikke de faglige eller juridiske afgørelser. I gennemgår og godkender, før noget bruges i en sag.",
  },
  {
    etiket: "Start",
    title: "Én agent, ét reelt problem",
    body: "Vi starter med den opgave, der gør mest ondt i jeres hverdag, bygger den færdig og får den i drift, før vi udvider. Ingen stor platform, I skal tro på i blinde.",
  },
];

/*
 * Skjult brancheside (kun direkte link, se docs/design-retning-2026-12.md).
 * Fire afsnit med hver sin opbygning: opgaverne som tabel på hvid grund,
 * agenterne som rækker med streg imellem, tryghed som to spalter, og sidens
 * egen opfordring på mineral, så den ikke står som navy lige over NaesteSkridt.
 */
const fed = "font-semibold text-ink";
const celle = "block lg:table-cell align-top p-0 lg:py-5 font-sans text-[16px] leading-[1.55]";
const toSpalter = "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-x-16";

export default function Landinspektorer() {
  return (
    <>
      <Header />
      <main>
        <section className={`${stil.kant} pt-12 md:pt-20 pb-16 md:pb-24`}>
          <p className={stil.etiket}>AI-agenter til landinspektørvirksomheder</p>
          <h1 className={`${stil.h1} mt-4 max-w-[17em]`}>De sager, der stjæler jeres tid, er dem en agent kan tage det tunge i</h1>
          <div className={`${stil.laes} mt-8 space-y-4`}>
            <p className={stil.lead}>
              Servitutredegørelser, arkivundersøgelser, tilladelser, tilbud,
              sagsdokumentation. Meget af en landinspektørs uge går med at læse
              gamle dokumenter, samle papirer og skrive det samme igen. Det er
              præcis den slags arbejde, en veldefineret AI-agent kan aflaste, uden
              at give slip på den faglige kontrol.
            </p>
            <p className={stil.lead}>
              Herunder har jeg oversat det til jeres fag: de faktiske opgaver i en
              matrikulær hverdag, og de konkrete agenter, der rammer dem. Agenten
              forbereder, sammenstiller og markerer usikkerhed. Landinspektøren
              vurderer og står inde for resultatet.
            </p>
          </div>
        </section>

        <section className={`bg-papir ${stil.kant} py-16 md:py-24`}>
          <div className={stil.laes}>
            <h2 className={stil.h2}>Jeg har kortlagt opgaverne, før jeg foreslår løsninger</h2>
            <p className={`${stil.lead} mt-5`}>
              En privatpraktiserende landinspektør lever i et krydsfelt af
              matrikulær eneret, tinglysning, opmåling og rådgivning. Det er de her
              opgaver, der fylder, og hvor det manuelle arbejde gemmer sig.
            </p>
          </div>
          <table className="w-full mt-10 md:mt-12 border-collapse border-t-2 border-ink text-left">
            <caption className="sr-only">Opgaverne i en landinspektørs hverdag, og hvad der er tungt ved hver</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Opgave</th>
                <th scope="col">Hvad den består af</th>
                <th scope="col">Det tunge</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((t) => (
                <tr key={t.title} className="block lg:table-row py-5 lg:py-0 border-b border-ink/15">
                  <th
                    scope="row"
                    className="block lg:table-cell align-top p-0 lg:py-5 lg:pr-10 lg:w-[27%] font-display font-semibold text-[1.3rem] leading-[1.2] tracking-[-0.01em] text-ink [text-wrap:balance]"
                  >
                    {t.title}
                  </th>
                  <td className={`${celle} mt-2 lg:mt-0 lg:pr-10 text-ink-soft max-w-[44rem]`}>{t.body}</td>
                  <td className={`${celle} mt-2 lg:mt-0 lg:w-[32%] text-ink-soft max-w-[44rem]`}>
                    <span className={fed}>Tungt:</span>
                    {t.pain.slice("Tungt:".length)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <h2 className={`${stil.h2} max-w-[15em]`}>Konkrete agenter til en landinspektørs hverdag</h2>
          <p className={`${stil.lead} ${stil.laes} mt-5`}>
            Hver agent er en afgrænset medhjælper til én opgavetype. Den arbejder
            oven på jeres egne data og systemer, og alt kritisk går forbi jer,
            før det bruges. Jeg starter med den, der rammer kernen af det
            matrikulære sagsarbejde.
          </p>

          <ul className={`${stil.raekker} mt-10 md:mt-12`}>
            {agents.map((a) => (
              <li key={a.name} className={`${toSpalter} gap-y-4 border-b border-ink/15 ${a.kerne ? "py-9 md:py-11" : "py-7"}`}>
                <div>
                  {a.kerne ? <p className={`${stil.etiket} mb-1.5`}>Kernen</p> : null}
                  <h3 className={a.kerne ? stil.h2 : stil.h3}>{a.name}</h3>
                  <p className={`${stil.lille} mt-2 max-w-[24rem]`}>
                    Rammer: <span className={fed}>{a.rammer}</span>
                  </p>
                  {a.live ? <p className="font-sans text-[14.5px] leading-[1.5] font-semibold text-ink mt-1.5">{a.live}</p> : null}
                </div>
                <div className="max-w-[46rem]">
                  <p className={a.kerne ? "font-sans text-[17.5px] leading-[1.6] text-ink-soft" : stil.broed}>{a.what}</p>
                  <p className={`mt-3 ${a.kerne ? "font-sans text-[17.5px] leading-[1.6] text-ink-soft" : stil.broed}`}>
                    <span className={fed}>Værdien:</span> {a.value}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={`bg-papir ${stil.kant} py-16 md:py-24`}>
          <div className={`${toSpalter} gap-y-8`}>
            <h2 className={stil.h2}>Jeres data bliver hos jer. Ansvaret bliver hos jer.</h2>
            <dl className="m-0 border-t-2 border-ink">
              {steps.map((s) => (
                <div
                  key={s.etiket}
                  className="py-6 border-b border-ink/15 grid grid-cols-1 sm:grid-cols-[6.5rem_minmax(0,1fr)] gap-x-8 gap-y-1"
                >
                  <dt className={`${stil.etiket} sm:pt-1`}>{s.etiket}</dt>
                  <dd className="m-0 max-w-[40rem]">
                    <h3 className={stil.h3}>{s.title}</h3>
                    <p className={`${stil.broed} mt-2`}>{s.body}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <div className={stil.laes}>
            <h2 className={stil.h2}>Lad os tage en af jeres sager og se, hvad en agent faktisk kan</h2>
            <p className={`${stil.lead} mt-5`}>
              Jeg er Michael fra SpAIke. Jeg bygger AI-agenter til danske
              videnstunge virksomheder, og jeg har bygget en servitut-analyse-agent,
              der læser tinglyste dokumenter og trækker byrderne ud automatisk. Send
              mig en typisk sag, så viser jeg konkret, hvor meget af det tunge en
              agent kan tage.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="brancher-landinspektorer"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a href="mailto:michael@spaike.dk?subject=AI-agenter%20til%20landinspekt%C3%B8rarbejde" className={`font-sans text-[16px] ${stil.link}`}>
                michael@spaike.dk
              </a>
            </div>
          </div>
        </section>
      </main>
      <NaesteSkridt sted="branche-landinspektorer" />
      <Footer />
    </>
  );
}

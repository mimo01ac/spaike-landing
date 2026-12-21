import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "AI-agenter til rådgivende ingeniører · SpAIke",
  description:
    "Statisk dokumentation, K09, kontrolplaner, granskning, normtjek, tilbud. Den slags arbejde kan en veldefineret AI-agent aflaste, uden at røre ved det ingeniørfaglige ansvar. Konkrete agenter til konstruktionsrådgiverens hverdag.",
  openGraph: {
    title: "AI-agenter til rådgivende ingeniører i byggeriet",
    description:
      "Konkrete AI-agenter til K09-sagsoprettelse, granskning, vidensbank, normgrundlag og tilbud. Agenten forbereder, ingeniøren står inde for det.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/brancher/raadgivende-ingenioerer",
  },
};

const tasks = [
  {
    title: "Statisk dokumentation (A1 til B3)",
    body: "Den fulde dokumentpakke efter SBi 271: konstruktionsgrundlag, statiske beregninger, tegninger, projektredegørelse og kontrolplaner. K09-mappen som kunden afleverer.",
    pain: "Tungt: oprette mappestruktur og 10-15 dokumenter med de samme stamdata, gang på gang.",
  },
  {
    title: "Dimensionering og normgrundlag",
    body: "Laster og bæreevne efter Eurocodes (beton, stål, træ, murværk, komposit), med korrekte danske nationale annekser og BR18-kapitler.",
    pain: "Tungt: rigtige normreferencer med rette årstal, som let bliver forældede eller forkerte.",
  },
  {
    title: "Konstruktionsklasse og certificering",
    body: "Indplacering i KK1 til KK4, certificeret statiker-review, starterklæring før byggetilladelse og sluterklæring ved færdigmelding.",
    pain: "Tungt: skønsvurdering med konsekvenser, og erklæringsfrister der følges manuelt.",
  },
  {
    title: "Granskning og kvalitetssikring",
    body: "Egenkontrol, uafhængig kontrol og tredjepartskontrol efter DS 1140. Gennemgang af eget og andres materiale for fejl og mangler.",
    pain: "Tungt: manuelt læsearbejde, og kontrolplaner der genoprettes fra skabelon hver gang.",
  },
  {
    title: "Tilbud, fagbeskrivelser og udbud",
    body: "Honoraroverslag, arbejdsbeskrivelser og tilbudslister, ofte genbrugt og tilrettet fra tidligere sager efter YBL18-faserne.",
    pain: "Tungt: copy-paste fra gamle sager med risiko for at slæbe fejl med.",
  },
  {
    title: "Tilsyn og byggeledelse",
    body: "Fagtilsyn på pladsen, byggemøder, mangelregistrering, afleveringsforretning, opfølgning på åbne punkter.",
    pain: "Tungt: tilsynsnotater og mangellister skrevet i hånden fra noter eller hukommelse.",
  },
  {
    title: "Møder, projektweb og versioner",
    body: "Mødereferater, filnavngivning efter A104, versionsstyring på tværs af myndigheds-, udbuds- og udførelsesprojekt i Byggeweb, Dalux eller Ajour.",
    pain: "Tungt: referater renskrives, og versionsstyring på tværs af faser er fejlbar.",
  },
  {
    title: "Vidensgenbrug",
    body: "At finde tidligere sager med samme bygningstype, materiale og konstruktionsklasse, og firmaets egne metoder og erfaringer.",
    pain: "Tungt: viden ligger spredt i SharePoint-mapper og i hovederne på de erfarne.",
  },
];

type Agent = { kerne?: boolean; live?: string; name: string; rammer: string; what: string; value: string };

const agents: Agent[] = [
  {
    kerne: true,
    live: "I drift hos en dansk rådgiver",
    name: "Sagsopretteren",
    rammer: "statisk dokumentation og K09-sagsoprettelse",
    what: "Ud fra få stamdata (projektnavn, bygherre, konstruktionsklasse, materialer) opretter den hele mappestrukturen og alle de rette udfyldte Word- og Excel-dokumenter, A1, A2, A3 og B1, plus kontrolplaner fra KK2, direkte i jeres eget SharePoint og ud fra jeres egne skabeloner. Konstruktionsklassen styrer automatisk, hvilke dokumenter der oprettes, og en ændring i stamdata kan slås igennem i hele sagen på én gang.",
    value:
      "Fra timer til sekunder pr. ny sag, konsistent og fejlfrit. Hos den rådgiver, det kører for, tager 10-15 dokumenter under 30 sekunder. Den skjulte gevinst er, at alle dokumenter i sagen altid er enige om stamdata, fordi de kommer fra samme kilde.",
  },
  {
    name: "Granskeren",
    rammer: "kvalitetssikring og granskning før aflevering",
    what: "Den læser den statiske dokumentation igennem og flagger hullerne: manglende dokumenter jf. konstruktionsklassen, inkonsistente stamdata på tværs af filer, forkerte eller forældede normreferencer, tomme felter, en dokumentliste der ikke matcher de faktiske filer, og manglende erklæringer.",
    value:
      "Fanger fejlene, før den certificerede statiker eller myndigheden gør. Et adversarielt gennemsyn på minutter, af den type der ellers først dukker op i review-runden.",
  },
  {
    name: "Vidensbanken",
    rammer: "vidensgenbrug, “har vi lavet noget lignende?”",
    what: "En read-only agent oven på firmaets sagsarkiv. Medarbejderen spørger “har vi projekteret en 4-etagers betonboligblok i KK2 før, og hvad lærte vi?” og får matchende tidligere sager med deres løsninger og erfaringer. Og “hvad siger reglerne her?” med citation fra en versioneret regelbase (BR18, Eurocodes, SBi 271).",
    value:
      "Låser den erfarne ingeniørs viden op for hele huset og gør nyansatte produktive hurtigere, i stedet for at viden forsvinder ud ad døren ved en opsigelse.",
  },
  {
    live: "MVP bygget",
    name: "Mødereferenten",
    rammer: "mødereferater og tilsynsnotater",
    what: "Ingeniøren dikterer på dansk efter et byggemøde eller et tilsyn, for eksempel i bilen på vej hjem. Agenten laver et struktureret referat med beslutninger og action points, klar til projektweb.",
    value:
      "Sparer efterbehandlingstiden, og intet går tabt mellem plads og kontor. En dansk voice-MVP er allerede bygget efter dette mønster.",
  },
  {
    name: "Stamdata-opdateringen",
    rammer: "dokumentkonsistens og versionsstyring",
    what: "Den ændrer stamdata (bygherrenavn, sagsnummer, revisionsdato, ansvarlige) på tværs af alle dokumenter i en sag på én gang, med en preview før den skriver.",
    value:
      "Eliminerer den klassiske fejl, hvor bygherrenavnet står forskelligt i tolv dokumenter. Minutter i stedet for manuel gennemgang.",
  },
  {
    name: "Normgrundlag-agenten",
    rammer: "A1 konstruktionsgrundlag og dimensionering",
    what: "Den forudfylder normgrundlaget i byggesagsbeskrivelsen med de korrekte Eurocode-referencer og danske nationale annekser (fx DS/EN 1990 DK NA i gældende årgang) ud fra konstruktionsklasse og materialer, plus de relevante BR18-kapitler.",
    value:
      "Rigtige normreferencer hver gang, ingen forældede annekser, og en hyppig granskningsbemærkning fjernet, før den opstår.",
  },
  {
    name: "Dokumentliste-agenten",
    rammer: "dokumentliste (B1) og A104-navngivning",
    what: "Den genererer og vedligeholder dokumentlisten (SBi 271-koder, filnavne, ansvarlige, revisionsstatus) ud fra de faktiske filer i sagen, med korrekt A104-navngivning.",
    value:
      "Dokumentlisten er projektets autoritative register, og den bliver altid manuelt forældet. Agenten holder den levende og i sync.",
  },
  {
    name: "Kontrol-forbereder",
    rammer: "certificeret statiker-review og tredjepartskontrol (KK2 til KK4)",
    what: "Den samler og strukturerer den fulde dokumentationspakke, som den certificerede statiker eller tredjepartskontrollanten skal gennemgå, tjekker at DS 1140-kontrolomfanget er dækket for den givne konstruktionsklasse, og udkaster kontrolplan og start- og slutredegørelse.",
    value:
      "Gør review-runden hurtigere og billigere, med færre gange frem og tilbage med den eksterne kontrollant.",
  },
  {
    name: "Tilbuds-agenten",
    rammer: "tilbud, fagbeskrivelser og udbud",
    what: "Den udkaster honoraroverslag og fagbeskrivelser ved at genbruge og tilpasse fra tidligere lignende sager, med korrekt fase-scope efter YBL18.",
    value:
      "Hurtigere og mere konsistente tilbud, uden at slæbe copy-paste-fejl med fra en gammel sag.",
  },
  {
    name: "Normvagten",
    rammer: "vedligehold af regelgrundlaget",
    what: "Den overvåger nye versioner af BR18, de danske nationale annekser og SBi 271, og flagger hvilke af firmaets skabeloner og regelnoter der er blevet forældede.",
    value:
      "Firmaet er aldrig ved et uheld på en forældet norm. Det fjerner en usynlig ansvarsrisiko, ingen har tid til at tjekke manuelt.",
  },
  {
    name: "KK-assistenten",
    rammer: "indplacering i konstruktionsklasse",
    what: "Den guider gennem indplacering i KK1 til KK4 ud fra konsekvensklasse, kompleksitet og erfaringsgrundlag, med BR18-eksempler, og foreslår det resulterende dokument- og kontrolomfang.",
    value:
      "Hurtigere og mere ensartet indplacering, med mindre risiko for at over- eller underdokumentere sagen.",
  },
  {
    name: "Erklærings-vagten",
    rammer: "certificering, frister og myndighedsprojekt",
    what: "Den holder styr på, hvornår starterklæringen skal udstedes (før byggetilladelse), hvornår sluterklæringen skal med (færdigmelding), samt kontrol- og revisionsfrister pr. sag, og minder proaktivt.",
    value:
      "Ingen sag falder mellem to stole på en formalitet, der ellers kan stoppe byggetilladelsen.",
  },
  {
    name: "Mangel- og tilsyns-agenten",
    rammer: "fagtilsyn, mangelgennemgang og byggeledelse",
    what: "Den omdanner tilsynsnoter og fotos til strukturerede mangellister med ansvar og frist, klar til Dalux eller Ajour, og følger op på de åbne punkter.",
    value:
      "Strammere tilsynsopfølgning, og intet tabes mellem to besøg på pladsen.",
  },
];

const steps = [
  {
    etiket: "Data",
    title: "Bliver i jeres eget miljø",
    body: "Agenterne bygges i jeres eget Microsoft-miljø og arbejder oven på jeres egne skabeloner og SharePoint. Følsomme projekt- og persondata forlader ikke jeres kontrol, og løsningen kan hostes på europæisk grund med GDPR for øje.",
  },
  {
    etiket: "Kontrol",
    title: "Ingeniøren står inde for det",
    body: "Agenten forbereder, sammenstiller og markerer usikkerhed. Den træffer ikke de ingeniørfaglige afgørelser. Ingeniøren og den certificerede statiker gennemgår og godkender, før noget bruges i en sag.",
  },
  {
    etiket: "Start",
    title: "Én agent, ét reelt problem",
    body: "Vi starter med den opgave, der gør mest ondt, bygger den færdig og får den i drift i jeres eget miljø, før vi udvider. Sagsopretteren er præcis sådan en start, der allerede har bevist sig.",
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

export default function RaadgivendeIngenioerer() {
  return (
    <>
      <Header />
      <main>
        <section className={`${stil.kant} pt-12 md:pt-20 pb-16 md:pb-24`}>
          <p className={stil.etiket}>AI-agenter til rådgivende ingeniører i byggeriet</p>
          <h1 className={`${stil.h1} mt-4 max-w-[17em]`}>Den statiske dokumentation skal laves. Den behøver ikke tage timer i hånden</h1>
          <div className={`${stil.laes} mt-8 space-y-4`}>
            <p className={stil.lead}>
              Sagsoprettelse, A1 og A2, kontrolplaner, granskning, normtjek,
              tilbud, mødereferater. En stor del af en konstruktionsrådgivers uge
              går med at oprette dokumenter, taste de samme stamdata igen og igen
              og lede efter, hvad reglerne siger. Det er præcis det, en veldefineret
              AI-agent kan aflaste, uden at røre ved det ingeniørfaglige ansvar.
            </p>
            <p className={stil.lead}>
              Herunder har jeg oversat det til jeres fag: de faktiske opgaver bag en
              K09-sag og et myndighedsprojekt, og de konkrete agenter, der rammer
              dem. Agenten forbereder og sammenstiller. Ingeniøren og den
              certificerede statiker vurderer og står inde for resultatet.
            </p>
          </div>
        </section>

        <section className={`bg-papir ${stil.kant} py-16 md:py-24`}>
          <div className={stil.laes}>
            <h2 className={stil.h2}>Jeg har kortlagt opgaverne, før jeg foreslår løsninger</h2>
            <p className={`${stil.lead} mt-5`}>
              En konstruktionsrådgiver navigerer BR18, konstruktionsklasser,
              Eurocodes og SBi-anvisning 271 hver dag. Det er de her opgaver, der
              fylder, og hvor det manuelle, gentagne arbejde gemmer sig.
            </p>
          </div>
          <table className="w-full mt-10 md:mt-12 border-collapse border-t-2 border-ink text-left">
            <caption className="sr-only">Opgaverne i en konstruktionsrådgivers hverdag, og hvad der er tungt ved hver</caption>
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
          <h2 className={`${stil.h2} max-w-[15em]`}>Konkrete agenter til en konstruktionsrådgivers hverdag</h2>
          <p className={`${stil.lead} ${stil.laes} mt-5`}>
            Hver agent er en afgrænset medhjælper til én opgavetype. Den arbejder
            oven på jeres egne skabeloner og jeres eget SharePoint, og alt kritisk
            går forbi ingeniøren, før det bruges. Jeg starter med den, der allerede
            kører i produktion hos en dansk rådgiver.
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
            <h2 className={stil.h2}>Lad os tage én af jeres sagstyper og bygge agenten, der aflaster den</h2>
            <p className={`${stil.lead} mt-5`}>
              Jeg er Michael fra SpAIke. Jeg bygger AI-agenter til danske
              videnstunge virksomheder, og jeg har allerede en sagsoprettelses-løsning
              til statisk dokumentation i drift hos en rådgivende ingeniør. Send mig
              en typisk K09-sag, så viser jeg konkret, hvor meget af det tunge en
              agent kan tage.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="brancher-raadgivende-ingenioerer"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a href="mailto:michael@spaike.dk?subject=AI-agenter%20til%20konstruktionsr%C3%A5dgivning" className={`font-sans text-[16px] ${stil.link}`}>
                michael@spaike.dk
              </a>
            </div>
          </div>
        </section>
      </main>
      <NaesteSkridt sted="branche-raadgivende-ingenioerer" />
      <Footer />
    </>
  );
}

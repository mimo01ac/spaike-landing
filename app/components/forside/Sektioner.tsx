import Trappe from "./Trappe";
import { TRAPPE_TRIN, BOOKING_URL, KILDER } from "@/lib/trappen";
import { METODE_TRIN } from "@/lib/ydelser";

/*
 * Forsidens afsnit i den rækkefølge, historien fortælles: hvad jeg laver og
 * for hvem (toppen), skiftet og trappen, derfor går det i stå, vejen ét trin
 * op, bevis, kom selv i gang, hvem står bag. Ét afsnit = én komponent.
 */

const ydre = "max-w-editorial mx-auto w-full px-6 md:px-14";
const toKolonner = `${ydre} grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] gap-x-16 gap-y-6 py-16 md:py-20 border-t border-rule`;
const h2 = "font-serif text-3xl md:text-[2.5rem] font-semibold leading-[1.12] tracking-tight text-ink";
const broed = "font-sans text-[16px] md:text-[17px] leading-[1.65] text-ink-soft max-w-[40rem]";
const tekstlink = "text-ink underline decoration-amber decoration-2 underline-offset-4 hover:bg-cream-deep";

export function Top() {
  return (
    <section id="top" className={`${ydre} grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-x-16 gap-y-12 pt-14 md:pt-20 pb-16 md:pb-20 items-end`}>
      <div>
        <h1 className="font-serif text-[2.5rem] md:text-6xl font-semibold leading-[1.05] tracking-tight text-ink">
          Få de opgaver, der tager mest af jeres tid, til at køre af sig selv.
        </h1>
        <p className="font-sans text-[17px] md:text-[19px] leading-[1.6] text-ink-soft mt-6 max-w-[36rem]">
          For ejerledede virksomheder med 10-250 ansatte, der ikke har en udviklingsafdeling. Jeg finder den
          opgave, der koster jer mest tid, og bygger en AI-løsning, der klarer den i jeres egne systemer. Fast
          pris, og en medarbejder godkender, før noget går ud.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-8">
          <a
            href="/tjek"
            data-track-event="snapshot_forside_click"
            data-track-placering="top"
            className="bg-ink text-cream px-6 py-4 font-sans text-[16px] font-medium rounded-sm hover:bg-ink/85 transition-colors"
          >
            Find jeres trin på 2 minutter
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="book_moede_click"
            data-umami-event-location="hero"
            className={`font-sans text-[16px] ${tekstlink}`}
          >
            Eller book et møde på 20 minutter
          </a>
        </div>
        <p className="font-sans text-[14px] text-muted mt-4">
          Højst 9 spørgsmål. I ser resultatet med det samme, uden at oplyse mail.
        </p>
      </div>
      <div>
        <Trappe />
      </div>
    </section>
  );
}

export function SkiftetOgTrappen() {
  return (
    <section id="trappen" className={toKolonner}>
      <h2 className={h2}>Fra AI, man chatter med, til AI, der løser opgaverne.</h2>
      <div>
        <p className={broed}>
          De fleste virksomheder er i gang med AI. Få kan pege på, hvad det har givet. Det afhænger af, hvor
          meget af arbejdet AI&apos;en selv klarer. Her er den samme opgave på fire trin: opfølgningen efter et
          kundemøde.
        </p>
        <ol className="list-none m-0 p-0 mt-8 border-t border-ink max-w-[44rem]">
          {TRAPPE_TRIN.map((t) => (
            <li key={t.n} className="grid grid-cols-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] gap-x-8 gap-y-1 py-4 border-b border-rule">
              <p className="font-serif text-[17px] font-semibold leading-snug text-ink">
                {t.n}. {t.sagt}
              </p>
              <p className="font-sans text-[15.5px] leading-relaxed text-ink-soft">{t.eksempel}</p>
            </li>
          ))}
        </ol>
        <p className={`${broed} mt-8`}>
          De fleste er på trin 1 eller 2. Tidsbesparelsen kommer først fra trin 3. Og trappen gælder for én
          opgave ad gangen: der er som regel en opgave, der kan flyttes et trin op.
        </p>
        <p className="font-sans text-[16px] mt-5">
          <a href="/trappen" data-track-event="trappen_forside_click" className={tekstlink}>
            Læs mere om de fire trin
          </a>
        </p>
      </div>
    </section>
  );
}

export function DerforGaarDetIStaa() {
  return (
    <section id="derfor" className={toKolonner}>
      <h2 className={h2}>Derfor går det i stå</h2>
      <div>
        <p className={broed}>
          Licenserne er købt, og folk har været på kursus. Men arbejdet foregår på samme måde som før. Tallene
          viser det samme billede:
        </p>
        <ul className="list-none m-0 p-0 mt-6 max-w-[40rem] border-t border-ink">
          <li className="py-4 border-b border-rule font-sans text-[16px] leading-relaxed text-ink">
            <span className="font-semibold">59 %</span> af danske virksomheder med mindst 10 ansatte bruger AI.{" "}
            <a href={KILDER.dst.url} target="_blank" rel="noopener noreferrer" className="text-ink-soft underline decoration-rule underline-offset-4 hover:decoration-amber">
              {KILDER.dst.navn}, 2026
            </a>
          </li>
          <li className="py-4 border-b border-rule font-sans text-[16px] leading-relaxed text-ink">
            Danmark ligger øverst i EU, men for <span className="font-semibold">42 %</span> af virksomhederne
            er brugen stadig ad hoc. 24 % bruger AI systematisk i udvalgte afdelinger.{" "}
            <a href={KILDER.di.url} target="_blank" rel="noopener noreferrer" className="text-ink-soft underline decoration-rule underline-offset-4 hover:decoration-amber">
              {KILDER.di.navn}, 2026
            </a>
          </li>
        </ul>
        <p className={`${broed} mt-6`}>
          Mange er altså i gang, men de fleste er blevet på de første trin. Det, der mangler, er sjældent en
          bedre model. Det er, at AI&apos;en kender virksomheden, har adgang til systemerne og får en fast
          opgave.
        </p>
      </div>
    </section>
  );
}

export function VejenOp() {
  return (
    <section id="metode" className={toKolonner}>
      <h2 className={h2}>Sådan kommer en opgave ét trin op</h2>
      <div>
        <p className={broed}>
          Fire trin med fast pris. I kan stå af efter hvert af dem.
        </p>
        <ol className="list-none m-0 p-0 mt-8 border-t border-ink max-w-[44rem]">
          {METODE_TRIN.map((t) => (
            <li key={t.navn} className="grid grid-cols-[4.5rem_minmax(0,1fr)] sm:grid-cols-[5.5rem_minmax(0,1fr)_minmax(0,13rem)] gap-x-6 gap-y-1 py-4 border-b border-rule items-baseline">
              <p className="font-serif text-[20px] font-semibold text-ink">{t.navn}</p>
              <p className="font-sans text-[15.5px] leading-relaxed text-ink-soft">{t.trappe}</p>
              <p className="col-start-2 sm:col-start-3 font-sans text-[15px] text-ink sm:text-right">{t.pris}</p>
            </li>
          ))}
        </ol>
        <p className="font-sans text-[16px] mt-6">
          <a href="/ydelser" data-track-event="ydelser_forside_click" className={tekstlink}>
            Se ydelser, priser og de seks moduler
          </a>
        </p>
      </div>
    </section>
  );
}

const bevis = [
  {
    kunde: "JUC",
    overskrift: "Kundeservice i 7 landeindbakker",
    tekst: "Henvendelserne bliver sorteret, og svarene ligger klar som kladder. En medarbejder godkender svaret.",
  },
  {
    kunde: "Audiovox",
    overskrift: "Reklamation fra 8 trin til 2",
    tekst: "En manuel arbejdsgang er blevet til scan og bekræft.",
  },
  {
    kunde: "WePlan",
    overskrift: "Sagsoprettelse fra timer til sekunder",
    tekst: "En formular bliver til en færdig sag med dokumenter i deres egne systemer.",
  },
];

export function Bevis() {
  return (
    <section id="bevis" className={toKolonner}>
      <h2 className={h2}>Opgaver, der kører i dag</h2>
      <div>
        <ul className="list-none m-0 p-0 border-t border-ink max-w-[44rem]">
          {bevis.map((b) => (
            <li key={b.kunde} className="grid grid-cols-1 sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-8 gap-y-1 py-5 border-b border-rule">
              <p className="font-sans text-[15px] font-semibold text-ink">{b.kunde}</p>
              <div>
                <p className="font-serif text-[19px] font-semibold leading-snug text-ink">{b.overskrift}</p>
                <p className="font-sans text-[15.5px] leading-relaxed text-ink-soft mt-1">{b.tekst}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const selv = [
  {
    title: "Vælg det rigtige værktøj",
    body: "Guide til de fem største vibe coding-værktøjer, skrevet til folk uden teknisk baggrund.",
    href: "/field-notes/vibe-coding-guide",
    event: "byg-selv-guide",
  },
  {
    title: "Find ud af hvad I skal bygge",
    body: "17 idéer, et team kan bygge på en dag, og en case-finder, der giver et bud til jeres hverdag.",
    href: "/ai-innovationsdag/ideer",
    event: "byg-selv-idekatalog",
  },
  {
    title: "Byg det sammen på én dag",
    body: "En AI-innovationsdag: ét problem, ét lille team og en løsning, I selv har bygget.",
    href: "/ai-innovationsdag",
    event: "byg-selv-innovationsdag",
  },
  {
    title: "Få teamet i gang med Copilot",
    body: "Et forløb på tre timer, bygget på jeres egne opgaver.",
    href: "/field-notes/hands-on-copilot-training",
    event: "byg-selv-copilot-training",
  },
];

export function KomSelvIGang() {
  return (
    <section id="byg-selv" className={toKolonner}>
      <h2 className={h2}>Vil I selv komme i gang?</h2>
      <div>
        <p className={broed}>
          De første trin kan I nå langt med selv. Her er det, jeg har samlet til det.
        </p>
        <ul className="list-none m-0 p-0 mt-6 border-t border-ink max-w-[44rem]">
          {selv.map((e) => (
            <li key={e.href} className="border-b border-rule">
              <a
                href={e.href}
                data-track-event="byg_selv_click"
                data-track-target={e.event}
                className="grid grid-cols-1 sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] gap-x-8 gap-y-1 py-4 no-underline hover:bg-cream-deep transition-colors"
              >
                <span className="font-serif text-[18px] font-semibold leading-snug text-ink underline decoration-amber decoration-2 underline-offset-4">
                  {e.title}
                </span>
                <span className="font-sans text-[15.5px] leading-relaxed text-ink-soft">{e.body}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OmMig() {
  return (
    <section id="om-mig" className={toKolonner}>
      <h2 className={h2}>Hvem står bag</h2>
      <div>
        <p className={broed}>
          Jeg hedder Michael Mortensen. Jeg har arbejdet med salg og salgsudvikling i over 15 år, som konsulent
          hos McKinsey og i kommercielle roller hos Nilfisk, GetWhy og home. I dag bygger jeg selv de
          løsninger, jeg anbefaler, så der er ingen mellemled.
        </p>
        <p className={`${broed} mt-5`}>
          Tre ting holder jeg fast i. Jeg starter med opgaven, ikke med teknologien. I skal kunne drive
          løsningen selv bagefter. Og I får det at vide, når noget ikke kan betale sig.
        </p>
      </div>
    </section>
  );
}

import { BOOKING_URL, KILDER } from "@/lib/trappen";
import { METODE_TRIN } from "@/lib/ydelser";

/*
 * Forsidens afsnit efter første skærm (TrappeHero), i den rækkefølge historien
 * fortælles: derfor går det i stå, vejen ét trin op, opgaver der kører i dag,
 * kom selv i gang, hvem står bag. Afsnittene har bevidst forskellig opbygning
 * og grund (mineral, hvid, navy), så siden ikke får samme rytme hele vejen ned.
 */

const kant = "px-6 md:px-14";
const h2 = "font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]";
const link = "underline decoration-ink/40 underline-offset-4 hover:decoration-ink";

export function DerforGaarDetIStaa() {
  return (
    <section id="derfor" className={`${kant} py-20 md:py-24`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
        <div>
          <h2 className={`${h2} text-ink`}>Derfor går det i stå</h2>
          <p className="font-sans text-[17px] leading-[1.6] text-ink-soft mt-5 max-w-[22rem]">
            Licenserne er købt, og folk har været på kursus. Men arbejdet foregår på samme måde som før.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
          <div>
            <p className="font-display font-semibold text-ink text-[3.5rem] md:text-[4.5rem] leading-[0.9] tracking-[-0.03em]">
              59 %
            </p>
            <p className="font-sans text-[16.5px] leading-[1.55] text-ink mt-3 max-w-[19rem]">
              af danske virksomheder med mindst 10 ansatte bruger AI. Danmark ligger øverst i EU.
            </p>
            <p className="font-sans text-[14.5px] text-muted mt-2">
              <a href={KILDER.dst.url} target="_blank" rel="noopener noreferrer" className={link}>
                {KILDER.dst.navn}, 2026
              </a>
            </p>
          </div>
          <div>
            <p className="font-display font-semibold text-ink text-[3.5rem] md:text-[4.5rem] leading-[0.9] tracking-[-0.03em]">
              42 %
            </p>
            <p className="font-sans text-[16.5px] leading-[1.55] text-ink mt-3 max-w-[19rem]">
              af virksomhederne i DI&apos;s undersøgelse bruger kun AI ad hoc. 24 % bruger den systematisk i udvalgte
              afdelinger.
            </p>
            <p className="font-sans text-[14.5px] text-muted mt-2">
              <a href={KILDER.di.url} target="_blank" rel="noopener noreferrer" className={link}>
                {KILDER.di.navn}, 2026
              </a>
            </p>
          </div>
          <p className="sm:col-span-2 font-sans text-[16.5px] leading-[1.6] text-ink-soft max-w-[40rem]">
            Det, der mangler, er sjældent en bedre model. Det er, at AI&apos;en kender virksomheden, har adgang til
            systemerne og får en fast opgave.{" "}
            <a href="/trappen" data-track-event="trappen_forside_click" className={`text-ink ${link}`}>
              Læs om de fire AI-trin
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export function VejenOp() {
  return (
    <section id="metode" className={`bg-papir ${kant} py-20 md:py-24`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
        <div>
          <h2 className={`${h2} text-ink`}>Samarbejdet, fra første afklaring til drift</h2>
          <p className="font-sans text-[17px] leading-[1.6] text-ink-soft mt-5 max-w-[22rem]">
            Fire skridt med fast pris. I kan stå af efter hvert af dem.
          </p>
        </div>
        <div>
          <ol className="list-none m-0 p-0 border-t-2 border-ink">
            {METODE_TRIN.map((t) => (
              <li
                key={t.navn}
                className="grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[9rem_minmax(0,1fr)_auto] gap-x-8 gap-y-1 py-5 border-b border-ink/15 items-baseline"
              >
                <p className="font-display font-semibold text-[1.75rem] md:text-[2rem] leading-none text-ink">{t.navn}</p>
                <p className="font-sans text-[16.5px] leading-[1.5] text-ink-soft order-3 sm:order-none col-span-2 sm:col-span-1">
                  {t.trappe}
                </p>
                <p className="font-sans text-[16px] text-ink text-right">{t.pris}</p>
              </li>
            ))}
          </ol>
          <p className="font-sans text-[16.5px] mt-7">
            <a href="/ydelser" data-track-event="ydelser_forside_click" className={`text-ink ${link}`}>
              Se ydelser, priser og de seks moduler
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

const bevis = [
  {
    kunde: "Udbyder af juridisk efteruddannelse i seks lande",
    modul: "/ydelser#henvendelser",
    case: "/cases/kundeservice-syv-indbakker",
    overskrift: "Kundeservice i 7 landeindbakker",
    tekst: "Henvendelserne bliver sorteret, og svarene ligger klar som kladder. En medarbejder godkender svaret.",
  },
  {
    kunde: "Dansk producent af høreværn",
    modul: "/ydelser#henvendelser",
    case: "/cases/bestilling-og-reklamation",
    overskrift: "Bestilling fra 8 trin til 2",
    tekst: "Reklamationer bliver oprettet som færdige sager i CRM, og bestillinger fra forhandlere går gennem 2 trin i stedet for 8.",
  },
  {
    kunde: "Rådgiver i byggeriet",
    modul: "/ydelser#sager",
    overskrift: "Sagsoprettelse fra timer til sekunder",
    tekst: "En formular bliver til en færdig sag med dokumenter i deres egne systemer.",
  },
];

export function Bevis() {
  return (
    <section id="bevis" className={`${kant} pt-16 md:pt-20 pb-16 md:pb-20 scroll-mt-20`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-4 items-end">
        <h2 className={`${h2} text-ink`}>Opgaver, der kører i dag</h2>
        <p className="font-sans text-[17px] leading-[1.6] text-ink-soft max-w-[40rem]">
          Bygget af mig, i kundernes egne systemer. Kunderne er anonyme her. Jeg har arbejdet med salg og salgsudvikling i over 15 år, og jeg
          bygger selv det, jeg anbefaler.{" "}
          <a href="#om-mig" className={`text-ink ${link}`}>
            Om mig
          </a>
        </p>
      </div>
      <ul className="list-none m-0 p-0 mt-10 md:mt-12">
        {bevis.map((b, i) => (
          <li
            key={b.kunde}
            className={`grid grid-cols-1 md:grid-cols-[minmax(0,13rem)_minmax(0,1.5fr)_minmax(0,1fr)] gap-x-10 gap-y-2 py-7 md:py-9 border-t border-ink/20 ${
              i === bevis.length - 1 ? "border-b" : ""
            } items-baseline`}
          >
            <p className="font-sans text-[15px] font-semibold leading-[1.4] text-ink">{b.kunde}</p>
            <p className="font-display font-semibold text-ink text-[1.75rem] md:text-[2.5rem] leading-[1.08] tracking-[-0.02em]">
              {b.overskrift}
            </p>
            <p className="font-sans text-[16.5px] leading-[1.55] text-ink-soft max-w-[24rem]">
              {b.tekst}{" "}
              {"case" in b && b.case ? (
                <a href={b.case} data-track-event="case_forside_click" className={`text-ink ${link}`}>
                  Læs casen
                </a>
              ) : (
                <a href={b.modul} data-track-event="ydelser_forside_click" data-track-placering="bevis" className={`text-ink ${link}`}>
                  Se modulet
                </a>
              )}
            </p>
          </li>
        ))}
      </ul>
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
    <section id="byg-selv" className={`bg-papir ${kant} py-20 md:py-24`}>
      <div>
        <h2 className="font-display font-semibold tracking-[-0.015em] text-[1.6rem] md:text-[2rem] leading-[1.1] text-ink">
          Vil I selv komme i gang?
        </h2>
        <p className="font-sans text-[17px] leading-[1.6] text-ink-soft mt-3 max-w-[34rem]">
          De første AI-trin kan I nå langt med selv. Her er det, jeg har samlet til det. Det er en god måde at
          prøve ting af. At få en arbejdsgang til at køre stabilt i drift er det, jeg bygger.
        </p>
        <ul className="list-none m-0 p-0 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-7 max-w-[56rem]">
          {selv.map((e) => (
            <li key={e.href}>
              <a
                href={e.href}
                data-track-event="byg_selv_click"
                data-track-target={e.event}
                className="group block no-underline"
              >
                <span className="font-display font-semibold text-[1.25rem] leading-[1.2] text-ink underline decoration-ink/30 underline-offset-4 group-hover:decoration-ink">
                  {e.title}
                </span>
                <span className="block font-sans text-[16px] leading-[1.55] text-ink-soft mt-1.5">{e.body}</span>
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
    <section id="om-mig" className={`bg-ink text-white ${kant} py-20 md:py-28`}>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-16 gap-y-8">
        <h2 className={h2}>Hvem står bag</h2>
        <div>
          <p className="font-display font-medium text-[1.5rem] md:text-[2rem] leading-[1.22] tracking-[-0.01em] max-w-[24em]">
            Jeg hedder Michael Mortensen. Jeg har arbejdet med salg og salgsudvikling i over 15 år, som konsulent hos
            McKinsey og i kommercielle roller hos Nilfisk, GetWhy og home.
          </p>
          <p className="font-sans text-[17px] leading-[1.65] text-white/80 mt-7 max-w-[36rem]">
            I dag bygger jeg selv de løsninger, jeg anbefaler, så der er ingen mellemled. Tre ting holder jeg fast i.
            Jeg starter med opgaven, ikke med teknologien. I skal kunne drive løsningen selv bagefter. Og I får det at
            vide, når noget ikke kan betale sig.
          </p>
          <p className="font-sans text-[17px] mt-8">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location="om-mig"
              className="text-white underline decoration-amber decoration-2 underline-offset-4 hover:decoration-white"
            >
              Book et møde på 30 minutter
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

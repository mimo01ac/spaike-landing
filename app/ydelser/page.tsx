import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SpaikeWordmark } from "../components/EditorialUI";
import { stil } from "../components/stil";
import PdfKnap from "./PdfKnap";
import { MODENHED_NIVEAUER } from "@/lib/snapshot/beregn";
import { METODE_TRIN } from "@/lib/ydelser";

/*
 * Katalog over SpAIke-metoden (SPA-1289, 2026-11-23).
 * Kilde: vault "01 SpAIke/spaike-offering-overblik-2026-11-23.html" (afsnit 1, 1b, 4)
 * og "Pakning og value proposition - SpAIke-metoden (sep 2026).md" (§3.3-3.6).
 *
 * Tekstregler: kun priserne nedenfor, kun beviserne fra de tre kunder (anonyme, ingen navne på sitet),
 * moduler uden kundebevis står som "pilot". Vækst-sporet har ingen pris (ikke besluttet).
 * Ingen PrivateGPT, ingen "10x", ingen andre tal.
 */

const BOOKING_URL = "https://calendly.com/michael-spaike/new-meeting";

export const metadata: Metadata = {
  title: "Ydelser: SpAIke-metoden | SpAIke",
  description:
    "Samarbejdet i fire skridt: Se, Forstå, Fjern og Hold. Én tidsrøver væk ad gangen, til fast pris, i jeres egne systemer. Se priserne og de seks moduler.",
  alternates: { canonical: "/ydelser" },
  openGraph: {
    title: "Ydelser: SpAIke-metoden | SpAIke",
    description:
      "Fire skridt med fast pris: Se, Forstå, Fjern og Hold. Seks moduler, der hver fjerner en tidsrøver.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/ydelser",
    images: [{ url: "/og/spaike-default.png", width: 1200, height: 630, alt: "SpAIke ydelser" }],
  },
};

const trin = METODE_TRIN;

type Bevis = { kunde: string; tekst: string };

const moduler: {
  id: string;
  tidsroever: string;
  modul: string;
  goer: string;
  beviser: Bevis[];
}[] = [
  {
    id: "henvendelser",
    tidsroever: "Indbakken æder dagen.",
    modul: "Henvendelses-modul",
    goer: "Sorterer mails, skriver svarkladder og fører reklamationer igennem. En medarbejder godkender svaret.",
    beviser: [
      { kunde: "Kursusudbyder i seks lande", tekst: "Kundeservice i 7 landeindbakker." },
      { kunde: "Producent af høreværn", tekst: "Bestilling fra 8 trin til 2." },
    ],
  },
  {
    id: "sager",
    tidsroever: "Vi taster det samme ind flere steder.",
    modul: "Sags- og dokument-modul",
    goer: "Gør en formular eller en mail til færdige sager og dokumenter i jeres egne systemer.",
    beviser: [{ kunde: "Byggerådgiver", tekst: "Sagsoprettelse fra timer til sekunder." }],
  },
  {
    id: "opfoelgning",
    tidsroever: "Opfølgningen glipper, og CRM'et er ikke opdateret.",
    modul: "Opfølgnings-modul",
    goer: "Forberedelse før mødet, opfølgning bagefter, en ringeliste og et CRM, der holder sig selv opdateret.",
    beviser: [],
  },
  {
    id: "overblik",
    tidsroever: "Jeg mangler overblik over tallene.",
    modul: "Overbliks-modul",
    goer: "Henter tallene fra jeres systemer og samler dem i en ugentlig status til ledelsen.",
    beviser: [],
  },
  {
    id: "viden",
    tidsroever: "Det hele sidder i hovedet på nogle få medarbejdere.",
    modul: "Videns-modul",
    goer: "Samler virksomhedens viden, så medarbejderne kan finde den i jeres egen Claude eller Copilot.",
    beviser: [],
  },
  {
    id: "kundedialog",
    tidsroever: "Kun én person kan svare kunderne.",
    modul: "Kunde-dialog-modul",
    goer: "En chatbot eller en stemmeagent, der svarer kunderne døgnet rundt ud fra jeres egen viden.",
    beviser: [{ kunde: "Kursusudbyder i seks lande", tekst: "Chatbot, der svarer døgnet rundt." }],
  },
];

/** Købsvejen (besluttet af Michael 22-12-2026). */
const KOEB = [
  {
    sp: "Skal I starte med Forstå?",
    svar: "Nej, ikke hvis opgaven er klar. Så kan I få et fast tilbud på et modul direkte efter mødet. Forstå er til jer, når I ikke ved, hvilken opgave der skal tages først, eller hvad den koster.",
  },
  {
    sp: "Hvad trækkes fra?",
    svar: "Bestiller I et modul inden for fire uger efter diagnosen, trækkes hele prisen for Forstå fra modulets pris, dog højst modulets pris.",
  },
  {
    sp: "Er Hold et krav?",
    svar: "Nej. Uden Hold driver I selv løsningen ud fra driftsdokumentationen. Med Hold holder jeg den kørende: overvågning, rettelser, opdateringer, når en AI-model eller et af jeres systemer ændrer sig, en månedlig driftsrapport og et kvartalsmøde.",
  },
  {
    sp: "Hvad er bindingen på Hold?",
    svar: "12 måneder. Derefter løber aftalen videre med tre måneders opsigelse.",
  },
  {
    sp: "Hvad kommer oveni?",
    svar: "Licenser og AI-forbrug betaler I direkte på jeres egen konto, fx hos Microsoft, Anthropic eller OpenAI. Tilbuddet indeholder et overslag over forbruget.",
  },
  {
    sp: "Hvad ejer I?",
    svar: "I ejer jeres data, jeres opsætning og det, der er udviklet til jer. Ved ophør får I det udleveret sammen med driftsdokumentationen. Den motor, jeg genbruger hos flere kunder, er min, og I har ret til at bruge den, så længe aftalen løber.",
  },
];

const EKSEMPEL = [
  { post: "Forstå, diagnose", beloeb: "22.500 kr." },
  { post: "Lille modul", beloeb: "30.000 kr." },
  { post: "Forstå trækkes fra", beloeb: "÷ 22.500 kr." },
  { post: "Hold, første år", beloeb: "36.000 kr." },
];

const indbygget = [
  {
    titel: "Data hos jer",
    tekst: "Løsningen kører i jeres egne systemer. Jeres data flytter ikke ud til mig.",
  },
  {
    titel: "Mennesker godkender",
    tekst: "Systemet laver kladden, og en medarbejder godkender den. Intet, der koster penge eller går ud til kunder, sendes af sig selv.",
  },
  {
    titel: "Overdragelse med driftsdokument",
    tekst: "I får et driftsdokument, så jeres egne folk ved, hvordan det kører, og hvad de skal gøre, hvis noget går galt.",
  },
  {
    titel: "Databehandleraftale",
    tekst: "Der er en databehandleraftale, før jeg rører jeres data.",
    link: { href: "/databehandleraftale", label: "Læs databehandleraftalen" },
  },
  {
    titel: "Ingen leverandørlås",
    tekst: "Jeg bygger det, så det kan flyttes til en anden leverandør eller en anden model uden at starte forfra.",
  },
  {
    titel: "Fast pris på skrift",
    tekst: "Pris, omfang og leveringstid står i tilbuddet, før vi går i gang.",
  },
];

/** Holder beløbet samlet ("20.000-35.000 kr."), så det ikke knækker over to linjer. */
function Pris({ tekst }: { tekst: string }) {
  const m = tekst.match(/^(.*?)(\d[\d.-]*\s*kr\..*)$/);
  if (!m) return <>{tekst}</>;
  return (
    <>
      {m[1]}
      <span className="whitespace-nowrap">{m[2]}</span>
    </>
  );
}

// Samme skala som Snapshot-resultatet (én kilde).
const modenhed = MODENHED_NIVEAUER;

/*
 * Lokale stilarter (designretning dec. 2026). Afsnittene har bevidst forskellig
 * opbygning og grund: mineral (hero), hvid (trin som rækker), mineral (moduler i
 * to spalter), navy (vækst-sporet), hvid (indbygget som rækker ved siden af
 * overskriften), mineral (trappen) og navy afslutning.
 */
const h2Moerk = "font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]";
const etiketMoerk = "font-sans text-[15px] font-medium text-white/65";
/** Trinenes højde i trappen nederst (trin 0-4) som andel af feltet. Vises fra lg og op, og i print. */
const TRAPPE_HOEJDE = ["h-[4%]", "h-1/4", "h-1/2", "h-3/4", "h-full"];

export default function YdelserPage() {
  return (
    <div className="katalog">
      <Header />
      <main>
        {/* Kun i print/PDF (SPA-1291): brevhoved i stedet for sitets header. */}
        <div className="print-kun katalog-brevhoved">
          <SpaikeWordmark size="md" />
          <span className="katalog-brevhoved-tekst">Ydelser og priser · spaike.dk/ydelser</span>
        </div>

        {/* 1 · HERO */}
        <section id="hero" className={`${stil.kant} pt-12 md:pt-20 pb-16 md:pb-24`}>
          <p className={stil.etiket}>Ydelser: SpAIke-metoden</p>
          <h1 className={`${stil.h1} mt-3 max-w-[15em]`}>Få tiden tilbage, én tidsrøver ad gangen.</h1>
          <p className={`${stil.lead} mt-6 max-w-[40rem]`}>
            Jeg fjerner det, der fylder i hverdagen, fx indbakken, opfølgningen og data, der
            tastes ind to gange. Det sker til fast pris, er i drift på få uger og kører i jeres
            egne systemer. I ejer jeres data og det, der er bygget til jer.
          </p>
          <div className="print-skjul mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="/tjek"
              data-track-event="ydelser_tjek_click"
              data-track-placering="hero"
              className={stil.knap}
            >
              Få overblik over jeres tidsrøvere
            </a>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track-event="ydelser_book_click"
              data-track-placering="hero"
              className={`font-sans text-[17px] ${stil.link}`}
            >
              Book et møde
            </a>
            <PdfKnap placering="hero" />
          </div>
        </section>

        {/* 2 · DE FIRE TRIN: et forløb, derfor nummererede rækker */}
        <section id="trin" className={`${stil.baandHvid} ${stil.kant} py-16 md:py-24`}>
          <div className="katalog-hoved grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-16 gap-y-5">
            <div>
              <p className={stil.etiket}>Samarbejdsforløbet</p>
              <h2 className={`${stil.h2} mt-2`}>Se, Forstå, Fjern, Hold</h2>
            </div>
            <div className="lg:pt-8">
              <p className={`${stil.broed} max-w-[38rem]`}>
                Fra første afklaring til drift. I kan stå af efter hvert skridt. Hvert skridt har sin egen
                pris, og I ved, hvad det koster, før I siger ja.
              </p>
              <p className={`print-skjul ${stil.broed} mt-3 max-w-[38rem]`}>
                Sådan hænger forløbet sammen med de fire AI-trin: Se finder jeres trin og jeres største
                tidsrøver, Forstå vælger opgaven, Fjern bygger løsningen, så opgaven kommer op på trin 3 eller 4,
                og Hold sørger for, at den bliver der.
              </p>
            </div>
          </div>
          <ol className={`katalog-trin ${stil.raekker} mt-10 md:mt-14`}>
            {trin.map((t, i) => (
              <li
                key={t.navn}
                className="grid grid-cols-1 md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[14rem_minmax(0,1fr)_15rem] gap-x-10 gap-y-3 py-7 md:py-9 border-b border-ink/15"
              >
                <h3 className="font-display font-semibold tracking-[-0.02em] text-ink text-[2rem] md:text-[2.5rem] leading-none">
                  {i + 1}. {t.navn}
                </h3>
                <div>
                  <p className="font-display font-medium tracking-[-0.01em] text-ink text-[1.3rem] md:text-[1.45rem] leading-[1.25]">
                    »{t.spoergsmaal}«
                  </p>
                  <p className={`${stil.broed} mt-2.5 max-w-[40rem]`}>{t.goer}</p>
                  {t.navn === "Forstå" && (
                    <p className={`${stil.broed} mt-2.5 max-w-[40rem]`}>
                      I diagnosen bruger jeg SpAIke Discovery, hvor 3-5 medarbejdere bliver interviewet om deres
                      arbejdsgange.{" "}
                      <a
                        href="https://assessment.spaike.dk"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-umami-event="discovery_cta_click"
                        data-umami-event-location="ydelser"
                        className={`print-skjul ${stil.link}`}
                      >
                        Se Discovery
                      </a>
                    </p>
                  )}
                </div>
                <div className="katalog-pris md:col-start-2 lg:col-start-auto lg:text-right">
                  <p className="font-sans font-semibold text-[17px] leading-[1.4] text-ink">
                    <Pris tekst={t.pris} />
                  </p>
                  {t.prisNote && (
                    <p className="font-sans text-[15px] leading-[1.4] text-muted mt-0.5">
                      <Pris tekst={t.prisNote} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <p className={`katalog-moms ${stil.lille} mt-5`}>Alle priser er ekskl. moms.</p>
        </section>

        {/* 3 · DE SEKS MODULER: to spalter uden ramme */}
        <section id="moduler" className={`${stil.kant} py-16 md:py-24`}>
          <div className="katalog-hoved max-w-[46rem]">
            <p className={stil.etiket}>Fjern: seks moduler</p>
            <h2 className={`${stil.h2} mt-2`}>Hvilken tidsrøver vil I af med?</h2>
            <p className={`${stil.broed} mt-5`}>
              Hvert modul fjerner én tidsrøver. Hvor et modul allerede kører hos en kunde, står resultatet
              under modulet. Kunderne er anonyme. De øvrige moduler er i pilot.
            </p>
          </div>
          <div className="katalog-moduler mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 md:gap-y-14 lg:pl-[calc(14rem+2.5rem)]">
            {moduler.map((m) => (
              <article key={m.id} id={m.id} className="scroll-mt-24 flex flex-col">
                <h3 className="font-display font-semibold tracking-[-0.015em] text-ink text-[1.5rem] md:text-[1.75rem] leading-[1.15]">
                  »{m.tidsroever}«
                </h3>
                <p className="font-sans font-semibold text-[16.5px] text-ink mt-3">{m.modul}</p>
                <p className={`${stil.broed} mt-1 max-w-[34rem]`}>{m.goer}</p>
                <div className="katalog-bevis mt-3">
                  {m.beviser.length > 0 ? (
                    <ul className="list-none p-0 m-0 space-y-1">
                      {m.beviser.map((b) => (
                        <li key={b.kunde + b.tekst} className="font-sans text-[16px] leading-[1.5] text-ink">
                          {b.tekst} <span className="print-skjul text-muted">({b.kunde})</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={stil.lille}>Pilot</p>
                  )}
                </div>
                <p className="print-skjul font-sans text-[16px] mt-4">
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-event="ydelser_modul_click"
                    data-track-modul={m.id}
                    className={stil.link}
                  >
                    Spørg til modulet
                  </a>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 4 · VÆKST-SPORET: sidens ene navy bånd ud over afslutningen */}
        <section id="vaekst" className={`${stil.baandNavy} ${stil.kant} py-16 md:py-24`}>
          <p className={etiketMoerk}>Nyt: vækst-sporet</p>
          <h2 className={`${h2Moerk} mt-2`}>Flere af de rigtige kunder</h2>
          <p className="font-display font-medium tracking-[-0.015em] text-[1.5rem] md:text-[2rem] leading-[1.2] mt-6 max-w-[24em]">
            De seks moduler giver tid tilbage. Vækst-sporet handler om, hvem I skal ringe til.
          </p>
          <div className="katalog-vaekst grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-9 mt-12 md:mt-16 lg:pl-[calc(14rem+2.5rem)]">
            <div>
              <h3 className="font-display font-semibold tracking-[-0.01em] text-[1.35rem] md:text-[1.5rem] leading-[1.2]">
                Markedskort
              </h3>
              <p className="font-sans text-[16.5px] leading-[1.65] text-white/80 mt-2.5 max-w-[34rem]">
                Hvor mange virksomheder i markedet ligner jeres bedste kunder, hvem vokser, og
                hvem skal I ringe til først? Svaret bygger på CVR og de offentlige regnskaber.
                Det udpeger beslutningstageren og udelader reklamebeskyttede virksomheder.
              </p>
            </div>
            <div>
              <h3 className="font-display font-semibold tracking-[-0.01em] text-[1.35rem] md:text-[1.5rem] leading-[1.2]">
                Pipeline-modul
              </h3>
              <p className="font-sans text-[16.5px] leading-[1.65] text-white/80 mt-2.5 max-w-[34rem]">
                Det samme grundlag koblet til jeres CRM: hver måned en ny ringeliste med en
                begrundelse for hvert navn. Jeres egne resultater gør listen bedre over tid.
              </p>
            </div>
          </div>
          <p className="print-skjul font-sans text-[17px] mt-10 lg:pl-[calc(14rem+2.5rem)]">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-track-event="ydelser_book_click"
              data-track-placering="vaekst"
              className={stil.linkMoerk}
            >
              Spørg mig om vækst-sporet
            </a>
          </p>
        </section>

        {/* 5 · INDBYGGET I ALT: overskrift til venstre, rækker til højre */}
        {/* KØB: købsvej, kreditering, Hold, omkostninger, ejerskab (review 21-12). Ikke i PDF'en. */}
        <section id="koeb" className={`print-skjul ${stil.kant} py-16 md:py-24 scroll-mt-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-10">
            <div>
              <h2 className={stil.h2}>Sådan køber I</h2>
              <p className={`${stil.broed} mt-5 max-w-[24rem]`}>
                De ting, der afgør den samlede pris, og hvad I ejer bagefter.
              </p>
            </div>
            <div>
              <dl className={stil.raekker}>
                {KOEB.map((k) => (
                  <div key={k.sp} className={`${stil.raekke} grid grid-cols-1 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] gap-x-8 gap-y-1`}>
                    <dt className="font-display font-semibold text-[1.15rem] leading-[1.3] text-ink">{k.sp}</dt>
                    <dd className={`m-0 ${stil.broed}`}>{k.svar}</dd>
                  </div>
                ))}
              </dl>

              <h3 className={`${stil.h3} mt-14`}>Et eksempel: første år med ét lille modul</h3>
              <table className="w-full mt-5 font-sans text-[16px] text-ink border-collapse">
                <tbody>
                  {EKSEMPEL.map((r) => (
                    <tr key={r.post} className="border-b border-ink/15">
                      <td className="py-3 pr-6">{r.post}</td>
                      <td className="py-3 text-right whitespace-nowrap">{r.beloeb}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-ink">
                    <td className="py-3 pr-6 font-semibold">I alt første år, ekskl. moms</td>
                    <td className="py-3 text-right whitespace-nowrap font-semibold">66.000 kr.</td>
                  </tr>
                </tbody>
              </table>
              <p className={`${stil.lille} mt-4 max-w-[40rem]`}>
                Plus jeres egne licenser og AI-forbrug. Eksemplet er beregnet ud fra katalogets priser. Jeres faste pris står
                i tilbuddet, når opgaven er afgrænset.
              </p>
            </div>
          </div>
        </section>

        <section id="indbygget" className={`${stil.baandHvid} ${stil.kant} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
            <div className="katalog-hoved">
              <h2 className={stil.h2}>Det får I altid med</h2>
              <p className={`${stil.broed} mt-5 max-w-[22rem]`}>Det er ikke tilkøb. Det følger med i hvert modul.</p>
            </div>
            <ul className={`katalog-indbygget ${stil.raekker}`}>
              {indbygget.map((x) => (
                <li
                  key={x.titel}
                  className="grid grid-cols-1 sm:grid-cols-[15rem_minmax(0,1fr)] gap-x-8 gap-y-1.5 py-5 border-b border-ink/15"
                >
                  <h3 className="font-display font-semibold tracking-[-0.01em] text-ink text-[1.2rem] leading-[1.3]">
                    {x.titel}
                  </h3>
                  <p className={stil.broed}>
                    {x.tekst}
                    {x.link && (
                      <>
                        {" "}
                        <a href={x.link.href} className={`print-skjul ${stil.link}`}>
                          {x.link.label}
                        </a>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6 · TRAPPEN, TRIN 0-4 */}
        <section id="modenhed" className={`${stil.kant} py-16 md:py-24`}>
          <div className="katalog-hoved max-w-[46rem]">
            <p className={stil.etiket}>Trin 0-4</p>
            <h2 className={`${stil.h2} mt-2`}>Fra AI man chatter med, til AI der løser opgaverne</h2>
            <p className={`${stil.broed} mt-5`}>
              SpAIke Snapshot placerer jer gratis på skalaen. Diagnosen viser, hvad der skal til for at
              nå næste trin.
            </p>
            <p className="print-skjul font-sans text-[16.5px] mt-4 flex flex-wrap gap-x-7 gap-y-2">
              <a href="/trappen" data-track-event="trappen_ydelser_click" className={stil.link}>
                Læs om de fire trin
              </a>
              <a
                href="/tjek"
                data-track-event="ydelser_tjek_click"
                data-track-placering="modenhed"
                className={stil.link}
              >
                Få overblik over jeres tidsrøvere
              </a>
            </p>
          </div>
          <ol
            className="katalog-trappe list-none m-0 p-0 mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-5 border-t-2 border-ink lg:border-t-0"
            aria-label="Trappen fra trin 0 til 4"
          >
            {modenhed.map((m) => (
              <li key={m.n} className="py-4 border-b border-ink/15 lg:py-0 lg:border-b-0">
                <div aria-hidden="true" className="katalog-trappe-trin hidden lg:flex h-32 items-end">
                  <div
                    className={`w-full ${TRAPPE_HOEJDE[m.n]} ${
                      m.n === 4 ? "bg-amber" : m.n === 0 ? "bg-ink/25" : "bg-ink"
                    }`}
                  />
                </div>
                <div className="sm:grid sm:grid-cols-[4.5rem_10rem_minmax(0,1fr)] sm:gap-x-6 sm:items-baseline lg:block lg:pt-4 lg:pr-6">
                  <p className="font-sans text-[14.5px] text-muted">Trin {m.n}</p>
                  <p className="font-display font-semibold text-[1.2rem] leading-[1.25] text-ink mt-0.5">{m.navn}</p>
                  <p className="font-sans text-[15.5px] leading-[1.55] text-ink-soft mt-1.5">{m.tekst}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 7 · AFSLUTNING: samme opbygning som NaesteSkridt, men med sidens egne handlinger */}
        <section id="naeste" className={`${stil.baandNavy} ${stil.kant} py-16 md:py-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-16 gap-y-6">
            <h2 className={h2Moerk}>Tag en snak om jeres største tidsrøver</h2>
            <div>
              <p className="font-sans text-[17px] leading-[1.6] text-white/80 max-w-[36rem]">
                En kort samtale uden salgstale. I fortæller, hvad der fylder, og jeg siger ærligt, om
                det er noget, jeg kan fjerne. Eller start med SpAIke Snapshot.
              </p>
              <div className="print-skjul flex flex-wrap items-center gap-x-7 gap-y-4 mt-7">
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-event="ydelser_book_click"
                  data-track-placering="afslutning"
                  className={stil.knapMoerk}
                >
                  Book et møde
                </a>
                <a
                  href="/tjek"
                  data-track-event="ydelser_tjek_click"
                  data-track-placering="afslutning"
                  className={`font-sans text-[17px] ${stil.linkMoerk}`}
                >
                  Tag SpAIke Snapshot
                </a>
                <PdfKnap placering="afslutning" inverted />
              </div>
              {/* Kontaktlinje: kun i print/PDF, nederst på side 2. */}
              <p className="print-kun katalog-kontakt">
                Michael Mortensen ·{" "}
                <a href="mailto:michael@spaike.dk">michael@spaike.dk</a> ·{" "}
                <a href="tel:+4551925818">+45 51 92 58 18</a> ·{" "}
                <a href="https://www.spaike.dk">spaike.dk</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

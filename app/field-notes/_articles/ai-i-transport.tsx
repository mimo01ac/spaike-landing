import type { Metadata } from "next";
import type { ReactNode } from "react";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "Field Notes: AI i transport | SpAIke",
  description:
    "Tallene og de navngivne cases. Hvad transportvirksomheder som C.H. Robinson faktisk har opnået med AI, kildebelagt og med vægt på den kommercielle side: tilbud, forespørgsler og udbud.",
  openGraph: {
    title: "AI i transport: tallene og de firmaer der allerede gør det",
    description:
      "Kildebelagte tal (Penske, Descartes) og navngivne cases med konkrete resultater (C.H. Robinson, Uber Freight) om AI i transport og logistik.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/ai-i-transport",
  },
  twitter: {
    card: "summary",
    title: "AI i transport: tallene og de firmaer der allerede gør det",
    description:
      "Kildebelagte tal og navngivne cases med konkrete resultater om AI i transport og logistik.",
  },
};

/*
 * Skjult brancheside (kun direkte link, se docs/design-retning-2026-12.md).
 * Opbygning som /trappen: smal læsekolonne, tal i display-skrift med kilden i
 * samme linje, cases som rækker med streg imellem på hvid grund.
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

const PENSKE =
  "https://www.truckinginfo.com/10241279/ai-in-logistics-penske-survey-uncovers-surging-adoption-rising-concerns";
const DESCARTES =
  "https://www.thescxchange.com/tech-infrastructure/technology/annual-survey-shows-widespread-adoption-of-generative-ai-in-transportation-operations";
const FORBES =
  "https://www.forbes.com/sites/stevebanker/2025/12/03/ch-robinson-capitalizes-on-ai-to-grow-market-share-and-reduce-costs/";
const CHROBINSON =
  "https://www.chrobinson.com/en-us/about-us/newsroom/press-releases/2025/ai-performs-over-three-million-shipping-tasks/";
const DATSUGI = "https://datsugi.com/case-studies/ai-agent-quoting-tool";
const UBER =
  "https://www.uberfreight.com/en-US/newsroom/uber-freight-launches-industry-first-ai-logistics-network-at-scale-ushering";
const MCKINSEY =
  "https://www.mckinsey.com/industries/industrials/our-insights/distribution-blog/harnessing-the-power-of-ai-in-distribution-operations";

function Kilde({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={stil.link}>
      {children}
    </a>
  );
}

const cases: { title: string; body: string; kilde: ReactNode }[] = [
  {
    title: "C.H. Robinson: fra 65% til 100% af tilbud, besvaret på cirka 30 sekunder",
    body: "Verdens største fragtformidler satte en flåde af AI-agenter på indkommende forespørgsler. De gik fra at nå 65% af tilbuddene til at svare på dem alle, døgnet rundt, på cirka 30 sekunder, mod op til fire timer i mail-køen før. Resultatet er 40% flere forsendelser pr. medarbejder siden 2022, og over en million tilbud og en million ordrer behandlet af AI. Tallene er bekræftet uafhængigt af Forbes, ikke kun i virksomhedens egen pressemeddelelse.",
    kilde: (
      <>
        Kilde: <Kilde href={FORBES}>Forbes (Steve Banker, dec. 2025)</Kilde> ·{" "}
        <Kilde href={CHROBINSON}>C.H. Robinson pressemeddelelse</Kilde>
      </>
    ),
  },
  {
    title: "Et europæisk logistikfirma: tilbud fra dage til minutter",
    body: "Et mellemstort logistikfirma lod AI læse indkommende mail- og PDF-forespørgsler, trække rute, gods og betingelser ud automatisk og lægge dem i kø til hurtig godkendelse. Med over 20.000 tilbudsforespørgsler om året faldt tilbudscyklussen fra dage til minutter. Det er den mest direkte skabelon for en almindelig vognmand: hurtige, konsistente tilbud vinder opgaver, og det kan piloteres på uger.",
    kilde: (
      <>
        Kilde: <Kilde href={DATSUGI}>Datsugi case study</Kilde> (leverandør-case, klienten er anonym)
      </>
    ),
  },
  {
    title: "Uber Freight: modellér bud-strategier på minutter, ikke uger",
    body: "Uber Freight kører 30+ AI-agenter over hele forsendelsens livscyklus, fra indkøb og prissætning til tracking og afregning, og har kørt over 1,6 mia. USD fragt gennem AI-infrastrukturen på ét år. Deres udbudsværktøj modellerer flere bud-strategier side om side på minutter i stedet for uger. Relevant for enhver der byder på tilbagevendende kørsel og entreprenør-udbud.",
    kilde: (
      <>
        Kilde: <Kilde href={UBER}>Uber Freight newsroom</Kilde> (virksomhedens egne tal)
      </>
    ),
  },
];

export default function AiITransport() {
  return (
    <article>
      <div className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <h1 className={stil.h1}>AI i transport: tallene, og de firmaer der allerede gør det</h1>

          <p className={`${stil.lead} mt-6`}>
            Ikke endnu et &ldquo;AI er fremtiden&rdquo;-oplæg. Her er de tal og de
            navngivne cases, der faktisk er dokumenteret i branchen, med kilder du
            selv kan klikke på. Med vægt på den kommercielle side: tilbud,
            forespørgsler og udbud.
          </p>

          <div className={`${stil.lille} mt-6 space-y-1`}>
            <p>Kurateret af Michael Mortensen · SpAIke · august 2026 · 4&nbsp;min</p>
            <p>
              Kilder: Penske Transportation Leaders Survey · Descartes · Forbes ·
              C.H. Robinson · Uber Freight
            </p>
            <p>
              AI-automatisering for danske virksomheder, af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>
            </p>
          </div>

          <p className={`${stil.broed} mt-10`}>
            Det korte svar fra tallene: AI er ikke længere et forspring i
            transport, det er ved at blive udgangspunktet. Syv ud af ti
            transportvirksomheder bruger det nu, en firedobling på ét år. Men de
            fleste er stadig kun delvist automatiserede, og 84% mener selv, de
            sakker bagud. Vinduet for at komme foran er stadig åbent, især for de
            mellemstore.
          </p>

          <h2 className={`${h2} mt-16 md:mt-20`}>AI er gået fra forspring til udgangspunkt</h2>

          <dl className="m-0 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            <div>
              <dt className={talStort}>70%</dt>
              <dd className={talTekst}>
                af transportvirksomheder bruger nu AI, en firedobling på ét år (
                <Kilde href={PENSKE}>Penske</Kilde>, 255 transportledere, 2025)
              </dd>
            </div>
            <div>
              <dt className={talStort}>84%</dt>
              <dd className={talTekst}>
                mener deres egen branche sakker bagud på AI, op 20 point på ét år.
                Vinduet lukker (<Kilde href={PENSKE}>Penske</Kilde>)
              </dd>
            </div>
            <div>
              <dt className={talStort}>40%</dt>
              <dd className={talTekst}>
                af dem der har taget AI i brug ser 50%+ forbedring i brændstof,
                omkostning eller ruteafstand (<Kilde href={PENSKE}>Penske</Kilde>)
              </dd>
            </div>
            <div>
              <dt className={talStort}>Kun 17%</dt>
              <dd className={talTekst}>
                er fuldt automatiserede, selvom 96% bruger generativ AI. Gabet er
                eksekvering, ikke vilje (<Kilde href={DESCARTES}>Descartes</Kilde>)
              </dd>
            </div>
          </dl>

          <p className={`${stil.broed} mt-10`}>
            Tallene kommer fra to navngivne undersøgelser: Penskes 2025
            Transportation Leaders Survey blandt 255 transport- og
            logistikledere, og Descartes&rsquo; årlige globale benchmark blandt
            over 600 afskibere og logistikoperatører. Billedet er det samme i
            begge: næsten alle er i gang, men meget få er færdige. De mest
            udbredte anvendelser er ikke science fiction, men det administrative
            arbejde der spiser dagen, dataindtastning, rute- og lastoptimering og
            fragtprognoser.
          </p>
        </div>
      </div>

      <section className={`bg-papir ${stil.kant} py-16 md:py-20`}>
        <div className={kolonne}>
          <h2 className={h2}>Tre firmaer, tre konkrete resultater</h2>

          <ul className={`${stil.raekker} mt-8`}>
            {cases.map((c) => (
              <li key={c.title} className="py-7 border-b border-ink/15">
                <h3 className={caseTitel}>{c.title}</h3>
                <p className={`${stil.broed} mt-3`}>{c.body}</p>
                <p className={`${stil.lille} mt-3`}>{c.kilde}</p>
              </li>
            ))}
          </ul>

          <p className={`${stil.udsagn} mt-12`}>
            Det spændende er ikke, at AI kan køre en lastbil. Det er, at den kan
            fjerne timerne omkring kørslen: tilbuddene, forespørgslerne og
            papirgangen, så folkene bruger tiden på kunderne og opgaverne.
          </p>
        </div>
      </section>

      <div className={`${stil.kant} pt-16 md:pt-20 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <p className={stil.etiket}>Sådan griber de kloge det an</p>
          <h2 className={`${h2} mt-2`}>Én proces i drift, ikke en total omlægning</h2>
          <p className={broed}>
            De virksomheder det lykkes for, kaster sig ikke ud i alt på én gang. De
            tager én afgrænset proces, ofte hurtige svar på indkommende
            forespørgsler eller automatiske tilbud på tilbagevendende kørsel, kører
            den i drift, måler hvad den flytter, og bygger derfra. Og fordi kun 17%
            er fuldt automatiserede, er der en reel fordel i at komme foran nu,
            mens de fleste stadig kun er delvist i gang.
          </p>

          <p className={`${stil.etiket} mt-16`}>Min holdning</p>
          <h2 className={`${h2} mt-2`}>AI er infrastruktur, ikke magi</h2>
          <p className={broed}>
            Jeg leder med ROI, ikke med hype. Nogle ting egner sig glimrende til
            automatisering i en transportvirksomhed, andre gør ikke, og jeg siger{" "}
            &ldquo;det duer ikke her&rdquo; lige så tit som &ldquo;det kan vi
            løse&rdquo;. Pointen er at finde de få steder, hvor det frigør reelle
            timer eller vinder flere opgaver, og starte der.
          </p>

          <div className="mt-16 pt-10 border-t-2 border-ink">
            <h2 className="font-display text-[1.6rem] md:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              Vil I finde jeres egne tidsrøvere?
            </h2>
            <p className={broed}>
              Jeg viser gerne konkret, hvordan hurtige tilbud,
              forespørgsels-håndtering og udbudsovervågning ser ud i praksis, eller
              sparrer på, hvor AI giver mening for netop jeres transportforretning.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="field-notes-ai-i-transport"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a
                href="https://spaike.dk"
                data-track-event="field_note_closer_more_click"
                data-track-article="ai-i-transport"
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
                <Kilde href={PENSKE}>Penske 2025 Transportation Leaders Survey</Kilde>: 70% bruger AI
                (firedoblet på ét år), 84% mener de sakker bagud, 40% ser 50%+ forbedring.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={DESCARTES}>Descartes / SAPIO, Global Transportation Benchmark Survey 2025</Kilde>:
                96% bruger generativ AI, men kun 17% er fuldt automatiserede.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={FORBES}>Forbes, Steve Banker (dec. 2025)</Kilde> ·{" "}
                <Kilde href={CHROBINSON}>C.H. Robinson pressemeddelelse</Kilde>: 100% af tilbud på ~30 sek.,
                40% flere forsendelser pr. medarbejder siden 2022.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={DATSUGI}>Datsugi, AI-agent quoting tool case study</Kilde>: logistikfirma med
                20.000+ forespørgsler/år, tilbud fra dage til minutter (leverandør-case).
              </li>
              <li className={kildeRaekke}>
                <Kilde href={UBER}>Uber Freight newsroom</Kilde>: 30+ AI-agenter, 1,6 mia. USD fragt gennem
                AI-infrastrukturen, udbudsværktøj.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={MCKINSEY}>McKinsey, Harnessing the power of AI in distribution operations</Kilde>:
                5-20% lavere logistikomkostninger som ramme, ikke løfte.
              </li>
            </ul>
            <p className={`${stil.lille} mt-6`}>
              Kurateret for danske transportvirksomheder af{" "}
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

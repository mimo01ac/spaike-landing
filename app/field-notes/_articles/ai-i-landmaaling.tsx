import type { Metadata } from "next";
import type { ReactNode } from "react";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "Field Notes: AI i landmåling | SpAIke",
  description:
    "Hvad AI allerede klarer i landmålerens kontor: rapporter, tilbud og dokumenter. Rigtige eksempler med kilder du selv kan klikke på. Ingen droner nødvendige.",
  openGraph: {
    title: "AI i landmåling: hvad AI allerede klarer i kontoret",
    description:
      "Rigtige eksempler (Landbrugsstyrelsen, Arup, Talbots Law) på AI der tager kontor-timer: rapporter, tilbud og dokumenter. Ingen droner.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/ai-i-landmaaling",
  },
  twitter: {
    card: "summary",
    title: "AI i landmåling: hvad AI allerede klarer i kontoret",
    description:
      "Rigtige eksempler på AI der tager kontor-timer for landinspektør- og opmålingsvirksomheder.",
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

const ALEXANDRA = "https://alexandra.dk/effektiv-forvaltning-og-bedre-service-til-landbruget/";
const ARUP = "https://ukstories.microsoft.com/features/how-arup-is-shaping-a-better-world-with-microsoft-ai/";
const TALBOTS = "https://todaysconveyancer.co.uk/talbots-law-shaping-future-conveyancing-ai/";
const EAASI = "https://www.gim-international.com/content/article/results-of-eaasi-s-first-industry-survey";
const RICS = "https://www.rics.org/news-insights/artificial-intelligence-in-construction-report";

function Kilde({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={stil.link}>
      {children}
    </a>
  );
}

const cases: { title: string; body: string; kilde: ReactNode }[] = [
  {
    title: "Landbrugsstyrelsen (Danmark): AI screener 450.000 markblokke, der før blev tjekket i hånden",
    body: "En dansk myndighed byggede sammen med Alexandra Instituttet en deep-learning-model, der automatisk screener og afgrænser cirka 450.000 markblokke ud fra luftfotos, grundlaget for arealstøtte, som før var en tung, delvist manuel GIS-proces. Så tæt på landmåling som en case kommer: arealer, geodata, opmåling, hvor AI tager det tunge screeningsarbejde.",
    kilde: (
      <>
        Kilde: <Kilde href={ALEXANDRA}>Alexandra Instituttet</Kilde>. Ærligt: en prototype, uden et
        offentliggjort tidstal.
      </>
    ),
  },
  {
    title: "Arup (global ingeniørvirksomhed): AI skriver rapport-udkast fra firmaets eget arkiv",
    body: "Arup satte AI til to ting i kontoret. Det ene værktøj er trænet på årtiers egne projekter, standarder og regler, og bruges til at slå viden op og skrive udkast til rapporter. Det andet læser indkommende forespørgsler, opsummerer kravene og finder relevante tidligere projekter og folk på tværs af 150.000 projekter, så de hurtigt kan afgøre hvad de skal byde på, 16.000 forespørgsler om året. Præcis en landmålers hverdag: skrive rapporter fra egen viden, og vurdere hvilke opgaver der er værd at give tilbud på.",
    kilde: (
      <>
        Kilde: <Kilde href={ARUP}>Microsoft-story</Kilde>, firma-fortalt. Ærligt: kvalitativt, ikke ét hårdt
        tal.
      </>
    ),
  },
  {
    title: "Talbots Law (UK): AI læser ejendomsdokumenterne og skriver rapporten",
    body: "Et britisk advokatfirma satte AI til at læse indkommende ejendoms- og tinglysningsdokumenter på deres bolighandels-sager, flage problemer tidligt og skrive klient-klare rapporter. Resultat: over fem timer sparet pr. medarbejder om ugen, og færre fejl, fordi problemer fanges før. Det er samme bevægelse som at læse et skøde eller en matrikeludskrift og skrive rapporten ud fra det.",
    kilde: (
      <>
        Kilde: <Kilde href={TALBOTS}>Today&apos;s Conveyancer</Kilde> (firma og medarbejdere navngivne; tallet
        er rapporteret via AI-leverandøren).
      </>
    ),
  },
];

export default function AiILandmaaling() {
  return (
    <article>
      <div className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <h1 className={stil.h1}>AI i landmåling: hvad AI allerede klarer i kontoret, ikke i luften</h1>

          <p className={`${stil.lead} mt-6`}>
            Ikke et AI-oplæg om droner. Det her handler om kontor-arbejdet,
            rapporter, tilbud og dokumenter, og hvad AI konkret kan tage af det, med
            rigtige eksempler og kilder du selv kan klikke på.
          </p>

          <div className={`${stil.lille} mt-6 space-y-1`}>
            <p>Kurateret af Michael Mortensen · SpAIke · august 2026 · 4&nbsp;min</p>
            <p>
              Kilder: Landbrugsstyrelsen / Alexandra Instituttet · Arup · Today&rsquo;s
              Conveyancer · EAASI · RICS
            </p>
            <p>
              AI-automatisering for danske virksomheder, af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>
            </p>
          </div>

          <p className={`${stil.broed} mt-10`}>
            Det korte svar: du behøver ingen drone for at få noget ud af AI. Den
            tunge felt-tech er reel, men kompleks. Det interessante for jer ligger i
            kontoret, dér hvor timerne forsvinder: rapporter skrevet fra jeres eget
            arkiv, forespørgsler læst og besvaret, dokumenter der før blev tjekket i
            hånden. Næsten ingen landmålere har taget hul på det endnu, så her er de
            nærmeste eksempler, og den fordel der venter på den, der går først.
          </p>

          <h2 className={`${h2} mt-16 md:mt-20`}>Høj intent, tidlig brug, åbent vindue</h2>

          <dl className="m-0 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            <div>
              <dt className={talStort}>49%</dt>
              <dd className={talTekst}>
                af geospatiale firmaer kalder AI-databehandling en top
                tech-investeringsprioritet (<Kilde href={EAASI}>EAASI-branchesurvey</Kilde>, 2026)
              </dd>
            </div>
            <div>
              <dt className={talStort}>Kun 12%</dt>
              <dd className={talTekst}>
                bruger AI regelmæssigt i deres workflows, og kun 1% har skaleret
                det på tværs af projekter (<Kilde href={RICS}>RICS</Kilde>, 2.200+ fagfolk)
              </dd>
            </div>
            <div>
              <dt className={talStort}>~70%</dt>
              <dd className={talTekst}>
                tror AI vil hjælpe dem levere mere værdi. Viljen er der, brugen er
                stadig tidlig (<Kilde href={RICS}>RICS</Kilde>)
              </dd>
            </div>
            <div>
              <dt className={talStort}>46 / 37 / 30%</dt>
              <dd className={talTekst}>
                de tre største barrierer: kompetencer, integration og
                datakvalitet. Alt sammen løsbart med den rette hjælp (<Kilde href={RICS}>RICS</Kilde>)
              </dd>
            </div>
          </dl>

          <p className={`${stil.broed} mt-10`}>
            Tallene kommer fra to uafhængige undersøgelser: EAASI&rsquo;s første
            brancheundersøgelse blandt geospatiale virksomheder (2026) og
            RICS&rsquo; AI in Construction 2025 blandt over 2.200 fagfolk. Billedet
            er tydeligt: næsten alle vil investere, men de færreste er i gang for
            alvor. Derfor er de næste tre eksempler værd at kigge på: de viser
            konkret, hvad AI gør ved den slags kontor-arbejde, I også har, selvom to
            af dem kommer fra nabofag.
          </p>
        </div>
      </div>

      <section className={`bg-papir ${stil.kant} py-16 md:py-20`}>
        <div className={kolonne}>
          <h2 className={h2}>Tre steder AI allerede tager kontor-timer</h2>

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
            Det spændende er ikke dronen. Det er, at AI kan tage kontor-timerne
            bagefter: rapporterne, tilbuddene og dokumenterne, på data I allerede
            har.
          </p>
        </div>
      </section>

      <div className={`${stil.kant} pt-16 md:pt-20 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <p className={stil.etiket}>Sådan griber de kloge det an</p>
          <h2 className={`${h2} mt-2`}>Start med ét kontor-flow, på data I allerede har</h2>
          <p className={broed}>
            De firmaer der får noget ud af det, starter dér hvor deres egen data
            ligger: tidligere rapporter, skabeloner, dokument-arkivet. De tager ét
            smalt flow, måler før og efter, og skalerer derfra. AI&rsquo;en formes
            til jeres egne skabeloner og sager, ikke omvendt. Og fordi næsten ingen
            landmålere har taget hul på det endnu, er der en reel first-mover-fordel
            i at komme i gang nu.
          </p>

          <p className={`${stil.etiket} mt-16`}>Min holdning</p>
          <h2 className={`${h2} mt-2`}>Start i kontoret, ikke i luften</h2>
          <p className={broed}>
            Jeg leder med ROI, ikke med hype. Den tunge felt-tech med drone og
            punktsky er reel, men det er ikke der man kommer nemmest i gang.
            Gevinsten ligger i kontoret, hvor timerne forsvinder: rapporter, tilbud,
            kunde-mails og dokumenter, formet til netop jeres skabeloner og jeres
            arkiv. Nogle ting egner sig glimrende til det, andre gør ikke, og har I
            allerede strømlinet det, så siger jeg det. Pointen er ROI på jeres tal,
            ikke et AI-projekt for projektets skyld.
          </p>

          <div className="mt-16 pt-10 border-t-2 border-ink">
            <h2 className="font-display text-[1.6rem] md:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              Vil I finde jeres nemmeste kontor-gevinst?
            </h2>
            <p className={broed}>
              Jeg viser gerne konkret, hvordan ét enkelt flow som rapporter fra jeres
              eget arkiv eller tilbud på indkommende forespørgsler kan se ud hos jer,
              og hvad det realistisk er værd i sparet kontor-tid. Ingen droner
              nødvendige.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="field-notes-ai-i-landmaaling"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a
                href="https://spaike.dk"
                data-track-event="field_note_closer_more_click"
                data-track-article="ai-i-landmaaling"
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
                <Kilde href={ALEXANDRA}>Alexandra Instituttet, Landbrugsstyrelsen-case</Kilde>:
                deep-learning-model screener ~450.000 markblokke fra luftfotos (prototype).
              </li>
              <li className={kildeRaekke}>
                <Kilde href={ARUP}>Microsoft UK Stories, Arup</Kilde>: AI til rapport-udkast fra eget arkiv +
                triage af 16.000 forespørgsler/år.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={TALBOTS}>Today&rsquo;s Conveyancer, Talbots Law</Kilde>: AI læser
                ejendomsdokumenter og skriver rapporter, 5+ timer sparet pr. medarbejder/uge (tal via
                AI-leverandøren).
              </li>
              <li className={kildeRaekke}>
                <Kilde href={EAASI}>EAASI First Industry Survey (2026, via GIM International)</Kilde>: 49%
                AI-databehandling som top-investeringsprioritet.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={RICS}>RICS, AI in Construction 2025</Kilde>: kun ~12% bruger AI regelmæssigt,
                ~70% tror på værdien.
              </li>
            </ul>
            <p className={`${stil.lille} mt-6`}>
              Kurateret for landinspektør- og opmålingsvirksomheder af{" "}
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

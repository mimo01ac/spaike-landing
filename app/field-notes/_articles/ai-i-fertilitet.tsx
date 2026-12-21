import type { Metadata } from "next";
import type { ReactNode } from "react";
import { stil } from "@/app/components/stil";

export const metadata: Metadata = {
  title: "Field Notes: AI i fertilitetsbehandling | SpAIke",
  description:
    "Hvad tallene viser, og hvad frontløberne allerede gør. Kildebelagte tal og navngivne cases om AI i fertilitetsbehandling, med vægt på driften: svartid, opfølgning og patientkommunikation.",
  openGraph: {
    title:
      "AI i fertilitetsbehandling: hvad frontløberne allerede gør",
    description:
      "Kildebelagte tal (Journal of IVF-Worldwide, Nature Medicine) og navngivne cases (Care Fertility, IVF Australia, First Fertility) om AI i fertilitetsbehandling.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/field-notes/ai-i-fertilitet",
  },
  twitter: {
    card: "summary",
    title:
      "AI i fertilitetsbehandling: hvad frontløberne allerede gør",
    description:
      "Kildebelagte tal og navngivne cases om AI i fertilitetsbehandling, kurateret for fertilitetsklinikker.",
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

const JIVF =
  "https://jivfww.scholasticahq.com/article/140673-global-trends-in-the-use-of-artificial-intelligence-ai-in-reproductive-medicine-insights-from-surveys-of-international-fertility-specialists";
const CGI = "https://www.cgi.com/au/en-au/case-study/health/care-fertility-transforms-ivf-selection-ai";
const IVF_AUSTRALIA =
  "https://www.ivf.com.au/resources/news/artificial-intelligence-for-ivf-patients-first-global-study-confirms-effectiveness";
const FAIRTILITY =
  "https://www.globenewswire.com/news-release/2026/07/27/3333648/0/en/Fairtility-and-First-Fertility-Expand-Strategic-Partnership-to-Deploy-CHLOE-Across-Multiple-IVF-Laboratories.html";
const EMJ =
  "https://www.emjreviews.com/reproductive-health/congress-review/how-ai-is-revolutionising-reproductive-clinical-practice-j150125/";
const HELIYON = "https://doi.org/10.1016/j.heliyon.2023.e19705";
const ZAAPI =
  "https://www.zaapi.com/case-study/how-ai-helped-first-fertility-serve-more-patients-in-more-languages-faster";

function Kilde({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={stil.link}>
      {children}
    </a>
  );
}

const cases: { title: string; body: string; kilde: ReactNode }[] = [
  {
    title: "Care Fertility (UK/Irland, 15 laboratorier): en halv embryolog-årsværk frigjort",
    body: "Trænede en model på cirka 500 mio. time-lapse-billeder fra egne klinikker og lod embryologerne verificere AI'ens udvalg i stedet for at gennemgå tusindvis af billeder manuelt. Det frigjorde omtrent seks måneders embryolog-tid om året, rullet ud på tværs af 15 laboratorier.",
    kilde: (
      <>
        Kilde: <Kilde href={CGI}>CGI, Care Fertility case study</Kilde>
      </>
    ),
  },
  {
    title: "Virtus Health / IVF Australia: samme graviditetsrater, 10× hurtigere",
    body: "Indførte AI-embryoudvælgelse (iDAScore) klinisk og validerede den i et randomiseret, dobbeltblindt forsøg med 1.066 patienter på tværs af 14 klinikker. AI'en scorede embryoner cirka 10 gange hurtigere end en embryolog med klinisk sammenlignelige graviditetsrater. Publiceret i Nature Medicine.",
    kilde: (
      <>
        Kilde: <Kilde href={IVF_AUSTRALIA}>IVF Australia / Nature Medicine-RCT (2024)</Kilde>
      </>
    ),
  },
  {
    title: "First Fertility Bangkok (drift): svartid fra 50 til 10 minutter",
    body: "Satte en AI-agent på indkommende patient-henvendelser med klinik-specifik viden og overdragelse til specialist ved behov. Den besvarede 77% af henvendelserne uden menneske, sænkede svartiden fra cirka 50 til 10 minutter, og udvidede fra 2 til 5 sprog uden at ansætte flere. Det operationelle lag, uden regulatorisk risiko.",
    kilde: (
      <>
        Kilde: <Kilde href={ZAAPI}>Zaapi, First Fertility case</Kilde> (leverandør-case, egne tal)
      </>
    ),
  },
];

export default function AiIFertilitet() {
  return (
    <article>
      <div className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <h1 className={stil.h1}>AI i fertilitetsbehandling: hvad frontløberne allerede gør</h1>

          <p className={`${stil.lead} mt-6`}>
            Ikke et oplæg om jeres branche, den kender I. Det her handler kun om AI:
            hvor udbredt det er blevet, hvad de førende klinikker gør konkret, og
            hvor gevinsten er størst lige nu. Alt med kilder, du selv kan klikke på.
          </p>

          <div className={`${stil.lille} mt-6 space-y-1`}>
            <p>Kurateret af Michael Mortensen · SpAIke · august 2026 · 4&nbsp;min</p>
            <p>
              Kilder: Journal of IVF-Worldwide · Nature Medicine · Care Fertility ·
              First Fertility
            </p>
            <p>
              AI-automatisering for danske virksomheder, af{" "}
              <a href="https://spaike.dk" className={stil.link}>
                SpAIke
              </a>
            </p>
          </div>

          <p className={`${stil.broed} mt-10`}>
            Det korte svar fra tallene: på under tre år er AI gået fra
            tidlig-adopter-niche til norm i IVF-laboratoriet, og over halvdelen af
            fertilitetsspecialister bruger det nu. Spørgsmålet i branchen er ikke
            længere om AI virker, men hvor man starter. Og den billigste,
            hurtigste gevinst ligger ikke i laboratoriet, men i driften.
          </p>

          <h2 className={`${h2} mt-16 md:mt-20`}>AI er gået fra niche til norm i branchen</h2>

          <dl className="m-0 mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            <div>
              <dt className={talStort}>53%</dt>
              <dd className={talTekst}>
                af fertilitetsspecialister bruger nu AI, op fra 25% i 2022 (global
                survey, <Kilde href={JIVF}>Journal of IVF-Worldwide</Kilde>)
              </dd>
            </div>
            <div>
              <dt className={talStort}>84%</dt>
              <dd className={talTekst}>
                af klinikkerne vil investere i AI inden for 1-5 år, adoptionen
                accelererer (<Kilde href={JIVF}>samme survey</Kilde>)
              </dd>
            </div>
            <div>
              <dt className={talStort}>100+</dt>
              <dd className={talTekst}>
                fertilitetsklinikker kører allerede Fairtility CHLOE til
                AI-embryo-vurdering globalt (<Kilde href={FAIRTILITY}>Fairtility</Kilde>, 2026)
              </dd>
            </div>
            <div>
              <dt className={talStort}>10×</dt>
              <dd className={talTekst}>
                hurtigere embryo-vurdering med AI (iDAScore), samme
                graviditetsrater, RCT med 1.066 patienter (
                <Kilde href={IVF_AUSTRALIA}>Nature Medicine</Kilde>)
              </dd>
            </div>
          </dl>

          <p className={`${stil.broed} mt-10`}>
            Den mest citérbare måling er Journal of IVF-Worldwides gentagne globale
            survey blandt specialister og embryologer: regelmæssig eller
            lejlighedsvis AI-brug mere end fordoblede sig fra 24,8% til 53,2% på
            tre år. Barriererne er nu praktiske (omkostning og træning), ikke
            skepsis over for teknologien. En ærlig note: den kliniske embryo-AI
            dokumenterer indtil videre hastighed og ensartethed (samme resultat,
            hurtigere, mindre variation mellem embryologer), ikke en bevist højere
            fødselsrate. Værdien er reproducerbarhed og frigjort ekspert-tid.
          </p>
        </div>
      </div>

      <section className={`bg-papir ${stil.kant} py-16 md:py-20`}>
        <div className={kolonne}>
          <h2 className={h2}>Tre steder klinikker allerede bruger AI i drift</h2>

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
            Spørgsmålet i branchen er ikke længere om AI virker, men hvor man
            starter. Den billigste gevinst ligger i driften, ikke i laboratoriet.
          </p>
        </div>
      </section>

      <div className={`${stil.kant} pt-16 md:pt-20 pb-16 md:pb-20`}>
        <div className={kolonne}>
          <p className={stil.etiket}>Sådan griber de kloge det an</p>
          <h2 className={`${h2} mt-2`}>Pilotér smalt, mål effekten, skalér</h2>
          <p className={broed}>
            De klinikker der lykkes, sætter ikke AI i drift over hele forløbet på
            én gang. De starter dér, hvor dataen allerede er i huset
            (time-lapse-billeder til embryo-AI, henvendelses-log til
            kommunikations-AI), piloterer på ét laboratorium eller ét flow, måler
            før og efter, og skalerer først derefter. Og de tager den kommercielle
            lavrisiko-gevinst først: automatiseret første-svar, booking,
            sprog-support og opfølgning rører ikke den kliniske beslutning, kan
            piloteres på uger, og har målbar ROI. Gennemgående er mennesket i
            loopet fra dag ét: AI håndterer rutinen og eskalerer til specialisten,
            embryologen verificerer frem for at blive erstattet.
          </p>

          <p className={`${stil.etiket} mt-16`}>Min holdning</p>
          <h2 className={`${h2} mt-2`}>Start i driften, ikke i laboratoriet</h2>
          <p className={broed}>
            Den kliniske embryo-AI er reel, men regulatorisk tung og dokumenterer
            i dag ensartethed og hastighed, ikke flere fødte børn. Det er ikke
            der, jeg arbejder. Jeg hjælper med det operationelle og kommercielle
            lag, hvor gevinsten er umiddelbar og risikoen lav: hurtigere svar på
            henvendelser, automatiseret opfølgning (et peer-reviewet forsøg viste,
            at en enkelt, medfølende opfølgnings-mail til udeblevne patienter
            løftede &ldquo;return to care&rdquo; fra 32% til 41%), intake, booking
            og sprog. Og ærligt: har I allerede hurtige svar og god opfølgning, er
            der måske ikke så meget at hente, og så siger jeg det. Pointen er ROI
            på jeres tal, ikke et AI-projekt for projektets skyld.
          </p>

          <div className="mt-16 pt-10 border-t-2 border-ink">
            <h2 className="font-display text-[1.6rem] md:text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.015em] text-ink">
              Vil I finde jeres hurtigste gevinst i driften?
            </h2>
            <p className={broed}>
              Jeg viser gerne konkret, hvordan ét enkelt flow som svartid på
              henvendelser eller opfølgning på patienter kan se ud hos jer, og hvad
              det realistisk er værd.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="field-notes-ai-i-fertilitet"
                className={stil.knap}
              >
                Book et kort møde
              </a>
              <a
                href="https://spaike.dk"
                data-track-event="field_note_closer_more_click"
                data-track-article="ai-i-fertilitet"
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
                <Kilde href={JIVF}>Journal of IVF-Worldwide, Shoham et al. (2025)</Kilde>: AI-brug 24,8% (2022)
                til 53,2% (2025), 84% vil investere inden for 1-5 år.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={CGI}>CGI, Care Fertility case study</Kilde>: AI-auto-annotering trænet på ~500 mio.
                billeder, frigjorde ~6 måneders embryolog-tid/år, udrullet på 15 laboratorier.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={IVF_AUSTRALIA}>IVF Australia / Nature Medicine-RCT (2024)</Kilde>: iDAScore ~10×
                hurtigere, sammenlignelige graviditetsrater, 1.066 patienter i 14 klinikker.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={FAIRTILITY}>Fairtility / First Fertility (GlobeNewswire, 2026)</Kilde>: CHLOE i drift
                på 100+ fertilitetsklinikker globalt.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={EMJ}>European Medical Journal, ESHRE 2025-review</Kilde>: AI flytter fra
                embryo-scoring mod stimulerings-respons og workflow.
              </li>
              <li className={kildeRaekke}>
                <Kilde href={HELIYON}>Heliyon, Domar et al. (2023)</Kilde>: opfølgnings-mail løftede
                return-to-care fra 32% til 41% (peer-reviewed).
              </li>
              <li className={kildeRaekke}>
                <Kilde href={ZAAPI}>Zaapi, First Fertility Bangkok case</Kilde>: AI løste 77% af henvendelser,
                svartid 50 til 10 min. (leverandør-case).
              </li>
            </ul>
            <p className={`${stil.lille} mt-6`}>
              Kurateret for fertilitetsklinikker af{" "}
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

import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "../components/stil";
import TjekForm from "./_components/TjekForm";

export const metadata: Metadata = {
  title: "AI-synlighed: Kan ChatGPT og AI-søgning finde jeres virksomhed?",
  description:
    "Indtast jeres webadresse og se på 10 sekunder, om AI-søgning kan finde, læse og anbefale jer, eller om jeres priser og tilbud er usynlige for ChatGPT. Gratis, dansk, ingen konto.",
  openGraph: {
    title: "AI-synlighed: Bliver jeres virksomhed fundet af AI-søgning?",
    description:
      "Kan ChatGPT og AI-søgning finde, læse og anbefale jer, eller bliver det konkurrenten? Få en AI-parathedsscore på 10 sekunder. Gratis og på dansk.",
    url: "https://www.spaike.dk/ai-tjek",
    locale: "da_DK",
    type: "website",
  },
};

const FAQ = [
  {
    q: "Hvad tjekker AI-synlighed?",
    a: "Om AI-søgemaskiner overhovedet kan finde, læse og anbefale jer: kan jeres indhold og priser læses uden JavaScript, er AI-crawlere (GPTBot, ClaudeBot, PerplexityBot m.fl.) blokeret, forstår AI hvem I er og hvad I sælger, og fremstår I rigtigt når I bliver delt. I får en score og en konkret liste over, hvad der spænder ben.",
  },
  {
    q: "Koster det noget, og skal jeg oprette en konto?",
    a: "Nej. Selve tjekket er gratis og kræver hverken konto eller e-mail. Rapporten får en delbar adresse, du kan sende videre.",
  },
  {
    q: "Hvad er det fulde AI-panel?",
    a: "En udvidet analyse, hvor jeres virksomhed slås op i de store AI-motorer med de spørgsmål, jeres kunder faktisk stiller: bliver I nævnt, hvem anbefales i stedet, og hvilke kilder citeres? Den leveres som rapport pr. mail.",
  },
  {
    q: "Gemmer I noget om mit site?",
    a: "Kun selve scan-resultatet (adresse, score og fund), så rapport-linket virker. Ingen persondata, medmindre du selv skriver dig op til det fulde panel.",
  },
];

export default function AiTjekPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "SpAIke AI-synlighed",
        url: "https://www.spaike.dk/ai-tjek",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "DKK" },
        provider: { "@type": "Organization", name: "SpAIke", url: "https://www.spaike.dk" },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <section className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-24`}>
          <p className={stil.etiket}>AI-synlighed, gratis tjek (beta)</p>
          <div className="mt-3 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-x-16 gap-y-7 items-start">
            <h1 className={stil.h1}>Bliver jeres virksomhed anbefalet af AI, eller bliver jeres konkurrent?</h1>
            <div className="lg:pt-1.5">
              <p className={stil.lead}>
                Flere og flere kunder spørger ChatGPT og AI-søgning til råds, før de vælger
                leverandør. Indtast jeres webadresse og få på 10 sekunder en
                AI-parathedsscore: kan AI-motorerne overhovedet læse, forstå og citere jer?
              </p>
              <div className="mt-7">
                <TjekForm />
              </div>
              <p className={`${stil.lille} mt-4`}>Gratis, ingen konto, dansk, delbar rapport</p>
            </div>
          </div>
        </section>

        <section className={`${stil.baandHvid} ${stil.kant} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-x-16 gap-y-8">
            <h2 className={stil.h2}>Det tjekker jeg</h2>
            <ul className={stil.raekker}>
              {[
                ["Kan AI læse jeres tilbud og priser?", "Loader jeres priser og ydelser først med JavaScript, ser AI en tom side og kan ikke sende kunder videre til jer."],
                ["Lukker I AI ude uden at vide det?", "Én linje kode kan blokere ChatGPT og Google AI fra jeres site. Så bliver I aldrig anbefalet, uanset hvor godt indholdet er."],
                ["Ved AI hvem I er, og hvad I sælger?", "Kan AI koble navn, ydelser og priser sammen, bliver I et klart svar i stedet for et gæt."],
                ["Fremstår I rigtigt, når I bliver delt?", "Titel, beskrivelse og delekort afgør, hvordan I ser ud i AI-svar, på Google og når en kunde sender jer videre."],
              ].map(([t, b]) => (
                <li
                  key={t}
                  className={`${stil.raekke} grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-x-10 gap-y-1.5 items-baseline`}
                >
                  <h3 className={stil.h3}>{t}</h3>
                  <p className={stil.broed}>{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <h2 className={stil.h2}>Spørgsmål & svar</h2>
          <dl className="m-0 mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {FAQ.map((f) => (
              <div key={f.q} className="max-w-[36rem]">
                <dt className={stil.h3}>{f.q}</dt>
                <dd className={`m-0 mt-2 ${stil.broed}`}>{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <NaesteSkridt
        sted="ai-synlighed"
        overskrift="Synlighed er én ting. Hvad med arbejdet?"
        tekst="AI-synlighed handler om, hvordan kunderne finder jer. Testen her viser, hvor langt I er med at lade AI løse opgaver i virksomheden, og hvad jeres største tidsrøver koster om året. Højst 9 spørgsmål, ca. 2 minutter."
      />
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

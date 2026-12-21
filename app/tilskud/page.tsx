import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "../components/stil";
import TilskudFlow from "./_components/TilskudFlow";
import { PULJER, formaterDato, puljeStatus } from "@/lib/tilskud/puljer";

// Puljekalenderens status (åben/kommende) afhænger af klokkeslæt: regenerér
// hver time, så etiketterne skifter selv når et vindue åbner eller lukker.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Tilskudstjek · Kan staten betale halvdelen af rådgivningen om AI og automatisering?",
  description:
    "Tal med en AI-agent eller svar i en chat, og få på fem til ti minutter en ærlig vurdering af, om I kan søge SMV:Digitals rådgivertilskud (50 % af rådgivningen, op til 75.000 kr. i næste digitaliseringspulje) til AI og automatisering, hjælp til at vælge det rigtige område og en projektbeskrivelse, I kan skrive jeres egen ansøgning ud fra. Gratis, dansk, ingen konto.",
  openGraph: {
    title: "Tilskudstjek · 50 % tilskud til rådgivning om AI og automatisering",
    description:
      "Kan I søge, hvilket område skal analysen dække, og en projektbeskrivelse som grundlag for jeres egen ansøgning. Fem til ti minutter, tale eller chat. Bygget på SMV:Digitals egne regler.",
    url: "https://www.spaike.dk/tilskud",
    locale: "da_DK",
    type: "website",
    images: [
      {
        url: "/og/tilskud.png",
        width: 1200,
        height: 630,
        alt: "Tilskudstjek: kan staten betale halvdelen af rådgivningen om AI og automatisering?",
      },
    ],
  },
  alternates: { canonical: "https://www.spaike.dk/tilskud" },
};

const FAQ = [
  {
    q: "Hvad er SMV:Digitals rådgivertilskud?",
    a: "En statslig ordning, hvor små og mellemstore virksomheder får dækket 50 % af honoraret til en godkendt rådgiver om digitalisering, automatisering eller AI. Næste digitaliseringspulje åbner 3. maj 2027 og giver op til 75.000 kr. Cyberpuljen i marts 2027 giver op til 50.000 kr. Tilskuddet dækker rådgivning (kortlægning, business case, kravspecifikation, leverandørvalg), ikke selve bygningen af løsningen.",
  },
  {
    q: "Er det gratis penge?",
    a: "Nej. I betaler selv den anden halvdel kontant, lægger hele regningen ud og får tilskuddet som refusion efter afrapportering. Og intet arbejde må starte, før I har fået tilsagn.",
  },
  {
    q: "Skriver I ansøgningen for os?",
    a: "Nej, og det må en rådgiver heller ikke: I bekræfter selv i ansøgningen, at den er udarbejdet af jer. Tilskudstjekket hjælper jer med at afklare, om det giver mening, scope et område, få kontekst og få tankerne igennem, og det samler og strukturerer de informationer, ansøgningen spørger om. Det er ikke tekst, I kan sætte ind i ansøgningen; det er grundlaget, I skriver den ud fra.",
  },
  {
    q: "Hvor sikker er vurderingen?",
    a: "Det er en indikation bygget på SMV:Digitals offentliggjorte krav og pointmodel, jeres CVR-data og jeres egne svar. Tilsagn gives af SMV:Digital efter pointscoring, så ingen kan love et resultat. Tjekket fortæller jer ærligt, hvis noget stopper jer.",
  },
  {
    q: "Hvem står bag, og hvad får SpAIke ud af det?",
    a: "SpAIke (Michael Mortensen) er godkendt rådgiver i SMV:Digital med speciale i AI og automatisering. Tjekket er gratis. Vil I videre, kan SpAIke være én af de rådgivere, I indhenter tilbud fra; puljen kræver, at I sammenligner flere, og det siger jeg åbent.",
  },
  {
    q: "Hvad gemmer I?",
    a: "Jeg gemmer virksomhedens CVR-oplysninger, dit navn, din e-mail, samtalen og vurderingen fra det øjeblik, tjekket starter, så jeg kan sende dig resultatet, følge op og hjælpe jer videre. Taler I med agenten, går stemmen gennem ElevenLabs; lyden optages ikke. Se privatlivspolitikken for detaljer.",
  },
];

/** h2 på navy grund (stil.h2 har ink som farve). */
const h2Moerk = "font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]";

export default function TilskudPage() {
  const now = new Date();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "SpAIke Tilskudstjek",
        url: "https://www.spaike.dk/tilskud",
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
          <p className={stil.etiket}>Gratis tilskudstjek (beta)</p>
          <h1 className={`${stil.h1} mt-3 max-w-[16em]`}>Kan staten betale halvdelen af rådgivningen om jeres AI og automatisering?</h1>
          <p className={`${stil.lead} ${stil.laes} mt-6`}>
            SMV:Digital dækker halvdelen af en godkendt rådgivers honorar, men ikke selve bygningen. Næste
            pulje til digitalisering åbner 3. maj 2027 og giver op til 75.000 kr. Cyberpuljen i marts giver op til
            50.000 kr.
            Tal med en AI-agent eller svar i en chat, og få en ærlig vurdering af, om I kan søge, et konkret
            projektoplæg og en projektbeskrivelse som grundlag for jeres ansøgning. Fem til ti minutter, ingen konto.
          </p>
          <div className="mt-10 grid grid-cols-1 xl:grid-cols-[minmax(0,44rem)_minmax(0,21rem)] gap-x-20 gap-y-8 items-start">
            <TilskudFlow />
            <div className={`${stil.laes} xl:border-t-2 xl:border-ink xl:pt-4`}>
              <p className="font-sans text-[15.5px] leading-[1.5] font-medium text-ink">
                Gratis, ingen konto, dansk, bygget på SMV:Digitals egne regler
              </p>
              <p className={`${stil.lille} mt-3`}>
                Tjekket er ikke en ansøgningsservice. Det hjælper jer med at afklare, om det giver mening, scope et
                område og samle de informationer, I skal bruge. Ansøgningen skriver I selv.
              </p>
            </div>
          </div>
        </section>

        <section className={`${stil.baandHvid} ${stil.kant} py-16 md:py-24`}>
          <h2 className={stil.h2}>Hvad det er, og hvad det ikke er</h2>
          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-9">
            {[
              ["Det er en afklaring", "Kan I søge, giver det mening for jer, og hvilket område eller flow er det rigtige at få analyseret. Tænkt igennem sammen, i jeres eget tempo."],
              ["Det er et grundlag", "Forberedelsen samler og strukturerer de informationer, ansøgningen spørger om: udfordring, ambition, projekt, forankring og effekter. Så har I det hele ved hånden."],
              ["Det er ikke ansøgningstekst", "I bekræfter selv i ansøgningen, at den er udarbejdet af jer, og en rådgiver må ikke skrive den. Derfor får I ikke tekst til at kopiere, men et grundlag at skrive ud fra."],
            ].map(([t, b]) => (
              <div key={t}>
                <h3 className={stil.h3}>{t}</h3>
                <p className={`${stil.broed} mt-2.5 max-w-[27rem]`}>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
            <h2 className={stil.h2}>Sådan virker det</h2>
            <ol className={stil.raekker}>
              {[
                ["1. CVR-opslag", "Jeg henter det, CVR allerede ved: størrelse, alder, branche. Så spørger jeg kun om det, data ikke kan svare på."],
                ["2. Tal eller skriv", "Vælg om du vil tale med en AI-agent eller svare i en chat. Først et par hurtige ja/nej-spørgsmål om kravene, så hvor det gør ondt i dag, hvilket område analysen skal dække, og hvor I vil hen."],
                ["3. Vurdering og oplæg", "Grøn, gul eller rød med begrundelse, den rigtige pulje og dato, et oplæg til selve analysen (omfang, spørgsmål, hypoteser, økonomi), pointindikation og en projektbeskrivelse som grundlag for jeres egen ansøgning."],
              ].map(([t, b]) => (
                <li
                  key={t}
                  className={`${stil.raekke} grid grid-cols-1 sm:grid-cols-[14rem_minmax(0,1fr)] gap-x-8 gap-y-1.5 items-baseline`}
                >
                  <h3 className={stil.h3}>{t}</h3>
                  <p className={stil.broed}>{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${stil.baandNavy} ${stil.kant} py-16 md:py-24`}>
          <h2 className={h2Moerk}>Det ærlige først</h2>
          <dl className="m-0 mt-10 md:mt-14 border-t border-white/30">
            {[
              ["1:1 kontant", "I betaler selv halvdelen, og egne timer tæller ikke med."],
              ["Refusion bagud", "I lægger hele beløbet ud og får tilskuddet efter afrapportering."],
              ["Intet før tilsagn", "Arbejde der er startet, kan ikke dækkes. Timing er alt."],
              ["Kun rådgivning", "Kortlægning, business case, kravspec og leverandørvalg. Ikke kodning eller licenser."],
            ].map(([t, b]) => (
              <div
                key={t}
                className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-x-12 gap-y-1.5 py-6 md:py-7 border-b border-white/15 items-baseline"
              >
                <dt className="font-display font-semibold text-[1.6rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.02em]">
                  {t}
                </dt>
                <dd className="m-0 font-sans text-[17px] leading-[1.6] text-white/80 max-w-[34rem]">{b}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <h2 className={stil.h2}>Puljekalender</h2>
          <ul className={`${stil.raekker} mt-10`}>
            {PULJER.map((p) => {
              const s = puljeStatus(p, now);
              const label = s === "aaben" ? "Åben nu" : s === "kommende" ? "Kommende" : "Lukket";
              return (
                <li
                  key={p.id}
                  className={`${stil.raekke} grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)_auto] gap-x-10 gap-y-2 lg:items-baseline`}
                >
                  <div>
                    <h3 className={stil.h3}>{p.navn}</h3>
                    <p
                      className={`font-sans text-[15.5px] mt-1.5 flex items-center gap-2 ${
                        s === "aaben" ? "font-semibold text-ink" : "text-muted"
                      }`}
                    >
                      {s === "aaben" && <span className="inline-block w-2.5 h-2.5 bg-amber" aria-hidden="true" />}
                      {label}
                    </p>
                  </div>
                  <p className={stil.broed}>
                    {p.lukker
                      ? `${formaterDato(p.aabner)} til ${formaterDato(p.lukker)}`
                      : `Åbner ${formaterDato(p.aabner)}`}
                    {" · "}
                    {p.procent} % op til {p.maksTilskudKr.toLocaleString("da-DK")} kr. · {p.medfinansiering}
                  </p>
                  <p className="font-sans text-[16px]">
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-umami-event="tilskud_pulje_link"
                      data-umami-event-pulje={p.id}
                      className={stil.link}
                    >
                      Officiel side
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>
          <p className={`${stil.lille} ${stil.laes} mt-5`}>
            Datoer fra smvdigital.dk og Virksomhedsguiden, senest kontrolleret 21. december 2026. Tjek altid
            den officielle side, før I planlægger efter dem.
          </p>
        </section>

        <section className={`${stil.baandHvid} ${stil.kant} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
            <h2 className={stil.h2}>Spørgsmål & svar</h2>
            <dl className="m-0 border-t-2 border-ink">
              {FAQ.map((f) => (
                <div key={f.q} className={stil.raekke}>
                  <dt className={stil.h3}>{f.q}</dt>
                  <dd className={`m-0 mt-2 ${stil.broed} ${stil.laes}`}>{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>
      <NaesteSkridt sted="tilskud" />
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Trappe from "../components/forside/Trappe";
import NaesteSkridt from "../components/NaesteSkridt";
import { TRAPPE, KVALITET, KILDER } from "@/lib/trappen";

/*
 * /trappen: det ene sted, hvor trappen forklares fra ende til anden. Bygget af
 * udkastet "Fra AI man chatter med, til AI der løser opgaverne" (vault, 27-11-2026)
 * og reviewet 20-12-2026. Opslag og mails linker hertil, når pointen er
 * historien; /tjek er siden, når pointen er "find jeres trin".
 */

const TITEL = "Fra AI, man chatter med, til AI, der løser opgaverne";
const BESKRIVELSE =
  "De fire trin fra chat til selvkørende, forklaret med den samme opgave på hvert trin. Se, hvad der flytter en opgave et trin op, og find jeres eget trin på 2 minutter.";

export const metadata: Metadata = {
  title: `${TITEL} | SpAIke`,
  description: BESKRIVELSE,
  alternates: { canonical: "/trappen" },
  openGraph: {
    title: TITEL,
    description: BESKRIVELSE,
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/trappen",
    images: [{ url: "/og/spaike-default.png", width: 1200, height: 630, alt: "SpAIke: trappen" }],
  },
};

const faq = [
  {
    sp: "Hvad er trappen?",
    svar: "En måde at se, hvor meget af en opgave AI selv klarer. På trin 1 spørger man en chat. På trin 4 ligger arbejdet klar, og en medarbejder godkender det.",
  },
  {
    sp: "Skal alt op på trin 4?",
    svar: "Nej. Nogle opgaver hører hjemme på trin 2, fordi de kræver dømmekraft hver gang. Det giver mening at flytte de opgaver, der gentager sig og tager meget tid.",
  },
  {
    sp: "Er en virksomhed på ét trin?",
    svar: "Sjældent. Trappen gælder for én opgave ad gangen. Tilbuddene kan være på trin 1, mens indbakken er på trin 3.",
  },
  {
    sp: "Hvordan finder vi vores trin?",
    svar: "Testen tager ca. 2 minutter og højst 9 spørgsmål. Den viser jeres trin, hvad der mangler til det næste, og hvad jeres største tidsrøver koster om året.",
  },
];

const ld = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.sp,
    acceptedAnswer: { "@type": "Answer", text: f.svar },
  })),
};

const h2 = "font-display text-[1.9rem] md:text-[2.4rem] font-semibold leading-[1.08] tracking-[-0.02em] text-ink mt-20";
const broed = "font-sans text-[16.5px] leading-[1.7] text-ink-soft mt-5";
const stilUdsagn = "font-display font-medium tracking-[-0.015em] text-ink text-[1.5rem] md:text-[1.9rem] leading-[1.2]";
const tekstlink = "text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink";
const kilde = "text-ink-soft underline decoration-ink/40 underline-offset-4 hover:decoration-ink";

export default function TrappenPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main className="px-6 md:px-14 pt-12 md:pt-16 pb-20">
        <article className="max-w-[44rem] mx-auto w-full">
          <h1 className="font-display text-[2.5rem] md:text-[4rem] font-semibold leading-[1.0] tracking-[-0.025em] text-ink">
            {TITEL}
          </h1>
          <p className="font-sans text-[18px] md:text-[19px] leading-[1.6] text-ink-soft mt-6">
            De fleste virksomheder er i gang med AI. Få kan pege på, hvad det har givet. Her er de fire trin, hvad
            der flytter en opgave fra det ene til det næste, og hvor man kan starte.
          </p>

          <div className="mt-10">
            <Trappe />
          </div>

          <p className={broed}>
            Spørger man rundt i en virksomhed i dag, bruger de fleste AI. Der bliver skrevet mails, opsummeret
            møder og stillet spørgsmål i ChatGPT eller Copilot. Det er nyttigt, men det er stadig medarbejderen,
            der gør arbejdet. AI&apos;en er en hjælper, man skal huske at åbne.
          </p>
          <p className={broed}>
            Det ændrer sig, når AI&apos;en ikke venter på at blive spurgt, men selv løser en opgave fra start
            til slut: læser mødet, opdaterer CRM, skriver opfølgningen og lægger den klar til godkendelse.
          </p>

          <h2 className={h2}>De fire trin, med den samme opgave</h2>
          <p className={broed}>Opgaven er opfølgningen efter et kundemøde.</p>
          <ol className="list-none m-0 p-0 mt-6 border-t-2 border-ink">
            {TRAPPE.map((t) => (
              <li key={t.n} className="py-6 border-b border-ink/15">
                <h3 className="font-display text-[21px] font-semibold leading-snug text-ink">
                  Trin {t.n}: »{t.sagt}«
                </h3>
                <p className="font-sans text-[14.5px] text-muted mt-1">{t.etiket}</p>
                <p className="font-sans text-[16px] leading-[1.65] text-ink-soft mt-3">{t.forklaring}</p>
                <dl className="mt-3 grid grid-cols-1 sm:grid-cols-[9rem_minmax(0,1fr)] gap-x-6 gap-y-1 font-sans text-[15.5px] leading-[1.6]">
                  <dt className="font-semibold text-ink">Opfølgningen</dt>
                  <dd className="m-0 text-ink-soft">{t.eksempel}</dd>
                  <dt className="font-semibold text-ink">Det flytter jer op</dt>
                  <dd className="m-0 text-ink-soft">{t.op}</dd>
                  <dt className="font-semibold text-ink">Det hjælper</dt>
                  <dd className="m-0 text-ink-soft">
                    {t.hjaelp.map((h, i) => (
                      <span key={h.href}>
                        {i > 0 ? ". " : ""}
                        <a href={h.href} data-track-event="trappen_hjaelp_click" data-track-trin={t.n} className={tekstlink}>
                          {h.tekst}
                        </a>
                      </span>
                    ))}
                  </dd>
                </dl>
              </li>
            ))}
          </ol>
          <p className={broed}>
            De fleste er på trin 1 eller 2. Der sparer man også tid, men medarbejderen skal stadig selv starte,
            flytte og gentage arbejdet. Fra trin 3 forsvinder mere af den del, fordi opgaven er koblet til jeres
            systemer. Forskellen er sjældent modellen. Det er, om AI&apos;en kender jeres virksomhed og har adgang
            til jeres egne data.
          </p>

          <h2 className={h2}>Trappen gælder for én opgave ad gangen</h2>
          <p className={broed}>
            En virksomhed er sjældent på ét trin. Tilbuddene kan være på trin 1, mens indbakken er på trin 3.
            Derfor er der som regel en vej videre, og der er tre af dem:
          </p>
          <ul className="list-none m-0 p-0 mt-5 border-t-2 border-ink">
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Samme opgave, ét trin op.</span> Fra et udkast, man selv
              beder om, til en opfølgning, der ligger klar.
            </li>
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Den næste opgave.</span> Når én opgave kører, er der
              som regel en anden, der stadig bliver gjort i hånden.
            </li>
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Kvaliteten.</span> Den løber ved siden af alle fire trin. Se
              nedenfor.
            </li>
          </ul>

          <h2 id="kvalitet" className={`${h2} scroll-mt-24`}>Ved siden af alle trin: kvaliteten</h2>
          <p className={`${stilUdsagn} mt-5`}>»{KVALITET.sagt}.«</p>
          <p className={broed}>{KVALITET.tekst}</p>
          <p className={broed}>
            Kvaliteten er ikke et femte trin. Den er et spor, der bliver vigtigere, jo højere en opgave kommer, fordi
            der er færre øjne på hvert svar. Testen spørger derfor også, hvordan I tjekker det, AI&apos;en laver.
          </p>

          <h2 className={h2}>Hvor danske virksomheder står</h2>
          <p className={broed}>
            59 % af danske virksomheder med mindst 10 ansatte bruger AI (
            <a href={KILDER.dst.url} target="_blank" rel="noopener noreferrer" className={kilde}>
              {KILDER.dst.navn}, 2026
            </a>
            ). Danmark ligger øverst i EU. Men i DI&apos;s undersøgelse er brugen stadig ad hoc for 42 % af
            virksomhederne, 24 % bruger AI systematisk i udvalgte afdelinger, og 11 % i stort set alle afdelinger (
            <a href={KILDER.di.url} target="_blank" rel="noopener noreferrer" className={kilde}>
              {KILDER.di.navn}, 2026
            </a>
            ).
          </p>
          <p className={broed}>
            Mange er altså i gang, men de fleste er blevet på de første trin.
          </p>

          <h2 className={h2}>Eksempler fra det, jeg har bygget</h2>
          <ul className="list-none m-0 p-0 mt-6 border-t-2 border-ink">
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Kundeservice på tværs af syv indbakker.</span> Hos en udbyder af
              juridisk efteruddannelse i seks lande læser en agent henvendelser i syv landeindbakker og forbereder svar, og en chatbot på hjemmesiden
              svarer på de gentagne spørgsmål døgnet rundt.
            </li>
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Bestilling på to trin i stedet for otte.</span> Hos en
              dansk producent af høreværn går bestillinger fra forhandlere gennem 2 trin i stedet for 8, og
              reklamationer lander som færdige sager i CRM.
            </li>
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Prioriteret ringeliste og mødeforberedelse.</span> For
              en B2B-virksomhed med omkring 3.000 kolde leads laver en agent hver dag en prioriteret ringeliste
              og en forberedelse før møderne. Effekten er ikke målt endnu.
            </li>
            <li className="py-4 border-b border-ink/15 font-sans text-[16px] leading-[1.65] text-ink-soft">
              <span className="font-semibold text-ink">Mit eget salg.</span> Før hvert møde ligger der en
              forberedelse klar, og efter mødet ligger opfølgningen klar, uden at jeg har bedt om det. Mit
              arbejde er gået fra at lave det til at godkende det.
            </li>
          </ul>
          <p className={broed}>
            Fælles for dem er, at agenten ikke erstatter nogen. Den tager det arbejde, der ligger rundt om
            kunden, så der bliver mere tid til selve kunden.
          </p>

          <h2 className={h2}>Det, der skiller dem, der får noget ud af det, fra resten</h2>
          <p className={broed}>
            <span className="font-semibold text-ink">Start med én opgave, ikke en strategi.</span> Find det
            sted, hvor jeres folk bruger mest tid på at lede, taste eller skrive det samme igen og igen.
          </p>
          <p className={broed}>
            <span className="font-semibold text-ink">Data og adgang før model.</span> Det er sjældent AI&apos;en,
            der er flaskehalsen. Det er, om den kan komme til jeres mail, CRM og dokumenter, og om data er til
            at stole på.
          </p>
          <p className={broed}>
            <span className="font-semibold text-ink">En medarbejder godkender.</span> De opsætninger, der
            holder, lader AI&apos;en gøre arbejdet og mennesket tage beslutningen.
          </p>

          <h2 className={h2}>Tre spørgsmål til jeres næste ledermøde</h2>
          <ol className="mt-5 pl-5 font-sans text-[16.5px] leading-[1.7] text-ink-soft space-y-3 list-decimal">
            <li>Hvilken opgave bruger vores folk mest tid på, som ikke kræver deres dømmekraft?</li>
            <li>Hvor ligger de data, en AI skulle bruge for at løse den, og kan vi stole på dem?</li>
            <li>Hvem skal godkende det, den laver, og hvordan måler vi, om det har frigjort tid?</li>
          </ol>

          <h2 className={h2}>Spørgsmål og svar</h2>
          <dl className="mt-6 border-t-2 border-ink">
            {faq.map((f) => (
              <div key={f.sp} className="py-4 border-b border-ink/15">
                <dt className="font-display text-[18px] font-semibold text-ink">{f.sp}</dt>
                <dd className="m-0 mt-1.5 font-sans text-[16px] leading-[1.65] text-ink-soft">{f.svar}</dd>
              </div>
            ))}
          </dl>

          <p className="font-sans text-[13.5px] leading-relaxed text-muted mt-12">
            Inddelingen i fire trin bygger på Halfdan Timm og Kristian Tinhos fire niveauer for AI-assistenter
            fra Marketingpod. Tallene er fra Danmarks Statistik og DI, kontrolleret 20. december 2026.
          </p>
        </article>
      </main>
      <NaesteSkridt sted="trappen" />
      <Footer />
    </>
  );
}

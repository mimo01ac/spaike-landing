import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "@/app/components/stil";
import UnderMenu from "./_components/UnderMenu";
import DiscoveryTool from "./_components/DiscoveryTool";
import ValueAccordion from "./_components/ValueAccordion";

export const metadata: Metadata = {
  title: "AI-innovationsdag: byg en løsning på ét problem på én dag | SpAIke",
  description:
    "En AI-innovationsdag: et lille team bygger en rigtig løsning på ét konkret problem på én dag med vibe coding. Brug det gratis værktøj til at finde og skærpe jeres case.",
  alternates: { canonical: "https://www.spaike.dk/ai-innovationsdag" },
  openGraph: {
    title: "AI-innovationsdag: fra problem til prototype på én dag",
    description:
      "Find en god case fra jeres egen hverdag, og se konkret hvad vi kan bygge sammen på en dag.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/ai-innovationsdag",
  },
};

const AGENDA: { time: string; label: string }[] = [
  { time: "09:00", label: "Velkomst + intro til vibe coding" },
  { time: "09:45", label: "Problem-framing: teamet skærper casen" },
  { time: "10:15", label: "Byg-session 1 (løbende sparring)" },
  { time: "12:00", label: "Frokost" },
  { time: "12:45", label: "Byg-session 2" },
  { time: "15:00", label: "Test & færdiggør" },
  { time: "15:45", label: "Demo" },
  { time: "16:15", label: "Næste skridt: hvordan kommer det i drift" },
  { time: "16:30", label: "Tak" },
];

const REQUIREMENTS: string[] = [
  "3-4 personer der deler ét konkret problem",
  "Et reelt, aktuelt problem, ikke hypotetisk",
  "Én afgrænset problemstilling, lille nok til at vi kan bygge noget på én dag (brug værktøjet nedenfor til at finde et par gode kandidater)",
  "Software- eller automatiserings-formet (ikke hardware)",
  "Ledelsens opbakning + deltagerne fri fra daglige opgaver den dag",
  "Adgang til vibe coding-værktøjer + API-adgang til relevante systemer",
  "Adgang til relevant data (jeg laver gerne syntetisk data, så følsomt ikke røres)",
  "Laptops + internet",
];

const FOR_FORRETNINGEN: { titel: string; tekst: string }[] = [
  {
    titel: "En konkret intern succescase",
    tekst:
      "I går fra dagen med en fungerende prototype på et problem I selv kender. Ikke en abstrakt demo, men beviset på at det kan lade sig gøre hos jer.",
  },
  {
    titel: "AI-kompetencen spredes ud i huset",
    tekst:
      "Forståelsen sidder ikke længere kun hos IT. I får mennesker på tværs af funktioner der kan drive forandringen indefra bagefter.",
  },
  {
    titel: "Problemer og talent kommer frem",
    tekst:
      "Når folk fra forskellige funktioner bygger sammen, brydes siloerne, og I ser hvor de reelle muligheder og kræfter ligger.",
  },
  {
    titel: "En kvalificeret vej videre",
    tekst:
      "Efter dagen ved I præcis hvad der er værd at bygge videre på og automatisere. I gætter ikke længere.",
  },
];

const FOR_DELTAGERNE: { titel: string; tekst: string }[] = [
  {
    titel: "Den tekniske barriere falder",
    tekst:
      "Den største bremse for AI er ofte troen på at det er for svært at lære. En dag med hænderne i værktøjet fjerner den følelse for folk der aldrig har prøvet det.",
  },
  {
    titel: "De forstår hvad AI faktisk kan",
    tekst:
      "Ikke hvad de har hørt det kan, men hvad de selv har set virke. Det flytter folk fra usikkerhed til handlekraft.",
  },
  {
    titel: "En ny måde at tænke på",
    tekst:
      "Når man selv har bygget noget, begynder man at se muligheder overalt. Deltagerne bliver ambassadører for forandringen, ikke skeptikere.",
  },
  {
    titel: "Færdigheder de tager med",
    tekst:
      "De konkrete greb fra dagen følger med tilbage i hverdagen og bruges på de næste opgaver.",
  },
];

const IDE_KATEGORIER = ["Salg", "RevOps", "Marketing", "Customer Success", "Onboarding", "Internt & data"];

/* Lokale stilarter (findes ikke i stil.ts): h2 uden farve til navy grund, og større brødtekst. */
const h2Moerk = "font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]";
const broedStor = "font-sans text-[17px] md:text-[18px] leading-[1.65] text-ink-soft";

export default function Page() {
  return (
    <>
      {/* no-print + contents: skjules ved print, men Header forbliver sticky. */}
      <div className="no-print contents">
        <Header />
      </div>
      <UnderMenu aktiv="oversigt" />
      <main>
        {/* Første skærm */}
        <section className={`${stil.kant} pt-12 md:pt-20 pb-16 md:pb-24`}>
          <h1 className={`${stil.h1} max-w-[15em]`}>Et problem. Ét team. Én dag. En løsning I kan se virke.</h1>
          <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] gap-x-16 gap-y-6">
            <p className={`${stil.lead} max-w-[40rem]`}>
              Vibe coding har gjort det muligt at bygge rigtige løsninger på timer, ikke måneder.
              Men det skal nå ud til de kommercielle folk, ikke kun udviklerne. En AI-innovationsdag
              åbner den dør: et lille team tager ét konkret problem fra jeres hverdag og bygger en
              fungerende prototype på én dag.
            </p>
            <div className="max-w-[34rem]">
              <p className={stil.lead}>
                Det starter med at finde den rigtige case. Det hjælper værktøjet herunder jer med, og
                I går fra det med en brugbar brief uanset hvad.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-7">
                <a href="#vaerktoej" className={stil.knap}>
                  Find din case
                </a>
                <a href="/ai-innovationsdag/ideer" className={`font-sans text-[17px] ${stil.link}`}>
                  Se idékataloget
                </a>
              </div>
              <p className={`${stil.lille} mt-6`}>
                Klar til at booke dagen, eller vil I bare høre mere?{" "}
                <a href="#kontakt" className={stil.link}>
                  Tag fat i mig her
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Hvad er det: afklaring */}
        <section className={`${stil.baandHvid} ${stil.kant} py-14 md:py-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-16 gap-y-5">
            <h2 className={stil.h2}>
              Hvad er en <span className="whitespace-nowrap">AI-innovationsdag?</span>
            </h2>
            <p className={`${broedStor} max-w-[42rem]`}>
              Kært barn har mange navne. Nogle kalder det et hackathon. Kort sagt er det én dag,
              hvor et lille team fra jeres egen virksomhed bygger en fungerende løsning på ét
              konkret problem, med AI-værktøjer og hands-on sparring fra mig. Ingen kodebaggrund
              nødvendig. I går fra dagen med en fungerende prototype, I kan se virke, og en helt ny
              fornemmelse for hvad I selv kan bygge. Vil I køre den selv, har jeg lavet en{" "}
              <a href="/ai-innovationsdag/guide" className={stil.link}>
                gratis guide til hele dagen
              </a>
              .
            </p>
          </div>
        </section>

        {/* Hvorfor: værdi */}
        <section className={`${stil.kant} pt-20 md:pt-28 pb-16 md:pb-20`}>
          <p className={stil.etiket}>Hvorfor en AI-innovationsdag</p>
          <h2 className={`${stil.h2} mt-3 max-w-[17em]`}>
            Den hurtigste vej fra »AI er svært« til »det kan vi godt«
          </h2>
          <p className={`${stil.lead} mt-6 max-w-[40rem]`}>
            At sætte 4-5 mennesker af en hel dag skal kunne betale sig. Det gør det, fordi I ikke
            kun løser ét problem. I åbner en helt ny måde at arbejde på, og I gør det på et problem
            der betyder noget for jer.
          </p>

          <div className="mt-12 md:mt-16">
            <ValueAccordion
              groups={[
                { label: "For forretningen", items: FOR_FORRETNINGEN },
                { label: "For dem der deltager", items: FOR_DELTAGERNE },
              ]}
            />
          </div>

          <p className={`${stil.udsagn} mt-14 md:mt-20 max-w-[25em]`}>
            Resultatet er ikke en rapport der samler støv. Det er en løsning I kan se virke, et team
            der har prøvet det på egen krop, og en ny tro på hvad I selv kan bygge.
          </p>
        </section>

        {/* Idékatalog-teaser */}
        <section className={`${stil.kant} pt-6 md:pt-10 pb-20 md:pb-28`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-x-20 gap-y-10 lg:pl-[12%]">
            <div>
              <h2 className={stil.h3}>Brug for inspiration? Se hvad andre har bygget</h2>
              <p className={`${stil.broed} mt-4 max-w-[36rem]`}>
                Det sværeste er ofte at se hvad der overhovedet er muligt. Jeg har samlet konkrete
                cases, som kommercielle teams kan bygge på en dag, på tværs af salg, RevOps,
                marketing, customer success og onboarding.
              </p>
              <p className="font-sans text-[17px] mt-6">
                <a href="/ai-innovationsdag/ideer" className={stil.link}>
                  Se idékataloget
                </a>
              </p>
            </div>
            <ul className="list-none m-0 p-0 grid grid-cols-2 gap-x-10 gap-y-2.5 self-start font-display font-semibold text-[1.25rem] leading-[1.25] text-ink">
              {IDE_KATEGORIER.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Sådan kører en dag (sidens ene navy bånd ud over afslutningen) */}
        <section className={`${stil.baandNavy} ${stil.kant} py-20 md:py-24`}>
          <p className="font-sans text-[15px] font-medium text-white/65">Sådan kører en AI-innovationsdag</p>
          <h2 className={`${h2Moerk} mt-3`}>Transparent fra start til slut</h2>

          <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] gap-x-20 gap-y-14">
            <div>
              <h3 className="font-display font-semibold text-[1.35rem] md:text-[1.5rem] leading-[1.2]">
                Før dagen (1-2 uger før)
              </h3>
              <ul className="list-none m-0 p-0 mt-5 border-t border-white/30 font-sans text-[16.5px] leading-[1.6] text-white/85">
                <li className="py-4 border-b border-white/15">Problemet defineres via værktøjet herunder.</li>
                <li className="py-4 border-b border-white/15">Team på 3-4 vælges, med den der ejer problemet.</li>
                <li className="py-4 border-b border-white/15">
                  Data og adgang klargøres. Jeg laver et syntetisk datasæt i samme form som jeres
                  rigtige data, så vi ikke rører følsomt på dagen.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-[1.35rem] md:text-[1.5rem] leading-[1.2]">Selve dagen</h3>
              <ol className="list-none m-0 p-0 mt-5 border-t border-white/30 font-sans text-[16.5px] leading-[1.5]">
                {AGENDA.map((a) => (
                  <li key={a.time} className="grid grid-cols-[4.25rem_minmax(0,1fr)] gap-x-6 py-3 border-b border-white/15">
                    <span className="font-semibold text-white">{a.time}</span>
                    <span className="text-white/85">{a.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Forberedelse */}
        <section className={`${stil.baandHvid} ${stil.kant} py-20 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
            <div>
              <h2 className={stil.h2}>Hvad der skal til for at en dag flyver</h2>
              <p className={`${stil.broed} mt-5 max-w-[24rem]`}>
                Det er ikke gatekeeping, det er readiness. Jo flere af disse I har på plads, jo mere
                får I ud af dagen.
              </p>
            </div>
            <ul className={`${stil.raekker} grid grid-cols-1 sm:grid-cols-2 gap-x-12 self-start`}>
              {REQUIREMENTS.map((r) => (
                <li key={r} className="py-4 border-b border-ink/15 font-sans text-[16.5px] leading-[1.55] text-ink">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Værktøjet (sidens omdrejningspunkt) */}
        <section id="vaerktoej" className={`${stil.kant} py-20 md:py-28 scroll-mt-20`}>
          <DiscoveryTool />

          {/* Privatlivsnote: lead-formularen linker hertil (#privatliv). */}
          <div id="privatliv" className={`no-print ${stil.laes} mx-auto w-full mt-14 pt-6 border-t border-ink/15 scroll-mt-24`}>
            <p className="font-sans text-[14.5px] leading-[1.6] text-muted">
              <span className="font-semibold text-ink-soft">Privatliv.</span> Jeg gemmer kun det nødvendige: dit
              navn, din mail og samtalen, så jeg kan hjælpe dig videre. Data ligger EU-hosted. Jeg deler det ikke
              med tredjepart og bruger det ikke til andet. Vil du have dine data slettet, så skriv til{" "}
              <a href="mailto:michael@spaike.dk" className={stil.link} data-track-event="email_click">
                michael@spaike.dk
              </a>
              .
            </p>
          </div>
        </section>

        {/* Kontakt / book dagen */}
        <section id="kontakt" className={`${stil.baandHvid} ${stil.kant} py-20 md:py-24 scroll-mt-20`}>
          <div className={stil.laes}>
            <p className={stil.etiket}>Skal vi holde den hos jer?</p>
            <h2 className={`${stil.h2} mt-3`}>Book en uforpligtende snak om jeres AI-innovationsdag</h2>
            <p className={`${stil.lead} mt-6`}>
              30 minutter, hvor vi vender jeres situation: har I en oplagt case, hvem skal
              med på dagen, og giver formatet mening for jer. I får min ærlige vurdering,
              også hvis svaret er, at I skal starte et andet sted.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-8">
              <a
                href="https://calendly.com/michael-spaike/new-meeting"
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="book_moede_click"
                data-umami-event-location="ai-innovationsdag-kontakt"
                className={stil.knap}
              >
                Book en snak
              </a>
              <a
                href="mailto:michael@spaike.dk?subject=AI-innovationsdag"
                data-track-event="email_click"
                data-track-location="ai-innovationsdag-kontakt"
                className={`font-sans text-[17px] ${stil.link}`}
              >
                Skriv til mig
              </a>
            </div>
            <p className={`${stil.lille} mt-6`}>
              Ikke klar endnu? Brug værktøjet ovenfor og få en gratis case-brief først.
            </p>
          </div>
        </section>
      </main>
      <div className="no-print">
        <NaesteSkridt sted="innovationsdag" />
        <Footer />
      </div>
    </>
  );
}

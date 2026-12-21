import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PromptBlok from "./_components/PromptBlok";
import { MERE, TRIN, type Link } from "./_data/trin";

/*
 * /holiday-ai: samlet side til LinkedIn-serien "Holiday AI Upskill"
 * (fem opslag, 22/12-2026 til 4/1-2027). Hvert opslag linker hertil fra første
 * kommentar; her ligger prompts og links pr. trin. Indhold: _data/trin.ts.
 */

export const metadata: Metadata = {
  title: "Holiday AI Upskill · Fem trin til at bruge AI bedre i januar | SpAIke",
  description:
    "Fem små trin med prompts, du kan kopiere: vælg et øveprojekt, skriv en brief, tjek resultatet, gem dine instruktioner og find jeres første rigtige use case. Til Copilot, Claude, ChatGPT og Gemini.",
  alternates: { canonical: "/holiday-ai" },
  openGraph: {
    title: "Holiday AI Upskill · Fem trin til at bruge AI bedre i januar",
    description:
      "Prompts og links til de fem trin: øveprojekt, brief, tjek, faste instruktioner og jeres første use case.",
    type: "article",
    locale: "da_DK",
    url: "https://www.spaike.dk/holiday-ai",
    images: [{ url: "/og/spaike-default.png", width: 1200, height: 630, alt: "Holiday AI Upskill" }],
  },
};

function Linkliste({ links, trin }: { links: Link[]; trin: number }) {
  if (!links.length) return null;
  return (
    <ul className="mt-3 space-y-2.5">
      {links.map((l) => (
        <li key={l.href + l.tekst} className="text-[15.5px] leading-relaxed">
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="holiday_link_click"
            data-umami-event-trin={trin}
            className="font-medium text-ink underline decoration-ink/40 underline-offset-[3px] hover:decoration-ink"
          >
            {l.tekst}
          </a>
          {l.note ? <span className="block text-ink-soft">{l.note}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export default function HolidayAiPage() {
  return (
    <>
      <Header />
      <main className="max-w-editorial mx-auto w-full px-6 md:px-14 pt-10 md:pt-16 pb-20">
        <div className="max-w-[680px]">
          <h1 className="font-serif text-[34px] md:text-[44px] font-semibold leading-[1.1] text-ink">
            Holiday AI Upskill
          </h1>
          <p className="mt-4 font-serif text-[20px] md:text-[22px] leading-snug text-ink-soft">
            Fem små trin, så du bruger AI bedre, når januar begynder.
          </p>

          <div className="mt-8 space-y-4 text-[16.5px] leading-[1.65] text-ink">
            <p>
              Ugen mellem jul og nytår er for mange den eneste, hvor der er tid til at øve sig uden
              en deadline. Her ligger de prompts og links, der hører til de fem opslag på LinkedIn.
              Hvert trin bygger oven på det forrige. De fleste tager 20 til 30 minutter, og selve
              øveprojektet i trin 1 kan tage en eftermiddag.
            </p>
            <p>
              Øv dig gerne på noget personligt. Målet er, at du i januars første uge får mere ud
              af de værktøjer, du allerede har, kan bygge noget lille til dit eget arbejde og kan
              tale med dit team om AI, fordi du selv har prøvet det.
            </p>
            <p>
              Prompterne er skrevet som almindelig samtale, så du kan bruge dem i den chat, du
              allerede har: Copilot, Claude, ChatGPT eller Gemini. Hvert trin har en udgave til dig,
              der er ny, og en til dig, der bruger AI hver dag.
            </p>
          </div>

          <p className="mt-8 border-l-[3px] border-amber pl-4 text-[15.5px] leading-relaxed text-ink">
            <strong className="font-semibold">Før du går i gang:</strong> brug ikke kunde- eller
            firmadata i en privat, gratis konto. Øv på noget personligt eller på opdigtede data, og
            tjek din arbejdsplads&apos; AI-politik, før du bygger noget til arbejdet.
          </p>

          <nav aria-label="De fem trin" className="mt-10 border-t border-rule pt-6">
            <ol className="space-y-1.5 text-[16px]">
              {TRIN.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="text-ink underline decoration-ink/40 underline-offset-[3px] hover:decoration-ink"
                  >
                    {t.nr}. {t.titel}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {TRIN.map((t) => (
            <section key={t.id} id={t.id} className="mt-14 scroll-mt-24 border-t border-rule pt-8">
              <h2 className="font-serif text-[26px] md:text-[30px] font-semibold leading-tight text-ink">
                {t.nr}. {t.titel}
              </h2>
              <p className="mt-4 text-[16.5px] leading-[1.65] text-ink">{t.pointe}</p>

              <h3 className="mt-7 font-sans text-[16px] font-semibold text-ink">Hvis du er ny</h3>
              <p className="mt-1.5 text-[16px] leading-[1.65] text-ink">{t.ny}</p>

              <h3 className="mt-6 font-sans text-[16px] font-semibold text-ink">
                Hvis du bruger AI hver dag
              </h3>
              <p className="mt-1.5 text-[16px] leading-[1.65] text-ink">{t.oevet}</p>

              <div className="mt-6">
                {t.prompts.map((p) => (
                  <PromptBlok key={p.navn} navn={p.navn} tekst={p.tekst} trin={t.nr} />
                ))}
              </div>

              {t.links.length ? (
                <>
                  <h3 className="mt-7 font-sans text-[16px] font-semibold text-ink">
                    Se eller læs mere
                  </h3>
                  <Linkliste links={t.links} trin={t.nr} />
                </>
              ) : null}
            </section>
          ))}

          <section className="mt-14 border-t border-rule pt-8">
            <h2 className="font-serif text-[26px] md:text-[30px] font-semibold leading-tight text-ink">
              Mere, hvis du har en time
            </h2>
            <Linkliste links={MERE} trin={0} />
          </section>

          <section className="mt-14 border-t border-rule pt-8">
            <h2 className="font-serif text-[26px] md:text-[30px] font-semibold leading-tight text-ink">
              Når I vil videre som team
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-ink">
              Trin 5 finder idéer for én person. Snapshot viser, hvor hele teamet står, og hvad
              jeres største tidsrøver koster om året. Det tager ni spørgsmål og to minutter, er
              gratis og kræver ingen mailadresse.
            </p>
            <p className="mt-5">
              <a
                href="/tjek"
                data-track-event="holiday_tjek_click"
                className="inline-block bg-ink px-5 py-3 font-sans text-[15px] font-medium text-cream hover:bg-ink/85"
              >
                Tag Snapshot
              </a>
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}

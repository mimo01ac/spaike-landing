import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "../../../components/stil";
import { getRecord } from "@/lib/pocketbase";
import type { TjekCheck } from "@/lib/aiTjek";
import LeadForm from "./LeadForm";

export const dynamic = "force-dynamic";

interface ScanRecord {
  id: string;
  url: string;
  domaene: string;
  score: number;
  checks: TjekCheck[];
  created: string;
}

interface Params {
  params: { id: string };
}

async function hentScan(id: string): Promise<ScanRecord | null> {
  if (!/^[a-z0-9]{10,20}$/i.test(id)) return null;
  try {
    return await getRecord<ScanRecord>("ai_tjek_scans", id);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const scan = await hentScan(params.id);
  if (!scan) return { title: "Rapport ikke fundet · SpAIke AI-synlighed" };
  return {
    title: `AI-parathed ${scan.score}/100 · ${scan.domaene} · SpAIke AI-synlighed`,
    description: `Teknisk AI-parathedsrapport for ${scan.domaene}: crawlbarhed, robots.txt, struktureret data og metadata set med AI-søgemaskinernes øjne.`,
    robots: { index: false },
  };
}

/** Statusfarver. Kun som fyld i et mærke foran teksten, aldrig som tekstfarve. */
const FYLD = { groen: "bg-[#15803d]", gul: "bg-amber", roed: "bg-red-700" };

function scoreDom(score: number): { label: string; tone: string } {
  if (score >= 80) return { label: "Godt AI-fundament", tone: FYLD.groen };
  if (score >= 55) return { label: "Fornuftig basis, tydelige huller", tone: FYLD.gul };
  return { label: "AI-motorerne har svært ved at se jer", tone: FYLD.roed };
}

/** Status pr. tjek: fyldt mærke og status skrevet som almindelig tekst. */
const STATUS_TEGN: Record<TjekCheck["status"], { tegn: string; farve: string }> = {
  ok: { tegn: "I orden", farve: FYLD.groen },
  delvist: { tegn: "Delvist", farve: FYLD.gul },
  problem: { tegn: "Problem", farve: FYLD.roed },
  info: { tegn: "Til orientering", farve: "border border-muted" },
};

export default async function RapportPage({ params }: Params) {
  const scan = await hentScan(params.id);
  if (!scan) notFound();
  const checks = Array.isArray(scan.checks) ? scan.checks : [];
  // Én kilde til sandhed: score OG maksimum udregnes af selve tjekkene, så
  // toptallet pr. definition altid stemmer med summen af rækkerne nedenfor.
  const score = checks.reduce((s, c) => s + (c.point || 0), 0);
  const maxScore = checks.reduce((s, c) => s + (c.maxPoint || 0), 0) || 100;
  const dom = scoreDom(Math.round((score / maxScore) * 100));

  return (
    <>
      <Header />
      <main>
        <section className={`${stil.kant} pt-12 md:pt-16 pb-16 md:pb-20`}>
          <p className={stil.etiket}>AI-synlighed, rapport</p>
          <h1 className={`${stil.h2} mt-2 break-words`}>{scan.domaene}</h1>
          <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-[auto_minmax(0,30rem)] lg:justify-start gap-x-24 gap-y-8 lg:items-end">
            <div>
              <p className="font-display font-semibold text-ink text-[7rem] md:text-[11rem] leading-[0.82] tracking-[-0.04em] tabular-nums">
                {scan.score}
                <span className="font-medium text-[2rem] md:text-[3rem] tracking-[-0.02em] text-muted">/100</span>
              </p>
              <p className="flex items-baseline gap-3 mt-5 font-display font-semibold text-ink text-[1.35rem] md:text-[1.5rem] leading-[1.2]">
                <span className={`inline-block w-3.5 h-3.5 shrink-0 ${dom.tone}`} aria-hidden="true" />
                {dom.label}
              </p>
            </div>
            <p className={`${stil.broed} lg:pb-1`}>
              Scoren måler de tekniske forudsætninger for at blive læst, forstået og
              citeret af AI-søgemaskiner (ChatGPT, Perplexity, Google AI Overviews).
              Den er en indikator, ikke en facitliste.
            </p>
          </div>
        </section>

        <section className={`${stil.baandHvid} ${stil.kant} py-16 md:py-20`}>
          <h2 className={stil.h2}>De {checks.length} tjek</h2>
          <ul className={`${stil.raekker} mt-8 md:mt-10`}>
            {checks.map((c) => {
              const s = STATUS_TEGN[c.status] ?? STATUS_TEGN.info;
              return (
                <li
                  key={c.key}
                  className={`${stil.raekke} grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[10rem_minmax(0,1fr)_6rem] gap-x-8 gap-y-2 items-baseline`}
                >
                  <p className="flex items-baseline gap-2.5 font-sans text-[15.5px] font-semibold text-ink">
                    <span className={`inline-block w-3 h-3 shrink-0 translate-y-[1px] ${s.farve}`} aria-hidden="true" />
                    {s.tegn}
                  </p>
                  <div className="col-span-2 md:col-span-1 order-3 md:order-none">
                    <h3 className={stil.h3}>{c.titel}</h3>
                    <p className="font-sans text-[16.5px] leading-[1.55] text-ink mt-1.5 max-w-[44rem]">{c.fund}</p>
                    <p className="font-sans text-[15.5px] leading-[1.6] text-ink-soft mt-1.5 max-w-[44rem]">
                      {c.betydning}
                    </p>
                  </div>
                  <p className="font-sans text-[15px] text-muted text-right tabular-nums">
                    {c.maxPoint > 0 ? `${c.point}/${c.maxPoint} p` : "info"}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>

        <section className={`${stil.kant} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-x-16 gap-y-9 items-start">
            <div>
              <p className={stil.etiket}>Næste skridt: det fulde AI-panel</p>
              <h2 className={`${stil.h2} mt-3`}>
                Teknikken er halvdelen. Vil du vide, hvad AI&apos;erne faktisk svarer om jer?
              </h2>
              <p className={`${stil.broed} mt-5 max-w-[38rem]`}>
                I det fulde AI-panel slår jeg jeres virksomhed op i de store AI-motorer med
                de spørgsmål, jeres kunder stiller: bliver I nævnt, hvem anbefales i stedet,
                og hvilke kilder bygger svarene på? Du får resultatet som rapport pr. mail.
              </p>
            </div>
            <div className="lg:pt-10">
              <LeadForm scanId={scan.id} />
              <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft mt-6">
                Eller spring direkte til en snak:{" "}
                <a
                  href="https://calendly.com/michael-spaike/new-meeting"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="book_moede_click"
                  data-umami-event-location="ai-tjek-rapport"
                  className={stil.link}
                >
                  book 20 minutter
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <NaesteSkridt
        sted="ai-synlighed"
        overskrift="Synlighed er én ting. Hvad med arbejdet?"
        tekst="AI-synlighed handler om, hvordan kunderne finder jer. Testen her viser, hvor langt I er med at lade AI løse opgaver i virksomheden, og hvad jeres største tidsrøver koster om året. Højst 9 spørgsmål, ca. 2 minutter."
      />
      <Footer />
    </>
  );
}

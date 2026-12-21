import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import NaesteSkridt from "../../components/NaesteSkridt";
import { stil } from "../../components/stil";
import { CASES, findCase } from "@/lib/cases";

/*
 * Uddybet, anonym case: før, nu, hvad mennesker stadig gør, systemer og
 * overdragelse, og hvad der ikke er målt. Data i lib/cases.ts.
 */

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const c = findCase(params.slug);
  if (!c) return { title: "Case ikke fundet | SpAIke" };
  return {
    title: `${c.titel} | SpAIke`,
    description: c.lead,
    alternates: { canonical: `/cases/${c.slug}` },
    openGraph: {
      title: c.titel,
      description: c.lead,
      type: "article",
      locale: "da_DK",
      url: `https://www.spaike.dk/cases/${c.slug}`,
      images: [{ url: "/og/spaike-default.png", width: 1200, height: 630, alt: "SpAIke" }],
    },
  };
}

const h2 = "font-display font-semibold tracking-[-0.02em] text-ink text-[1.75rem] md:text-[2.1rem] leading-[1.1] mt-16";

export default function CasePage({ params }: Params) {
  const c = findCase(params.slug);
  if (!c) notFound();
  const andre = CASES.filter((x) => x.slug !== c.slug);

  return (
    <>
      <Header />
      <main className={`${stil.kant} pt-12 md:pt-16 pb-20`}>
        <article className="max-w-[44rem] mx-auto w-full">
          <p className={stil.etiket}>Case: {c.kunde}</p>
          <h1 className={`${stil.h1} mt-3`}>{c.titel}</h1>
          <p className={`${stil.lead} mt-6`}>{c.lead}</p>

          <ul className="list-none m-0 p-0 mt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-6 border-t-2 border-ink pt-6">
            {c.tal.map((t) => (
              <li key={t.tekst}>
                <p className="font-display font-semibold text-ink text-[1.9rem] md:text-[2.25rem] leading-[1] tracking-[-0.02em]">
                  {t.tal}
                </p>
                <p className="font-sans text-[15.5px] leading-[1.45] text-ink-soft mt-2">{t.tekst}</p>
              </li>
            ))}
          </ul>

          <h2 className={h2}>Før</h2>
          <ul className="mt-5 pl-5 list-disc space-y-2">
            {c.foer.map((x) => (
              <li key={x} className={stil.broed}>
                {x}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Nu</h2>
          <ul className="mt-5 pl-5 list-disc space-y-2">
            {c.nu.map((x) => (
              <li key={x} className={stil.broed}>
                {x}
              </li>
            ))}
          </ul>

          <h2 className={h2}>Det gør mennesker stadig</h2>
          <p className={`${stil.broed} mt-5`}>{c.mennesker}</p>

          <h2 className={h2}>Systemer og overdragelse</h2>
          <p className={`${stil.broed} mt-5`}>{c.systemer}</p>

          <p className="mt-12 border-l-[3px] border-amber bg-papir px-5 py-4 font-sans text-[16px] leading-[1.6] text-ink">
            <span className="font-semibold">Det er ikke målt: </span>
            {c.ikkeMaalt}
          </p>

          <p className={`${stil.broed} mt-10`}>
            Løsningen er bygget som{" "}
            <a href={c.modul.href} data-track-event="ydelser_case_click" className={stil.link}>
              {c.modul.navn.toLowerCase()}
            </a>
            . Kunden er anonym her.
            {andre.length > 0 && (
              <>
                {" "}
                Se også casen{" "}
                <a href={`/cases/${andre[0].slug}`} data-track-event="case_case_click" className={stil.link}>
                  {andre[0].titel.toLowerCase().replace(/:.*$/, "")}
                </a>
                .
              </>
            )}
          </p>
        </article>
      </main>
      <NaesteSkridt
        sted={`case-${c.slug}`}
        overskrift="Har I en lignende opgave?"
        tekst="Book et møde på 30 minutter om den opgave, I vil bruge mindre tid på. Eller start med et overblik over jeres tidsrøvere: højst 9 spørgsmål, ca. 2 minutter, og I ser resultatet med det samme."
      />
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import NaesteSkridt from "@/app/components/NaesteSkridt";
import { stil } from "@/app/components/stil";
import UnderMenu from "../_components/UnderMenu";
import IdeaCatalog from "../_components/IdeaCatalog";

export const metadata: Metadata = {
  title: "Idékatalog: AI-cases til kommercielle teams | SpAIke",
  description:
    "Inspiration til en AI-innovationsdag: konkrete værktøjer kommercielle teams (salg, RevOps, marketing, customer success, onboarding) kan bygge på en dag med vibe coding.",
  alternates: { canonical: "https://www.spaike.dk/ai-innovationsdag/ideer" },
  openGraph: {
    title: "Idékatalog: hvad kan I bygge på en AI-innovationsdag?",
    description:
      "Konkrete, kommercielle AI-cases til salg, RevOps, marketing, customer success og onboarding.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/ai-innovationsdag/ideer",
  },
};

export default function IdeerPage() {
  return (
    <>
      <div className="no-print contents">
        <Header />
      </div>
      <UnderMenu aktiv="ideer" />
      <main>
        <section className={`${stil.kant} pt-12 md:pt-20 pb-20 md:pb-28`}>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-x-16 gap-y-6 items-end">
            <h1 className={stil.h1}>Hvad kan I bygge på en dag?</h1>
            <p className={`${stil.lead} max-w-[38rem]`}>
              Det sværeste er ofte at se hvad der overhovedet er muligt. Her er konkrete cases, som
              kommercielle teams kan bygge på en AI-innovationsdag, fra salg og RevOps til marketing,
              customer success og onboarding. Brug dem som afsæt, ikke som facitliste, og find jeres
              egen i værktøjet.
            </p>
          </div>

          <div className="mt-12 md:mt-16">
            <IdeaCatalog />
          </div>
        </section>

        <section className={`${stil.baandHvid} ${stil.kant} py-16 md:py-20`}>
          <div className={stil.laes}>
            <h2 className={stil.h2}>Genkender I en af dem, eller fik I en idé?</h2>
            <p className={`${stil.lead} mt-5`}>
              Værktøjet hjælper jer med at skærpe netop jeres case og går fra det med en færdig brief.
            </p>
            <a href="/ai-innovationsdag#vaerktoej" className={`${stil.knap} mt-8`}>
              Find jeres case
            </a>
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

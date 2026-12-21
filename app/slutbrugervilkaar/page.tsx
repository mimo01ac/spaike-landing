import type { Metadata } from "next";
import LegalPage from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Slutbrugervilkår | SpAIke",
  description:
    "Vilkår for brug af SpAIkes løsninger: hvad kunden ejer, brugsret til SpAIkes platform, kundens ansvar og ophør.",
  alternates: { canonical: "https://www.spaike.dk/slutbrugervilkaar" },
  openGraph: {
    title: "Slutbrugervilkår | SpAIke",
    description:
      "Vilkår for brug af SpAIkes løsninger.",
    type: "website",
    locale: "da_DK",
    url: "https://www.spaike.dk/slutbrugervilkaar",
  },
};

export default function Slutbrugervilkaar() {
  return (
    <LegalPage title="Slutbrugervilkår" updated="22. december 2026">
      <p className="meta">
        Vilkår for brug af de løsninger, SpAIke leverer: moduler, integrationer
        og apps (fx SpAIke Fakturering).
      </p>

      <h2>Ejerskab og brugsret</h2>
      <p>
        Kunden ejer sine data, sin opsætning (fx instruktioner, skabeloner og
        testeksempler) og den kode, der er udviklet specifikt til kunden.
      </p>
      <p>
        SpAIkes genbrugelige platform og komponenter, som bruges på tværs af
        kunder, tilhører SpAIke (mimoco ApS). Kunden har en ikke-eksklusiv,
        ikke-overdragelig ret til at bruge dem i kundens egen drift i
        aftaleperioden. Løsningen kobler sig på kundens egne systemer via de
        adgange, kunden selv godkender.
      </p>

      <h2>Kundens ansvar</h2>
      <p>
        Kunden er ansvarlig for rigtigheden af egne data og for at godkende de
        handlinger (fx fakturaer), som løsningen forbereder. Kunden sikrer,
        at de nødvendige adgange gives efter mindste-privilegie.
      </p>

      <h2>Ansvarsbegrænsning</h2>
      <p>
        Løsningen leveres inden for rammerne af den indgåede
        leveranceaftale. SpAIke er ikke ansvarlig for indirekte tab. Intet i
        disse vilkår begrænser ansvar, der ikke lovligt kan begrænses.
      </p>

      <h2>Ophør</h2>
      <p>
        Kunden kan til enhver tid trække løsningens adgange tilbage i sine egne
        systemer. Ved ophør udleverer SpAIke kundens data, opsætning og
        kundespecifikke kode sammen med driftsdokumentationen. Brugsretten til
        SpAIkes platform ophører, og data håndteres efter{" "}
        <a href="/databehandleraftale">databehandleraftalen</a>.
      </p>

      <h2>Kontakt</h2>
      <p>mimoco ApS (SpAIke), CVR 39127709, michael@spaike.dk.</p>
    </LegalPage>
  );
}

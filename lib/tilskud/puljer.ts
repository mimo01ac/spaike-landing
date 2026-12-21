/**
 * Puljekalender for SMV:Digital (datalaget til /tilskud).
 *
 * Kilde: smvdigital.dk "Puljer" + Virksomhedsguiden, verificeret 2026-12-21 (puljesiderne
 * for de tre kommende puljer læst direkte).
 * Datoer er dansk tid. Opdatér her når en ny pulje annonceres; alt andet
 * (nedtælling, "næste pulje", agentens faktagrundlag) læser herfra.
 */

export type PuljeType = "raadgivning" | "robot";

export interface Pulje {
  id: string;
  navn: string;
  type: PuljeType;
  /** ISO-tidspunkt for åbning af ansøgningsvinduet. */
  aabner: string;
  /** ISO-tidspunkt for lukning. Udeladt = ikke offentliggjort endnu. */
  lukker?: string;
  maksTilskudKr: number;
  minTilskudKr?: number;
  /** Tilskudsprocent af de støtteberettigede udgifter. */
  procent: number;
  medfinansiering: string;
  maalgruppe: string;
  /** Korte forbehold der skal med i enhver omtale. */
  forbehold: string[];
  url: string;
}

export const PULJER: Pulje[] = [
  {
    // Lukket. Beholdt i kalenderen, så det kan ses, at runden har været.
    id: "digitalisering-2026-11",
    navn: "Digitalisering (rådgivertilskud)",
    type: "raadgivning",
    aabner: "2026-11-09T09:00:00+01:00",
    lukker: "2026-11-16T23:55:00+01:00",
    maksTilskudKr: 150_000,
    minTilskudKr: 50_000,
    procent: 50,
    medfinansiering: "1:1 kontant (egne timer tæller ikke)",
    maalgruppe:
      "Virksomheder der allerede har digitaliseret flere funktioner og vil i gang med et større projekt, fx systemintegration på tværs af forretningsområder, automatisering eller AI.",
    forbehold: ["Lukket. Næste digitaliseringspulje åbner 3. maj 2027 med et lavere loft."],
    url: "https://virksomhedsguiden.dk/content/ydelser/faa-mere-ud-af-din-digitalisering/00f2ddc0-76bb-4cb8-b15c-989ed1228c3d/",
  },
  {
    id: "robot-2027-01",
    navn: "Lån og afprøv en robot",
    type: "robot",
    aabner: "2027-01-25T09:00:00+01:00",
    lukker: "2027-02-01T23:55:00+01:00",
    maksTilskudKr: 125_000,
    procent: 100,
    medfinansiering: "Ingen",
    maalgruppe: "Produktionsvirksomheder der vil afprøve en fysisk robot før investering. Kræver godkendt systemintegrator.",
    forbehold: [
      "Ikke rådgivning om software/AI; kun fysiske robotter.",
      "Projekter med samlede omkostninger under 40.000 kr. støttes ikke.",
    ],
    url: "https://virksomhedsguiden.dk/content/ydelser/tilskud-laan-og-afproev-en-robot/3bddc30c-1d44-4da0-a57f-f689ba972c7b/",
  },
  {
    id: "cyber-digitalisering-2027-03",
    navn: "Styrk din cybersecurity og digitalisering (rådgivertilskud)",
    type: "raadgivning",
    aabner: "2027-03-01T09:00:00+01:00",
    lukker: "2027-03-08T23:55:00+01:00",
    maksTilskudKr: 50_000,
    procent: 50,
    medfinansiering: "1:1 kontant (egne timer tæller ikke)",
    maalgruppe:
      "Cybersikkerhed prioriteres (risikoanalyse og handlingsplan), men andre digitaliseringsprojekter kan også søge.",
    forbehold: [
      "Op til 50.000 kr. i tilskud, svarende til en rådgiverudgift på 100.000 kr.",
      "Kladden kan udfyldes online fra 15. februar 2027.",
    ],
    url: "https://virksomhedsguiden.dk/content/ydelser/styrk-din-cybersecurity-og-digitalisering/d0dc757e-7ff0-4a7b-ab26-8d023a80656e/",
  },
  {
    id: "digitalisering-2027-05",
    navn: "Få mere ud af din digitalisering (rådgivertilskud)",
    type: "raadgivning",
    aabner: "2027-05-03T09:00:00+02:00",
    lukker: "2027-05-10T23:55:00+02:00",
    maksTilskudKr: 75_000,
    procent: 50,
    medfinansiering: "1:1 kontant",
    maalgruppe:
      "Større digitaliseringsprojekter, fx systemintegration, automatisering, AI, BI eller digital strategi.",
    forbehold: [
      "Op til 75.000 kr. i tilskud, svarende til en rådgiverudgift på 150.000 kr.",
      "Cybersikkerhed, digital markedsføring og enkle ERP-løsninger kan højst få 50.000 kr.",
      "Projektperiode 8 måneder.",
    ],
    url: "https://virksomhedsguiden.dk/content/ydelser/faa-mere-ud-af-din-digitalisering/00f2ddc0-76bb-4cb8-b15c-989ed1228c3d/",
  },
];

export type PuljeStatus = "aaben" | "kommende" | "lukket";

export function puljeStatus(p: Pulje, now: Date = new Date()): PuljeStatus {
  const t = now.getTime();
  if (t < Date.parse(p.aabner)) return "kommende";
  if (p.lukker && t > Date.parse(p.lukker)) return "lukket";
  return "aaben";
}

/** Den rådgivningspulje der er åben nu, ellers den næste der åbner. */
export function naesteRaadgivningspulje(now: Date = new Date()): Pulje | null {
  const kandidater = PULJER.filter((p) => p.type === "raadgivning").filter(
    (p) => puljeStatus(p, now) !== "lukket",
  );
  kandidater.sort((a, b) => Date.parse(a.aabner) - Date.parse(b.aabner));
  return kandidater[0] ?? null;
}

export function formaterDato(iso: string): string {
  return new Intl.DateTimeFormat("da-DK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Copenhagen",
  }).format(new Date(iso));
}

/** Kompakt tekstblok til agentens system-prompt (stabil, så den kan caches). */
export function puljerSomTekst(): string {
  return PULJER.map((p) => {
    const vindue = p.lukker
      ? `${formaterDato(p.aabner)} til ${formaterDato(p.lukker)}`
      : `åbner ${formaterDato(p.aabner)} (lukkedato ikke offentliggjort)`;
    return [
      `- ${p.navn} [id: ${p.id}] · ${p.type === "robot" ? "robot" : "rådgivning"} · ${p.procent} % op til ${p.maksTilskudKr.toLocaleString("da-DK")} kr.` +
        (p.minTilskudKr ? ` (min. ${p.minTilskudKr.toLocaleString("da-DK")} kr.)` : ""),
      `  Vindue: ${vindue}. Medfinansiering: ${p.medfinansiering}.`,
      `  Målgruppe: ${p.maalgruppe}`,
      ...p.forbehold.map((f) => `  Forbehold: ${f}`),
    ].join("\n");
  }).join("\n");
}

/**
 * Uddybede, anonyme cases (review 21-12-2026, Michaels beslutning 22-12: ingen
 * kundenavne på sitet). Indholdet er hentet fra case-siderne i vaulten
 * (01 SpAIke/Marketing/case-onepagers/) og må kun indeholde det, der står dér.
 * Tid før/efter er ikke målt, og det står der. Mailtallet (22.783 mails,
 * 1/4-2025 til 31/3-2026, 7 indbakker) er fra forundersøgelsen i
 * ~/Dev/Email-analysis-service/output/juc-kundeservice/analysis-results.json.
 */
export type Case = {
  slug: string;
  /** Anonym beskrivelse af kunden. */
  kunde: string;
  titel: string;
  lead: string;
  tal: { tal: string; tekst: string }[];
  foer: string[];
  nu: string[];
  mennesker: string;
  systemer: string;
  ikkeMaalt: string;
  modul: { navn: string; href: string };
};

export const CASES: Case[] = [
  {
    slug: "kundeservice-syv-indbakker",
    kunde: "Udbyder af juridisk efteruddannelse i seks lande",
    titel: "Kundeservice fra syv indbakker, uden flere ansættelser",
    lead: "Virksomheden sælger kurser og netværk i seks lande. Kundeservicen modtog mails på fem sprog i syv indbakker, og mængden voksede hurtigere end teamet.",
    tal: [
      { tal: "7", tekst: "landeindbakker på 5 sprog" },
      { tal: "ca. 22.800", tekst: "mails på et år, gennemgået før løsningen blev bygget" },
      { tal: "Døgnet rundt", tekst: "svarer en chatbot på hjemmesiden" },
    ],
    foer: [
      "Syv indbakker modtog alt fra spørgsmål om fakturaer til tilmeldinger til kurser.",
      "Hver mail skulle læses, sorteres og besvares i hånden.",
      "Alternativet var at ansætte flere for at følge med.",
    ],
    nu: [
      "En AI-løsning læser hver indgående mail, finder ud af, hvad den handler om, sorterer den efter hastegrad og skriver et udkast til svar.",
      "En chatbot på hjemmesiden svarer på de spørgsmål, der kommer igen og igen, og tager imod henvendelser fra mulige kunder.",
    ],
    mennesker: "Medarbejderne godkender svarene, før de sendes, og tager sig af de henvendelser, der kræver en vurdering.",
    systemer:
      "Løsningen kører i virksomhedens egen Microsoft-platform, så data bliver i virksomheden. Den er overdraget til virksomhedens egen it-afdeling med fuld dokumentation, og virksomheden driver den videre selv.",
    ikkeMaalt: "Tidsforbruget før og efter er ikke målt, så der står ikke en besparelse her.",
    modul: { navn: "Henvendelses-modulet", href: "/ydelser#henvendelser" },
  },
  {
    slug: "bestilling-og-reklamation",
    kunde: "Dansk producent af høreværn",
    titel: "Bestilling og reklamation: fra PDF'er og mails til selvbetjening",
    lead: "Virksomheden producerer formstøbt høreværn og sælger gennem klinikker og forhandlere i hele landet. Reklamationer og bestillinger blev håndteret med PDF'er, mails og manuel indtastning.",
    tal: [
      { tal: "8 til 2", tekst: "trin i bestillingen" },
      { tal: "Automatisk", tekst: "oprettes reklamationer som sag i CRM" },
      { tal: "Marts 2026", tekst: "i drift siden" },
    ],
    foer: [
      "En reklamation krævede en udfyldt formular sendt på mail, manuel oprettelse i CRM og opfølgning frem og tilbage om manglende oplysninger.",
      "Bestillingssedler fra forhandlere gik samme vej.",
    ],
    nu: [
      "Kunden føres gennem tre trin på hjemmesiden med hjælp til fejlfinding undervejs, så de simple sager bliver løst uden en reklamation.",
      "Resten oprettes automatisk som en færdig sag i CRM-systemet og kobles til den rigtige kunde.",
      "Bestillinger fra forhandlere går gennem 2 trin i stedet for 8.",
    ],
    mennesker: "Medarbejderne behandler sagerne, som nu er oprettet med de oplysninger, der skal til.",
    systemer:
      "Løsningen er bygget ind i den hjemmeside og det CRM-system, virksomheden allerede havde. Der er ingen nye systemer at lære og ingen nye licenser.",
    ikkeMaalt:
      "Tiden før og efter er ikke målt. Færre trin betyder ikke nødvendigvis, at tiden falder tilsvarende.",
    modul: { navn: "Henvendelses-modulet", href: "/ydelser#henvendelser" },
  },
];

export function findCase(slug: string): Case | undefined {
  return CASES.find((c) => c.slug === slug);
}

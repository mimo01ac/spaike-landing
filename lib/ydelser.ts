/**
 * Se, Forstå, Fjern, Hold: de fire trin i SpAIke-metoden med pris. Én kilde,
 * så /ydelser og forsiden altid viser de samme priser. `trappe` er koblingen
 * til trappen (lib/trappen.ts): hvad trinnet gør for en opgave på vej op.
 */
export const METODE_TRIN = [
  {
    n: "01",
    navn: "Se",
    spoergsmaal: "Hvor går vores tid, og hvad koster det?",
    goer: "I får et hurtigt billede af jeres største tidsrøver i timer og kroner og af, hvor I står på skalaen nedenfor. Det gør I selv, uden forpligtelse.",
    pris: "Gratis",
    prisNote: undefined as string | undefined,
    trappe: "Finder jeres trin og jeres største tidsrøver.",
  },
  {
    n: "02",
    navn: "Forstå",
    spoergsmaal: "Hvad skal vi gøre først, og hvad giver det?",
    goer: "Jeg ser på arbejdsgangene sammen med dem, der laver arbejdet. I får hvert problem opgjort i kroner ud fra jeres egne tal, de tre første skridt og ét fast tilbud på det første. Prisen trækkes fra, hvis I bestiller et modul inden for fire uger.",
    pris: "Fra 22.500 kr.",
    prisNote: "Fuld diagnose 34.500 kr.",
    trappe: "Afklarer arbejdsgangen og giver ét fast tilbud på første skridt.",
  },
  {
    n: "03",
    navn: "Fjern",
    spoergsmaal: "Kan du ikke bare fjerne det?",
    goer: "Ét modul ad gangen, med fast pris og leveringstid. Det bygges i jeres egne systemer. En medarbejder godkender, før noget går ud. I får det overdraget med driftsdokumentation.",
    pris: "Lille modul 20.000-35.000 kr.",
    prisNote: "Stort modul 50.000-115.000 kr.",
    trappe: "Bygger løsningen i jeres systemer, så opgaven kører i hverdagen.",
  },
  {
    n: "04",
    navn: "Hold",
    spoergsmaal: "Hvem holder det kørende og gør det bedre?",
    goer: "Valgfrit. Overvågning, rettelser og opdateringer, en månedlig driftsrapport og et kvartalsmøde, hvor vi finder det næste, der er værd at tage fat på.",
    pris: "Fra 36.000 kr. om året",
    prisNote: "pr. modul",
    trappe: "Holder løsningen kørende og måler kvaliteten.",
  },
];

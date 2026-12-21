/*
 * Indholdet til /holiday-ai: fem trin, der følger LinkedIn-serien
 * "Holiday AI Upskill" (22/12-2026 til 4/1-2027). Al tekst og alle prompts
 * ligger her, så siden kan rettes uden at røre layoutet.
 */

export interface Prompt {
  /** Kort navn, vises over prompten og sendes med kopiér-eventet. */
  navn: string;
  tekst: string;
}

export interface Link {
  tekst: string;
  href: string;
  note?: string;
}

export interface Trin {
  nr: number;
  id: string;
  titel: string;
  pointe: string;
  ny: string;
  oevet: string;
  prompts: Prompt[];
  links: Link[];
}

export const TRIN: Trin[] = [
  {
    nr: 1,
    id: "trin-1",
    titel: "Vælg dit øveprojekt",
    pointe:
      "Vælg noget så lille, at du bliver færdig. En julekalender-app til næste år, en quiz til teamets første møde i januar eller en rejseplan. Projektet er ikke pointen. Det er øvelsen, der tæller.",
    ny: "Åbn den AI, du allerede har, og beskriv det, du vil have, med almindelige ord. Gemini og Claude kan vise dig en version, der virker, direkte i chatten. Du behøver ikke kunne kode.",
    oevet:
      "Spring legetøjet over. Tag den opgave, du laver om i hånden hver uge (statusmailen, mødereferatet, rapporten, der bygges op fra sidste måneds), og byg værktøjet til den med opdigtede data.",
    prompts: [
      {
        navn: "Hjælp mig med at vælge",
        tekst: `Jeg vil øve mig i at bygge noget lille med AI og har cirka en eftermiddag. Jeg kan ikke kode.

Stil mig tre korte spørgsmål, ét ad gangen: hvad jeg arbejder med, hvad jeg har lyst til at lave, og hvilket AI-værktøj jeg bruger.

Foreslå derefter tre små projekter, jeg kan blive færdig med på under to timer i det værktøj. Skriv for hvert projekt, hvad jeg lærer af det, som jeg kan bruge på arbejdet.`,
      },
    ],
    links: [
      {
        tekst: "Kevin Stratvert: How to Use Google Gemini AI",
        href: "https://www.youtube.com/watch?v=PDMcpthR88U",
        note: "Video på engelsk. Varer 10 minutter og viser, hvordan man bygger en lille app i Gemini.",
      },
      {
        tekst: "Jeff Su: How I'd learn AI from scratch in 2026",
        href: "https://www.jeffsu.org/how-id-learn-ai-from-scratch-in-2026-skip-the-useless-80/",
        note: "Artikel på engelsk, skrevet til folk uden teknisk baggrund.",
      },
    ],
  },
  {
    nr: 2,
    id: "trin-2",
    titel: "Briefen",
    pointe:
      "De fleste dårlige svar fra AI starter med en dårlig brief. Beskriv opgaven, som du ville forklare den for en ny kollega: hvem der skal bruge det, hvad de skal kunne, og hvad det skal huske.",
    ny: "Udfyld de tre sætninger herunder, før du beder om noget. Det tager to minutter og sparer dig for de fleste rettelser.",
    oevet:
      "Lad AI'en interviewe dig, før den bygger. Så får du en kravliste, du kan sige ja eller nej til, i stedet for et gæt.",
    prompts: [
      {
        navn: "Brief på tre sætninger",
        tekst: `Byg [hvad] til [hvem der skal bruge det].
De skal kunne [de to eller tre ting, de gør].
Det skal huske [hvad der skal gemmes fra gang til gang].

Hold det enkelt. Spørg mig, hvis noget er uklart, før du bygger.`,
      },
      {
        navn: "Interview mig først",
        tekst: `Jeg vil bygge [kort beskrivelse]. Byg ikke noget endnu.

Interview mig først, ét spørgsmål ad gangen, indtil du kan skrive en kravliste på højst ti punkter: hvem bruger det, hvad skal det kunne, hvad skal det ikke kunne, og hvordan kan jeg se, at det virker.

Vis mig listen, og vent på mit ja, før du bygger.`,
      },
    ],
    links: [
      {
        tekst: "Anthropic Academy: AI Fluency",
        href: "https://anthropic.skilljar.com/",
        note: "Gratis kursus på engelsk om at beskrive opgaver og vurdere svar. Gælder uanset værktøj.",
      },
    ],
  },
  {
    nr: 3,
    id: "trin-3",
    titel: "Tjekket",
    pointe:
      "Den evne, der betyder mest på arbejdet, er at kontrollere det, AI'en laver. Prøv det, du har bygget, som en bruger ville gøre, og skriv præcist, hvad der er galt.",
    ny: "Beskriv fejlen med de tre sætninger herunder. Går det galt tre gange i træk, så stop. Beskriv problemet på en ny måde, eller start en ny chat med din brief.",
    oevet:
      "Den chat, der har lavet arbejdet, er dårlig til at bedømme det. Åbn en ny chat, gerne i et andet værktøj, og giv den kun briefen og resultatet.",
    prompts: [
      {
        navn: "Beskriv fejlen",
        tekst: `Jeg gjorde [hvad du klikkede på eller skrev].
Jeg forventede [hvad der skulle ske].
Der skete [hvad der skete i stedet].

Ret kun det, og lad resten være.`,
      },
      {
        navn: "Gennemgang i en ny chat",
        tekst: `Du får et stykke arbejde, som en anden har lavet. Du kender ikke forhistorien, og du skal være direkte.

Opgaven, det skulle løse:
[indsæt din brief]

Resultatet:
[indsæt eller upload det]

Find de alvorligste fejl eller mangler, højst fem, sorteret efter hvor meget de betyder for brugeren. Sig det, hvis du ikke finder nogen. Skriv for hver, hvordan jeg selv kan se fejlen. Ret ikke noget.`,
      },
    ],
    links: [
      {
        tekst: "All Wrapped Up: en gaveliste bygget på to og en halv time",
        href: "https://www.codelikealittleoldlady.com/p/all-wrapped-up",
        note: "Artikel på engelsk. Viser, hvordan en gennemgang fangede sikkerhedshuller, før andre brugte appen.",
      },
    ],
  },
  {
    nr: 4,
    id: "trin-4",
    titel: "Lær den det én gang",
    pointe:
      "Forklarer du din AI det samme to gange, så gem det i stedet. De fleste værktøjer har et sted til faste instruktioner. Det hedder typisk instruktioner, projekt eller agent.",
    ny: "Bed AI'en skrive dine faste instruktioner ud fra samtalen, og gem dem dér, hvor dit værktøj har plads til dem.",
    oevet:
      "Gør opgaven til en arbejdsgang, der kan køres igen: faste instruktioner, to eller tre af dine egne gode eksempler og en beskrivelse af, hvordan et godt resultat ser ud.",
    prompts: [
      {
        navn: "Skriv mine faste instruktioner",
        tekst: `Gennemgå vores samtale. Skriv de faste instruktioner, jeg skal gemme, så jeg ikke skal rette de samme ting næste gang:

- hvem jeg er, og hvad jeg typisk beder om
- hvordan resultatet skal se ud
- de rettelser, jeg har givet undervejs

Højst 15 korte linjer, skrevet som instruktioner til dig selv.`,
      },
      {
        navn: "Gør det til en arbejdsgang",
        tekst: `Jeg vil kunne gentage opgaven uden at forklare den igen. Skriv en instruktion, jeg kan gemme, med:

- hvornår den skal bruges
- hvad jeg giver dig hver gang
- de trin, du følger
- hvordan et godt resultat ser ud
- hvad du skal spørge om, hvis noget mangler

Brug det, vi har lavet i samtalen, som eksempel.`,
      },
    ],
    links: [
      {
        tekst: "Anthropic Academy: Claude 101 og Introduction to Claude Cowork",
        href: "https://anthropic.skilljar.com/",
        note: "Gratis kurser på engelsk. Viser projekter og faste instruktioner i praksis.",
      },
      {
        tekst: "OpenAI Academy",
        href: "https://help.openai.com/en/articles/20001270-openai-academy-courses",
        note: "Gratis kurser på engelsk med en ChatGPT-konto.",
      },
    ],
  },
  {
    nr: 5,
    id: "trin-5",
    titel: "Find jeres første rigtige use case",
    pointe:
      "I den første uge tilbage på arbejde er spørgsmålet ikke længere, hvordan værktøjerne virker, men hvad de skal bruges til. Prompten herunder interviewer dig om din uge og ender med én konkret idé pr. opgave og ét lille værktøj, du kan bygge med det samme.",
    ny: "Kør den på dit eget arbejde. Svar i generelle vendinger, uden kundenavne og regnskabstal. Sæt en halv time af.",
    oevet:
      "Lad alle i teamet køre den, og sammenlign listerne på et møde på en halv time. De opgaver, der går igen på flere lister og er lette at starte på, er dér, I skal begynde.",
    prompts: [
      {
        navn: "Find mine use cases",
        tekst: `Du er en erfaren rådgiver, der hjælper mig med at finde ud af, hvor AI kan tage arbejde fra mig. Interview mig: ét spørgsmål pr. besked, og vent på mit svar. Foreslå ingen løsninger før punkt 6.

1. Spørg om min rolle og en normal uge.
2. Spørg, hvilke tre tilbagevendende opgaver der tager mest af min tid.
3. Tag én opgave ad gangen: Bed mig først gennemgå den fra det, der sætter den i gang, til det færdige resultat, med systemer og dokumenter. Bed mig derefter dele den op i det, jeg gerne vil af med, og det, der er kernen i mit job. Ingen tal endnu, og gå ikke ud fra, at en opgave er spild.
4. Gengiv de tre opgaver på få linjer, og bed mig bekræfte eller rette.
5. Spørg derefter, én opgave pr. besked, cirka hvor tit den forekommer, og hvor lang tid den tager.
6. Afslut med:
- En tabel med én AI-idé pr. opgave: timer om ugen i dag (kun mine egne tal), og hvor let den er at starte på, med begrundelse.
- For hver idé: hvilke data den kræver, og om der er kunde-, pris- eller persondata, jeg skal afklare med IT først.
- Ét værktøj, jeg kan bygge i denne uge i en chat-assistent uden adgang til vores systemer (tekst, jeg kopierer ind, eller filer, jeg uploader), som en brief på tre sætninger: hvem bruger det, hvad indsætter de og får tilbage, og hvilke faste instruktioner har det.

Afslut uden at stille et opfølgende spørgsmål.`,
      },
    ],
    links: [],
  },
];

export const MERE: Link[] = [
  {
    tekst: "Digitaliseringsstyrelsen: guide til borgere om brug af kunstig intelligens",
    href: "https://digst.dk/media/enxbvniu/guide-til-borgere-om-brug-af-kunstig-intelligens.pdf",
    note: "Kort guide på dansk (PDF).",
  },
  {
    tekst: "Jeff Su: Learn 80% of Claude in Under 20 Minutes",
    href: "https://www.youtube.com/watch?v=z9rdrNrkvDY",
    note: "Video på engelsk for folk, der bruger AI i et almindeligt kontorjob.",
  },
  {
    tekst: "Jake Dawson: Build an App in 30 Minutes",
    href: "https://www.youtube.com/watch?v=Suv5uSOCoEg",
    note: "Video på engelsk. Har et afsnit om, hvornår man ikke skal bygge selv.",
  },
];

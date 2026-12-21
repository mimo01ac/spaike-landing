/**
 * Trappen: den gennemgående historie på sitet ("Fra AI, man chatter med, til
 * AI, der løser opgaverne"). Etiketterne (Chat, Kontekst osv.) kommer fra
 * Snapshot (lib/snapshot/beregn.ts), så test, ydelser og forside altid viser
 * de samme trin. Her ligger kundens egen sætning pr. trin og det gennemgående
 * eksempel (opfølgning efter et kundemøde).
 */
import { MODENHED_NIVEAUER } from "@/lib/snapshot/beregn";

export type TrappeTrin = {
  n: number;
  etiket: string;
  forklaring: string;
  /** Sådan ville kunden selv sige det. */
  sagt: string;
  /** Samme opgave på hvert trin: opfølgningen efter et kundemøde. */
  eksempel: string;
  /** Det, der flytter opgaven til næste trin. */
  op: string;
  /** Det på sitet, der hjælper på netop dette trin. */
  hjaelp: { tekst: string; href: string }[];
};

const TILLAEG: Record<number, Pick<TrappeTrin, "sagt" | "eksempel" | "op" | "hjaelp">> = {
  0: {
    sagt: "Vi bruger den ikke i arbejdet",
    eksempel: "Opfølgningen skrives fra bunden hver gang.",
    op: "Én opgave at prøve det på.",
    hjaelp: [
      { tekst: "Idékataloget: 17 ting, et team kan bygge på en dag", href: "/ai-innovationsdag/ideer" },
      { tekst: "Copilot-forløb på tre timer", href: "/field-notes/hands-on-copilot-training" },
    ],
  },
  1: {
    sagt: "Vi spørger den",
    eksempel: "Noterne sættes ind, og man beder om et udkast. Næste uge forklarer man det hele igen.",
    op: "At den får jeres egne produkter, kunder og tone.",
    hjaelp: [
      { tekst: "Copilot-forløb på tre timer", href: "/field-notes/hands-on-copilot-training" },
      { tekst: "Guide til vibe coding", href: "/field-notes/vibe-coding-guide" },
      { tekst: "AI-innovationsdag", href: "/ai-innovationsdag" },
    ],
  },
  2: {
    sagt: "Den kender os",
    eksempel: "Udkastet lyder som jer, men nogen skal starte det og kopiere det over i CRM.",
    op: "Adgang til jeres systemer og faste trin for opgaven.",
    hjaelp: [
      { tekst: "Forstå: hvilken opgave skal op først", href: "/ydelser#trin" },
      { tekst: "Videns-modulet", href: "/ydelser#viden" },
    ],
  },
  3: {
    sagt: "Den gør arbejdet, når vi sætter den i gang",
    eksempel: "De samme trin kører efter hvert møde, i jeres egne systemer.",
    op: "En hændelse, der starter opgaven, og en medarbejder, der godkender.",
    hjaelp: [
      { tekst: "De seks moduler", href: "/ydelser#moduler" },
      { tekst: "Fjern: ét modul ad gangen, til fast pris", href: "/ydelser#trin" },
    ],
  },
  4: {
    sagt: "Den gør arbejdet, og vi godkender",
    eksempel: "Opfølgningen ligger klar, når mødet slutter. I læser, retter og sender.",
    op: "Den næste opgave, og at kvaliteten bliver målt.",
    hjaelp: [
      { tekst: "Hold: drift, rettelser og kvalitet", href: "/ydelser#trin" },
      { tekst: "Kvalitetssporet", href: "/trappen#kvalitet" },
    ],
  },
};

export const TRAPPE: TrappeTrin[] = MODENHED_NIVEAUER.map((m) => ({
  n: m.n,
  etiket: m.navn,
  forklaring: m.tekst,
  ...TILLAEG[m.n],
}));

/** Trin 1-4, dem der tegnes som trappe. Trin 0 er "ikke i gang". */
export const TRAPPE_TRIN = TRAPPE.filter((t) => t.n > 0);

export const KVALITET = {
  sagt: "Vi ved, at det, den laver, er rigtigt",
  tekst:
    "På trin 1 læser I hvert svar selv. På trin 3 og 4 kører interne trin som at sortere en mail eller opdatere CRM af sig selv, mens alt, der går ud til kunder eller koster penge, bliver godkendt af en medarbejder først. Men en godkendelse fanger ikke alt, når man har set hundrede gode svar i træk. Derfor bliver løsningen testet mod et lille, fast sæt af rigtige eksempler, hver gang noget ændres.",
};

export const BOOKING_URL = "https://calendly.com/michael-spaike/new-meeting";

/** Kilder til de danske tal på forsiden og /trappen (kontrolleret 20-12-2026). */
export const KILDER = {
  dst: {
    navn: "Danmarks Statistik",
    url: "https://www.dst.dk/da/Statistik/emner/erhvervsliv/erhvervslivets-struktur/it-i-virksomheder",
  },
  di: {
    navn: "DI",
    url: "https://www.danskindustri.dk/arkiv/analyser/2026/09/danmark-topper-eu-i-virksomhedernes-brug-af-ai--men-potentialet-er-endnu-storre/",
  },
};

import { Figur, Forloeb, Pil } from "./dele";

const niveauer = [
  {
    navn: "1. Chat",
    titel: "Du spørger, den svarer",
    tekst: "Et udkast, et resumé, en omskrevet mail.",
    note: "Her stopper de fleste",
    fokus: false,
  },
  {
    navn: "2. Agenter",
    titel: "Et fast job, gjort igen og igen",
    tekst: "En gemt instruktion med adgang til jeres værktøjer.",
    note: "Dagens hovedfokus",
    fokus: true,
  },
  {
    navn: "3. Arbejdsgange",
    titel: "Arbejdet ændrer sig",
    tekst: "En del af jobbet kører nu af sig selv.",
    note: "Retningen",
    fokus: false,
  },
];

export default function ThreeLevels() {
  return (
    <Figur label="Tre niveauer i at bruge AI: chat, derefter agenter, derefter nye arbejdsgange">
      <Forloeb className="lg:items-stretch">
        {niveauer.map((n, i) => (
          <div key={n.navn} className="contents">
            {i > 0 && <Pil />}
            <div
              className={`flex-1 flex flex-col px-4 py-4 ${n.fokus ? "bg-ink text-white" : "bg-papir text-ink"}`}
            >
              <p className={`text-[13.5px] font-medium ${n.fokus ? "text-white/75" : "text-muted"}`}>{n.navn}</p>
              <p className="font-display text-[19px] font-semibold leading-[1.2] mt-1.5">{n.titel}</p>
              <p className={`text-[14.5px] leading-[1.45] mt-2 ${n.fokus ? "text-white/80" : "text-ink-soft"}`}>
                {n.tekst}
              </p>
              <p
                className={`text-[13.5px] mt-auto pt-4 ${
                  n.fokus ? "font-semibold text-white" : "text-muted"
                }`}
              >
                {n.note}
              </p>
            </div>
          </div>
        ))}
      </Forloeb>
    </Figur>
  );
}

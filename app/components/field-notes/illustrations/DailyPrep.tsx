import { Figur, Forloeb, Kasse, Pil, figurEtiket } from "./dele";

/* Status farves rød, gul og grøn, fordi artiklen beskriver netop den gradering.
   Farven står aldrig alene: status læses også op som tekst. */
const book = [
  { status: "Red", farve: "#c0413c", tekst: "Beacon · renewal Fri" },
  { status: "Yellow", farve: "#d4a857", tekst: "Stratify · silent 21d" },
  { status: "Green", farve: "#4f8a5b", tekst: "Voyager · expand closed" },
];

const prep = ["09:30 Beacon · legal redlines", "11:00 Northbeam · close push", "14:00 internal forecast"];

export default function DailyPrep() {
  return (
    <Figur label="Three data sources feeding a morning briefing">
      <Forloeb>
        <div className="flex flex-col gap-2 lg:w-[13rem] lg:shrink-0">
          <Kasse titel="CRM" note="accounts & opps" />
          <Kasse titel="Calendar & inbox" note="today's meetings · last 24h" />
          <Kasse titel="Usage signal" note="product or activity" />
        </div>
        <Pil />
        <Kasse titel="Scheduled" note="06:00 every day" tone="moerk" className="lg:w-[9.5rem] lg:shrink-0 lg:py-4" />
        <Pil />
        <div className="bg-papir px-4 py-4 lg:flex-1 lg:min-w-0">
          <p className="font-display text-[17px] font-semibold leading-[1.2]">Daily briefing</p>
          <ul className="list-none m-0 p-0 mt-3 border-t border-ink/20">
            {book.map((b) => (
              <li key={b.tekst} className="flex items-baseline gap-2.5 py-1.5 text-[14.5px] leading-[1.35]">
                <span
                  aria-hidden="true"
                  className="shrink-0 w-2.5 h-2.5 rounded-full translate-y-[1px]"
                  style={{ backgroundColor: b.farve }}
                />
                <span>
                  <span className="sr-only">{b.status}: </span>
                  {b.tekst}
                </span>
              </li>
            ))}
          </ul>
          <p className={`${figurEtiket} mt-2 pt-3 border-t border-ink/20`}>Prep for today</p>
          <ul className="list-none m-0 p-0 mt-1">
            {prep.map((p) => (
              <li key={p} className="py-1 text-[14.5px] leading-[1.35]">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Forloeb>
    </Figur>
  );
}

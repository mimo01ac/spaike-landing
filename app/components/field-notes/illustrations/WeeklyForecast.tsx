import { Figur, Forloeb, Kasse, Pil, figurEtiket } from "./dele";

const tal = [
  ["Commit", "$2.4M"],
  ["Most likely", "$3.1M"],
  ["Best case", "$3.8M"],
];

const movers = ["Helix slipping (CTO PTO)", "Stratify silent 21d", "Northbeam pulled up"];

export default function WeeklyForecast() {
  return (
    <Figur label="Forecast aggregation flow">
      <Forloeb>
        <div className="lg:w-[10.5rem] lg:shrink-0">
          <p className={figurEtiket}>Reps · Thu 5pm</p>
          <div className="flex flex-col gap-2 mt-2">
            <Kasse titel="AE 1 · commit $" note="+ best case" />
            <Kasse titel="AE 2 · commit $" note="+ best case" />
            <Kasse titel="AE 3 · commit $" note="+ best case" />
            <p aria-hidden="true" className="text-center text-muted leading-none">
              …
            </p>
            <Kasse titel="CRM data" note="opps · stages" />
          </div>
        </div>
        <div className="relative flex flex-col items-center lg:w-[8.5rem] lg:shrink-0">
          <p className="text-[13.5px] leading-[1.3] text-ink-soft line-through text-center mt-4 lg:mt-0 lg:absolute lg:bottom-full lg:mb-2.5 lg:inset-x-2">
            Transfer tax · 2-3 hrs manual
          </p>
          <Pil />
        </div>
        <Kasse titel="Aggregate" note="in leader's format" tone="moerk" className="lg:w-[8rem] lg:shrink-0 lg:py-4" />
        <Pil />
        <div className="bg-papir px-4 py-4 lg:flex-1 lg:min-w-0">
          <p className="font-display text-[17px] font-semibold leading-[1.2]">Weekly forecast</p>
          <p className={`${figurEtiket} mt-0.5`}>Friday · 08:00</p>
          <dl className="m-0 mt-3 border-t border-ink/20 text-[14.5px] leading-[1.35]">
            {tal.map(([navn, vaerdi]) => (
              <div key={navn} className="flex justify-between gap-3 py-1.5">
                <dt className="font-medium">{navn}</dt>
                <dd className="m-0">{vaerdi}</dd>
              </div>
            ))}
          </dl>
          <p className={`${figurEtiket} mt-2 pt-3 border-t border-ink/20`}>Risks &amp; movers</p>
          <ul className="list-none m-0 p-0 mt-1">
            {movers.map((m) => (
              <li key={m} className="py-1 text-[14px] leading-[1.35]">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </Forloeb>
    </Figur>
  );
}

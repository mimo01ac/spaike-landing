import { Figur, Forloeb, Pil, figurEtiket } from "./dele";

const dimensioner = [
  "Agent opportunity",
  "Internal transformation",
  "AI commitment",
  "White space",
  "Industry fit",
];

const top = [
  ["Northbeam", "47"],
  ["Sentinel Care", "44"],
  ["Vantage Legal", "41"],
  ["Northstar HR", "39"],
];

export default function AccountScoring() {
  const dotRows = Array.from({ length: 14 }, (_, r) => 5 + r * 15);
  const dotCols = Array.from({ length: 16 }, (_, c) => 5 + c * 10);

  return (
    <Figur label="Account scoring funnel">
      <Forloeb>
        <div className="lg:w-[9.5rem] lg:shrink-0">
          <svg aria-hidden="true" viewBox="0 0 160 205" className="block w-[9.5rem] h-auto mx-auto lg:mx-0">
            <g fill="#0f1a2e" opacity="0.45">
              {dotRows.map((y) => dotCols.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />))}
            </g>
          </svg>
          <p className={`${figurEtiket} mt-2 text-center lg:text-left`}>4,000 accounts</p>
        </div>
        <Pil />
        <div className="bg-ink text-white px-4 py-4 lg:w-[13rem] lg:shrink-0">
          <p className="text-[15px] font-semibold leading-[1.3]">Overnight score</p>
          <ul className="list-none m-0 p-0 mt-3 border-t border-white/25">
            {dimensioner.map((d) => (
              <li key={d} className="py-1.5 text-[14.5px] leading-[1.35] text-white/90">
                {d}
              </li>
            ))}
          </ul>
          <p className="text-[13.5px] text-white/75 mt-1 pt-3 border-t border-white/25">weighted · 0-50</p>
        </div>
        <Pil />
        <div className="bg-papir px-4 py-4 lg:flex-1 lg:min-w-0">
          <p className="font-display text-[17px] font-semibold leading-[1.2]">Top focus accounts</p>
          <dl className="m-0 mt-3 border-t border-ink/20 text-[14.5px] leading-[1.35]">
            {top.map(([navn, score]) => (
              <div key={navn} className="flex justify-between gap-3 py-1.5">
                <dt>{navn}</dt>
                <dd className="m-0 font-semibold">{score}</dd>
              </div>
            ))}
          </dl>
          <p className={`${figurEtiket} mt-1 pt-3 border-t border-ink/20`}>20 accounts per rep</p>
        </div>
      </Forloeb>
    </Figur>
  );
}

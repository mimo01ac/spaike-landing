import { Figur, Forloeb, Kasse, Pil } from "./dele";

export default function AgentFlow() {
  return (
    <Figur label="Sådan virker en agent: input føder en gemt instruktion, der laver et udkast, som et menneske læser og sender">
      <Forloeb>
        <div className="flex flex-col gap-2 lg:w-[12rem] lg:shrink-0">
          <Kasse titel="Mail & kalender" note="spurgt om, lovet" />
          <Kasse titel="Filer & noter" note="husets eget materiale" />
          <Kasse titel="Instruktionen" note="hvad et godt resultat er" />
        </div>
        <Pil taet />
        <Kasse titel="Agent" note="et fast job" tone="moerk" className="lg:flex-1 lg:px-3 lg:py-4" />
        <Pil taet />
        <Kasse titel="Udkast" note="ikke sendt endnu" className="lg:flex-1 lg:px-3 lg:py-4" />
        <Pil taet />
        <Kasse titel="Dig" note="læs, beslut, send" tone="amber" className="lg:flex-1 lg:px-3 lg:py-4" />
      </Forloeb>
      <p className="text-[14.5px] leading-[1.45] text-ink-soft mt-5 pt-4 border-t border-ink/20">
        Agenten laver udkastet. Den sender ikke af sig selv.
      </p>
    </Figur>
  );
}

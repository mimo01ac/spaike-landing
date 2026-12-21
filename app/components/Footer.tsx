import { SpaikeWordmark } from "./EditorialUI";

/*
 * Footeren er sitets kort: alle offentlige sider kan nås herfra, grupperet
 * efter hvad de bruges til. De skjulte branchesider (field notes til outreach)
 * linkes bevidst ikke nogen steder.
 */
const link = "underline decoration-transparent underline-offset-4 hover:decoration-white transition-colors";

const kolonner: { titel: string; links: { href: string; tekst: string; event?: string }[] }[] = [
  {
    titel: "Start her",
    links: [
      { href: "/trappen", tekst: "De fire trin", event: "trappen_footer_click" },
      { href: "/tjek", tekst: "Find jeres tidsrøvere", event: "snapshot_footer_click" },
      { href: "/ydelser", tekst: "Ydelser og priser", event: "ydelser_footer_click" },
      { href: "/#om-mig", tekst: "Om mig" },
    ],
  },
  {
    titel: "Gratis tjek",
    links: [
      { href: "/tjek", tekst: "Trin og tidsrøver", event: "snapshot_footer_click" },
      { href: "/ai-tjek", tekst: "AI-synlighed", event: "ai_synlighed_footer_click" },
      { href: "/tilskud", tekst: "Tilskudstjek", event: "tilskud_footer_click" },
      { href: "/ai-innovationsdag/ideer", tekst: "Idékatalog", event: "ideer_footer_click" },
    ],
  },
  {
    titel: "Kom selv i gang",
    links: [
      { href: "/field-notes/vibe-coding-guide", tekst: "Guide til vibe coding", event: "guide_footer_click" },
      { href: "/ai-innovationsdag", tekst: "AI-innovationsdag", event: "innovationsdag_footer_click" },
      { href: "/field-notes/hands-on-copilot-training", tekst: "Copilot-forløb", event: "copilot_footer_click" },
      { href: "/field-notes/anthropic-sales-playbook", tekst: "Anthropics salgsmetode", event: "playbook_footer_click" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="px-6 md:px-14 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-x-10 gap-y-10">
          <div>
            <SpaikeWordmark size="lg" inverted />
            <p className="font-sans text-[16px] text-white/75 leading-[1.55] mt-5 max-w-[20rem]">
              Jeg får de opgaver, der tager mest af jeres tid, til at køre af sig selv. Fast pris, i jeres egne
              systemer.
            </p>
          </div>
          {kolonner.map((k) => (
            <nav key={k.titel} aria-label={k.titel}>
              <p className="font-sans text-[14px] text-white/60 mb-3">{k.titel}</p>
              <ul className="list-none m-0 p-0 font-sans text-[16px] space-y-2">
                {k.links.map((l) => (
                  <li key={k.titel + l.href}>
                    {/* Rod-relative: Footer genbruges på undersider. */}
                    <a href={l.href} data-track-event={l.event} className={link}>
                      {l.tekst}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="font-sans text-[14px] text-white/60 mb-3">Kontakt</p>
            <ul className="list-none m-0 p-0 font-sans text-[16px] space-y-2">
              <li>
                <a href="mailto:michael@spaike.dk" data-track-event="email_click" className={link}>
                  michael@spaike.dk
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/michaelmortensen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="linkedin_click"
                  className={link}
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="/#kontakt" className={link}>
                  Skriv til mig
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-5 border-t border-white/15 flex flex-col gap-3 md:flex-row md:items-center md:justify-between font-sans text-[14px] text-white/60">
          <span>© {new Date().getFullYear()} SpAIke ApS</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privatlivspolitik" className={link}>Privatlivspolitik</a>
            <a href="/databehandleraftale" className={link}>Databehandleraftale</a>
            <a href="/slutbrugervilkaar" className={link}>Vilkår</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

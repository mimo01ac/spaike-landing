/*
 * Fælles stilregler til alle sider (designretning dec. 2026, se
 * docs/design-retning-2026-12.md). Brug disse i stedet for at skrive klasserne
 * forfra, så siderne ser ens ud.
 */
export const stil = {
  /** Sidens vandrette luft. Alt indhold flugter med denne kant. */
  kant: "px-6 md:px-14",
  /** Smal læsekolonne til artikler og formularer. */
  laes: "max-w-[44rem]",

  h1: "font-display font-semibold tracking-[-0.025em] text-ink text-[2.5rem] leading-[1.02] md:text-[4rem] md:leading-[1]",
  h2: "font-display font-semibold tracking-[-0.02em] text-ink text-[2rem] md:text-[2.75rem] leading-[1.05]",
  h3: "font-display font-semibold tracking-[-0.01em] text-ink text-[1.35rem] md:text-[1.5rem] leading-[1.2]",
  /** Stor sætning under en overskrift (display, medium). */
  udsagn: "font-display font-medium tracking-[-0.015em] text-ink text-[1.5rem] md:text-[2rem] leading-[1.2]",
  /** Indledning lige under h1. */
  lead: "font-sans text-[18px] md:text-[19px] leading-[1.55] text-ink-soft",
  broed: "font-sans text-[16.5px] leading-[1.65] text-ink-soft",
  lille: "font-sans text-[14.5px] leading-[1.5] text-muted",
  /** Lille forklarende linje over en overskrift. Sætningsform, aldrig versaler. */
  etiket: "font-sans text-[15px] font-medium text-muted",

  /** Tekstlink på lys grund. Ingen pil. */
  link: "text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink",
  /** Tekstlink på navy grund. */
  linkMoerk: "text-white underline decoration-amber decoration-2 underline-offset-4 hover:decoration-white",

  /** Den ene primære knap pr. visning. */
  knap: "inline-block bg-ink text-white px-6 py-4 font-sans text-[17px] font-semibold hover:bg-ink-soft active:scale-[0.97] transition-[background-color,transform] duration-150 disabled:opacity-50",
  /** Mindre udgave til formularer og trin i et flow. */
  knapLille: "inline-block bg-ink text-white px-5 py-3 font-sans text-[16px] font-semibold hover:bg-ink-soft active:scale-[0.97] transition-[background-color,transform] duration-150 disabled:opacity-50",
  /** Sekundær handling: ramme, ikke fyld. Brug sparsomt; ofte er et tekstlink nok. */
  knapSekundaer: "inline-block border border-ink text-ink px-5 py-3 font-sans text-[16px] font-semibold hover:bg-ink hover:text-white transition-colors",
  /** Primær knap på navy grund. */
  knapMoerk: "inline-block bg-amber text-ink px-6 py-4 font-sans text-[17px] font-semibold hover:bg-white transition-colors",

  /** Tekstfelt. */
  felt: "w-full bg-white border border-ink/25 px-3.5 py-3 text-ink text-[16px] font-sans placeholder:text-muted focus:border-ink focus:outline focus:outline-2 focus:outline-amber",
  /** Valgmulighed i et flow (radio/checkbox som række). Tilføj valgt-tilstand selv. */
  valg: "w-full text-left bg-white border border-ink/20 px-4 py-3.5 font-sans text-[16.5px] text-ink hover:border-ink transition-colors",
  valgValgt: "w-full text-left bg-ink border border-ink px-4 py-3.5 font-sans text-[16.5px] text-white",

  /** Liste som rækker med streg imellem (i stedet for kort i gitter). */
  raekker: "list-none m-0 p-0 border-t-2 border-ink",
  raekke: "py-5 border-b border-ink/15",

  /** Fuld bredde-bånd. */
  baandHvid: "bg-papir",
  baandNavy: "bg-ink text-white",
};

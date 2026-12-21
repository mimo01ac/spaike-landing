"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Trappe from "@/app/components/forside/Trappe";
import { stil } from "@/app/components/stil";
import {
  BRANCHER,
  BRUG_SVAR,
  KONTROL_SVAR,
  MAKS_PROCESSER,
  MODENHED_NIVEAUER,
  PROCESSER,
  PROCES_RAEKKEFOELGE,
  ROLLER,
  STOERRELSER,
  TIMER,
  beregn,
  formatInterval,
  formatTal,
  procesLabel,
  regnestykke,
  standardTimeloen,
  STANDARD_TIMELOEN,
  type ProcesId,
  type Svar,
} from "@/lib/snapshot/beregn";
import * as tragt from "./tragt";

const BOOKING_URL = "https://calendly.com/michael-spaike/new-meeting";

type Kladde = Partial<Omit<Svar, "timer" | "processer">> & {
  processer: ProcesId[];
  timer: Partial<Record<ProcesId, string>>;
};

const TOM: Kladde = { processer: [], timer: {} };

function skridtListe(k: Kladde): string[] {
  const kontrol = k.brug === "intet" ? [] : ["kontrol"];
  return ["intro", "branche", "stoerrelse", "rolle", "processer", ...k.processer.map((p) => `timer:${p}`), "brug", ...kontrol, "resultat"];
}

/**
 * Den største af de valgte opgaver ud fra svarene indtil nu (samme regel som
 * i beregn: flest timer om ugen, ved lighed den først valgte). AI-spørgsmålet
 * gælder denne opgave, så trin og anbefaling handler om samme opgave.
 */
function stoersteOpgave(k: Kladde): ProcesId | undefined {
  let bedst: ProcesId | undefined;
  let max = -1;
  for (const p of k.processer) {
    const mid = TIMER.find((t) => t.id === k.timer[p])?.mid ?? 0;
    if (mid > max) {
      max = mid;
      bedst = p;
    }
  }
  return bedst;
}

/** Fast plads til Umami (se tragt.ts). */
function plads(skridt: string, k: Kladde): number {
  if (skridt.startsWith("timer:")) return 5 + k.processer.indexOf(skridt.slice(6) as ProcesId);
  return { branche: 1, stoerrelse: 2, rolle: 3, processer: 4, brug: 8, kontrol: 9 }[skridt] ?? 0;
}

/** Synligt tastaturfokus på valg, knapper og links i flowet. */
const fokus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function Valg({
  valgt,
  onClick,
  children,
  multi = false,
  disabled = false,
}: {
  valgt: boolean;
  onClick: () => void;
  children: React.ReactNode;
  multi?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={valgt}
      disabled={disabled}
      onClick={onClick}
      className={`${valgt ? stil.valgValgt : stil.valg} flex items-center gap-3 ${fokus} ${
        disabled ? "opacity-40 pointer-events-none" : "cursor-pointer"
      }`}
    >
      {multi && (
        <span
          aria-hidden="true"
          className={`flex-none w-[18px] h-[18px] border flex items-center justify-center ${
            valgt ? "bg-amber border-amber text-ink" : "border-ink/40"
          }`}
        >
          {valgt && (
            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 6.5 4.5 9 10 3.5" />
            </svg>
          )}
        </span>
      )}
      <span>{children}</span>
    </button>
  );
}

/** Trinenes højde i den lille trappe på resultatet (trin 0-4). */
const SKALA_HOEJDE = ["h-[6%]", "h-1/4", "h-1/2", "h-3/4", "h-full"];

function Skala({ niveau }: { niveau: number }) {
  return (
    <ol className="grid grid-cols-5 list-none p-0 m-0" aria-label="Trappen fra trin 0 til 4">
      {MODENHED_NIVEAUER.map((m) => {
        const aktiv = m.n === niveau;
        return (
          <li key={m.n} aria-current={aktiv ? "true" : undefined} className="flex flex-col min-w-0">
            <span className="flex items-end h-16" aria-hidden="true">
              <span className={`w-full ${SKALA_HOEJDE[m.n]} ${aktiv ? "bg-amber" : m.n < niveau ? "bg-ink" : "bg-ink/15"}`} />
            </span>
            <span className={`font-sans text-[13px] mt-2 ${aktiv ? "text-ink font-semibold" : "text-muted"}`}>
              {m.n}
            </span>
            {/* På smalle skærme er der kun plads til navnet på det trin, man står på. */}
            <span
              className={`font-sans text-[13.5px] leading-tight pr-1 ${
                aktiv ? "text-ink font-semibold whitespace-nowrap" : "text-muted hidden sm:block"
              }`}
            >
              {m.navn}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function SnapshotFlow() {
  const [k, setK] = useState<Kladde>(TOM);
  const [skridt, setSkridt] = useState("intro");
  const [loenTekst, setLoenTekst] = useState(String(STANDARD_TIMELOEN));
  const [kontakt, setKontakt] = useState({ navn: "", email: "", firma: "", cvr: "", felde: "" });
  const [sender, setSender] = useState(false);
  const [fejl, setFejl] = useState("");
  const [laastOp, setLaastOp] = useState(false);
  const overskrift = useRef<HTMLHeadingElement>(null);
  const utm = useRef<Record<string, string>>({});

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      const v = qs.get(key);
      if (v) utm.current[key] = v;
    }
    if (document.referrer) utm.current.referrer = document.referrer;
  }, []);

  useEffect(() => {
    if (skridt === "intro") return;
    overskrift.current?.focus({ preventScroll: true });
    const top = document.getElementById("snapshot")?.getBoundingClientRect().top ?? 0;
    if (top < 0) document.getElementById("snapshot")?.scrollIntoView({ block: "start" });
  }, [skridt]);

  const liste = skridtListe(k);
  const idx = liste.indexOf(skridt);
  // "af 9" indtil opgaverne er valgt (højst 9); derefter det faktiske antal, så tallet
  // ikke skifter, mens man krydser opgaver af.
  const antalSpm = idx > liste.indexOf("processer") ? liste.length - 2 : 9;
  const fremdrift = Math.round((idx / (liste.length - 1)) * 100);

  function gaaTil(ny: Kladde, fra: string) {
    const l = skridtListe(ny);
    const n = l[l.indexOf(fra) + 1];
    if (fra !== "intro") tragt.besvaret(plads(fra, ny));
    setSkridt(n);
  }
  function videre() {
    if (skridt === "intro") tragt.start();
    gaaTil(k, skridt);
  }
  function tilbage() {
    setSkridt(liste[Math.max(1, idx - 1)]);
  }
  /** Ét-valgs-spørgsmål: gem og gå videre med det samme. */
  function vaelgOgVidere(patch: Partial<Kladde>) {
    const ny = { ...k, ...patch };
    setK(ny);
    gaaTil(ny, skridt);
  }

  const svar = useMemo<Svar | null>(() => {
    if (!k.branche || !k.stoerrelse || !k.rolle || !k.brug || k.processer.length === 0) return null;
    if (k.brug !== "intet" && !k.kontrol) return null;
    return k as Svar;
  }, [k]);

  const loenTal = Number(loenTekst.replace(/[^\d]/g, ""));
  const loenGyldig = loenTal >= 50 && loenTal <= 3000;
  const res = useMemo(() => (svar ? beregn(svar, loenGyldig ? loenTal : undefined) : null), [svar, loenGyldig, loenTal]);

  useEffect(() => {
    if (skridt === "resultat" && res) tragt.resultat({ niveau: res.niveau, top: res.top.id, kontrol: res.kvalitet?.kontrol ?? "ingen" });
  }, [skridt, res]);

  async function sendLead(e: React.FormEvent) {
    e.preventDefault();
    if (!svar || !res) return;
    setFejl("");
    if (!kontakt.navn.trim() || !kontakt.firma.trim()) return setFejl("Udfyld navn og firma.");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(kontakt.email.trim())) return setFejl("Skriv en gyldig e-mail.");
    if (kontakt.cvr.trim() && !/^\d{8}$/.test(kontakt.cvr.replace(/\s/g, ""))) {
      return setFejl("CVR-nummeret skal være 8 cifre.");
    }
    setSender(true);
    try {
      const r = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "snapshot",
          svar,
          timeloenKr: res.antagelser.timeloenKr,
          ...kontakt,
          utm: utm.current,
        }),
      });
      const data = (await r.json().catch(() => ({}))) as { error?: string };
      if (!r.ok) throw new Error(data.error || "Noget gik galt. Prøv igen om lidt.");
      tragt.mailSendt();
      setLaastOp(true);
    } catch (err) {
      setFejl((err as Error).message);
    } finally {
      setSender(false);
    }
  }

  const etiket = (n: number) => (
    <p className={`${stil.etiket} mb-3`}>
      Spørgsmål {n} af {antalSpm}
    </p>
  );
  const h1 =
    "font-display font-semibold tracking-[-0.02em] text-ink text-[1.75rem] md:text-[2.25rem] leading-[1.12] outline-none";
  const h2 = "font-display font-semibold tracking-[-0.01em] text-ink text-[1.35rem] md:text-[1.5rem] leading-[1.2]";
  const hjaelp = "font-sans text-[15px] leading-[1.5] text-muted mt-2.5";
  const knap = `${stil.knapLille} ${fokus} disabled:cursor-not-allowed`;
  const tabelRaekke = "grid grid-cols-[2fr_3fr] gap-x-3 sm:table-row";
  const tekstknap = `font-sans text-[16px] cursor-pointer ${stil.link} ${fokus}`;
  const navRaekke = (ok: boolean, visVidere = true) => (
    <div className="flex justify-between items-center mt-8">
      <button type="button" onClick={tilbage} className={tekstknap}>
        Tilbage
      </button>
      {visVidere ? (
        <button type="button" onClick={videre} disabled={!ok} className={knap}>
          Videre
        </button>
      ) : (
        <span />
      )}
    </div>
  );

  let indhold: React.ReactNode = null;

  if (skridt === "intro") {
    indhold = (
      <>
        <p className={`${stil.etiket} mb-3`}>SpAIke Snapshot, gratis</p>
        <h1 className="font-display font-semibold tracking-[-0.025em] text-ink text-[2.25rem] md:text-[3.25rem] leading-[1.04]">
          Hvilket trin er I nået til med AI, og hvad koster jeres største tidsrøver?
        </h1>
        <p className={`${stil.lead} mt-6`}>
          Højst 9 korte spørgsmål, ca. 2 minutter. Du ser med det samme jeres største tidsrøver i timer om måneden
          og kroner om året, hvilket trin I står på med AI, hvad der mangler til det næste, og hvilket modul der passer. Du behøver ikke
          oplyse din mail for at se resultatet.
        </p>
        <div className="mt-8">
          <button type="button" onClick={videre} className={knap}>
            Start
          </button>
        </div>
        <div className="mt-14 md:mt-16">
          <p className={`${stil.broed} mb-4`}>
            De fire trin, testen placerer jer på:
          </p>
          <Trappe lille />
          <p className="font-sans text-[16px] mt-5">
            <a
              href="/trappen"
              data-track-event="trappen_tjek_click"
              className={stil.link}
            >
              Læs om de fire trin
            </a>
          </p>
        </div>
      </>
    );
  } else if (skridt === "branche") {
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>Hvilken branche er I i?</h1>
        <div className="flex flex-col gap-2 mt-6">
          {BRANCHER.map((b) => (
            <Valg
              key={b}
              valgt={k.branche === b}
              onClick={() => (b === "Andet" ? setK({ ...k, branche: b }) : vaelgOgVidere({ branche: b, brancheAndet: undefined }))}
            >
              {b}
            </Valg>
          ))}
        </div>
        {k.branche === "Andet" && (
          <input
            aria-label="Hvilken branche?"
            autoFocus
            placeholder="Skriv jeres branche, fx restaurant eller landbrug"
            value={k.brancheAndet ?? ""}
            onChange={(e) => setK({ ...k, brancheAndet: e.target.value })}
            className={`mt-3 ${stil.felt}`}
          />
        )}
        {navRaekke(!!k.branche && (k.branche !== "Andet" || !!k.brancheAndet?.trim()), !!k.branche)}
      </>
    );
  } else if (skridt === "stoerrelse") {
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>Hvor mange er I i virksomheden?</h1>
        <div className="flex flex-col gap-2 mt-6">
          {STOERRELSER.map((s) => (
            <Valg key={s.id} valgt={k.stoerrelse === s.id} onClick={() => vaelgOgVidere({ stoerrelse: s.id })}>
              {s.tekst}
            </Valg>
          ))}
        </div>
        {navRaekke(!!k.stoerrelse, !!k.stoerrelse)}
      </>
    );
  } else if (skridt === "rolle") {
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>Hvad er din rolle?</h1>
        <div className="flex flex-col gap-2 mt-6">
          {ROLLER.map((r) => (
            <Valg key={r} valgt={k.rolle === r} onClick={() => vaelgOgVidere({ rolle: r })}>
              {r}
            </Valg>
          ))}
        </div>
        {navRaekke(!!k.rolle, !!k.rolle)}
      </>
    );
  } else if (skridt === "processer") {
    const fuld = k.processer.length >= MAKS_PROCESSER;
    const toggle = (p: ProcesId) => {
      if (k.processer.includes(p)) {
        const timer = { ...k.timer };
        delete timer[p];
        setK({ ...k, processer: k.processer.filter((x) => x !== p), timer, ...(p === "andet" ? { procesAndet: undefined } : {}) });
      } else if (!fuld) {
        setK({ ...k, processer: [...k.processer, p] });
      }
    };
    const andetValgt = k.processer.includes("andet");
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>Hvilke opgaver fylder mest manuelt hos jer?</h1>
        <p className={hjaelp}>Vælg op til tre.</p>
        <div className="flex flex-col gap-2 mt-5">
          {PROCES_RAEKKEFOELGE.map((p) => (
            <Valg
              key={p}
              multi
              valgt={k.processer.includes(p)}
              disabled={fuld && !k.processer.includes(p)}
              onClick={() => toggle(p)}
            >
              {p === "andet" ? "Andet (en anden manuel opgave)" : PROCESSER[p].label}
            </Valg>
          ))}
        </div>
        {andetValgt && (
          <input
            aria-label="Hvilken opgave?"
            placeholder="Skriv opgaven, fx tilbudsberegning eller vagtplan"
            value={k.procesAndet ?? ""}
            onChange={(e) => setK({ ...k, procesAndet: e.target.value })}
            className={`mt-3 ${stil.felt}`}
          />
        )}
        {navRaekke(k.processer.length > 0 && (!andetValgt || !!k.procesAndet?.trim()))}
      </>
    );
  } else if (skridt.startsWith("timer:")) {
    const p = skridt.slice(6) as ProcesId;
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>
          Hvor mange timer om ugen bruger I tilsammen på opgaven{" "}
          »{procesLabel(p, k.procesAndet)}«?
        </h1>
        <p className={hjaelp}>Alle, der laver opgaven, tilsammen. Et skøn er fint.</p>
        <div className="flex flex-col gap-2 mt-5">
          {TIMER.map((t) => (
            <Valg key={t.id} valgt={k.timer[p] === t.id} onClick={() => vaelgOgVidere({ timer: { ...k.timer, [p]: t.id } })}>
              {t.tekst}
            </Valg>
          ))}
        </div>
        {navRaekke(!!k.timer[p], !!k.timer[p])}
      </>
    );
  } else if (skridt === "brug") {
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>
          {stoersteOpgave(k) ? (
            <>
              Hvor langt er I med AI i opgaven »{procesLabel(stoersteOpgave(k)!, k.procesAndet)}«?
            </>
          ) : (
            "Hvor langt er I med AI i arbejdet i dag?"
          )}
        </h1>
        <p className={hjaelp}>
          {k.processer.length > 1
            ? "Det er den af jeres opgaver, der tager flest timer. Tænk kun på den."
            : "Tænk kun på den opgave."}
        </p>
        <div className="flex flex-col gap-2 mt-5">
          {BRUG_SVAR.map((m) => (
            <Valg
              key={m.id}
              valgt={k.brug === m.id}
              onClick={() => vaelgOgVidere({ brug: m.id, ...(m.id === "intet" ? { kontrol: undefined } : {}) })}
            >
              {m.tekst}
            </Valg>
          ))}
        </div>
        {navRaekke(!!k.brug, !!k.brug)}
      </>
    );
  } else if (skridt === "kontrol") {
    indhold = (
      <>
        {etiket(idx)}
        <h1 ref={overskrift} tabIndex={-1} className={h1}>Hvordan tjekker I det, AI&apos;en laver?</h1>
        <div className="flex flex-col gap-2 mt-6">
          {KONTROL_SVAR.map((m) => (
            <Valg key={m.id} valgt={k.kontrol === m.id} onClick={() => vaelgOgVidere({ kontrol: m.id })}>
              {m.tekst}
            </Valg>
          ))}
        </div>
        {navRaekke(!!k.kontrol, !!k.kontrol)}
      </>
    );
  } else if (skridt === "resultat" && res && svar) {
    const a = res.antagelser;
    indhold = (
      <>
        <p className={`${stil.etiket} mb-3`}>Jeres Snapshot</p>
        <div className="bg-ink text-white px-6 py-8 md:px-9 md:py-10" data-testid="snapshot-resultat">
          <p className="font-sans text-[15px] font-medium text-white/65">Største tidsrøver af de opgaver, I valgte</p>
          <h1
            ref={overskrift}
            tabIndex={-1}
            className="font-display font-semibold tracking-[-0.015em] text-[1.5rem] md:text-[1.75rem] leading-[1.2] text-white mt-2 outline-none"
          >
            {res.top.label}
          </h1>
          <p className="font-display font-semibold tracking-[-0.02em] text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] leading-[1.1] mt-6">
            {formatInterval(res.top.timerMd, "timer")}{" "}
            <span className="block sm:inline mt-1 sm:mt-0 font-sans font-normal tracking-normal text-white/75 text-[17px] md:text-[19px]">om måneden</span>
          </p>
          <p className="font-display font-semibold tracking-[-0.02em] text-[1.6rem] sm:text-[2rem] md:text-[2.75rem] leading-[1.1] mt-4 sm:mt-2">
            {formatInterval(res.top.krAar, "kr.")}{" "}
            <span className="block sm:inline mt-1 sm:mt-0 font-sans font-normal tracking-normal text-white/75 text-[17px] md:text-[19px]">om året i løn</span>
          </p>
          <p className="font-sans text-[15px] text-white/70 mt-6">
            Det er et overslag over lønomkostningen til opgaven ud fra jeres egne svar. Det er ikke en måling og
            ikke det, I kan spare. Hvilke dele der kan automatiseres, og hvad det koster, skal afklares først.
          </p>
        </div>

        <div className="mt-10">
          <h2 className={h2}>Forudsætninger</h2>
          <ul className="list-none p-0 m-0 mt-4 border-t-2 border-ink font-sans text-[16px] leading-[1.55] text-ink-soft">
            <li className="flex flex-wrap items-center gap-x-2.5 gap-y-2 py-4 border-b border-ink/15">
              <label htmlFor="timeloen" className="text-ink font-semibold">Timeløn:</label>
              <input
                id="timeloen"
                inputMode="numeric"
                value={loenTekst}
                onChange={(e) => setLoenTekst(e.target.value)}
                className="w-24 bg-white border border-ink/25 px-3 py-2 text-ink text-[16px] font-sans focus:border-ink focus:outline focus:outline-2 focus:outline-amber"
              />
              <span>kr. i timen</span>
              <span className="text-muted text-[14.5px]">
                {loenGyldig ? (a.timeloenErStandard ? "(et skøn, ret tallet til jeres egen timeløn)" : "(rettet af dig)") : `(skriv et tal mellem 50 og 3.000; jeg regner med ${formatTal(standardTimeloen(svar.timeloen))} kr.)`}
              </span>
            </li>
            <li className="py-4 border-b border-ink/15">
              <span className="text-ink font-semibold">Antal personer i virksomheden:</span> {STOERRELSER.find((s) => s.id === a.stoerrelse)?.tekst} (jeres svar). Timerne er jeres samlede skøn for alle, der laver opgaven.
            </li>
            <li className="py-4 border-b border-ink/15">
              <span className="text-ink font-semibold">Lønomkostning:</span> timelønnen ganges med 1,25 til pension, ferie og andre lønudgifter, og jeg regner med 52 uger om året.
            </li>
          </ul>
        </div>

        <div className="mt-12 bg-papir px-6 py-8 md:px-9 md:py-10" data-testid="snapshot-modenhed">
          <h2 className={`${stil.etiket} m-0`}>Hvor langt I er med AI i den opgave</h2>
          <p className="font-display font-semibold tracking-[-0.02em] text-ink text-[1.75rem] md:text-[2.25rem] leading-[1.1] mt-2">
            Trin {res.niveau}: {res.niveauNavn}
          </p>
          <p className={`${stil.broed} mt-3`}>{res.niveauTekst}</p>
          <p className={`${stil.broed} mt-3`}>
            <span className="text-ink font-semibold">Det mangler I til næste trin:</span> {res.naesteSkridt}
          </p>
          <div className="mt-7">
            <Skala niveau={res.niveau} />
          </div>
          <p className="font-sans text-[16px] mt-5">
            <a href="/trappen" data-track-event="trappen_resultat_click" className={`${stil.link} ${fokus}`}>
              Læs om de fire trin
            </a>
          </p>
          {res.kvalitet && (
            <div
              className="mt-7 pt-6 border-t border-ink/15 font-sans text-[16px] leading-[1.6] text-ink-soft"
              data-testid="snapshot-kvalitet"
            >
              <p className="font-semibold text-ink mb-1.5">Kvaliteten, ved siden af alle trin</p>
              <p>{res.kvalitet.status}</p>
              {res.kvalitet.mangler && <p className="mt-2 text-ink font-medium">{res.kvalitet.mangler}</p>}
            </div>
          )}
        </div>

        <div className="mt-12">
          <h2 className={`${stil.etiket} m-0`}>Det modul, der passer</h2>
          <p className="font-display font-semibold tracking-[-0.02em] text-ink text-[1.75rem] md:text-[2.25rem] leading-[1.1] mt-2">
            {res.modul.navn}
          </p>
          <p className={`${stil.broed} mt-3`}>{res.modul.goer}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-7">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => tragt.bookKlik("resultat")}
              className={`${stil.knap} ${fokus}`}
            >
              Book 30 minutter om jeres største tidsrøver
            </a>
            <a
              href={res.modul.href}
              data-track-event="snapshot_modul_click"
              data-track-modul={res.modul.id}
              className={`font-sans text-[17px] ${stil.link} ${fokus}`}
            >
              Se modulet under ydelser
            </a>
          </div>
        </div>

        {!laastOp ? (
          <form onSubmit={sendLead} className="mt-14 pt-10 border-t-2 border-ink" noValidate>
            <h2 className={h2}>Vil du have detaljerne?</h2>
            <p className={`${stil.broed} mt-3`}>
              Du får alle opgaverne regnet igennem, regnestykket i klartekst og tre konkrete måder at fjerne
              jeres største tidsrøver. Dine svar går til mig, så jeg kan vende tilbage, hvis jeg ser noget
              konkret hos jer.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4 mt-6">
              {(
                [
                  ["navn", "Navn", "text", "name"],
                  ["email", "Arbejdsmail", "email", "email"],
                  ["firma", "Firma", "text", "organization"],
                  ["cvr", "CVR-nummer (valgfrit)", "text", "off"],
                ] as const
              ).map(([felt, label, type, ac]) => (
                <label key={felt} className="flex flex-col gap-1.5">
                  <span className="font-sans text-[15px] font-medium text-ink">{label}</span>
                  <input
                    type={type}
                    autoComplete={ac}
                    inputMode={felt === "cvr" ? "numeric" : undefined}
                    value={kontakt[felt]}
                    onChange={(e) => setKontakt({ ...kontakt, [felt]: e.target.value })}
                    className={stil.felt}
                  />
                </label>
              ))}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={kontakt.felde}
                onChange={(e) => setKontakt({ ...kontakt, felde: e.target.value })}
                className="hidden"
              />
            </div>
            {fejl && <p className="font-sans text-[15px] font-medium text-[#a3341f] mt-4" role="alert">{fejl}</p>}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-6">
              <button type="submit" disabled={sender} className={`${stil.knapSekundaer} ${fokus} cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}>
                {sender ? "Sender..." : "Vis detaljerne"}
              </button>
              <p className={stil.lille}>
                Intet nyhedsbrev. Læs <a href="/privatlivspolitik" className={stil.link}>privatlivspolitikken</a>.
              </p>
            </div>
          </form>
        ) : (
          <section className="mt-14 pt-10 border-t-2 border-ink" data-testid="snapshot-detaljer">
            <h2 className={h2}>Detaljerne</h2>
            <p className={`${stil.broed} mt-3`}>
              Tak. Jeg har fået dine svar og skriver til dig, hvis jeg ser noget konkret for jer.
            </p>
            <div className="overflow-x-auto mt-6">
              {/* Under sm ligger opgaven på sin egen linje over de to tal, så tabellen ikke skal rulles sidelæns. */}
              <table className="block sm:table w-full border-collapse font-sans text-[14.5px] sm:text-[16px] leading-[1.5]">
                <thead className="block sm:table-header-group">
                  <tr className={`${tabelRaekke} pb-2 sm:pb-0 text-left text-[14.5px] text-muted border-b-2 border-ink`}>
                    <th className="p-0 col-span-2 sm:py-2.5 sm:pr-3 font-medium">Opgave</th>
                    <th className="p-0 sm:py-2.5 sm:px-3 font-medium whitespace-nowrap">Om måneden</th>
                    <th className="p-0 sm:py-2.5 sm:pl-3 font-medium whitespace-nowrap">Om året</th>
                  </tr>
                </thead>
                <tbody className="block sm:table-row-group">
                  {res.processer.map((p) => (
                    <tr key={p.id} className={`${tabelRaekke} py-3 sm:py-0 text-ink-soft border-b border-ink/15`}>
                      <td className="p-0 col-span-2 sm:py-3 sm:pr-3 text-ink sm:text-ink-soft">{p.label}</td>
                      <td className="p-0 sm:py-3 sm:px-3 whitespace-nowrap">{formatInterval(p.timerMd, "timer")}</td>
                      <td className="p-0 sm:py-3 sm:pl-3 whitespace-nowrap">{formatInterval(p.krAar, "kr.")}</td>
                    </tr>
                  ))}
                  {res.processer.length > 1 && (
                    <tr className={`${tabelRaekke} py-3 sm:py-0 text-ink font-semibold`}>
                      <td className="p-0 col-span-2 sm:py-3 sm:pr-3">I alt</td>
                      <td className="p-0 sm:py-3 sm:px-3 whitespace-nowrap">{formatInterval(res.samlet.timerMd, "timer")}</td>
                      <td className="p-0 sm:py-3 sm:pl-3 whitespace-nowrap">{formatInterval(res.samlet.krAar, "kr.")}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <h3 className="font-display font-semibold text-ink text-[1.2rem] leading-[1.3] mt-10">Regnestykket</h3>
            <ul className="list-none p-0 m-0 mt-3 space-y-2 font-sans text-[15.5px] leading-[1.55] text-ink-soft">
              {res.processer.map((p) => (
                <li key={p.id}>
                  <span className="text-ink font-semibold">{p.label}:</span> {regnestykke(p, a.timeloenKr)}
                </li>
              ))}
            </ul>
            <h3 className="font-display font-semibold text-ink text-[1.2rem] leading-[1.3] mt-10">
              Tre måder at fjerne jeres største tidsrøver
            </h3>
            {res.forslag ? (
              <ol className={`${stil.raekker} mt-4`}>
                {res.forslag.map((f) => (
                  <li key={f} className={`${stil.raekke} ${stil.broed}`}>{f}</li>
                ))}
              </ol>
            ) : (
              <p className={`${stil.broed} mt-3`}>
                Du har selv beskrevet opgaven, så jeg giver ikke standardsvar her. De fleste gentagne opgaver kan
                enten køre helt af sig selv eller få et system, der laver det meste af arbejdet, mens en
                medarbejder godkender. Det tager vi på et kort møde.
              </p>
            )}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => tragt.bookKlik("detaljer")}
              className={`${stil.knap} ${fokus} mt-8`}
            >
              Book 30 minutter og se, hvordan opgaven kan køre af sig selv
            </a>
          </section>
        )}

        <div className="mt-10">
          <button type="button" onClick={tilbage} className={tekstknap}>
            Ret dine svar
          </button>
        </div>
      </>
    );
  }

  return (
    <div id="snapshot" className={`${stil.laes} mx-auto w-full`}>
      <div className="h-1.5 bg-ink/10 overflow-hidden" aria-hidden="true">
        <i className="block h-full bg-ink transition-[width] duration-300" style={{ width: `${fremdrift}%` }} />
      </div>
      <div className="pt-9 pb-4">{indhold}</div>
    </div>
  );
}

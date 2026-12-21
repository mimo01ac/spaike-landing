"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { trackEvent } from "../../components/track";
import { stil } from "../../components/stil";
import { formularBegyndt, naaetTrin, sekunder } from "./tragt";
import dynamic from "next/dynamic";

// ElevenLabs-SDK'et (~120 kB) hentes først, når nogen vælger stemmen.
const VoiceSamtale = dynamic(() => import("./VoiceSamtale"), {
  ssr: false,
  loading: () => <div className="bg-papir h-[320px] flex items-center justify-center font-sans text-[15px] text-muted">Gør stemmen klar …</div>,
});
import type { ChatMsg, Kvalificering, StartSvar, Vurdering } from "@/lib/tilskud/types";

const CALENDLY = "https://calendly.com/michael-spaike/new-meeting";
const INTRO = "Hej. Jeg vil gerne tjekke, om vi kan søge tilskud til et projekt om AI og automatisering.";
const FORTSAET = "Ja, lad os fortsætte til forberedelsen.";
/** Lægges i historikken når fase 1 er afgivet, så modellen ved det (den ser ikke sine egne tool-kald igen). */
const KVAL_MARKOER = (status: string) => `\n\n[Kvalificering afgivet: ${status}]`;
const VURD_MARKOER = "\n\n[Vurdering afgivet]";
const EFTER_VURDERING =
  "Vurderingen og projektbeskrivelsen står nedenfor og er sendt til din mail. Har du spørgsmål til, hvordan du kommer videre, eller hvad du skal forberede, så skriv dem her.";

const md: Components = {
  p: ({ node: _n, ...props }) => <p className="mb-2.5 last:mb-0" {...props} />,
  strong: ({ node: _n, ...props }) => <strong className="font-semibold" {...props} />,
  ul: ({ node: _n, ...props }) => <ul className="list-disc pl-5 space-y-1 mb-2.5 last:mb-0" {...props} />,
  ol: ({ node: _n, ...props }) => <ol className="list-decimal pl-5 space-y-1 mb-2.5 last:mb-0" {...props} />,
};

const inputCls = `${stil.felt} disabled:opacity-60`;
const btnPrimary = `${stil.knapLille} disabled:hover:bg-ink`;
/** Sekundær handling ved siden af den primære knap (send i chatten, det andet valg efter kvalificeringen). */
const btnSekundaer = `${stil.knapSekundaer} disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-ink`;
/** Lille etiket over et afsnit i kortene. Sætningsform. */
const etiket = "font-sans text-[14.5px] font-medium text-muted";
/** Mindre handling som tekstlink (skift, spring over). */
const lilleLink =
  "font-sans text-[15px] text-ink-soft underline decoration-ink/40 underline-offset-4 hover:text-ink hover:decoration-ink disabled:opacity-50";
const fejlCls = "font-sans text-[15px] leading-[1.5] text-red-700";
/** Fyldt statusmærke foran en linje. Farven sættes ved siden af (FYLD). */
const maerke = "inline-block w-3 h-3 shrink-0 translate-y-[1px]";
/** Statusfarver. Kun som fyld i et mærke, aldrig som tekstfarve eller ramme. */
const FYLD = { groen: "bg-[#15803d]", gul: "bg-amber", roed: "bg-red-700" };
const flade = "px-5 md:px-7 py-6 md:py-7";
const punkter = "list-disc pl-5 space-y-1.5 font-sans text-[16px] leading-[1.55] text-ink-soft";
const stortUdsagn = "font-display font-medium text-[1.35rem] md:text-[1.5rem] leading-[1.25] tracking-[-0.01em] text-ink";

type Gendannet = { transcript: ChatMsg[]; afklaringer: Record<string, unknown> };
type GenoptagSvar = {
  genoptagToken?: string;
  kanGenoptages?: string;
  kontakt?: { navn: string; email: string; puljeAlarm: boolean };
  genoptag?: { kanal: string; transcript: ChatMsg[]; afklaringer: Record<string, unknown>; kvalificering: Kvalificering | null; opdateret: string };
};

const GENOPTAG_KEY = "tilskud-genoptag";
function hentGenoptagToken(): string | undefined {
  try {
    return localStorage.getItem(GENOPTAG_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}
function gemGenoptagToken(t: string) {
  try {
    localStorage.setItem(GENOPTAG_KEY, t);
  } catch {
    /* privat tilstand e.l. */
  }
}

/** Hvem der tager tjekket (Michael 2026-11-02: navn og e-mail FØR start; resultatet mailes automatisk). */
type Kontakt = { navn: string; email: string; puljeAlarm: boolean; consent: boolean };

export default function TilskudFlow() {
  const [start, setStart] = useState<StartSvar | null>(null);
  const [kontakt, setKontakt] = useState<Kontakt>({ navn: "", email: "", puljeAlarm: false, consent: false });
  const [cvrInput, setCvrInput] = useState("");
  const [cvrBrugt, setCvrBrugt] = useState("");
  const [starter, setStarter] = useState(false);
  const [startFejl, setStartFejl] = useState<string | null>(null);
  const [vurdering, setVurdering] = useState<Vurdering | null>(null);
  const [kvalificering, setKvalificering] = useState<Kvalificering | null>(null);
  const [stopEfterKval, setStopEfterKval] = useState(false);
  const [inject, setInject] = useState<{ id: number; text: string } | null>(null);
  // Kanal vælges FØR noget starter (Michael 2026-11-02): ingen chat vises, før brugeren har valgt.
  const [kanal, setKanal] = useState<"chat" | "stemme" | null>(null);
  const [transcript, setTranscript] = useState<ChatMsg[]>([]);
  // Fortsæt hvor du slap (Michael 2026-11-02): gemte svar fra en påbegyndt session.
  const [gendannet, setGendannet] = useState<Gendannet | null>(null);
  const [kanGenoptages, setKanGenoptages] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const kvalRef = useRef<HTMLDivElement>(null);

  async function kaldStart(cvr: string, cvrFallback?: unknown) {
    const res = await fetch("/api/tilskud", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "start", cvr, cvrFallback, ...kontakt, genoptagToken: hentGenoptagToken() }),
    });
    return { res, data: (await res.json()) as StartSvar & GenoptagSvar & { error?: string } };
  }

  // Fallback når serverens CVR-opslag afvises (cvrapi.dk's gratis-kvote er pr.
  // IP, og Vercels delte IP'er er opbrugt): browseren slår selv op; kvoten
  // følger så den besøgendes egen IP. Serveren validerer svaret mod CVR'et.
  async function slaaOpFraBrowser(cvr: string): Promise<unknown | null> {
    try {
      const r = await fetch(`https://cvrapi.dk/api?search=${cvr}&country=dk`, { headers: { Accept: "application/json" } });
      if (!r.ok) return null;
      return await r.json();
    } catch {
      return null;
    }
  }

  /** Gendan en påbegyndt session: kanal, samtale, tjekliste og evt. kvalificeringskort. */
  function anvendGenoptag(data: GenoptagSvar) {
    const g = data.genoptag!;
    setGendannet({ transcript: g.transcript, afklaringer: g.afklaringer });
    setKanal(g.kanal === "stemme" ? "stemme" : "chat");
    if (g.kvalificering) setKvalificering(g.kvalificering);
    if (data.kontakt) setKontakt({ ...data.kontakt, consent: true });
  }

  // Link fra mailen: /tilskud?fortsaet=<token>
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("fortsaet");
    if (!t) return;
    void (async () => {
      setStarter(true);
      try {
        const res = await fetch("/api/tilskud", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "genoptag", genoptagToken: t }),
        });
        const data = (await res.json()) as StartSvar & GenoptagSvar & { cvr?: string; error?: string };
        if (!res.ok || !data.token) {
          setStartFejl(data.error ?? "Samtalen kunne ikke genoptages. Start et nyt tjek.");
          return;
        }
        gemGenoptagToken(data.genoptagToken ?? t);
        setCvrBrugt(data.cvr ?? "");
        anvendGenoptag(data);
        setStart(data);
        trackEvent("tilskud_genoptaget", { vej: "link" });
      } catch {
        setStartFejl("Forbindelsen fejlede. Prøv igen.");
      } finally {
        setStarter(false);
        window.history.replaceState(null, "", "/tilskud");
      }
    })();
  }, []);

  async function startTjek(cvr: string) {
    setStarter(true);
    setStartFejl(null);
    try {
      let { res, data } = await kaldStart(cvr);
      if (res.ok && data.token && cvr && !data.virksomhed && data.cvrFejl) {
        const fallback = await slaaOpFraBrowser(cvr);
        if (fallback) ({ res, data } = await kaldStart(cvr, fallback));
      }
      if (!res.ok || !data.token) {
        setStartFejl(data.error ?? "Noget gik galt. Prøv igen.");
        return;
      }
      setCvrBrugt(cvr);
      if (data.genoptagToken) gemGenoptagToken(data.genoptagToken);
      if (data.genoptag) {
        anvendGenoptag(data);
        trackEvent("tilskud_genoptaget", { vej: "samme_browser" });
      } else {
        setKanGenoptages(data.kanGenoptages ?? null);
      }
      setStart(data);
      naaetTrin("start");
      trackEvent("tilskud_start", { cvr_fundet: data.virksomhed ? "ja" : "nej", sekunder: sekunder() });
    } catch {
      setStartFejl("Forbindelsen fejlede. Prøv igen.");
    } finally {
      setStarter(false);
    }
  }

  useEffect(() => {
    if (vurdering) {
      naaetTrin("vurdering");
      trackEvent("tilskud_vurdering_klar", { status: vurdering.egnethed.status, sekunder: sekunder() });
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  }, [vurdering]);

  useEffect(() => {
    if (kvalificering) {
      naaetTrin("kvalificering");
      trackEvent("tilskud_kvalificering_klar", { status: kvalificering.status, sekunder: sekunder() });
      setTimeout(() => kvalRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 150);
    }
  }, [kvalificering]);

  if (!start) {
    return (
      <div onFocusCapture={formularBegyndt}>
      <VirksomhedsSoegning
        value={cvrInput}
        onChange={setCvrInput}
        busy={starter}
        fejl={startFejl}
        setFejl={setStartFejl}
        kontakt={kontakt}
        setKontakt={setKontakt}
        onStart={(cvr) => void startTjek(cvr)}
      />
      </div>
    );
  }

  return (
    <div className={`${stil.laes} space-y-7`}>
      <Virksomhedskort start={start} />
      {kanGenoptages && !gendannet && kanal === null && <GenoptagBanner token={start.token} email={kontakt.email} opdateret={kanGenoptages} />}
      {gendannet && (
        <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft">Velkommen tilbage. Dine svar fra sidst er gemt, og du fortsætter, hvor du slap.</p>
      )}
      {kanal === null ? (
        <KanalValg
          onVaelg={(k) => {
            setKanal(k);
            naaetTrin("kanal");
            trackEvent("tilskud_kanal_valgt", { kanal: k, sekunder: sekunder() });
          }}
        />
      ) : kanal === "stemme" ? (
        <VoiceSamtale
          token={start.token}
          navn={kontakt.navn}
          tidligere={gendannet ?? undefined}
          cvr={cvrBrugt}
          virksomhed={start.virksomhed}
          forhaandstjek={start.forhaandstjek}
          onKvalificering={(k, t) => {
            // Samtalen er slut: ingen "fortsæt" her, kun resultatet og mailen.
            setKvalificering(k);
            setStopEfterKval(true);
            setTranscript(t);
          }}
          onVurdering={(v, t) => {
            setVurdering(v);
            setTranscript(t);
          }}
        />
      ) : (
        <Chat
          token={start.token}
          tidligere={gendannet?.transcript}
          cvr={cvrBrugt}
          virksomhed={start.virksomhed}
          inject={inject}
          onKvalificering={(k, t) => {
            setKvalificering(k);
            setTranscript(t);
          }}
          onVurdering={(v, t) => {
            setVurdering(v);
            setTranscript(t);
          }}
        />
      )}
      {kanal !== null && !kvalificering && !vurdering && (
        <button
          type="button"
          onClick={() => setKanal(kanal === "stemme" ? "chat" : "stemme")}
          className={lilleLink}
        >
          {kanal === "stemme" ? "Skift til at skrive i chatten i stedet" : "Skift til at tale med AI-agenten i stedet"}
        </button>
      )}
      {kvalificering && !vurdering && (
        <div ref={kvalRef} className="scroll-mt-24">
          <KvalificeringKort
            k={kvalificering}
            stoppet={stopEfterKval}
            kunMail={kanal === "stemme"}
            onFortsaet={() => {
              setStopEfterKval(false);
              naaetTrin("forberedelse");
              trackEvent("tilskud_fortsaet_forberedelse", { status: kvalificering.status, sekunder: sekunder() });
              setInject({ id: Date.now(), text: FORTSAET });
            }}
            onStop={() => {
              setStopEfterKval(true);
              trackEvent("tilskud_stop_efter_kvalificering", { status: kvalificering.status, sekunder: sekunder() });
            }}
          />
          {stopEfterKval && (
            <div className="bg-papir border-t border-ink/15">
              <ResultatMail
                token={start.token}
                cvr={cvrBrugt}
                virksomhed={start.virksomhed?.navn ?? ""}
                kontakt={kontakt}
                vurdering={null}
                kvalificering={kvalificering}
                transcript={transcript}
              />
            </div>
          )}
        </div>
      )}
      {vurdering && (
        <div ref={resultRef} className="scroll-mt-24">
          <Resultat
            vurdering={vurdering}
            token={start.token}
            cvr={cvrBrugt}
            virksomhed={start.virksomhed?.navn ?? ""}
            kontakt={kontakt}
            transcript={transcript}
          />
        </div>
      )}
    </div>
  );
}

type Soegehit = {
  cvr: string;
  navn: string;
  postnr?: string;
  by?: string;
  selskabsform?: string;
  branche?: string;
  ansatteInterval?: string | null;
};

/**
 * Ét felt til både CVR-nummer og virksomhedsnavn. Skriver man bogstaver,
 * søges der i CVR efter 350 ms, og man vælger virksomheden på listen (for
 * dem der ikke lige husker CVR-nummeret). 8 cifre starter direkte.
 */
/** Påbegyndt samtale fundet for samme e-mail og CVR, men fra en anden browser: send et link til mailen. */
function GenoptagBanner({ token, email, opdateret }: { token: string; email: string; opdateret: string }) {
  const [tilstand, setTilstand] = useState<"klar" | "sender" | "sendt" | "fejl">("klar");
  const dato = new Date(opdateret.replace(" ", "T")).toLocaleDateString("da-DK", { day: "numeric", month: "long" });
  async function send() {
    setTilstand("sender");
    try {
      const res = await fetch("/api/tilskud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "genoptag-link", token }),
      });
      setTilstand(res.ok ? "sendt" : "fejl");
      if (res.ok) trackEvent("tilskud_genoptag_link");
    } catch {
      setTilstand("fejl");
    }
  }
  return (
    <div className="border-l-4 border-amber bg-papir px-4 py-3.5 font-sans text-[15.5px] leading-[1.5] text-ink-soft">
      {tilstand === "sendt" ? (
        <p>Linket er sendt til {email}. Åbn det for at fortsætte, eller start forfra herunder.</p>
      ) : (
        <>
          <p>Du har en påbegyndt samtale fra {dato}. Vil du fortsætte, hvor du slap?</p>
          <button
            type="button"
            onClick={() => void send()}
            disabled={tilstand === "sender"}
            className={`mt-2 font-sans text-[15.5px] ${stil.link} disabled:opacity-50`}
          >
            {tilstand === "sender" ? "Sender …" : "Send mig et link til at fortsætte"}
          </button>
          {tilstand === "fejl" && <p className="text-red-700 mt-1">Linket kunne ikke sendes lige nu. Prøv igen.</p>}
        </>
      )}
    </div>
  );
}

/** Første skridt efter CVR: hvordan vil brugeren gå tjekket igennem? Intet starter før valget. */
function KanalValg({ onVaelg }: { onVaelg: (k: "chat" | "stemme") => void }) {
  const kort = `${stil.valg} flex flex-col items-start justify-start`;
  return (
    <div>
      <p className={stil.h3}>Hvordan vil du gå det igennem?</p>
      <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft mt-1.5">Begge veje giver det samme resultat, og det sendes til din mail.</p>
      <div className="grid sm:grid-cols-2 gap-3 mt-5">
        <button type="button" onClick={() => onVaelg("stemme")} className={kort}>
          <span className="block font-display font-semibold text-[1.25rem] leading-[1.2]">Tal med en AI-agent</span>
          <span className="block font-sans text-[15px] leading-[1.5] text-ink-soft mt-1.5">
            En samtale på fem til ti minutter. Du taler, agenten guider dig igennem. Brug gerne headset.
          </span>
        </button>
        <button type="button" onClick={() => onVaelg("chat")} className={kort}>
          <span className="block font-display font-semibold text-[1.25rem] leading-[1.2]">Skriv i en chat</span>
          <span className="block font-sans text-[15px] leading-[1.5] text-ink-soft mt-1.5">
            Svar på spørgsmålene skriftligt i dit eget tempo.
          </span>
        </button>
      </div>
    </div>
  );
}

function VirksomhedsSoegning({
  value,
  onChange,
  kontakt,
  setKontakt,
  busy,
  fejl,
  setFejl,
  onStart,
}: {
  value: string;
  onChange: (v: string) => void;
  kontakt: Kontakt;
  setKontakt: (k: Kontakt) => void;
  busy: boolean;
  fejl: string | null;
  setFejl: (f: string | null) => void;
  onStart: (cvr: string) => void;
}) {
  const [hits, setHits] = useState<Soegehit[]>([]);
  const [soeger, setSoeger] = useState(false);
  const [soegt, setSoegt] = useState(false);
  const [utilgaengelig, setUtilgaengelig] = useState(false);
  const [valgt, setValgt] = useState<{ cvr: string; navn: string } | null>(null);
  const [udenCvr, setUdenCvr] = useState(false);
  const digits = value.replace(/\D/g, "");
  const erCvr = /^\d{8}$/.test(digits) && !/[a-zA-ZæøåÆØÅ]/.test(value);
  const erNavn = value.trim().length >= 3 && /[a-zA-ZæøåÆØÅ]/.test(value);
  const soegAktiv = !valgt && !udenCvr && erNavn;

  useEffect(() => {
    if (!soegAktiv) {
      setHits([]);
      setSoegt(false);
      return;
    }
    const term = value.trim();
    const t = setTimeout(async () => {
      setSoeger(true);
      try {
        const res = await fetch("/api/tilskud", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "soeg", term }),
        });
        const data = (await res.json()) as { resultater?: Soegehit[]; utilgaengelig?: boolean };
        setHits(data.resultater ?? []);
        setUtilgaengelig(!!data.utilgaengelig);
        setSoegt(true);
        trackEvent("tilskud_navnesoegning", { hits: String(data.resultater?.length ?? 0) });
      } catch {
        setHits([]);
      } finally {
        setSoeger(false);
      }
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, soegAktiv]);

  const k = kontakt;
  const opdater = (delta: Partial<Kontakt>) => setKontakt({ ...k, ...delta });

  return (
    <div className={stil.laes}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setFejl(null);
          let cvr = valgt?.cvr ?? (erCvr ? digits : "");
          if (!cvr && !udenCvr) {
            if (erNavn && hits[0]) cvr = hits[0].cvr;
            else return setFejl("Vælg virksomheden på listen, eller skriv CVR-nummeret (8 cifre).");
          }
          if (!k.navn.trim()) return setFejl("Skriv dit navn.");
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(k.email.trim())) return setFejl("Skriv en gyldig e-mail, så jeg kan sende resultatet.");
          if (!k.consent) return setFejl("Sæt flueben ved samtykket for at starte.");
          onStart(cvr);
        }}
        className="space-y-3"
      >
        {valgt || udenCvr ? (
          <div className="flex items-center justify-between gap-3 bg-papir border border-ink/25 px-3.5 py-3">
            <span className="font-sans text-[16px]">
              {valgt ? (
                <>
                  <span className="font-semibold text-ink">{valgt.navn}</span>
                  <span className="text-[14.5px] text-muted ml-2">CVR {valgt.cvr}</span>
                </>
              ) : (
                <span className="text-ink-soft">Uden CVR-nummer. Jeg spørger i stedet.</span>
              )}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setValgt(null);
                setUdenCvr(false);
              }}
              className={lilleLink}
            >
              Skift
            </button>
          </div>
        ) : (
          <div>
            <input
              type="text"
              autoComplete="off"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Virksomhed: CVR-nummer eller navn"
              aria-label="CVR-nummer eller virksomhedsnavn"
              aria-autocomplete="list"
              disabled={busy}
              className={inputCls}
            />
            {soegAktiv && (soeger || soegt) && (
              <div className="mt-2 bg-white border border-ink/25 overflow-hidden" role="listbox" aria-label="Virksomheder">
                {soeger && hits.length === 0 && <p className="px-4 py-3 font-sans text-[15px] text-muted">Søger i CVR …</p>}
                {!soeger && soegt && hits.length === 0 && (
                  <p className="px-4 py-3 font-sans text-[15px] leading-[1.5] text-muted">
                    {utilgaengelig
                      ? "Navnesøgningen er ikke tilgængelig lige nu. Skriv CVR-nummeret i stedet."
                      : "Ingen aktive virksomheder matcher. Prøv en kortere del af navnet, eller skriv CVR-nummeret."}
                  </p>
                )}
                {hits.map((h) => (
                  <button
                    key={h.cvr}
                    type="button"
                    role="option"
                    aria-selected={false}
                    disabled={busy}
                    onClick={() => {
                      setValgt({ cvr: h.cvr, navn: h.navn });
                      onChange(h.navn);
                      setFejl(null);
                    }}
                    className="w-full text-left px-4 py-3 border-b border-ink/15 last:border-b-0 hover:bg-cream transition-colors disabled:opacity-60"
                  >
                    <span className="font-sans font-semibold text-[16px] text-ink">{h.navn}</span>
                    <span className="font-sans text-[14.5px] text-muted ml-2">CVR {h.cvr}</span>
                    <span className="block font-sans text-[14.5px] leading-[1.45] text-ink-soft mt-0.5">
                      {[h.selskabsform, [h.postnr, h.by].filter(Boolean).join(" "), h.ansatteInterval ? `${h.ansatteInterval} ansatte` : null, h.branche]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          <input
            className={inputCls}
            placeholder="Dit navn"
            autoComplete="name"
            value={k.navn}
            onChange={(e) => opdater({ navn: e.target.value })}
            aria-label="Dit navn"
            disabled={busy}
          />
          <input
            className={inputCls}
            type="email"
            placeholder="Arbejds-e-mail (resultatet sendes hertil)"
            autoComplete="email"
            value={k.email}
            onChange={(e) => opdater({ email: e.target.value })}
            aria-label="E-mail"
            disabled={busy}
          />
        </div>
        <label className="flex items-start gap-3 font-sans text-[15px] leading-[1.5] text-ink-soft">
          <input type="checkbox" checked={k.puljeAlarm} onChange={(e) => opdater({ puljeAlarm: e.target.checked })} className="mt-1 h-4 w-4 shrink-0 accent-ink" />
          <span>Send mig også en påmindelse, når ansøgningsvinduet åbner.</span>
        </label>
        <label className="flex items-start gap-3 font-sans text-[15px] leading-[1.5] text-ink-soft">
          <input type="checkbox" checked={k.consent} onChange={(e) => opdater({ consent: e.target.checked })} className="mt-1 h-4 w-4 shrink-0 accent-ink" />
          <span>
            Jeg accepterer, at SpAIke gemmer virksomhedens oplysninger, mit navn, min e-mail og samtalen for at sende mig
            resultatet og følge op. Se{" "}
            <a href="/privatlivspolitik" className={stil.link} data-track-event="privatliv_click">
              privatlivspolitikken
            </a>
            .
          </span>
        </label>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <button type="submit" disabled={busy} className={btnPrimary}>
            {busy ? "Slår op …" : "Start tjekket"}
          </button>
          {!valgt && !udenCvr && (
            <button
              type="button"
              onClick={() => {
                setUdenCvr(true);
                setFejl(null);
              }}
              disabled={busy}
              className={lilleLink}
            >
              Spring CVR over og svar selv
            </button>
          )}
        </div>
        {fejl && <p className={fejlCls}>{fejl}</p>}
      </form>
    </div>
  );
}

function Virksomhedskort({ start }: { start: StartSvar }) {
  const v = start.virksomhed;
  const t = start.forhaandstjek;
  const p = start.pulje;
  const chip = (label: string, ok: "ja" | "nej" | "ukendt") => (
    <span key={label} className="inline-flex items-baseline gap-2 font-sans text-[15px] text-ink">
      <span
        className={`${maerke} ${ok === "ja" ? FYLD.groen : ok === "nej" ? FYLD.roed : "border border-muted"}`}
        aria-hidden="true"
      />
      {label}: {ok === "ja" ? "ok" : ok === "nej" ? "nej" : "?"}
    </span>
  );
  return (
    <div className="border-t-2 border-ink pt-4">
      {v ? (
        <>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className={stil.h3}>{v.navn}</span>
            <span className="font-sans text-[14.5px] text-muted">CVR {v.cvr}</span>
          </div>
          <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft mt-1.5">
            {[
              v.branche,
              v.selskabsform,
              v.by,
              v.ansatteInterval ? `${v.ansatteInterval} ansatte` : null,
              v.aarsvaerkInterval ? `${v.aarsvaerkInterval} årsværk` : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {t && (
            <div className="flex flex-wrap gap-x-6 gap-y-1.5 mt-3">
              {chip("Aktiv", t.aktiv ? "ja" : "nej")}
              {chip("SMV", t.smv)}
              {chip("2+ årsværk", t.aarsvaerk)}
              {chip("Årsregnskab", t.regnskab === "sandsynligt" ? "ja" : t.regnskab === "tvivlsomt" ? "nej" : "ukendt")}
            </div>
          )}
        </>
      ) : (
        <>
          <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft">
            {start.cvrFejl
              ? "CVR-opslaget svarede ikke lige nu. Jeg spørger i stedet om det, jeg skal bruge."
              : "Intet CVR-opslag. Jeg spørger i stedet om det, jeg skal bruge."}
          </p>
          {start.cvrFejl && (
            <p className="font-sans text-[13.5px] text-muted mt-1.5 break-all">Teknisk: {start.cvrFejl}</p>
          )}
        </>
      )}
      {p && (
        <p className="font-sans text-[14.5px] leading-[1.5] text-muted mt-3.5 border-t border-ink/15 pt-3">
          Næste pulje: <b className="text-ink font-semibold">{p.navn}</b>, åbner{" "}
          {new Date(p.aabner).toLocaleString("da-DK", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
          , op til {p.maksTilskudKr.toLocaleString("da-DK")} kr.
        </p>
      )}
    </div>
  );
}

function Chat({
  token,
  tidligere,
  cvr,
  virksomhed,
  inject,
  onKvalificering,
  onVurdering,
}: {
  token: string;
  /** Gemte beskeder fra en påbegyndt session (fortsæt hvor du slap). */
  tidligere?: ChatMsg[];
  cvr: string;
  virksomhed: StartSvar["virksomhed"];
  /** Programmatisk besked (fx "fortsæt til forberedelsen" fra kvalificeringskortet). */
  inject: { id: number; text: string } | null;
  onKvalificering: (k: Kvalificering, transcript: ChatMsg[]) => void;
  onVurdering: (v: Vurdering, transcript: ChatMsg[]) => void;
}) {
  // En stemmesamtale starter med agentens replik; Claude kræver, at historikken starter med brugeren.
  const [messages, setMessages] = useState<ChatMsg[]>(() =>
    tidligere?.length ? (tidligere[0].role === "assistant" ? [{ role: "user", content: INTRO }, ...tidligere] : tidligere) : [],
  );
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [vurderet, setVurderet] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);
  const lastInject = useRef<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (messages.length) return; // fortsætter en gemt samtale
    void send(INTRO, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!inject || inject.id === lastInject.current) return;
    lastInject.current = inject.id;
    void send(inject.text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inject]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (!busy && !done) inputRef.current?.focus();
  }, [busy, done]);

  async function send(text: string, hideUser = false) {
    if (busy || done) return;
    setError(null);
    setBusy(true);
    if (!hideUser && !messages.some((m) => m.role === "user")) {
      naaetTrin("samtale");
      trackEvent("tilskud_chat_foerste_svar", { sekunder: sekunder() });
    }

    const history: ChatMsg[] = [...messages, { role: "user", content: text }];
    setMessages(hideUser ? messages : history);

    try {
      const res = await fetch("/api/tilskud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "chat", token, cvr, virksomhed, messages: history }),
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Der opstod en fejl. Prøv igen.");
        return;
      }
      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assistantText = "";
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          let evt: { type: string; text?: string; vurdering?: Vurdering; kvalificering?: Kvalificering; error?: string };
          try {
            evt = JSON.parse(line);
          } catch {
            continue;
          }
          if (evt.type === "text" && evt.text) {
            assistantText += evt.text;
            setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = { role: "assistant", content: assistantText };
              return copy;
            });
          } else if (evt.type === "kvalificering" && evt.kvalificering) {
            // Fase 1 afgivet: markér i historikken (vises ikke, men sendes til modellen).
            const k = evt.kvalificering;
            const medMarkoer = (assistantText || "Kvalificeringen er klar nedenfor.") + KVAL_MARKOER(k.status);
            setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = { role: "assistant", content: medMarkoer };
              return copy;
            });
            onKvalificering(k, [...history, { role: "assistant", content: medMarkoer }]);
          } else if (evt.type === "vurdering" && evt.vurdering) {
            // Fase 2 afgivet: markér i historikken, og hold chatten åben til spørgsmål om processen.
            const medMarkoer = `${assistantText || "Jeg har samlet vurderingen."}\n\n${EFTER_VURDERING}${VURD_MARKOER}`;
            setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = { role: "assistant", content: medMarkoer };
              return copy;
            });
            setVurderet(true);
            onVurdering(evt.vurdering, [...history, { role: "assistant", content: medMarkoer }]);
          } else if (evt.type === "error") {
            setError(evt.error ?? "Der opstod en fejl.");
          }
        }
      }
    } catch {
      setError("Forbindelsen blev afbrudt. Prøv igen.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="bg-papir overflow-hidden">
      <div ref={scrollRef} className="h-[440px] overflow-y-auto px-5 md:px-6 py-6 space-y-5" aria-live="polite">
        {messages.length === 0 && busy && <p className="font-sans text-[15px] text-muted">Tilskudstjekket læser CVR-data …</p>}
        {messages.map((m, i) => m.content === INTRO ? null : (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={
                m.role === "user"
                  ? "max-w-[85%] bg-ink text-white px-4 py-2.5 font-sans text-[15.5px] leading-[1.55] whitespace-pre-wrap"
                  : "max-w-[90%] font-sans text-ink text-[16px] leading-[1.6]"
              }
            >
              {m.role === "assistant" ? (
                m.content ? (
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={md}>
                    {m.content.replace(/\n\n\[(Kvalificering afgivet: [a-z]+|Vurdering afgivet)\]$/, "")}
                  </ReactMarkdown>
                ) : busy ? (
                  "…"
                ) : (
                  ""
                )
              ) : (
                m.content
              )}
            </div>
          </div>
        ))}
        {done && (
          <p className="font-sans text-muted text-[15px] border-t border-ink/15 pt-3">
            Vurderingen er klar nedenfor.
          </p>
        )}
      </div>
      {error && <p className={`px-5 md:px-6 py-2.5 border-t border-ink/15 ${fejlCls}`}>{error}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const t = input.trim();
          if (!t || busy || done) return;
          setInput("");
          void send(t);
        }}
        className="p-3 flex gap-2 bg-cream-deep"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={busy || done}
          placeholder={done ? "Tjekket er færdigt" : vurderet ? "Spørgsmål til, hvordan du kommer videre …" : "Skriv dit svar …"}
          aria-label="Dit svar"
          className={`${inputCls} flex-1 min-w-0`}
        />
        <button type="submit" disabled={busy || done || !input.trim()} className={btnSekundaer}>
          Send
        </button>
      </form>
    </div>
  );
}

const STATUS: Record<string, { label: string; cls: string }> = {
  groen: { label: "Grøn: I kan sandsynligvis søge", cls: FYLD.groen },
  gul: { label: "Gul: muligvis, med forbehold", cls: FYLD.gul },
  roed: { label: "Rød: ikke som det ser ud nu", cls: FYLD.roed },
};

/** Fase 1-kortet: resultatet af kvalificeringen og valget om at fortsætte til forberedelsen. */
function KvalificeringKort({
  k,
  stoppet,
  kunMail = false,
  onFortsaet,
  onStop,
}: {
  k: Kvalificering;
  stoppet: boolean;
  /** Stemme-tilstand: samtalen er slut, så ingen "fortsæt"-del. */
  kunMail?: boolean;
  onFortsaet: () => void;
  onStop: () => void;
}) {
  const s = STATUS[k.status] ?? STATUS.gul;
  const roed = k.status === "roed";
  return (
    <div className="bg-papir">
      <div className={flade}>
        <p className={etiket}>Trin 1 af 2: kvalificering</p>
        <StatusLinje s={s} />
        <p className={`${stortUdsagn} mt-3`}>{k.opsummering}</p>
        <ul className={`${punkter} mt-4`}>
          {k.begrundelse.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
        {k.stoppere.length > 0 && (
          <div className="mt-5">
            <p className="flex items-baseline gap-2.5 font-sans text-[15.5px] font-semibold text-ink">
              <span className={`${maerke} ${FYLD.roed}`} aria-hidden="true" />
              Det der skal afklares
            </p>
            <ul className={`${punkter} mt-2`}>
              {k.stoppere.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 mt-5 pt-5 border-t border-ink/15 font-sans text-[15.5px] leading-[1.55] text-ink-soft">
          <p>
            <b className="text-ink font-semibold">Pulje:</b> {k.pulje.navn}. {k.pulje.hvorfor}
          </p>
          {k.idee && (
            <p>
              <b className="text-ink font-semibold">Jeres idé:</b> {k.idee}
            </p>
          )}
        </div>
      </div>
      {!kunMail && (
      <div className={`${flade} border-t border-ink/15`}>
        <p className={etiket}>Trin 2 af 2: forberedelse</p>
        <p className="font-display font-medium text-[1.25rem] leading-[1.3] text-ink mt-1.5">
          {roed
            ? "Som det ser ud nu, kan I ikke søge. I kan stadig få forberedelsen, hvis I vil have projektet tænkt igennem alligevel."
            : "Nu handler det om at forberede jer, så ansøgningen står så stærkt som muligt."}
        </p>
        <p className="font-sans text-[16px] leading-[1.55] text-ink-soft mt-2.5">
          {k.naeste ||
            "Jeg sørger for, at I får tænkt alle de ting igennem, som ansøgningen spørger om, og samler dem i en projektbeskrivelse, I kan bygge jeres egen ansøgning på."}{" "}
          Fire til fem korte spørgsmål mere.
        </p>
        <p className="font-sans text-[14.5px] leading-[1.5] text-muted mt-2.5">
          Forberedelsen er ikke tekst til ansøgningen. Den hjælper jer med at få tankerne igennem og samler de
          informationer, ansøgningen spørger om, struktureret så I let kan skrive den selv.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <button type="button" onClick={onFortsaet} className={roed ? btnSekundaer : btnPrimary}>
            {roed ? "Fortsæt alligevel" : "Ja, fortsæt til forberedelsen"}
          </button>
          <button type="button" onClick={onStop} className={roed ? btnPrimary : btnSekundaer} disabled={stoppet}>
            {roed ? "Send mig opsummeringen på mail" : "Nej tak, send mig resultatet på mail"}
          </button>
        </div>
      </div>
      )}
    </div>
  );
}

/** Vurderingens status: fyldt mærke i statusfarven og teksten ved siden af. */
function StatusLinje({ s }: { s: { label: string; cls: string } }) {
  return (
    <p className="flex items-baseline gap-2.5 mt-3 first:mt-0 font-sans text-[16.5px] leading-[1.4] font-semibold text-ink">
      <span className={`${maerke} ${s.cls}`} aria-hidden="true" />
      {s.label}
    </p>
  );
}

function kr(n: number) {
  return `${Math.round(n).toLocaleString("da-DK")} kr.`;
}

function Resultat({
  vurdering: v,
  token,
  cvr,
  virksomhed,
  kontakt,
  transcript,
}: {
  vurdering: Vurdering;
  token: string;
  cvr: string;
  virksomhed: string;
  kontakt: Kontakt;
  transcript: ChatMsg[];
}) {
  const s = STATUS[v.egnethed.status] ?? STATUS.gul;
  return (
    <div className="bg-papir">
      <div className={`${flade} border-b border-ink/15`}>
        <StatusLinje s={s} />
        <p className={`${stortUdsagn} mt-3`}>{v.egnethed.opsummering}</p>
        <ul className={`${punkter} mt-4`}>
          {v.egnethed.begrundelse.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
        {v.egnethed.stoppere.length > 0 && (
          <div className="mt-5">
            <p className="flex items-baseline gap-2.5 font-sans text-[15.5px] font-semibold text-ink">
              <span className={`${maerke} ${FYLD.roed}`} aria-hidden="true" />
              Det der skal afklares
            </p>
            <ul className={`${punkter} mt-2`}>
              {v.egnethed.stoppere.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className={`${flade} border-b border-ink/15 grid md:grid-cols-2 gap-x-10 gap-y-6`}>
        <div>
          <p className={etiket}>Pulje</p>
          <p className="font-display font-semibold text-[1.25rem] leading-[1.25] text-ink mt-1">{v.pulje.navn}</p>
          <p className="font-sans text-[15.5px] leading-[1.55] text-ink-soft mt-1.5">{v.pulje.hvorfor}</p>
        </div>
        <div>
          <p className={etiket}>Pointindikation</p>
          <p className="font-display font-semibold text-[1.25rem] leading-[1.25] text-ink mt-1">
            {v.point.potentiale + v.point.kapacitet} af 10
            <span className="font-sans font-normal text-[14.5px] text-muted ml-2">
              (potentiale {v.point.potentiale}, kapacitet {v.point.kapacitet})
            </span>
          </p>
          <p className="font-sans text-[15.5px] leading-[1.55] text-ink-soft mt-1.5">{v.point.samlet_indikation}</p>
        </div>
      </div>

      <div className={`${flade} border-b border-ink/15`}>
        <p className={etiket}>Projektoplæg</p>
        <h3 className="font-display font-semibold text-[1.6rem] md:text-[1.9rem] leading-[1.12] tracking-[-0.015em] text-ink mt-1.5">
          {v.projekt.titel}
        </h3>
        {v.projekt.udgangspunkt && (
          <p className="font-sans text-[16px] leading-[1.55] text-ink-soft mt-3 border-l-4 border-amber pl-4">
            {v.projekt.udgangspunkt}
          </p>
        )}
        <p className="font-sans text-[16px] leading-[1.6] text-ink-soft mt-3">{v.projekt.formaal}</p>
        {v.projekt.omfang && (
          <p className="font-sans text-[16px] leading-[1.6] text-ink-soft mt-2.5">
            <b className="text-ink font-semibold">Omfang:</b> {v.projekt.omfang}
          </p>
        )}
        {v.projekt.analysespoergsmaal.length > 0 && (
          <div className="mt-5">
            <p className={etiket}>Det analysen skal svare på</p>
            <ul className={`${punkter} mt-1.5`}>
              {v.projekt.analysespoergsmaal.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {v.projekt.forventet_effekt.length > 0 && (
          <div className="mt-5">
            <p className={etiket}>Forventet effekt (til ansøgningen)</p>
            <ul className={`${punkter} mt-1.5`}>
              {v.projekt.forventet_effekt.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {v.projekt.forankring && (
          <p className="font-sans text-[16px] leading-[1.6] text-ink-soft mt-4">
            <b className="text-ink font-semibold">Forankring:</b> {v.projekt.forankring}
          </p>
        )}
        <p className={`${etiket} mt-6`}>Hypoteser analysen tester</p>
        <div className="mt-2 border-t border-ink/15">
          {v.projekt.kandidater.map((k, i) => (
            <div
              key={i}
              className="py-3.5 border-b border-ink/15 grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-x-8 gap-y-1.5"
            >
              <p className="font-sans font-semibold text-[16px] leading-[1.4] text-ink">{k.titel}</p>
              <div>
                <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft">
                  <b className="text-ink font-semibold">Mulig gevinst:</b> {k.gevinst}
                </p>
                <p className="font-sans text-[15.5px] leading-[1.5] text-ink-soft mt-1">
                  <b className="text-ink font-semibold">Teknologi:</b> {k.teknologi}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 pt-5 border-t-2 border-ink grid sm:grid-cols-3 gap-x-8 gap-y-5 font-sans">
          <div>
            <p className="text-muted text-[14.5px]">Forløb i alt (skøn)</p>
            <p className="font-display font-semibold text-[1.6rem] leading-[1.1] text-ink mt-1 tabular-nums">{kr(v.projekt.estimeret_pris_kr)}</p>
            <p className="text-muted text-[14.5px] mt-1">ca. {v.projekt.estimeret_timer} timer</p>
          </div>
          <div>
            <p className="text-muted text-[14.5px]">Tilskud</p>
            <p className="font-display font-semibold text-[1.6rem] leading-[1.1] text-ink mt-1 tabular-nums">{kr(v.projekt.tilskud_kr)}</p>
            <p className="text-muted text-[14.5px] mt-1">refunderes bagud</p>
          </div>
          <div>
            <p className="text-muted text-[14.5px]">Egenbetaling</p>
            <p className="font-display font-semibold text-[1.6rem] leading-[1.1] text-ink mt-1 tabular-nums">{kr(v.projekt.egenbetaling_kr)}</p>
            <p className="text-muted text-[14.5px] mt-1">kontant, 1:1</p>
          </div>
        </div>
        <ol className="list-decimal pl-5 mt-7 space-y-1.5 font-sans text-[16px] leading-[1.55] text-ink-soft">
          {v.projekt.forloeb.map((f, i) => (
            <li key={i}>
              <b className="text-ink font-semibold">{f.leverance}:</b> {f.beskrivelse}
            </li>
          ))}
        </ol>
      </div>

      {(v.projektgrundlag.p_raadgiveropgaver || v.projektgrundlag.p_afkrydsning.length > 0) && (
        <div className={`${flade} border-b border-ink/15`}>
          <p className={etiket}>Rådgivers område og opgaver (felt 2D1 og 2D2)</p>
          {v.projektgrundlag.p_afkrydsning.length > 0 && (
            <div className="flex flex-wrap gap-x-6 gap-y-1.5 mt-2.5">
              {v.projektgrundlag.p_afkrydsning.map((a, i) => (
                <span key={i} className="inline-flex items-baseline gap-2 font-sans text-[15.5px] text-ink">
                  <span className="inline-block w-2 h-2 shrink-0 bg-ink -translate-y-[1px]" aria-hidden="true" />
                  {a}
                </span>
              ))}
            </div>
          )}
          {v.projektgrundlag.p_raadgiveropgaver && (
            <p className="font-sans text-[16px] leading-[1.6] text-ink-soft mt-3 whitespace-pre-line">{v.projektgrundlag.p_raadgiveropgaver}</p>
          )}
          <p className="font-sans text-[14.5px] leading-[1.5] text-muted mt-2.5">
            Grundlag for feltet om rådgivers opgaver. Skriv det selv med jeres egne ord i ansøgningen.
          </p>
        </div>
      )}
      <div className={`${flade} border-b border-ink/15`}>
        <p className={etiket}>Næste skridt</p>
        <ol className="list-decimal pl-5 mt-2 space-y-1.5 font-sans text-[16px] leading-[1.55] text-ink-soft">
          {v.naeste_skridt.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ol>
      </div>

      <ResultatMail token={token} cvr={cvr} virksomhed={virksomhed} kontakt={kontakt} vurdering={v} kvalificering={null} transcript={transcript} />

      <p className="px-5 md:px-7 py-5 font-sans text-[14.5px] leading-[1.5] text-muted border-t border-ink/15">
        Indikation lavet med AI ud fra dine svar og offentlige CVR-data, ikke en afgørelse. Tjekket er en hjælp til
        at afklare, scope og samle informationer; det er ikke en ansøgningsservice, og ansøgningen skriver I selv.
        Åbenhed: SpAIke er godkendt rådgiver i SMV:Digital, sparrer gerne om at scope opgaven og kan være én af de rådgivere, I indhenter tilbud fra;
        puljen kræver, at I sammenligner flere.
      </p>
    </div>
  );
}

/**
 * Resultatet mailes automatisk til den e-mail, brugeren skrev før start
 * (Michael 2026-11-02). Ingen formular; samtykket blev givet i startformularen.
 */
function ResultatMail({
  token,
  cvr,
  virksomhed,
  kontakt,
  vurdering,
  kvalificering,
  transcript,
}: {
  token: string;
  cvr: string;
  virksomhed: string;
  kontakt: Kontakt;
  vurdering: Vurdering | null;
  kvalificering: Kvalificering | null;
  transcript: ChatMsg[];
}) {
  const fuld = !!vurdering;
  const status = vurdering?.egnethed.status ?? kvalificering?.status ?? "ukendt";
  const [tilstand, setTilstand] = useState<"sender" | "sendt" | "fejl">("sender");
  const [mailSendt, setMailSendt] = useState(true);
  const sendt = useRef(false);

  async function send() {
    setTilstand("sender");
    try {
      const res = await fetch("/api/tilskud", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "lead",
          token,
          cvr,
          virksomhed,
          navn: kontakt.navn,
          email: kontakt.email,
          puljeAlarm: kontakt.puljeAlarm,
          consent: kontakt.consent,
          vurdering,
          kvalificering,
          transcript,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { mailSendt?: boolean };
      if (!res.ok) {
        setTilstand("fejl");
        return;
      }
      setMailSendt(data.mailSendt !== false);
      setTilstand("sendt");
      naaetTrin("faerdig");
      trackEvent("tilskud_lead_sendt", { status, fase: fuld ? "forberedelse" : "kvalificering", alarm: kontakt.puljeAlarm ? "ja" : "nej", sekunder: sekunder() });
    } catch {
      setTilstand("fejl");
    }
  }

  useEffect(() => {
    if (sendt.current) return;
    sendt.current = true;
    void send();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={flade}>
      {tilstand === "sender" && <p className="font-display font-medium text-[1.25rem] leading-[1.3] text-ink">Sender resultatet til {kontakt.email} …</p>}
      {tilstand === "fejl" && (
        <>
          <p className="font-display font-medium text-[1.25rem] leading-[1.3] text-ink">Resultatet kunne ikke sendes lige nu.</p>
          <button type="button" onClick={() => void send()} className={`${btnPrimary} mt-3`}>
            Prøv igen
          </button>
        </>
      )}
      {tilstand === "sendt" && (
        <>
          <p className={stortUdsagn}>
            {mailSendt ? `Sendt til ${kontakt.email}. Tjek din indbakke om et øjeblik.` : "Jeg har modtaget resultatet, men mailen kunne ikke sendes lige nu. Jeg vender tilbage."}
          </p>
          <p className="font-sans text-[16px] leading-[1.6] text-ink-soft mt-2.5">
            {fuld
              ? "Mailen indeholder hele vurderingen og projektbeskrivelsen, I kan bygge ansøgningen på. Jeg er godkendt rådgiver i SMV:Digital og sparrer gerne om at scope opgaven, så I får et bedre bud på, hvilket beløb I skal søge om til netop jeres opgave. Book 30 minutter, inden vinduet åbner."
              : "Mailen indeholder kvalificeringen og næste skridt. Jeg er godkendt rådgiver i SMV:Digital og sparrer gerne om at scope opgaven, så I får et bedre bud på, hvilket beløb I skal søge om til netop jeres opgave. Book 30 minutter, eller kør forberedelsen her på siden, når I er klar."}
          </p>
          <a
            href={CALENDLY}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="book_moede_click"
            data-umami-event-location="tilskud_resultat"
            className={`${fuld ? btnPrimary : btnSekundaer} mt-5`}
          >
            Book 30 minutter med Michael
          </a>
        </>
      )}
    </div>
  );
}

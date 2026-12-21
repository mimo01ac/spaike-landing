"use client";

import { useState } from "react";
import { trackEvent } from "../../components/track";
import { stil } from "@/app/components/stil";
import type { CaseBriefData, ChatMsg } from "../_types";

interface Props {
  token: string;
  brief: CaseBriefData;
  transcript: ChatMsg[];
  website?: string;
  onDone: (wantHelp: boolean) => void;
}

export default function EndStep({ token, brief, transcript, website, onDone }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(brief.virksomhed || "");
  const [wantHelp, setWantHelp] = useState(false);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!consent) {
      setError("Du skal acceptere behandlingen af dine oplysninger.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/innovationsdag/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          token,
          name,
          email,
          company,
          website,
          consent,
          want_help: wantHelp,
          case_brief: brief,
          transcript,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Noget gik galt. Prøv igen.");
        setBusy(false);
        return;
      }
      trackEvent("lead_sendt", { vil_have_hjaelp: wantHelp ? "ja" : "nej" });
      onDone(wantHelp);
    } catch {
      setError("Kunne ikke oprette forbindelse. Prøv igen.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          required
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Navn"
          className={stil.felt}
        />
        <input
          type="email"
          required
          maxLength={200}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="E-mail"
          className={stil.felt}
        />
      </div>
      <input
        type="text"
        maxLength={120}
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Virksomhed (valgfrit)"
        className={stil.felt}
      />

      <label className="flex items-start gap-3 font-sans text-[16px] text-ink leading-[1.55] pt-2">
        <input
          type="checkbox"
          checked={wantHelp}
          onChange={(e) => setWantHelp(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-ink"
        />
        <span>
          Jeg vil gerne høre om hjælp til at køre en innovationsdag (jeg søger 1-2
          pilotvirksomheder).
        </span>
      </label>

      <label className="flex items-start gap-3 font-sans text-[14.5px] text-ink-soft leading-[1.55]">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
        />
        <span>
          {/* Egen span om første sætning, så et klik på teksten aldrig rammer linket. */}
          <span>
            Jeg accepterer, at SpAIke gemmer mine oplysninger, samtalen og case-briefen for at sende
            mig materialet og hjælpe mig videre.
          </span>{" "}
          Se{" "}
          <a href="#privatliv" className={stil.link}>
            privatlivsnoten
          </a>
          .
        </span>
      </label>

      {error && <p className="font-sans text-[15px] text-red-700">{error}</p>}

      <button type="submit" disabled={busy} className={stil.knapLille}>
        {busy ? "Sender …" : "Send mig brief + guide"}
      </button>
    </form>
  );
}

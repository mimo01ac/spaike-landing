"use client";

import { useState } from "react";
import { stil } from "../../../components/stil";

export default function LeadForm({ scanId }: { scanId: string }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/ai-tjek/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ scanId, email, consent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Noget gik galt. Prøv igen.");
        setBusy(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Kunne ikke oprette forbindelse. Prøv igen.");
      setBusy(false);
    }
  }

  if (done) {
    return (
      <p className="font-display font-medium text-[1.35rem] leading-[1.3] text-ink">
        Tak! Jeg kører panelet og sender din rapport pr. mail inden for 1-2 hverdage.
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5 max-w-[34rem]">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={busy}
          placeholder="din@arbejdsmail.dk"
          className={`${stil.felt} sm:flex-1 sm:min-w-0 disabled:opacity-60`}
        />
        <button
          type="submit"
          disabled={busy || !consent}
          data-track-event="ai_tjek_panel_lead"
          className={`${stil.knapLille} whitespace-nowrap disabled:hover:bg-ink`}
        >
          {busy ? "Sender …" : "Få det fulde panel"}
        </button>
      </div>
      <label className="flex items-start gap-3 font-sans text-[15px] leading-[1.5] text-ink-soft">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-ink"
        />
        <span>
          Jeg accepterer, at SpAIke gemmer min e-mail og dette scan-resultat for at sende mig
          panel-rapporten og følge op på den.
        </span>
      </label>
      {error && <p className="font-sans text-[15px] leading-[1.5] text-red-700">{error}</p>}
    </form>
  );
}

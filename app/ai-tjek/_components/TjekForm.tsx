"use client";

import { useState } from "react";
import { stil } from "../../components/stil";

export default function TjekForm() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || !url.trim()) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/ai-tjek/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Noget gik galt. Prøv igen.");
        setBusy(false);
        return;
      }
      // Fuld navigation (ikke klient-router): rapporten er server-renderet med
      // egen metadata, og en frisk dokument-hentning er mest robust.
      window.location.assign(`/ai-tjek/rapport/${data.id}`);
    } catch {
      setError("Kunne ikke oprette forbindelse. Prøv igen.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row sm:flex-wrap gap-3 max-w-[36rem]">
      <input
        type="text"
        inputMode="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        disabled={busy}
        placeholder="jeres-domæne.dk"
        aria-label="Jeres website-adresse"
        className={`${stil.felt} sm:flex-1 sm:min-w-0 disabled:opacity-60`}
      />
      <button
        type="submit"
        disabled={busy || !url.trim()}
        data-track-event="ai_tjek_scan_klik"
        className={`${stil.knap} whitespace-nowrap disabled:hover:bg-ink`}
      >
        {busy ? "Tjekker … (5-10 sek.)" : "Tjek mit site"}
      </button>
      {error && <p className="font-sans text-[15px] leading-[1.5] text-red-700 sm:basis-full">{error}</p>}
    </form>
  );
}

"use client";

import { useState } from "react";

export default function Kontakt() {
  const [navn, setNavn] = useState("");
  const [email, setEmail] = useState("");
  const [besked, setBesked] = useState("");
  const [consent, setConsent] = useState(false);
  const [felde, setFelde] = useState(""); // honeypot: mennesker ser/udfylder den aldrig
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ navn, email, besked, consent, felde }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Noget gik galt. Prøv igen.");
        setBusy(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Kunne ikke oprette forbindelse. Prøv igen, eller skriv direkte til michael@spaike.dk.");
      setBusy(false);
    }
  }

  return (
    <section id="kontakt">
      <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-12 px-6 md:px-14 pt-20 pb-20 md:pt-24 md:pb-24">
        <div>
          <h2 className="font-display font-semibold tracking-[-0.02em] text-[2rem] md:text-[2.75rem] leading-[1.05]">
            Skriv, hvad I går og bøvler med.
          </h2>
          <p className="font-sans text-[17px] text-ink-soft mt-5 leading-[1.6] max-w-md">
            Ikke klar til et møde endnu? Helt fint. Send et par linjer om jeres
            situation, så svarer jeg personligt inden for en hverdag.
          </p>
          <p className="font-sans text-[15px] text-ink-soft mt-6">
            Foretrækker du mail eller kalender direkte:{" "}
            <a
              href="mailto:michael@spaike.dk"
              data-track-event="email_click"
              data-track-location="kontakt-sektion"
              className="text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              michael@spaike.dk
            </a>{" "}
            ·{" "}
            <a
              href="https://calendly.com/michael-spaike/new-meeting"
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location="kontakt-sektion"
              className="text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              book 30 minutter
            </a>
          </p>
        </div>

        <div>
          {done ? (
            <div className="border border-amber-dark rounded bg-cream-deep p-6">
              <p className="font-display text-2xl text-ink mb-1.5">Tak for din besked.</p>
              <p className="text-ink-soft leading-relaxed">
                Jeg vender tilbage inden for en hverdag på den mail, du har skrevet.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="kontakt-navn" className="block font-sans text-[15px] font-semibold text-ink mb-1.5">
                    Navn
                  </label>
                  <input
                    id="kontakt-navn"
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={120}
                    value={navn}
                    onChange={(e) => setNavn(e.target.value)}
                    placeholder="Navn"
                    className="w-full bg-white border border-ink/25 px-3.5 py-3 text-ink text-[16px] focus:border-ink focus:outline focus:outline-2 focus:outline-amber"
                  />
                </div>
                <div>
                  <label htmlFor="kontakt-email" className="block font-sans text-[15px] font-semibold text-ink mb-1.5">
                    E-mail
                  </label>
                  <input
                    id="kontakt-email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={200}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-mail"
                    className="w-full bg-white border border-ink/25 px-3.5 py-3 text-ink text-[16px] focus:border-ink focus:outline focus:outline-2 focus:outline-amber"
                  />
                </div>
              </div>
              <label htmlFor="kontakt-besked" className="block font-sans text-[15px] font-semibold text-ink -mb-2.5">
                Hvad går I og bøvler med?
              </label>
              <textarea
                id="kontakt-besked"
                required
                maxLength={4000}
                rows={5}
                value={besked}
                onChange={(e) => setBesked(e.target.value)}
                placeholder="Hej Michael, jeg er interesseret i at høre mere om …"
                className="bg-white border border-ink/25 px-3.5 py-3 text-ink text-[16px] focus:border-ink focus:outline focus:outline-2 focus:outline-amber resize-y"
              />
              {/* Honeypot: skjult for mennesker, bots udfylder den */}
              <input
                type="text"
                value={felde}
                onChange={(e) => setFelde(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                name="firma_web"
              />
              <label className="flex items-start gap-3 text-[14.5px] text-ink-soft leading-relaxed">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 accent-amber-dark"
                />
                <span>
                  Jeg accepterer, at SpAIke gemmer min besked og e-mail for at kunne svare mig.
                </span>
              </label>
              {error && (
                <p role="alert" className="text-[15px] text-red-700">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy || !consent}
                data-track-event="kontakt_besked_sendt"
                className="self-start bg-ink text-white px-6 py-3.5 font-sans text-[16px] font-semibold hover:bg-ink-soft transition-colors disabled:opacity-50"
              >
                {busy ? "Sender …" : "Send besked"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

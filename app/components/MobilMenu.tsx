"use client";

import { useEffect, useRef, useState } from "react";
import { BOOKING_URL } from "@/lib/trappen";

/*
 * Menu under 1024 px, hvor den vandrette menu er skjult. Samme veje som på
 * computer plus kundecases og booking, så en besøgende kan finde pris og
 * kontakt uden at scrolle til footeren. Lukker ved Escape, ved klik på et
 * link og ved klik udenfor.
 */
const links = [
  { href: "/ydelser", tekst: "Ydelser og priser", event: "ydelser_menu_click" },
  { href: "/#bevis", tekst: "Kundecases", event: "cases_menu_click" },
  { href: "/trappen", tekst: "De fire trin", event: "trappen_menu_click" },
  { href: "/tilskud", tekst: "Tilskud", event: "tilskud_menu_click" },
  { href: "/#om-mig", tekst: "Om mig" },
  { href: "/#kontakt", tekst: "Kontakt" },
];

export default function MobilMenu() {
  const [aaben, setAaben] = useState(false);
  const rod = useRef<HTMLDivElement>(null);
  const knap = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aaben) return;
    function tast(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setAaben(false);
        knap.current?.focus();
      }
    }
    function klik(e: MouseEvent) {
      if (rod.current && !rod.current.contains(e.target as Node)) setAaben(false);
    }
    document.addEventListener("keydown", tast);
    document.addEventListener("mousedown", klik);
    return () => {
      document.removeEventListener("keydown", tast);
      document.removeEventListener("mousedown", klik);
    };
  }, [aaben]);

  return (
    <div ref={rod} className="lg:hidden">
      <button
        ref={knap}
        type="button"
        aria-expanded={aaben}
        aria-controls="mobil-menu"
        onClick={() => setAaben((v) => !v)}
        className="font-sans text-[16px] text-ink px-2 py-2 underline decoration-ink/40 underline-offset-4 hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
      >
        {aaben ? "Luk" : "Menu"}
      </button>
      {aaben && (
        <nav
          id="mobil-menu"
          aria-label="Menu"
          className="absolute left-0 right-0 top-full bg-cream border-b-2 border-ink px-6 md:px-14 pt-2 pb-6"
        >
          <ul className="list-none m-0 p-0">
            {links.map((l) => (
              <li key={l.href} className="border-b border-ink/15">
                <a
                  href={l.href}
                  data-track-event={l.event}
                  onClick={() => setAaben(false)}
                  className="block py-3.5 font-display font-semibold text-[1.35rem] text-ink"
                >
                  {l.tekst}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-sans text-[16px]">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-umami-event="book_moede_click"
              data-umami-event-location="mobilmenu"
              className="text-ink underline decoration-ink/40 underline-offset-4 hover:decoration-ink"
            >
              Book et møde på 30 minutter
            </a>
          </p>
        </nav>
      )}
    </div>
  );
}

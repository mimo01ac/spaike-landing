"use client";

import { stil } from "../components/stil";

/**
 * "Download som PDF" (SPA-1291): åbner browserens print-dialog, hvor
 * print-stilarket i globals.css (.katalog) lægger kataloget på 2 A4-sider.
 * Umami-eventet sendes af Analytics.tsx (delegeret klik via data-track-event),
 * før dialogen åbner. Titlen sættes kort, så den gemte fil hedder noget pænt.
 * Vises som tekstlink: siden har i forvejen én primær knap pr. visning.
 */
export default function PdfKnap({
  placering,
  inverted = false,
}: {
  placering: string;
  inverted?: boolean;
}) {
  function print() {
    const titel = document.title;
    document.title = "SpAIke ydelser og priser";
    window.print();
    document.title = titel;
  }

  return (
    <button
      type="button"
      onClick={print}
      data-track-event="ydelser_pdf_click"
      data-track-placering={placering}
      className={`print-skjul cursor-pointer font-sans text-[17px] ${inverted ? stil.linkMoerk : stil.link}`}
    >
      Download som PDF
    </button>
  );
}

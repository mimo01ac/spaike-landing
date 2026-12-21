import Logo from "./Logo";
import MobilMenu from "./MobilMenu";
import { BOOKING_URL } from "@/lib/trappen";

/*
 * Menuen følger historien: Trappen (hvor er I), Ydelser (hvordan og hvad det
 * koster), og testen som den ene tydelige handling. "Book møde" er et
 * tekstlink ved siden af.
 */
export default function Header() {
  const link = "underline decoration-transparent underline-offset-[6px] hover:decoration-ink transition-colors";
  return (
    <header className="sticky top-0 z-50 bg-cream">
      <div className="px-6 md:px-14 h-[4.5rem] flex items-center justify-between gap-6">
        {/* Rod-relative links: Header genbruges på undersider, hvor rene #ankre ville være døde. */}
        <a href="/" aria-label="SpAIke" className="flex items-baseline">
          <Logo size="md" />
        </a>
        <nav className="hidden lg:flex items-center gap-9 font-sans text-[16px] text-ink">
          <a href="/trappen" data-track-event="trappen_menu_click" className={link}>
            Trappen
          </a>
          <a href="/ydelser" data-track-event="ydelser_menu_click" className={link}>
            Ydelser
          </a>
          <a href="/tilskud" data-track-event="tilskud_menu_click" className={link}>
            Tilskud
          </a>
          <a href="/#om-mig" className={link}>
            Om mig
          </a>
          <a href="/#kontakt" className={link}>
            Kontakt
          </a>
        </nav>
        <div className="flex items-center gap-4 sm:gap-6">
          <MobilMenu />
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-umami-event="book_moede_click"
            data-umami-event-location="header"
            className={`hidden sm:inline font-sans text-[16px] text-ink ${link}`}
          >
            Book møde
          </a>
          <a
            href="/tjek"
            data-track-event="snapshot_menu_click"
            className="bg-ink text-white px-4 py-2.5 font-sans text-[15px] font-semibold hover:bg-ink-soft active:scale-[0.97] transition-[background-color,transform] duration-150"
          >
            Find jeres tidsrøvere
          </a>
        </div>
      </div>
    </header>
  );
}

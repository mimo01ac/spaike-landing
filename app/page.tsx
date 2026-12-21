import Header from "./components/Header";
import Kontakt from "./components/Kontakt";
import Footer from "./components/Footer";
import TilskudBjaelke from "./components/TilskudBjaelke";
import TrappeHero from "./components/forside/TrappeHero";
import { DerforGaarDetIStaa, VejenOp, Bevis, KomSelvIGang, OmMig } from "./components/forside/Sektioner";

// Tilskudsbjælken afhænger af dato; revalidér hver time.
export const revalidate = 3600;

/*
 * Forsiden fortæller én historie med trappen som rygrad (review 20-12-2026):
 * hvad og for hvem + trappen (TrappeHero), opgaver der kører i dag (bevis tidligt,
 * review 21-12), samarbejdet med pris, hvem står bag, derfor går det i stå,
 * kom selv i gang, kontakt.
 * Testen (/tjek) er den ene tydelige handling.
 */
export default function Home() {
  return (
    <>
      <TilskudBjaelke />
      <Header />
      <main>
        <TrappeHero />
        <Bevis />
        <VejenOp />
        <OmMig />
        <DerforGaarDetIStaa />
        <KomSelvIGang />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}

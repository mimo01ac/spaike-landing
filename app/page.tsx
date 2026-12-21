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
 * hvad og for hvem + trappen (TrappeHero), derfor går det i stå, vejen ét trin
 * op, opgaver der kører i dag, kom selv i gang, hvem står bag, kontakt.
 * Testen (/tjek) er den ene tydelige handling.
 */
export default function Home() {
  return (
    <>
      <TilskudBjaelke />
      <Header />
      <main>
        <TrappeHero />
        <DerforGaarDetIStaa />
        <VejenOp />
        <Bevis />
        <KomSelvIGang />
        <OmMig />
        <Kontakt />
      </main>
      <Footer />
    </>
  );
}

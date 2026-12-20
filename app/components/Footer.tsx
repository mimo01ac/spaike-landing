import { DoubleRule, SpaikeWordmark } from "./EditorialUI";

export default function Footer() {
  return (
    <footer className="bg-cream-deep">
      <DoubleRule />
      <div className="max-w-editorial mx-auto w-full px-6 md:px-14 pt-10 pb-7">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12">
          <div>
            <SpaikeWordmark size="lg" />
            <p className="font-serif text-base text-ink-soft leading-snug mt-4 max-w-sm">
              Jeg får de opgaver, der tager mest af jeres tid, til at køre af sig selv. Fast pris, i jeres egne
              systemer.
            </p>
          </div>
          <div>
            <p className="font-sans text-[13px] font-semibold text-ink mb-3">Sider</p>
            <ul className="font-serif text-base space-y-2">
              {/* Rod-relative: Footer genbruges på undersider. */}
              <li><a href="/trappen" data-track-event="trappen_footer_click" className="hover:text-amber-dark transition-colors">Trappen</a></li>
              <li><a href="/tjek" data-track-event="snapshot_footer_click" className="hover:text-amber-dark transition-colors">Find jeres trin</a></li>
              <li><a href="/ydelser" data-track-event="ydelser_footer_click" className="hover:text-amber-dark transition-colors">Ydelser</a></li>
              <li><a href="/tilskud" data-track-event="tilskud_footer_click" className="hover:text-amber-dark transition-colors">Tilskudstjek</a></li>
              <li><a href="/ai-tjek" data-track-event="ai_synlighed_footer_click" className="hover:text-amber-dark transition-colors">AI-synlighed</a></li>
              <li><a href="/#kontakt" className="hover:text-amber-dark transition-colors">Kontakt</a></li>
            </ul>
          </div>
          <div>
            <p className="font-sans text-[13px] font-semibold text-ink mb-3">Kontakt</p>
            <ul className="font-serif text-base space-y-2">
              <li>
                <a
                  href="mailto:michael@spaike.dk"
                  data-track-event="email_click"
                  className="hover:text-amber-dark transition-colors"
                >
                  michael@spaike.dk
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/michaelmortensen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="linkedin_click"
                  className="hover:text-amber-dark transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-9 pt-4 border-t border-rule flex flex-col gap-3 md:flex-row md:items-center md:justify-between font-sans text-[13px] text-muted">
          <span>© {new Date().getFullYear()} SpAIke ApS</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/privatlivspolitik" className="hover:text-amber-dark transition-colors">Privatlivspolitik</a>
            <a href="/databehandleraftale" className="hover:text-amber-dark transition-colors">Databehandleraftale</a>
            <a href="/slutbrugervilkaar" className="hover:text-amber-dark transition-colors">Vilkår</a>
          </div>
          <span>spaike.dk</span>
        </div>
      </div>
    </footer>
  );
}

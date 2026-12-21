import { SpaikeWordmark } from "./EditorialUI";

export default function Footer() {
  const link = "underline decoration-transparent underline-offset-4 hover:decoration-white transition-colors";
  return (
    <footer className="bg-ink text-white">
      <div className="px-6 md:px-14 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr] gap-12">
          <div>
            <SpaikeWordmark size="lg" inverted />
            <p className="font-sans text-[16px] text-white/75 leading-[1.55] mt-5 max-w-sm">
              Jeg får de opgaver, der tager mest af jeres tid, til at køre af sig selv. Fast pris, i jeres egne
              systemer.
            </p>
          </div>
          <div>
            <p className="font-sans text-[14px] text-white/60 mb-3">Sider</p>
            <ul className="list-none m-0 p-0 font-sans text-[16px] space-y-2">
              {/* Rod-relative: Footer genbruges på undersider. */}
              <li><a href="/trappen" data-track-event="trappen_footer_click" className={link}>Trappen</a></li>
              <li><a href="/tjek" data-track-event="snapshot_footer_click" className={link}>Find jeres trin</a></li>
              <li><a href="/ydelser" data-track-event="ydelser_footer_click" className={link}>Ydelser</a></li>
              <li><a href="/tilskud" data-track-event="tilskud_footer_click" className={link}>Tilskudstjek</a></li>
              <li><a href="/ai-tjek" data-track-event="ai_synlighed_footer_click" className={link}>AI-synlighed</a></li>
              <li><a href="/#kontakt" className={link}>Kontakt</a></li>
            </ul>
          </div>
          <div>
            <p className="font-sans text-[14px] text-white/60 mb-3">Kontakt</p>
            <ul className="list-none m-0 p-0 font-sans text-[16px] space-y-2">
              <li>
                <a href="mailto:michael@spaike.dk" data-track-event="email_click" className={link}>
                  michael@spaike.dk
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/michaelmortensen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="linkedin_click"
                  className={link}
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-5 border-t border-white/15 flex flex-col gap-3 md:flex-row md:items-center md:justify-between font-sans text-[14px] text-white/60">
          <span>© {new Date().getFullYear()} SpAIke ApS</span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="/privatlivspolitik" className={link}>Privatlivspolitik</a>
            <a href="/databehandleraftale" className={link}>Databehandleraftale</a>
            <a href="/slutbrugervilkaar" className={link}>Vilkår</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

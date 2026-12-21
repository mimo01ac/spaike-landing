# DEFERRED — bevidste fravalg (append-only)

Format: hvad blev fravalgt · hvorfor · det rigtige · effort (S/M/L).

## 2026-08-30 · AI-tjek (/ai-tjek) v1

- Automatisk AI-panel-kørsel (Perplexity/Claude web search + mail-token-flow + Brevo-rapportmail) · fart: v1 shipper uden nye betalte API-afhængigheder; leads notificeres til Michael og panelet køres manuelt med den eksisterende ai-visibility-motor · det rigtige: async kø m. mail-verifikation før LLM-kald, jf. build-skitsen i vaultens lead-magnet-dom · effort M
- CWV-tjek via PageSpeed Insights-API · fart: tilføjer 10-20 sek. latenstid + API-nøgle; instant-oplevelsen prioriteret · det rigtige: async CWV-berigelse af rapporten · effort S
- Fuld E2E af scan→rapport mod rigtig PocketBase · scope: E2E mocker scan-API'et; motoren dækkes af CLI-harness (scripts/ai-tjek-cli.mjs) + manuel verifikation · det rigtige: test-PB-instans eller PB-mock i webServer · effort M
- Globalt dagsloft er in-memory pr. serverless-instans (best effort) · fart: rigeligt ved lav trafik, og scan-trinnet er gratis (ingen LLM) · det rigtige: delt tæller i PocketBase/KV · effort S
- Dynamisk OG-billede pr. rapport ("sell the screenshot") · fart · det rigtige: @vercel/og med score-kort · effort S

## 2026-09-17 · Pris-synligheds-tjek

- Pris-detektion er heuristisk (valuta+tal-regex på rå HTML) og prober kun forsiden, /priser, /pricing + ét prislink fundet i forsidens HTML · fart: rammer de fleste danske sites uden ekstra latenstid · det rigtige: følg prislink i sitemap/nav dybere + evt. price/Offer-schema-parse, så prissider på atypiske stier (fx /abonnement, /produkter) også fanges · effort S
- Pris-tjekket er 0-point (spotlight), tæller ikke i scoren · bevidst: undgår at rebalancere 100-skalaen og bryde gemte scores/forventninger · det rigtige: overvej en vægtet pris-akse i en score-v2 · effort M

## 2026-11-01 · Tilskudstjek (/tilskud) v1

- Puljealarm er kun et flag (`pulje_alarm`) på leadet; der sendes ingen automatisk påmindelse · fart: november-vinduet er om 8 dage, Michael sender manuelt fra PB-listen · det rigtige: cron/Brevo-liste der mailer tilmeldte X dage før `aabner` og når ansøgningssystemet åbner · effort S. **Tænd senest: 2027-02-15** (før cyber-puljen 1/3-2027); reminder lægges i kalenderen.
- Samtale persisteres ikke i localStorage (reload = forfra) · fart · det rigtige: samme mønster som ai-innovationsdag (restoredMessages) · effort S
- Vurderingen vises fuldt på skærmen undtagen ansøgningsudkastet (mail-gate); ingen delbar rapport-URL · fart/scope · det rigtige: gem vurdering i PB ved tool-kald og giv `/tilskud/rapport/[id]` som ai-tjek · effort M
- CVR-data verificeres ikke mod årsregnskab (kun alder som proxy for "mindst ét aflagt regnskab") · fart: cvrapi.dk har ikke regnskabsdata · det rigtige: CVR/Virk regnskabsopslag eller spørg eksplicit (agenten spørger når proxyen er usikker) · effort M
- Ingen Turnstile i prod (nøgler mangler i Vercel) · scope: samme tilstand som de øvrige routes; beskyttelse = session-token + tur-loft + IP-rate-limit (in-memory pr. instans) · det rigtige: Turnstile-nøgler + delt rate-limit · effort S. **Sikkerhedsnet: tjek Anthropic-forbrug ugentligt indtil 2026-12-01; tænd Turnstile ved tegn på misbrug.**
- E2E dækker kun at siden renderer (PUBLIC_PAGES); chat/lead mod rigtig Claude/PB dækkes af CLI-harness (`scripts/tilskud-cli.mjs flow`) · fart · det rigtige: Playwright-spec med mocket /api/tilskud · effort S
- Model er `claude-opus-5-5` med lav effort uden målt kvalitets-/kost-sammenligning mod Sonnet/Haiku · fart · det rigtige: 20 fixture-samtaler scoret på egnetheds-korrekthed + pris pr. samtale · effort M
- Markedsafdækning af rådgivere (sammenligning af 2-3 rådgivere fra databasen) er kun et punkt i "næste skridt", ikke en leverance · scope v1 · det rigtige: hent rådgivere fra ehmidt.dk-databasen efter kompetence og generér sammenligningsark · effort M
- CVR-data kan i fallback-stien komme fra klienten (browser-opslag hos cvrapi.dk, serveren validerer kun CVR-match og typer) · fart: Vercels IP er kvote-blokeret hos cvrapi.dk · LØST samme dag: Erhvervsstyrelsens CVR-ES er nu primær kilde (server-hentet); klient-fallback består kun hvis ES er nede/ukonfigureret · effort gjort
- Navnesøgningen filtrerer på `sammensatStatus = NORMAL` og viser kun 8 hits uden paginering eller geo-/branche-filter · fart · det rigtige: "vis flere", filter på postnummer, og visning af binavn når det var binavnet der matchede · effort S
- CLI-harnessen tester ikke browser-fallbacket (den rammer serverens opslag, som virker lokalt) · fart · det rigtige: `--cvr-fallback` flag der sender et cvrapi-svar med, eller Playwright-spec mod preview · effort S

## 2026-11-01 · Tilskudstjek voice-tilstand v1

- Talegenkendelse via browserens Web Speech API (da-DK; Google-baseret i Chrome, svag/ingen støtte i Firefox og dele af Safari) · fart: Michael skal teste i morgen · det rigtige: server-side STT (ElevenLabs Scribe eller Deepgram Nova-3) eller en rigtig realtidsagent (ElevenLabs Agents / Pipecat, jf. vault "Spotless dansk voice-agent") · effort M
- Ingen barge-in (brugeren kan ikke tale oven i agenten; "Tal"-knappen afbryder) og ingen mikrofon-måler/enhedsvælger (vault-mønsteret) · fart · det rigtige: VAD + afbrydelse, mic-check før start · effort S-M
- Tur-latens = Claude-svar (3-8 s) + TTS af hele svaret før afspilning · fart · det rigtige: sætningsvis TTS-streaming mens teksten streamer · effort M
- Stemme = "Michael Stemme" (professionel klon af Michaels stemme, da) sat i env `TILSKUD_TTS_VOICE`; ikke øre-testet af native lyttere endnu · beslutning: Michael vurderer i morgen; alternativ "Mads SpAIke" (BIWC0507fYMfhPcAEIRP) · effort XS (kun env)
- TTS-kald er ikke cost-cappet ud over rate-limit pr. IP (80/5 min) · fart · det rigtige: dagligt tegn-loft pr. session + global breaker · effort S. **Tjek ElevenLabs-forbrug sammen med Anthropic-forbruget ugentligt til 2026-12-01.**

## 2026-11-01 · Tilskudstjek stemme v2 (ElevenLabs Agents) + sessioner

- v1 (Web Speech + oplæsning af chatten) er erstattet helt; punkterne i afsnittet ovenfor er dermed lukket undtagen stemmevalget.
- Agentens LLM er Claude Sonnet 4.6 (A/B 2026-11-01 i simulation: 10/10 noteringer mod 9/10 for gpt-4o og ustabile Haiku 4.5/Gemini Flash), men svartiden er ikke målt i en rigtig samtale · fart · det rigtige: mål tid-til-første-lyd i ElevenLabs-dashboardet efter Michaels test, skift til gpt-4o via `TILSKUD_VOICE_LLM` + sync hvis den føles træg · effort XS
- Stemmen er "Michael Stemme" (pro-klon) på eleven_flash_v2_5; "Spajk" er skrevet fonetisk i prompten i stedet for en udtale-ordbog · fart · det rigtige: øre-test, evt. alias-ordbog for "SpAIke" og "SMV Digital" · effort S
- Omkostningsvagt: agentens `call_limits.daily_limit` = 50 samtaler/døgn og 5 samtidige (fail-closed hos ElevenLabs) + rate-limit 5 starter/10 min pr. IP. Ingen beløbsloft · det rigtige: månedligt forbrugsloft i ElevenLabs-kontoen · effort XS (Michael, dashboard)
- Tjeklisten afhænger af, at agenten kalder `noter_afklaring`; der er ingen server-side kontrol undervejs · det rigtige: hvis rigtige samtaler viser huller, så en let Haiku-opsummering af udskriften efter hver brugertur som fallback · effort M
- `voice-resultat` kører Claude Opus 5.5 synkront (ca. 20-45 s) inden for Vercels 60 s · fart · det rigtige: streame eller køre i baggrunden med polling, hvis vurderingen bliver langsommere · effort M
- Sessioner gemmes for alle (Michael-beslutning); ingen automatisk sletning af gamle `tilskud_sessioner` · det rigtige: slet sessioner uden lead efter fx 12 måneder (cron eller PB-hook) · effort S

## 2026-11-02 · Stemme v2.1 (SpAIke-voice-standard) + navn/e-mail før start

- Rettet efter Michaels test: stemmen er nu SpAIkes standard (Mathias, eleven_v3_conversational, 0.5/0.85/0.95) i stedet for "Michael Stemme" på flash_v2_5. Punktet om stemmevalg ovenfor er lukket.
- Udtale-ordbog ("AI" → "kunstig intelligens", "SpAIke" → "Spajk") er bygget i sync, men springes over: ElevenLabs-nøglen mangler rettigheden `pronunciation_dictionaries_read/write` · det rigtige: giv nøglen rettigheden, kør `npm run tilskud:voice -- sync` · effort XS (Michael, ElevenLabs-dashboard). Prompt + `tilTaleDansk` dækker indtil da (0 "AI" i simulationer).
- Mikrofon-gaten kræver lyd over 12 % før "Start samtalen" · ingen "start alligevel"-vej, hvis en mikrofon er meget svag · det rigtige: vis knappen efter fx 10 s uden lyd · effort XS
- Resultatet mailes automatisk ved slut; forlader brugeren siden efter kvalificeringen i chatten uden at vælge, sendes intet (sessionen er gemt og Michael har start-mailen) · effort S hvis det skal ændres
- Forberedelsen i stemmen bruger op til seks korte spørgsmål (ét pr. tur) i stedet for chatten fire, fordi forankring er delt i tre ture · bevidst valg for talt dansk

## 2026-11-02 · Efter infowebinaret: kort kvalificering, ambition, fri formulering

- Formulerings-tjek trin 2 (Michaels idé): før resultatet vises, sammenlign 2B, 2C og 2D2 med tidligere genererede tekster (6-ords-sekvenser) og skriv om over en grænse · udskudt: kræver at teksterne er gemt i PB `tilskud_sessioner`, og spaike-crm er nede · trin 1 (fri formulering i prompten) er bygget og målt: 0-2 % overlap på 2D2, 7 % på 2B mellem to virksomheder · effort S
- Kvalificeringen spørger ikke længere om de minimis, tilskudsindtægter eller dobbeltfinansiering (ejerskab over 25 % blev tilføjet igen samme dag, fordi danske datterselskaber af store koncerner ellers slipper igennem); de tager det i ansøgningen · bevidst valg (Michael 2026-11-02)

## 2026-11-02 · Fortsæt hvor du slap

- Skifter brugeren fra chat til stemme midt i en session, får stemmeagenten chat-svarene som kontekst, men den endelige vurdering bygger kun på stemme-udskriften (klientens kopi starter tom ved skift) · det rigtige: send chat-historikken med til VoiceSamtale ved skift · effort S
- Genoptagelse kun inden for 7 dage og ikke efter lead/vurdering · bevidst valg
- Fortsæt-linket sendes også til adresser, der ikke findes (bounce hos Brevo) · lav risiko, kræver at man kender e-mail og CVR · effort XS hvis det skal begrænses

## 2026-11-23 · Katalog-side /ydelser (SPA-1289)

- `/tjek` (Snapshot) findes ikke endnu; midlertidig 307-redirect `/tjek` → `/ai-tjek` i `next.config.mjs`, så CTA'en ikke giver 404 · scope: Snapshot bygges i næste ticket i kæden · det rigtige: fjern redirecten i samme commit som `app/tjek/page.tsx` (ellers vinder redirecten over siden) · effort S
- Indholdet (trin, priser, moduler, beviser) ligger som konstanter i `app/ydelser/page.tsx`, ikke i en delt datakilde · fart · det rigtige: `lib/ydelser.ts` som én kilde, hvis priserne skal genbruges i Snapshot, tilbud eller tilskudsflowet · effort S
- Vækst-sporet (Markedskort + Pipeline-modul) vises uden pris, og modul-kortene linker til booking i stedet for egne undersider · scope: pris ikke besluttet, undersider ikke bestilt · det rigtige: pris på siden når den er låst; evt. én underside pr. modul med case · effort M
- E2E dækker kun at siden renderer, nav-linket og link-integritet; ingen test af Umami-attributter på CTA'erne · fart · det rigtige: Playwright-assert på `data-track-event` for de tre events · effort S

## 2026-11-23 · SpAIke Snapshot (/tjek) v1

- Ingen branche-benchmark ("virksomheder som jer får typisk X % automatiseret") · designnoten har ingen kilde til tallene · det rigtige: egne tal fra Snapshot-leads + diagnoser, når der er nok data pr. branche · effort M
- Leadet får ingen mail med rapporten; detaljerne vises kun på skærmen efter mail-gaten · fart, og ingen rigtige mails i natbyg · det rigtige: Brevo-mail med rapporten (rapport-eksemplet i vaulten) eller delbar `/tjek/rapport/[id]` · effort M
- Niche-detektion og research-opfølgning (designnotens tier 2) er ikke bygget; Michael følger op manuelt fra notifikationsmailen · scope · det rigtige: agent der bruger firma + domæne → niche → branche-follow-up i kø til godkendelse · effort L
- Modenhed 0-3 bygger på ét selvrapporteret svar (spørgsmål 9 erstatter prototypens "Har I forsøgt at løse det før?"; "prøvet, men gik i stå" giver niveau 1) · fart · det rigtige: kalibrér mod diagnoserne · effort S
- Højst tre opgaver kan vælges, så flowet holder sig på 9 spørgsmål · scope · det rigtige: OK som det er, genovervej hvis mange vælger "Andet" · effort S
- Svar gemmes ikke i localStorage (reload = forfra) · fart · det rigtige: gem kladden lokalt · effort S
- Ingen Turnstile på snapshot-action; beskyttelse er honeypot + IP-rate-limit (5 pr. 10 min, in-memory pr. instans) og ingen LLM-kald, så misbrug koster kun PB-rækker og mails til Michael · fart · det rigtige: Turnstile når nøglerne sættes for hele sitet · effort S
- Collection `snapshot_leads` er ikke oprettet i production (natbyg må ikke skrive dertil); indtil da gemmes intet, men mailen til Michael bærer leadet · regel for natbyg · det rigtige: Michael kører `node --env-file=.env.local scripts/setup-pocketbase.mjs` · effort S

## 2026-11-23 · /ydelser som PDF-leave-behind (SPA-1291)

- PDF'en laves af browserens print-dialog (`window.print()`), ikke som en færdig fil: brugeren skal selv vælge "Gem som PDF", og Safari/Firefox er ikke afprøvet (kun Chromium) · ticketens rammer (ingen ny route) · det rigtige: hvis det skal være ét klik til en fil, en statisk PDF bygget i CI med Playwright og lagt i `public/` · effort S
- Sideantallet holdes af faste print-skriftstørrelser; side 1 har ca. 5 % luft, så længere tekster på trin eller moduler kan give en tredje side · fart · det rigtige: Playwright-testen fanger det (den fejler ved 3 sider), så bare kør den ved tekstændringer · effort S
- Den globale print-regel for case-briefen (`body * { visibility: hidden }`) gælder stadig på alle andre sider, så de printer tomt · uden for ticket · det rigtige: scope reglen til siden med `.brief-print` (`body:has(.brief-print)`) · effort S

## 2026-11-30 · Snapshot: trappe 0-4 + kvalitetsspor
- Timeløn spørges ikke længere; fast standard 300 kr. (kan rettes i resultatet) · fart: holder testen på 9 spørgsmål · det rigtige: standard pr. branche ud fra DST-lønstatistik · S
- Svag kontrol (trin 3-4 med kun gennemlæsning) giver en "det mangler I"-tekst, ikke et eget tilbud med side og pris · scope: Agent-sundhedstjekket er ikke besluttet som ydelse · det rigtige: produktside + link fra kvalitetsboksen, når ydelsen er besluttet · S
- Samme konkrete eksempel pr. trin (opfølgning efter kundemøde), team-vinkel ("send til 2-3 ledere"), trappe-grafik og GEO-FAQ på /tjek-introen er ikke bygget (punkt 4-7 i teardown-noten) · scope: Michael godkendte punkt 1-3 · det rigtige: tages i næste runde, når kampagnen har kørt en uge · M
- Gamle svar (cachet side med `modenhed`/`timeloen`) mappes i `validerSvar`; der er ingen udløbsdato på mappingen · fart · det rigtige: fjern mappingen efter 2026-12-31 · S

## 2026-12-20 · Forside med trappen + /trappen (prototype til gennemsyn)
- De gamle forsidekomponenter (`Hero`, `WhatWeBuild`, `DiscoveryCTA`, `BuildItYourself`, `Manifest`) ligger ubrugte i `app/components/` · fart: prototypen skal ses, før noget slettes · det rigtige: slet dem, når forsiden er godkendt · S
- Case-teksterne på forsiden og /trappen (JUC, Audiovox, WePlan) er skrevet ud fra modulbeskrivelserne på /ydelser, ikke bekræftet med kunderne · fart · det rigtige: Michael bekræfter ordlyd og navne før merge · S
- Kun overskrifter, knapper og korte linjer har været gennem sprogreview · fart · det rigtige: fuldt sprogreview af forsiden og /trappen før merge · S
- /ai-tjek hedder kun "AI-synlighed" i footeren; siden selv er uændret · scope · det rigtige: omdøb på siden sammen med merge af `feature/ai-tjek-kommerciel` · S
- /trappen bruger standard-delebilledet · fart · det rigtige: eget OG-billede med trappen · S
- De danske tal (DST 59 %, DI 42/24/11 %) står som tekst med kontroldato 20-12-2026 i `lib/trappen.ts` og komponenterne · fart · det rigtige: tjek kilderne igen, når DST og DI opdaterer · S
- Krediteringen af Marketingpod nederst på /trappen kunne ikke findes online · scope · det rigtige: Michael bekræfter kilden, ellers fjernes linjen · S

## 2026-12-21 · Ny designretning (prototype oven på trappe-forsiden)
- Forsiden, /trappen, header, footer og kontakt er tegnet om; /ydelser, /tilskud, /ai-tjek, /ai-innovationsdag og field notes har kun fået nye farver og skrifter via tokens og har stadig de gamle kendetegn (01-04, mono-versaler, pile, kort i gitter, kursivt farvet ord) · fart: retningen skal godkendes først · det rigtige: tegn siderne om én ad gangen efter `docs/design-retning-2026-12.md` · L
- Token-navnene `cream`, `cream-deep` og `font-serif` er beholdt med nye værdier · fart: ét sted at skifte · det rigtige: omdøb til `grund`, `grund-dyb`, `font-display`, når retningen er godkendt · M
- Ingen fotos: "Hvem står bag" er ren tekst, og "Opgaver, der kører i dag" har ingen skærmbilleder · mangler materiale · det rigtige: portræt + arbejdsfoto af Michael og anonymiserede skærmbilleder · S, når billederne findes
- Delebilleder (`public/og/*`), favicon og field note-illustrationer er stadig i creme-looket · scope · det rigtige: tegn dem om i de nye farver · M
- LinkedIn-karrusellen er i creme-looket · scope · det rigtige: ny skabelon, når retningen er godkendt · S
- `Dateline` i `EditorialUI.tsx` og de gamle forsidekomponenter bruges ikke længere · fart · det rigtige: slet · S
- Den globale designbrief `~/.claude/design/boardroom.md` og vaultens Brand System beskriver stadig creme + serif · beslutning: brandet er låst af Michael · det rigtige: opdatér begge, hvis retningen godkendes · S

## 2026-12-21 · Hele sitet i den nye designretning + sammenkobling (prototype)
Afløser første punkt i afsnittet ovenfor: alle undersider er nu tegnet om (ydelser, tjek, tilskud, AI-synlighed, innovationsdag, artikler, branchesider, juridiske sider), og de gamle forsidekomponenter og `Dateline`/`DoubleRule`/`SectionLabel` er slettet.

Ikke set i den rigtige rute (kun via efterligning lokalt, fordi nøgler og database ikke findes lokalt):
- `/ai-tjek/rapport/[id]`: tegnet om og set med rigtige scan-resultater sat ind i komponenten, men ikke på en rigtig rapport · det rigtige: åbn én rigtig rapport på previewet · S
- Tilskudsflowets trin efter CVR-opslag og stemmesamtalen i gang: set med efterlignet API, ikke mod de rigtige tjenester · det rigtige: kør `node scripts/tilskud-cli.mjs flow` og ét gennemløb i browseren på previewet · S
- Tilskudsbjælken vises ikke i dag (ingen pulje med kendt lukkedato), så den er kun set som markup · S
- `fra-prototype-til-drift` (upubliceret artikel) er tegnet om ud fra koden og ikke set · S

Tekst, der bør rettes, men som kræver Michaels stillingtagen (ikke ændret):
- `/tilskud` siger stadig "op til 150.000 kr." og "I den aktuelle pulje er tilskuddet 50.000 til 150.000 kr.", men den pulje lukkede 16/11-2026, og den næste (marts 2027) har loft på 50.000 kr. Datoerne er sidst kontrolleret 1/11-2026 · det rigtige: tjek smvdigital.dk og ret tekst + `lib/tilskud/puljer.ts` · S
- Privatlivspolitikken bruger "vi/os" om SpAIke og siger både "behandlet i EU/USA" og "data forlader ikke EU" · det rigtige: gennemskrivning i jeg-form og én sand sætning om, hvor data behandles · M
- Innovationsdag-guiden taler om "mentorer" i flertal; "62% … kritiske sårbarheder" står uden kilde ved tallet · S (pilotvirksomheder er taget ud 22/12 efter Michaels besked)
- Idékataloget hedder "Se hvad andre har bygget", men indholdet er idéer fra markedsresearch · S
- Den engelske artikel (Anthropic) slutter med den danske fælles afslutning; kopiér-knappen i `StarterPrompt` siger "Copy" på danske sider · S
- Branchesiderne og de skjulte artikler slutter stadig med "Commercial impact, drevet af AI." · S
- AI-synlighed-rapporten viser `scan.score` med fast "/100", mens kommentaren siger, at tallet beregnes af tjekkene · S
- Navnet "AI-tjek" står stadig i privatlivspolitikken og i den interne lead-mail (`app/api/ai-tjek/lead/route.ts`) · S

Teknisk:
- Statusfarver (grøn/rød) er skrevet som faste værdier i tilskud og AI-synlighed; der er ingen statusfarve i tokens · det rigtige: `status-ok`/`status-fejl` i `tailwind.config.ts` · S
- Artiklernes illustrationer er bygget om fra SVG til HTML (fælles dele i `illustrations/dele.tsx`), fordi SVG-teksten blev ca. 5 px på mobil · bevidst · S
- `BOOKING_URL` er defineret tre steder (lib/trappen.ts, ydelser, SnapshotFlow) · det rigtige: én import · S
- `.legal-prose` i `globals.css` og `METODE_TRIN[].n` bruges ikke længere · S

## 2026-12-22 · Eksternt review 21/12 (vault: SpAIke hjemmesidereview), første runde
Rettet: møde 30 min overalt (Calendly er 30 min), mobilmenu, feltnavne i kontaktformularen, trin 3-sætningen, godkendelse adskilt fra kvalitetstest, samarbejdsforløbet hedder ikke længere "fire trin", kundebevis lige efter toppen, kortere statistik, ressourcer længere nede, mindre trappe med "vælg et trin", Snapshot-beløbet forklaret som lønomkostning (ikke besparelse), AI-spørgsmålet gælder den største valgte opgave (tragt v=3).

Åbent fra reviewet:
- Calendly-typen hedder "SpAIke Call" og er på engelsk · det rigtige: Michael omdøber til fx "Afklaring af én arbejdsgang" og slår dansk til i Calendly · S
- Ejerskab: ydelser siger "I ejer det bagefter", slutbrugervilkårene giver brugsret i aftaleperioden · beslutning hos Michael · S når besluttet
- Pris: om Forstå er obligatorisk, hvor meget der krediteres, om Hold er valgfri og bindingen, licenser/forbrug oveni · beslutning hos Michael · M
- Tilskud: beløb og puljestatus skal tjekkes hos SMV:Digital · S
- Uddybede cases (før/efter, systemer, målegrundlag, godkendt skærmbillede) · kræver materiale og kundernes ok · M/L
- Knapteksten "Find jeres trin" vs. "Få overblik over jeres tidsrøvere" · ikke besluttet · S
- Michaels databeskrivelser (DPA, privatliv, ydelser) skal afstemmes med de faktiske leverancer · M
- 22/12: kundenavne fjernet fra alle offentlige sider efter Michaels besked (kun anonyme beskrivelser: udbyder af juridisk efteruddannelse i seks lande, dansk producent af høreværn, rådgiver i byggeriet; korte former på /ydelser af hensyn til PDF'en). Virksomhedsstørrelsen (10-250 ansatte, ejerledede) står ikke længere i synlig tekst eller metadata; målgruppen beskrives som en situation (ingen udviklingsafdeling). Bemærk: live-sitet viser stadig JUC, Audiovox og WePlan med navn, og WePlan var i maj besluttet ikke at være offentlig case · S

## 2026-12-22 · Købsvej, ejerskab, tilskud, knaptekst, cases (Michaels ja)
- Købsvej på /ydelser (#koeb): Forstå ikke krav, fuld kreditering inden 4 uger (højst modulets pris), Hold valgfri med 12 mdr. binding og derefter 3 mdr. opsigelse, licenser/forbrug på kundens egen konto, regneeksempel 66.000 kr. første år. Sektionen er skjult i PDF'en for at holde 2 sider · det rigtige: tag købsvejen med i PDF'en, hvis den skal være leave-behind · S
- Slutbrugervilkår omskrevet (ejerskab vs. brugsret, udlevering ved ophør). Skrevet af mig, ikke juridisk gennemgået · det rigtige: lad en advokat læse afsnittet, før konsulentaftalen henviser til det · S
- Tilskud: puljekalender, side og agentens faktagrundlag følger nu puljerne verificeret 21/12 (cyber 1.-8. marts 2027 op til 50.000 kr., digitalisering 3.-10. maj 2027 op til 75.000 kr., robot 25/1-1/2 2027). Åbent:
  - Stemmeagenten hos ElevenLabs har stadig det gamle faktagrundlag, indtil `npm run tilskud:voice -- sync` køres efter merge (produktion, kræver Michaels go) · S
  - Krav og pointmodel i FAKTAGRUNDLAG er verificeret for novemberpuljen (infowebinar 2/11), ikke for maj-puljen · det rigtige: tjek maj-puljens skabelon og vilkår, når de udkommer · S
  - Michaels prissætning (forløb 100.000-300.000 kr.) blev sat, da tilskuddet var op til 150.000 kr. Med loft 75.000 kr. af 150.000 kr. stiger egenbetalingen over 150.000 kr. · beslutning hos Michael · S
  - Tilskudsbjælken vises nu over forsiden (cyberpuljen har kendt lukkedato) · bevidst efter designet · S
- Cases: /cases/kundeservice-syv-indbakker og /cases/bestilling-og-reklamation, anonyme, kun fakta fra case-siderne i vaulten. Audiovox-fejl rettet: det er bestillingsflowet, der gik fra 8 til 2 trin, ikke reklamationen (live /ydelser siger stadig "Reklamation fra 8 trin til 2") · S
- Knaptekst "Få overblik over jeres tidsrøvere" (menu: "Find jeres tidsrøvere"); LinkedIn-karrusellen siger stadig "Find your level" · S


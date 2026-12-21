# Designretning dec. 2026 (forslag, prototype)

Baggrund: det hidtidige look (cremefarvet grund, serif-overskrifter, tynde streger) er blevet en af de stilarter, AI-genererede sider samler sig om. Research og begrundelse: vault `06 Knowledge/Dev Concepts/Anti-AI-slop UI-design - skills, tjekliste og opsaetning (dec 2026).md`, afsnittet "Det studierne gør i stedet".

## Det ene, man skal huske
Trappen er grunden, forsiden står på: fire trin fra kant til kant, der fortsætter ned i et navy bånd. Man vælger et trin og ser den samme opgave på det trin. Resten af siden er rolig.

## Tokens (`tailwind.config.ts`)
| Rolle | Token | Værdi |
|---|---|---|
| Grund | `cream` (historisk navn) | `#dbe4e8` kølig mineral |
| Dybere grund | `cream-deep` | `#ccd8de` |
| Flade til læsning | `papir` | `#ffffff` |
| Tekst og felt | `ink` | `#0f1a2e` |
| Tekst, blød | `ink-soft` | `#33405a` |
| Dæmpet tekst | `muted` | `#52607a` |
| Streger | `rule` | `#b4c3cb` |
| Amber, kun som fyld (valgt trin, logoets "AI") | `amber` | `#d4a857` |
| Amber som tekst på lys grund | `amber-dark` | `#80591a` |

## Skrift (`app/layout.tsx`, next/font/google, OFL)
- Display: Familjen Grotesk (Familjen STHLM), 600 i overskrifter, 500 i store sætninger.
- Brødtekst: Schibsted Grotesk (Bakken & Bæck), 16-19 px, linjeafstand 1,5-1,65.
- Citater af kundens egne ord sættes med »…«.
- Overskrifter `text-wrap: balance`, brødtekst `pretty`.

## Regler
- Ingen cremegrund, ingen serif, ingen hårstreger som pynt, ingen mono-versaler, ingen pile på links.
- Én primær knap pr. visning (ink). Links er understreget tekst.
- Afsnit har forskellig opbygning og grund (mineral, hvid, navy), ikke samme rytme hele vejen.
- Bevægelse: trinene rejser sig én gang ved åbning (280 ms, respekterer reduceret bevægelse). Ellers kun ved brugerens handling.
- Tal vises kun stort med kilde ved siden af.

## Mangler (kan ikke laves i kode)
- Rigtigt foto af Michael til "Hvem står bag" og et arbejdsfoto. Siden har i dag ingen fotos.
- Skærmbilleder af rigtige løsninger (anonymiseret) til "Opgaver, der kører i dag".

## Sådan tegnes en side om (gælder alle undersider)

Læs først: `app/components/stil.ts` (fælles klasser), `app/components/forside/Sektioner.tsx` og `app/trappen/page.tsx` (færdige eksempler), `app/components/NaesteSkridt.tsx` (fælles afslutning).

**Ramme**
- Alle sider bruger fælles `Header` og `Footer` fra `app/components/`. Ingen egne topbjælker.
- Indhold flugter med `stil.kant` (`px-6 md:px-14`). Brug ikke `max-w-editorial mx-auto` som ydre ramme. Artikler og formularer ligger i en smal kolonne (`stil.laes`, ca. 44rem), venstrestillet eller centreret som på /trappen.
- Hver side slutter med `<NaesteSkridt sted="<sidenavn>" />` lige før `Footer`, medmindre siden selv er testen.
- Én h1 pr. side (`stil.h1`). Afsnit får h2 (`stil.h2`).

**Det skal væk (gamle kendetegn)**
- `font-mono` + `uppercase` + `tracking-widest` som små etiketter. Brug `stil.etiket` i sætningsform, eller drop etiketten.
- `→` i links og knapper. Fjern pilen fra teksten.
- 01/02/03/04-numre, hvor der ikke er en egentlig rækkefølge. Er der en rækkefølge (et forløb), så skriv tallet som almindelig tekst ("1.") eller brug en `<ol>`.
- `<em className="italic text-amber-dark">` og andre farvede eller kursive enkeltord i overskrifter. Overskriften er ensfarvet.
- Kort i gitter med ramme om hver celle (`border-r border-b` osv.). Brug rækker med streg imellem (`stil.raekker` / `stil.raekke`) eller to spalter uden ramme.
- `DoubleRule`, `Dateline`, `SectionLabel` med mono. Afsnit adskilles af luft og af skift i grund (mineral, `bg-papir`, `bg-ink`).
- Badges/pills som pynt, `rounded` over 2px, skygger, `backdrop-blur`.
- `text-amber` og `text-amber-dark` som tekstfarve på lys grund. Amber er kun fyld (og logoets "AI"). På navy grund må amber bruges til én fremhævning.
- `font-serif` i ny kode: skriv `font-display`.

**Det skal ind**
- Afsnit med forskellig opbygning. Ikke samme to-spalte-mønster hele vejen ned, og højst ét navy bånd ud over `NaesteSkridt`.
- Citater af, hvad kunder siger, sættes med »…«.
- Knapper: højst én primær (`stil.knap`) pr. skærmbillede. Øvrige handlinger er tekstlinks (`stil.link`).
- Formularer: `stil.felt`, valg i et flow: `stil.valg` / `stil.valgValgt`.
- Synligt tastaturfokus på alt, der kan klikkes.

**Det må ikke ændres**
- Logik, tilstand, handlers, API-kald, `id`-attributter, `data-track-*` og `data-umami-*`, `aria-*`, metadata og JSON-LD.
- Brødtekstens indhold. Fjern pile og tankestreger, men omskriv ikke. Ser du "vi" brugt om SpAIke eller andet, der bør rettes, så skriv det i din rapport.
- De skjulte branchesider må ikke linkes fra nogen offentlig side.

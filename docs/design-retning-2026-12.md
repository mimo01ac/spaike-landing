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

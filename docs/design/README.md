# Design Tally

Podklady pro mobilní appku: vzhled, chování a seznam komponent. Stav k 25. 12. 2026.

| Soubor | K čemu je |
| --- | --- |
| [hifi.html](hifi.html) | Klikací hi-fi design 15 screenů. **Zdroj pravdy pro vzhled.** Otevřete ho v prohlížeči, vlevo jdou přepnout stavy, jazyk a tmavý režim. |
| [spec.md](spec.md) | Epiky, chování a validace screenů S1–S15, návrh dat a API. **Návrh, ne zadání:** při rozporu platí backlog ve `spec/`, otevřená produktová rozhodnutí vede [konstituce](../../.specify/memory/constitution.md). Čísla epiků E1–E7 platí jen v tomto dokumentu. |
| [tokens.json](tokens.json) | Barvy, písmo, rozestupy, zaoblení, stíny a rozměry vytažené z hifi.html. |
| [components.md](components.md) | Seznam komponent, jejich varianty a kde se používají. |
| [screenshots/](screenshots/) | Všechny screeny světle i tmavě, stavy, dialogy a sheety. |
| [wireframes.html](wireframes.html) | Starší wireframy, jen pro kontext. Při rozporu platí hifi.html. |
| [PROMPT.md](PROMPT.md) | Zadání pro Claude Code: tokeny, komponenty a Storybook. |

## Po úpravě designu

Když se design změní (třeba přes Impeccable), přepište `hifi.html` a nechte podle něj aktualizovat `tokens.json` a téma v appce. Screenshoty pak budou zastaralé, dokud se nepořídí znovu.

## Co není součástí appky

- Panel vlevo, rámeček telefonu a horní výřez.
- Text na splashi „Continues automatically…“ a přepínač kroků 1/2/3 na S5.
- Barevná písmena místo log. V appce budou loga z katalogu a písmeno jen jako záloha.

## Kde se design a specifikace liší

| Místo | Design | Specifikace | Doporučení |
| --- | --- | --- | --- |
| Primární tlačítko ve formuláři | Na S4, S5 a S12 je aktivní, chyby ukáže po klepnutí | Neaktivní, dokud chybí povinná pole | **Rozhodnuto:** aktivní podle designu. Klepnutí ukáže chyby u polí a posune formulář na první z nich, během odesílání má tlačítko stav načítání. Výjimky: smazání účtu (neaktivní do napsání DELETE), registrace (neaktivní bez souhlasu s podmínkami) a uložení offline. |
| Tlačítko + na S8 a S9 | Plovoucí, překrývá částky v seznamu | Původně plovoucí, upraveno | **Rozhodnuto:** + v horní liště (IconButton v NavBar), na S8 vedle avataru, na S9 vedle řazení. `hifi.html` a screenshoty mají ještě plovoucí tlačítko, to se nestaví. |
| Délka toastu | 2,5 s, s Vrátit 5 s | 3 s, s Vrátit 5 s | Podle specifikace |
| Pozadí splashe | Indigo, v tmavém režimu tmavě modrá | Podle světlého/tmavého režimu | Podle designu |
| Vzhled „podle systému“ (S13) | V prototypu přepne na světlý | Řídí se systémem | Podle specifikace |
| Swipe v seznamech (S9, S14) | V prototypu chybí | Upravit a Smazat | Podle specifikace, až se staví screeny |

## Drobné chyby v prototypu, které nepřenášet

- S14 má v liště titulek „Category“, správně je „Categories“.
- Písmeno T v ukázce notifikace (S2, S6) je šedé, má být bílé.
- Tlumený text na šedé výplni (`textMuted` na `surface2`, neutrální Tag a vyhledávání) má ve světlém režimu kontrast 4,37 : 1, AA chce 4,5 : 1. Stačí na těchto místech o málo tmavší text.

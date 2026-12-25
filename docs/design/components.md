# Komponenty z hi-fi designu

Názvy jsou návrh. Pokud už v repu podobná komponenta je, rozšiřte ji a její název nechte. „CSS“ je třída v `hifi.html`, kde jsou přesné rozměry a stavy. Hodnoty patří do tokenů (`tokens.json`), ne natvrdo do komponent.

Platí pro všechny:

- světlý i tmavý režim, dotyková plocha aspoň 44 × 44, popisek pro čtečku obrazovky (role, stav, label u tlačítek jen s ikonou),
- texty přicházejí přes props, protože appka je anglicky a česky,
- komponenty nečtou data ani navigaci, jen dostanou props a volají callbacky,
- větší systémové písmo nesmí text oříznout.

## 1. Základ

| Komponenta | CSS | Varianty a stavy | Kde |
| --- | --- | --- | --- |
| Text | `.big-number`, `.muted`, `.small`, `.xs` | styly z `tokens.typography`, barvy text / muted / accent / danger; částky s `tabular-nums` | všude |
| Icon | `<symbol id="i-…">` | back, close, plus, check, search, home, list, gear, bell, chevron, eye, mail, alert, wallet, sort, edit, link; tah 2, viewBox 24 | všude |
| Button | `.btn` | primary, secondary, ghost, danger (červený text), destructive (červená plocha, v dialozích), apple, google; malá velikost, s ikonou, disabled, loading (spinner, viz spec) | všude |
| IconButton | `.icon-btn` | výchozí, disabled | lišty |
| LinkButton | `.link` | v textu i samostatně | S2–S4, S7, S8, S10, S12 |
| Logo | `.logo` | 40, velké 76, avatar (kruh), obrázek z katalogu, záloha písmeno na barvě z `logoTint` | S7–S13 |
| Tag | `.tag` | neutral, trial, accent | S9, S10 |
| Skeleton | `.skeleton` | šířka, výška, zaoblení; pulzuje, při omezení pohybu stojí | S7–S11, S14 |
| Divider | `.divider` | s textem uprostřed | S3, S4 |

## 2. Formuláře

| Komponenta | CSS | Varianty a stavy | Kde |
| --- | --- | --- | --- |
| TextField | `.field`, `.input` | label, „(volitelné)“, placeholder, nápověda, chyba, focus, disabled, heslo se zobrazením | S3–S5, S12, S14, S15 |
| SearchField | `.search` | prázdné, vyplněné | S7, S9, S11, výběr měny |
| SelectField | `select.input` | v poli i v řádku seznamu; na mobilu otevírá sheet nebo nativní výběr | S7, S12, S13 |
| DateField, TimeField | `input[type=date/time]` | prázdné, vyplněné, chyba; nativní picker | S7, S10, S12, S13 |
| Checkbox | `.check` | text může obsahovat odkazy | S3 |
| Switch | `.switch` | zapnuto, vypnuto, disabled | S12, S13 |
| SegmentedControl | `.segmented` | 2 až 5 voleb; při nedostatku místa se zalomí | S9, S12, řazení |
| Chip, ChipGroup | `.chip`, `.chips` | vybraný, nevybraný; posuvná řada nebo zalomená | S9, řazení |
| ColorSwatches | `.swatches` | jedna vybraná; 4 barvy v S12, 8 v S14 | S12, S14 |

## 3. Seznamy a data

| Komponenta | CSS | Varianty a stavy | Kde |
| --- | --- | --- | --- |
| Card | `.card` | výchozí, hero, warning (klepnutelná), chyba | S4, S6–S10, S12 |
| List, ListRow | `.list`, `.row` | vlevo logo nebo barevná tečka, titulek, podtitulek, vpravo hodnota / šipka / přepínač; statický, danger, stisknutý; linka začíná až za logem | S6, S8–S11, S13–S15 |
| SubscriptionRow | `subRow()` ve skriptu | jak se platí / měsíčně, trial, pozastaveno, zrušeno | S8, S9 |
| SectionHeader | `.section-head` | s odkazem i bez; malá varianta velkými písmeny (S13, S14) | S8, S11, S13, S14 |
| KeyValueList | `.kv` | dlouhá hodnota se zalomí | S10 |
| StackedBar | `.stack-bar` | 1 až 8 kategorií | S2, S8 |
| CategoryBars | `.bar-chart` | název, částka, podíl; délka vůči největší kategorii | S8 |
| ServiceTile | `.logo-tile` | vybraná, nevybraná; mřížka po 3 | S7 |
| ServiceShortcut | `.h-scroll button` | vodorovná řada | S11 |

## 4. Navigace a zpětná vazba

| Komponenta | CSS | Varianty a stavy | Kde |
| --- | --- | --- | --- |
| NavBar | `.topbar` | velký titulek vlevo, malý uprostřed; akce vlevo a vpravo | S2–S5, S7–S15 |
| TabBar | `.tabbar` | 3 záložky, aktivní; bezpečná zóna dole, rozmazané pozadí | S8, S9, S13 |
| Fab | `.fab` | výchozí, stisknuté | S8, S9 |
| BottomPanel | `.bottom-panel` | jedno nebo dvě tlačítka | S2, S6, S7 |
| OfflineBar | `.offline-bar` | text podle screenu | S8–S10, S12 |
| Banner | `.banner` | zavíratelný | S8 |
| EmptyState | `.empty` | ikona, titulek, text, tlačítko; i pro chybu načtení | S5, S8–S11 |
| ProgressSteps | `.progress` | krok 1 a 2 ze 2 | S6, S7 |
| PageDots | `.dots` | aktivní tečka je široká | S2 |
| BottomSheet | `.sheet` | krátký obsah, dlouhý s posunem (max. 82 % výšky) | S6, S9, S13–S15 |
| Dialog | `.dialog` | potvrzení, destruktivní, s polem | S10, S12, S15 |
| Toast | `.toast` | bez akce, s akcí Vrátit | napříč appkou |

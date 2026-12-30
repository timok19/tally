# Zadání pro Claude Code: tokeny, komponenty a Storybook

Tally je mobilní appka v React Native na správu předplatných. Převeď hi-fi design ze složky `docs/design` do tohoto repa jako sdílené téma a knihovnu komponent se Storybookem. Celé screeny S1–S15 zatím nestav.

## 1. Nejdřív se podívej, nic neměň

1. Přečti `docs/design/README.md`, `components.md`, `tokens.json` a ze `spec.md` část „Společná pravidla pro všechny screeny“. Prohlédni si `screenshots/`. Přesné styly hledej v CSS v `hifi.html`.
2. Projdi repo: `CLAUDE.md`, strukturu (monorepo?), Expo nebo bare React Native a verze, správce balíčků, způsob stylování, existující téma a komponenty, i18n, ikony, navigaci, testy, lint a jestli už tu Storybook je.
3. Zkontroluj, že `tokens.json` sedí s `:root` a `[data-theme="dark"]` v `hifi.html`. Rozpory mi vypiš do plánu; platí `hifi.html` a `tokens.json` se podle něj opraví po schválení.

Pak mi napiš krátký plán a **počkej na moje schválení**:

- co v repu už je a co použiješ,
- kam dáš téma, komponenty a stories,
- jaký Storybook navrhuješ (v zařízení, ve webovém prohlížeči, nebo obojí) a proč se hodí k tomuhle repu,
- jaké nové závislosti přidáš,
- kde se design tluče s existujícím kódem.

## 2. Pravidla

- Přizpůsob se repu. Neměň framework, stylovací knihovnu ani správce balíčků a nepřidávej druhou knihovnu na totéž.
- Existující komponenty rozšiřuj, nezakládej vedle nich duplicitní. Když by změna rozbila místa, kde se už používají, nejdřív se zeptej.
- Pracuj ve vlastní větvi, s malými commity po krocích níže.
- Barvy, rozestupy, zaoblení a písmo ber jen z tématu. Design se ještě může změnit a úprava tématu má stačit.
- Ber styl z `hifi.html`, ale nepřepisuj HTML doslova. Pro přepínač, výběr data, sheet nebo tab bar použij to, co už repo má, nebo nativní prvky.
- Na iOS systémové písmo, na Androidu Inter. Stíny ověř na obou platformách.
- Texty komponent posílej přes props. Český slovník je v `hifi.html` v konstantě `CS`, využije se až u screenů.
- Verze a nastavení Storybooku ověř v aktuální dokumentaci pro verzi React Native v repu, ne po paměti. Storybook se nesmí dostat do produkčního buildu.

## 3. Postup

1. **Téma:** tokeny, světlý a tmavý režim, volba podle systému / světlý / tmavý.
2. **Storybook:** funkční konfigurace, přepínač světlého a tmavého režimu, skript v `package.json`, stránka s barvami, písmem a rozestupy.
3. **Komponenty** po skupinách z `components.md`: základ, formuláře, seznamy a data, navigace a zpětná vazba. Po každé skupině spusť kontroly a pokračuj další.
4. **Dokumentace:** do `CLAUDE.md` (založ ho, pokud chybí) přidej pár řádků: kde je design, že barvy a rozměry jdou z tématu a že nová komponenta má mít story.

Každá komponenta má story pro všechny varianty a stavy z `components.md`, včetně dlouhého českého textu. Data do stories ber z `hifi.html` (`SUBS`, `CATEGORIES`).

## 4. Hotovo je, když

- projde typecheck, lint a testy, které repo má,
- Storybook se spustí a všechny stories se vykreslí bez chyb,
- komponenty jsi porovnal se `screenshots/` ve světlém i tmavém režimu,
- appka se dál spustí a dosavadní screeny fungují.

Na závěr napiš, co vzniklo, jak Storybook spustit, co se od designu liší a co jsi nemohl ověřit, například na skutečném zařízení. Body označené v README jako „Rozhodnout“ nech otevřené a připomeň mi je.

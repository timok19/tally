# Tech analysis rules — tally

## Structure

Written in Czech. Sections may be numbered (`#### 1. …`) or use bold headlines, by story size. A section
with no impact says "Beze změny" and one sentence why — never silently dropped.

```markdown
## Analýza {kód}: {název}

### Dotčené části aplikace
{Moduly v `src/modules/` a vrstvy v každém z nich (domain, application, infrastructure, presentation),
routy v `src/app/`, sdílený kernel a sdílené komponenty. Nový modul = nová schopnost podle architektury
v code guide; komunikace mezi moduly jen přes `index.ts` (port + adaptér).}

### Obrazovky a navigace
{Nové/změněné routy (cesta, typ: stack/tab/modal), parametry, deep linky. Pro každou obrazovku stavy:
načítání, prázdný, chyba, offline, bez oprávnění. Formuláře: pole, validace, chybové hlášky.}

### Datový model a úložiště
{Entity a hodnotové objekty v `domain/` (pole, typ, povinnost, invarianty), use casy a porty v
`application/`, adaptéry v `infrastructure/`, kde data žijí (podle rozhodnutí v `spec/analysis/`),
migrace lokálních dat mezi verzemi aplikace, co se smaže při odhlášení.}

### Nativní moduly a konfigurace
{Nové balíčky (`npx expo install …`), config pluginy a změny `app.json`, zda je potřeba development build
(nefunguje v Expo Go), oprávnění a jejich texty (iOS usage descriptions, Android permissions).}

### Integrace a síť
{Externí služby, endpointy, autentizace, chování bez sítě, timeouty, opakování.}

### Citlivá data a soukromí
{Jaká osobní a finanční data funkce čte/ukládá/posílá, kam (SecureStore vs běžné úložiště), co se
nesmí logovat, jak je uživatel smaže.}

### Zpracování chyb
{Každá chybová situace z user story a další technické: co uživatel uvidí, co se zaloguje.}

### Testy
{Pro každé akceptační kritérium: unit / integrační / E2E (Maestro) — co se ověří a proč daná úroveň.
Případná nová architektonická pravidla pro dependency-cruiser.}

### Otevřené otázky
{Očíslovaný seznam. Pokud žádné, „Žádné — user story a analýza pokrývají vše potřebné.“}

1. **{Stručná otázka}**
   * **Čeho se týká:** {obrazovka / data / integrace}
   * **Proč je potřeba rozhodnout:** {co blokuje nebo co se rozejde}
   * **Varianty:** {a) …, b) … — včetně toho, ke které se analýza kloní a proč}
   * **Kdo rozhodne:** {produkt / vývojář}
```

## Open questions instead of invented decisions

- Never contradict or quietly "fix" the story or `spec/analysis/`. Show both positions.
- Every item from the code guide's
  [known open product decisions](../../tally-code-guide/references/domain.md#known-open-product-decisions)
  that this story touches and that `spec/analysis/` has not settled is an open question — backend, sign-in
  provider, exchange-rate source, i18n library, local database, where imports are parsed, Gmail scope.
- Lean towards a variant when you have a reason, and give the reason; do not present the lean as settled.
- A question that does not change what gets built is not an open question — leave it out.

## Detail level

- Name types and fields, routes, packages and config keys; do not write implementation code.
- Every Expo / React Native API named must exist in the installed SDK's versioned docs; cite the doc page.
- Money is integer minor units + ISO 4217 code; dates follow the domain rules. Deviations are open questions.
- State what runs only in a development build and what also runs in Expo Go.

## Quality checklist

- [ ] Every acceptance criterion and error flow maps to a section and to a test level
- [ ] Screens have all their states
- [ ] Native changes list package, plugin, permission text and dev-build need
- [ ] Sensitive data section is concrete, not "data is secure"
- [ ] No decision the story leaves open appears outside **Otevřené otázky**

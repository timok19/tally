# User story rules — tally

## Structure

The story is written in Czech, with these headings, so every story in the backlog reads the same:

```markdown
# {kód}: {název user story}

| Pole          | Hodnota                                   |
|---------------|-------------------------------------------|
| **Epic**      | {E1 MVP}                                  |
| **Rozsah**    | {co story pokrývá, jednou větou}          |
| **Závisí na** | {kódy stories, na kterých stojí, nebo —}  |

## User story

**Jako** {konkrétní role},

**chci** {konkrétní akce / schopnost},

**abych** {přínos pro uživatele}.

## Vstupní bod

{Odrážky: odkud uživatel přichází — obrazovka, notifikace, deep link, sdílení souboru.}

## Hlavní tok

{Číslovaný seznam kroků, s podbody pro detaily UI.}

## Chybové toky

{Odrážky s tučným názvem situace a popisem, co uživatel uvidí a co může udělat — bez sítě, zamítnuté
oprávnění, neplatný vstup, zrušené přihlášení, nečitelný výpis…}

## Výstupní bod

{Odrážky: v jakém stavu aplikace a data jsou na konci.}

## Akceptační kritéria

{Odrážky s konkrétními, nezávisle ověřitelnými výsledky, které jdou nad rámec hlavního toku — validace,
řazení, prázdné stavy, offline chování, přístupnost, lokalizace, soukromí dat. Body hlavního toku se
neopakují, ty jsou kritérii samy o sobě. Při větším počtu je seskup pod `###` nadpisy.}

## Mimo rozsah

{Odrážky: související funkce, které story záměrně neřeší, s odkazem na story, která je řeší.}

## Technické poznámky

{Volitelné. Jen omezení, která už stanovila autoritativní specifikace (`spec/analysis/`). Žádný nový
technický návrh — nerozhodnuté věci patří do technické analýzy.}

## Poznámky k designu

{Volitelné. Vzhled, rozvržení, tón textů.}
```

## Roles

tally has one primary role: **uživatel** — the person tracking their own subscriptions. Use a more specific
wording only when the story needs it ("nepřihlášený uživatel", "uživatel s předplatnými ve více měnách").
Do not invent administrator or support roles; the app has none.

## Story codes

`E<epic>-<NNN>`: `E1-002` is the second story of epic 1. Take the highest number in the epic's list and add
one. Never reuse a number, even for a dropped story.

## Acceptance criteria are business outcomes

A criterion states something a tester can check in the running app. The moment it names a table, a library
or an API, only the developer can verify it — and it freezes a decision that belongs to the technical
analysis.

- Správně: „Když uživatel zadá cenu 199,90 Kč s měsíční periodou, přehled zobrazí 199,90 Kč měsíčně a
  2 398,80 Kč ročně.“
- Špatně: „Cena se uloží do sloupce `amount_minor` jako integer.“

- Správně: „Upozornění na obnovu přijde v nastavený počet dní před datem obnovy v 9:00 místního času.“
- Špatně: „Aplikace zavolá `scheduleNotificationAsync` s triggerem `DATE`.“

### Pattern

```markdown
- {akce uživatele nebo stav systému}, {očekávané chování}
```

Several outcomes of one trigger:

```markdown
- {akce nebo stav}:
  - {první výsledek}
  - {druhý výsledek}
```

Never hide independent triggers under one parent bullet — each independently testable trigger is its own
top-level bullet.

## What a tally story must think about

Not every story needs all of these, but each is a common gap:

- **Money**: currency of the input, rounding shown to the user, periods other than monthly.
- **Dates**: month ends (subscription on the 31st), leap years, time zone and travel, renewal in the past.
- **Offline**: what works without network; what the user sees when a request fails.
- **Permissions**: notifications, photos, files — what happens when the user declines.
- **Privacy**: which personal or financial data the feature reads, what leaves the device, how to delete it.
- **Localization and accessibility**: texts in all supported languages, screen-reader labels.
- **Platforms**: iOS and Android differences the user will notice (Apple sign-in, widgets, notification
  settings).

## Completeness checklist

- [ ] Role and benefit are clear; epic and unused story code; metadata table complete
- [ ] Entry point, main flow, relevant error flows, end point
- [ ] Business-focused acceptance criteria that do not repeat the main flow
- [ ] Out of scope with links; dependencies by story code
- [ ] Terminology from `spec/terminology.md`
- [ ] No open product decision silently made (see the code guide's domain reference)
- [ ] Story added to the epic list in flow order

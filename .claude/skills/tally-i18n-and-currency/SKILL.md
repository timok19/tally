---
name: tally-i18n-and-currency
description: "Guides localization and money display in tally (epics E3 and E4): reading the device locale with expo-localization, keeping user-visible strings translatable, formatting amounts, dates and numbers with Intl, per-app language settings, display currency, and converting with exchange rates without float errors. Use when a story or task touches languages, translations, text formatting, currency, totals across currencies, or exchange rates. The i18n library and the exchange-rate source are open owner decisions this skill does not make."
---

# Languages and currencies in tally

## Open decisions — ask, do not pick

- **i18n library.** The Expo localization docs list `lingui-js`, `react-i18next`, `react-intl`, `i18n-js` and
  `react-native-intlayer`. None is chosen for tally. Until `spec/analysis/` records one, keep strings in one
  file per module (`src/modules/<module>/presentation/strings.ts`) so the migration is mechanical, and list the library choice as an
  open question in any analysis that adds text.
- **Supported languages.** Czech and English are the evident pair; the owner confirms.
- **Exchange-rate source** (E3): ČNB daily rates, ECB reference rates, or a commercial API — each differs in
  currencies covered, update time, terms and whether it needs a key (a key cannot ship in the app; see
  [tally-sensitive-data](../tally-sensitive-data/SKILL.md)). Offline behavior and how stale a rate may be are
  part of the same decision.

## Device locale — `expo-localization` (verified for SDK 58)

- `getLocales()` / `getCalendars()` are synchronous and return at least one entry; `useLocales()` /
  `useCalendars()` re-render when settings change. On Android the user can change locale while the app runs —
  prefer the hooks over a value read once.
- `Locale` gives `languageTag`, `languageCode`, `regionCode`, `currencyCode`, `currencySymbol`,
  `decimalSeparator`, `digitGroupingSeparator`, `textDirection`, … (`currencyCode` is `null` on web).
  `Calendar` gives `timeZone`, `uses24hourClock`, `firstWeekday`.
- Per-app language in system settings: the `expo-localization` plugin option `supportedLocales` in
  `app.json`.
- The device region's currency is a sensible **default** for the display currency, not a decision — the user
  can change it.

## Formatting

- Amounts: `new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amountMinor / 10 **
  exponent)`, with the exponent from a currency table. Formatting is the last step; never parse a formatted
  string back.
- Dates: `Intl.DateTimeFormat` with the user's locale and time zone; relative phrases ("za 3 dny") through
  `Intl.RelativeTimeFormat` or the chosen i18n library.
- Plurals through the i18n library or `Intl.PluralRules` — Czech has more plural forms than English
  (1 předplatné, 2 předplatná, 5 předplatných).
- Confirm that the Hermes `Intl` support covers what you use (currency style, the `cs` locale) on both
  platforms; a unit test with `cs-CZ` and `en-US` catches regressions.

## Converting currencies

- A subscription keeps its own currency and amount forever; conversion is only for display and totals.
- Convert with a stored rate (`from`, `to`, `rate`, `asOf`, `source`) using exact arithmetic (integer minor
  units and a rational or decimal representation of the rate), round once at the end, and show the rate date
  next to converted totals.
- Missing rate → show the amount in its own currency and say the total is incomplete; never silently treat it
  as 1:1 or drop it.

## Testing

- Unit: formatting per locale (`cs-CZ`: `1 234,50 Kč` uses non-breaking spaces — assert with the exact
  characters), plural forms, conversion and rounding, zero- and three-decimal currencies.
- Integration: a screen renders totals in the chosen display currency with a fake rate provider.
- E2E: one Maestro flow per supported language is enough to catch untranslated screens.

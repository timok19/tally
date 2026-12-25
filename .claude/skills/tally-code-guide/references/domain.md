# Domain: subscriptions, money, dates

tally helps one person keep track of what they pay for regularly: which services, how much, how often, and
when the next payment comes. The backlog is Czech; code uses the English identifier in the right-hand column.

## Glossary

Seed `spec/terminology.md` from this table when the backlog is created; after that, `spec/terminology.md` is
the authority and this table is only a snapshot.

| Czech term | Code identifier | Meaning |
|---|---|---|
| předplatné | `Subscription` | One recurring commitment the user tracks: service, price, billing cycle, next renewal |
| služba | `Service` | What is paid for (Netflix, Spotify, iCloud+). May come from the catalogue or be custom |
| katalog služeb | `ServiceCatalog` | Bundled list of known services with icon and typical prices |
| cena | `Price` | Amount in minor units + ISO 4217 currency code |
| fakturační cyklus / perioda | `BillingCycle` | How often the subscription renews: weekly, monthly, yearly, every N months/days |
| obnova, datum obnovy | `Renewal`, `nextRenewalDate` | The next date the user is charged |
| upozornění na obnovu | `RenewalReminder` | Local notification N days before renewal |
| kategorie | `Category` | User-facing grouping (streaming, software, fitness…) |
| výchozí měna | `DisplayCurrency` | Currency in which totals are shown |
| kurz, zdroj kurzů | `ExchangeRate`, `RateSource` | Conversion rate between currencies and where it comes from |
| výpis z banky | `BankStatement` | Imported CSV or PDF statement from a bank (Fio, ČSOB, KB, Moneta, …) |
| opakující se platba | `RecurringPayment` | A payment pattern detected in imported transactions; a candidate subscription |
| potvrzení o platbě | `PaymentReceipt` | E-mail or screenshot confirming a charge |
| uživatel, účet | `User`, `Account` | The signed-in person; the app account, not the bank account |

## Epics

The product owner's epic list (Czech, as given). Story codes are `E<epic>-<NNN>`.

| Epic | Scope |
|---|---|
| E1 MVP | Ruční zadání předplatného, katalog služeb s ikonami a cenami, upozornění na obnovu, kategorizace |
| E2 Přihlašování | E-mail + heslo, Google, Apple účet |
| E3 Výchozí měna | Zobrazení v jedné měně — nutno zvolit zdroj kurzů |
| E4 Lokalizace | i18n od začátku |
| E5 Import výpisů | CSV/PDF výpisy z bank (Fio, ČSOB, KB, Moneta, …), detekce opakujících se plateb v Node.js |
| E6 Import z fotky / e-mailu | Screenshot (např. iCloud subscriptions) → údaje o platbě; hledání potvrzení v e-mailu dle klíčových slov |
| E7 Gmail OAuth | Skenování potvrzení o platbě, extrakce cen a dat obnovy |
| E8 Open banking | Tink apod. — licence, poplatky, odpovědnost za citlivá data; pro osobní projekt spíš mimo rozsah |
| E9 Notifikace | Upozornění |
| E10 Widgety | Nice to have |

Epic numbering above follows the order the product owner listed them. If `spec/backlog/epic-list.md` exists
and numbers them differently, it wins.

Which module owns which epic is in [architecture.md](architecture.md) — that mapping is provisional and
changes as stories land.

## Rules that hold in every module

- **Money.** Store and compute amounts as integers in minor units (`amountMinor: number`) together with a
  currency code (`currency: 'CZK'`). Never add amounts of different currencies without an explicit exchange
  rate; never round in the middle of a calculation; format only for display, with `Intl.NumberFormat` and the
  user's locale. A currency without minor units (JPY) and one with three (BHD) must not break the code —
  take the exponent from a table, not from the assumption "two decimals".
- **Calendar dates.** A renewal date is a calendar date in the user's sense ("the 31st of each month"), not an
  instant. Advancing a billing cycle must handle month ends (31 Jan + 1 month), leap years and DST without
  drifting. Inject the clock (pass `now` or a clock function) so tests are deterministic.
- **Totals.** "Monthly cost" of a yearly or weekly subscription is a derived, rounded display value; say so
  in the UI rather than presenting it as a charged amount.
- **Imported data is a proposal.** Anything detected from statements, screenshots or e-mail becomes a
  candidate the user confirms; the app never silently creates or changes a subscription from an import.

## Known open product decisions

Each of these changes what gets built. A technical analysis lists the ones its story touches under
**Otevřené otázky**; an implementation never picks one on its own. Remove an item here once
`spec/analysis/` records the decision.

1. **Where data lives** — device only, or a backend with sync across devices. Sign-in (E2) and server-side
   recurring-payment detection (E5) both imply a backend; which one (own Node.js service, Firebase, Supabase,
   …) is undecided.
2. **Sign-in provider** — own auth on that backend vs a hosted identity service; how e-mail + password is
   verified and reset.
3. **Exchange-rate source** (E3) — e.g. ČNB daily rates, ECB reference rates, or a commercial API; update
   frequency; behavior offline.
4. **i18n library** (E4) — the Expo docs list `lingui-js`, `react-i18next`, `react-intl`, `i18n-js` and
   `react-native-intlayer`; none is chosen. Supported languages are not decided either (Czech and English
   are the obvious pair).
5. **Local database** — `expo-sqlite` vs a key-value store vs a sync-capable store.
6. **Where imports are parsed** (E5–E7) — on the device, or on the backend; what leaves the device.
7. **Gmail access** (E7) — the Gmail API scope Google allows for this use, and whether the app's Google
   verification requirements are acceptable for a personal project.
8. **Open banking** (E8) — the product owner already leans towards out of scope.

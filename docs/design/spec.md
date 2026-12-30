# Tally – MVP: epiky a screeny

> Export dokumentu „Tally – MVP: epiky a screeny“ z 25. 12. 2026.
>
> **Návrh designu, ne zadání.** Rozsah a akceptační kritéria určuje backlog ve `spec/`, při rozporu platí on. Co je tu označené jako rozhodnuté, ale konstituce (`.specify/memory/constitution.md`) to vede jako otevřené, platí až po potvrzení vlastníkem. Čísla epiků E1–E7 platí jen v tomto dokumentu a neodpovídají kódům stories v backlogu.

## Shrnutí

MVP Tally umí jednu věc dobře: uživatel si ručně zapíše svá předplatná, vidí, kolik ho stojí měsíčně a ročně, a appka mu včas připomene blížící se platbu nebo konec zkušební doby. Vše ostatní (napojení na banku, sdílení v domácnosti, pokročilé statistiky) je až po MVP.

- **Pro koho:** jednotlivec, který platí 5 až 20 předplatných (streaming, software, posilovna, telefon) a ztrácí přehled.
- **Platformy:** iOS a Android (React Native), backend Node.js.
- **Měřítko úspěchu MVP:** uživatel do 3 minut od instalace přidá alespoň 3 předplatná a dostane první připomínku.

Předpoklady jsou v textu označené **[P]**. Volby, které je potřeba potvrdit, jsou v sekci Předpoklady jako otevřené otázky.

## Předpoklady a otevřená rozhodnutí

MVP stavíme na ručním zadávání, účtu s cloudovou synchronizací a lokálních připomínkách. Tabulka ukazuje, co předpokládám a proč.

| Téma | Předpoklad pro MVP [P] | Proč | Alternativa (později) |
| --- | --- | --- | --- |
| Zadávání předplatných | Ručně, s katalogem cca 50 známých služeb (logo, název, typická cena) pro rychlé předvyplnění | Napojení na banku (PSD2) je drahé, regulované a pomalé na integraci | Import z banky, parsování e-mailů s fakturami |
| Přihlášení | E-mail + heslo, Sign in with Apple, Google | Apple vyžaduje Sign in with Apple, pokud nabízíte jiné sociální přihlášení | Magic link, biometrický zámek appky |
| Data | Uložená na backendu (Node.js), synchronizace mezi zařízeními | Data přežijí výměnu telefonu, základ pro sdílení | Plně offline režim |
| Offline | Appka zobrazí poslední načtená data, úpravy vyžadují připojení | Jednodušší než řešení konfliktů při synchronizaci | Offline-first s frontou změn |
| Měny | Každé předplatné má vlastní měnu, souhrn v hlavní měně uživatele (předvyplněná podle regionu telefonu, jinak EUR) přes denní kurzy ECB | Časté jsou platby v EUR a USD (Spotify, ChatGPT, iCloud) | Historie kurzů, ruční kurz |
| Připomínky | Lokální notifikace naplánované v telefonu (X dní před platbou, výchozí 1 den) | Fungují bez push infrastruktury, stačí knihovna typu Notifee | Push ze serveru, e-mailové souhrny |
| Fakturace appky | MVP zdarma, bez placené verze | Nejdřív ověřit, že to lidi používají | Freemium (limit předplatných, Pro funkce) |
| Jazyky | Angličtina jako výchozí jazyk, čeština přes přepínač (v Nastavení a podle jazyka systému); i18n od začátku | Dodatečná lokalizace je pracná | Další jazyky |
| Opakování plateb | Týdně, měsíčně, čtvrtletně, ročně, vlastní interval (každých N dní/měsíců) | Pokryje naprostou většinu případů | Proměnlivá částka (např. elektřina) |

### Otevřené otázky

- [ ] Rozhodnuto: MVP má ruční zadávání s katalogem služeb, napojení na banku až po MVP.
- [ ] Rozhodnuto 13. 12.: účet s cloudovou synchronizací hned od MVP. Screeny S1–S15 a wireframy jsou schválené.
- [ ] Rozhodnuto: appka je primárně anglicky s přepínačem do češtiny; výchozí měna podle regionu telefonu, jinak EUR, uživatel si může hlavní měnu změnit (přepočet přes denní kurzy ECB).
- [ ] Rozhodnuto: monetizaci zatím neřešíme, MVP je zdarma.
- [ ] Rozhodnuto: v MVP jen opakovaná předplatná, jednorázové platby a závazky až později.

## Epiky MVP

MVP má 7 epiků. E1 až E4 jsou jádro (bez nich appka nedává smysl), E5 až E7 jsou nutné pro vydání do obchodů.

| # | Epik | Priorita | Odhad složitosti |
| --- | --- | --- | --- |
| E1 | Účet a přihlášení | Must | M |
| E2 | Správa předplatných | Must | L |
| E3 | Přehled a souhrn výdajů | Must | M |
| E4 | Připomínky plateb | Must | M |
| E5 | Onboarding | Should | S |
| E6 | Nastavení a profil | Must | S |
| E7 | Backend, infrastruktura a release | Must | L |

Odhad S/M/L je hrubý a relativní, ne v člověkodnech.

### E1 – Účet a přihlášení

- Jako nový uživatel se chci zaregistrovat e-mailem a heslem, abych měl data uložená bezpečně.
  - Validace e-mailu a hesla (min. 8 znaků), ověřovací e-mail.
- Jako uživatel se chci přihlásit přes Apple nebo Google jedním klepnutím.
  - Sign in with Apple na iOS je povinný, pokud nabízíme Google.
- Jako uživatel chci obnovit zapomenuté heslo.
  - Odkaz pro reset přijde e-mailem, platnost 1 hodina.
- Jako uživatel chci zůstat přihlášený, dokud se sám neodhlásím.
  - Access token + refresh token, refresh token uložený v Keychain/Keystore.
- Jako uživatel chci smazat svůj účet i se všemi daty.
  - Povinné pro App Store i GDPR; smazání nevratné, s potvrzením.

### E2 – Správa předplatných

- Jako uživatel chci přidat předplatné výběrem z katalogu služeb, abych nemusel vyplňovat vše ručně.
  - Vyhledávání v katalogu, předvyplnění názvu, loga, kategorie a typické ceny.
- Jako uživatel chci přidat vlastní předplatné, které v katalogu není.
  - Povinné: název, částka, měna, interval, datum příští platby. Volitelné: kategorie, barva/ikona, způsob platby, poznámka, URL pro zrušení.
- Jako uživatel chci označit zkušební dobu (free trial) a její konec.
  - Po konci trialu se předplatné automaticky stane placeným s danou cenou.
- Jako uživatel chci předplatné upravit, pozastavit, zrušit nebo smazat.
  - Zrušené předplatné zůstává v archivu (nezapočítává se do výdajů), smazání je trvalé.
- Jako uživatel chci vidět detail předplatného: kolik platím, kdy příště a kolik mě stojí ročně.
- Systém sám posouvá datum příští platby podle intervalu, jakmile datum projde.
  - Ošetřit konec měsíce (platba 31. → v únoru poslední den).

### E3 – Přehled a souhrn výdajů

- Jako uživatel chci na hlavní obrazovce vidět, kolik mě předplatná stojí měsíčně a ročně.
  - Přepočet všech intervalů na měsíc/rok a všech měn na hlavní měnu.
- Jako uživatel chci vidět nejbližší platby seřazené podle data.
- Jako uživatel chci seznam seřadit a filtrovat (podle ceny, data, kategorie, stavu).
- Jako uživatel chci kalendář plateb na měsíc, abych věděl, kdy mě čeká víc výdajů. [P] – může být i až po MVP.
- Jako uživatel chci jednoduchý rozpad výdajů podle kategorií (jeden koláčový/pruhový graf).

### E4 – Připomínky plateb

- Jako uživatel chci dostat notifikaci před platbou, abych mohl předplatné včas zrušit.
  - Výchozí 1 den předem v 9:00; nastavitelné globálně (0, 1, 3, 7 dní) i u každého předplatného.
- Jako uživatel chci zvlášť upozornění na konec zkušební doby.
  - Výchozí 3 dny a 1 den předem.
- Klepnutí na notifikaci otevře detail předplatného (deep link).
- Notifikace se přeplánují při každé změně předplatného a při spuštění appky.
  - Pozor na limit iOS: max. 64 naplánovaných lokálních notifikací, plánovat jen nejbližší.
- Jako uživatel chci notifikace úplně vypnout.

### E5 – Onboarding

- Jako nový uživatel chci ve 2–3 obrazovkách pochopit, k čemu appka je.
- Jako nový uživatel chci hned zvolit hlavní měnu a povolit notifikace (s vysvětlením proč).
- Jako nový uživatel chci rychle označit služby, které používám (mřížka populárních log), a doplnit u nich jen datum platby.

### E6 – Nastavení a profil

- Hlavní měna, jazyk, výchozí čas a předstih připomínek.
- Správa kategorií (výchozí sada + vlastní).
- Odhlášení, změna hesla, smazání účtu.
- Odkazy: podmínky použití, zásady ochrany soukromí, kontakt/zpětná vazba, verze appky.
- Světlý/tmavý režim podle systému.

### E7 – Backend, infrastruktura a release

- REST API v Node.js (např. Fastify/NestJS), PostgreSQL, ORM (Prisma).
- Autentizace (JWT + refresh tokeny, ověření Apple/Google tokenů na serveru).
- Denní stahování kurzů měn (ECB, zdarma, vůči EUR; ostatní dvojice se počítají přes EUR) a cache.
- Katalog služeb jako statický JSON + loga na CDN, verzovaný.
- Transakční e-maily (ověření, reset hesla).
- CI/CD: buildy přes EAS nebo Fastlane, TestFlight a Google Play internal testing.
- Crash reporting (Sentry) a základní analytika (aktivace, retence, počet předplatných na uživatele).
- Právní minimum: zásady ochrany soukromí, podmínky, GDPR export a smazání dat, App Privacy labels.

## Screeny MVP

MVP potřebuje 15 screenů ve třech částech: přihlášení a onboarding, hlavní appka se spodní lištou (Přehled, Předplatná, Nastavení) a modální formuláře.

| # | Screen | Epik | Hlavní účel |
| --- | --- | --- | --- |
| S1 | Splash | E7 | Načtení, kontrola přihlášení |
| S2 | Welcome / intro karusel | E5 | 2–3 slajdy, co appka umí |
| S3 | Registrace | E1 | Vytvoření účtu |
| S4 | Přihlášení | E1 | Přihlášení |
| S5 | Zapomenuté heslo | E1 | Reset hesla |
| S6 | Nastavení měny a notifikací | E5 | První nastavení |
| S7 | Rychlý výběr služeb | E5 | Hromadné přidání prvních předplatných |
| S8 | Přehled (Dashboard) | E3 | Souhrn výdajů a nejbližší platby |
| S9 | Seznam předplatných | E2, E3 | Všechna předplatná, filtry |
| S10 | Detail předplatného | E2 | Informace a akce |
| S11 | Výběr z katalogu | E2 | Vyhledání služby |
| S12 | Formulář předplatného (přidat/upravit) | E2, E4 | Zadání všech údajů |
| S13 | Nastavení | E6 | Preference a účet |
| S14 | Kategorie | E6 | Správa kategorií |
| S15 | Účet | E1, E6 | E-mail, heslo, odhlášení, smazání |

Plus systémové stavy na každém screenu: načítání (skeleton), chyba s možností zkusit znovu, offline lišta, prázdný stav.

```mermaid
flowchart TD
  S1[S1 Splash] -->|první spuštění| S2[S2 Welcome]
  S1 -->|už přihlášený| S8
  S2 --> S3[S3 Registrace]
  S2 -->|Mám účet| S4[S4 Přihlášení]
  S4 --> S5[S5 Zapomenuté heslo]
  S4 --> S8
  S3 --> S6[S6 Měna a notifikace]
  S6 --> S7[S7 Rychlý výběr služeb]
  S7 -->|hotovo nebo přeskočit| S8[S8 Přehled · záložka]
  S8 --- S9[S9 Předplatná · záložka]
  S9 --- S13[S13 Nastavení · záložka]
  S8 --> S10[S10 Detail předplatného]
  S9 --> S10
  S8 -->|tlačítko +| S11[S11 Výběr z katalogu · modál]
  S9 -->|tlačítko +| S11
  S11 --> S12[S12 Formulář předplatného · modál]
  S10 -->|Upravit| S12
  S13 --> S14[S14 Kategorie]
  S13 --> S15[S15 Účet]
```

Po prvním spuštění uživatel projde onboardingem jen jednou; přihlášený jde rovnou na Přehled. Tlačítko + je v horní liště Přehledu i seznamu Předplatná.

### Společná pravidla pro všechny screeny

Každý screen níže má stejnou strukturu: účel, obsah a komponenty, akce a navigace, stavy a validace. Klikací wireframy všech screenů jsou v samostatném prototypu (odkaz v sekci Další kroky).

- **Navigace:** spodní tab bar se třemi záložkami (Přehled, Předplatná, Nastavení). S11 a S12 se otevírají jako modální okna, S10, S14 a S15 jako push screen se šipkou zpět.
- **Načítání:** skeleton místo spinneru; data z cache se zobrazí hned a obnoví se na pozadí. Spinner jen v tlačítku během odesílání.
- **Chyby:** chyba akce = toast dole (3 s); chyba načtení bez cache = karta s ikonou, krátkým textem a tlačítkem Zkusit znovu.
- **Offline:** lišta pod horní lištou „Jste offline, zobrazujeme poslední data“. Úpravy jsou offline neaktivní [P].
- **Formuláře:** chyba se zobrazí pod polem po jeho opuštění nebo po klepnutí na Uložit; primární tlačítko je aktivní i s nevyplněnými povinnými poli, klepnutí ukáže chyby a posune formulář na první z nich. Výjimky: S3 bez souhlasu s podmínkami, smazání účtu bez napsaného DELETE a ukládání offline.
- **Formáty:** částky podle jazyka („259 Kč“, „9,99 €“, „$9.99“), data relativně do 7 dní („zítra“, „za 3 dny“), jinak „12. 1.“ nebo „12. 1. 2027“.
- **Přístupnost:** dotykové plochy min. 44 × 44 bodů, podpora dynamické velikosti písma, popisky pro čtečky obrazovky, kontrast podle WCAG AA ve světlém i tmavém režimu.
- **Předpoklady použité ve specifikaci [P]:** návrh počítá s těmito volbami (účet s cloudem, angličtina výchozí + čeština, výchozí měna podle regionu, jinak EUR, se změnou, MVP zdarma, jen opakovaná předplatná).

### S1 – Splash

**Účel:** rychle načíst appku a rozhodnout, kam uživatele poslat.

**Obsah a komponenty**

- Logo Tally na středu, barva pozadí podle světlého/tmavého režimu.
- Žádné texty ani tlačítka, nativní splash přechází plynule do JS splashe.

**Akce a navigace**

- Načte refresh token z Keychain/Keystore a ověří ho (`POST /auth/refresh`).
- Platný token a dokončený onboarding → S8. Platný token, onboarding nedokončený → S6. Bez tokenu → S2 (první spuštění) nebo S4 (appka už byla dřív přihlášená).
- Na pozadí stáhne katalog služeb a kurzy, pokud je cache starší než 24 hodin.

**Stavy**

- Načítání: max. 2 s, pak se zobrazí jemný indikátor pod logem.
- Offline: s platným tokenem pokračuje na S8 s posledními daty z cache, jinak S2/S4 s offline lištou.
- Chyba serveru: s platným lokálním tokenem pokračuje na S8 z cache; neplatný token (401) → S4.

**Validace:** žádná.

### S2 – Welcome / intro karusel

**Účel:** během pár vteřin vysvětlit, k čemu appka je, a nasměrovat na registraci.

**Obsah a komponenty**

- Karusel 3 slajdů: ilustrace + nadpis + jedna věta. 1) „Všechna předplatná na jednom místě“, 2) „Víte, kolik platíte“ (ukázka měsíčního součtu), 3) „Už žádná překvapení na výpisu“ (ukázka notifikace).
- Indikátor stránek (tečky), odkaz Přeskočit vpravo nahoře.
- Primární tlačítko Začít, sekundární odkaz Mám účet.

**Akce a navigace**

- Swipe mezi slajdy, Přeskočit skočí na poslední slajd.
- Začít → S3, Mám účet → S4.

**Stavy**

- Statický obsah v balíčku appky, bez načítání a chyb.

**Validace:** žádná.

### S3 – Registrace

**Účel:** vytvořit účet co nejrychleji, ideálně jedním klepnutím.

**Obsah a komponenty**

- Nadpis „Vytvořte si účet“.
- Tlačítka Pokračovat s Apple (na iOS první, podle pravidel Apple) a Pokračovat s Google.
- Oddělovač „nebo e-mailem“.
- Pole E-mail (klávesnice e-mail, autofill), Heslo (zobrazit/skrýt, nápověda „min. 8 znaků“, autofill silného hesla).
- Checkbox Souhlasím s podmínkami a zásadami ochrany soukromí (odkazy otevřou in-app prohlížeč).
- Tlačítko Vytvořit účet, dole odkaz „Už máte účet? Přihlásit se“.

**Akce a navigace**

- Vytvořit účet → `POST /auth/register` → pošle ověřovací e-mail a pokračuje na S6 (ověření e-mailu appku neblokuje [P]).
- Apple/Google → nativní dialog → `POST /auth/apple|google` → nový účet S6, existující účet S8.
- Odkaz na přihlášení → S4. Zpět → S2.

**Stavy**

- Načítání: tlačítko ukazuje spinner a je neaktivní, formulář zamčený.
- Chyba sítě: toast „Nepodařilo se připojit, zkuste to znovu“.
- Zrušení Apple/Google dialogu: bez chyby, uživatel zůstane na screenu.

**Validace**

- E-mail: platný formát, kontrola při opuštění pole.
- Heslo: min. 8 znaků.
- Souhlas s podmínkami je povinný, bez něj je tlačítko neaktivní.
- Server: e-mail už existuje → chyba u pole + odkaz Přihlásit se.

### S4 – Přihlášení

**Účel:** přihlásit vracejícího se uživatele.

**Obsah a komponenty**

- Nadpis „Vítejte zpět“.
- Tlačítka Pokračovat s Apple / s Google.
- Pole E-mail a Heslo (zobrazit/skrýt), odkaz Zapomenuté heslo.
- Tlačítko Přihlásit se, dole odkaz „Nemáte účet? Zaregistrujte se“.

**Akce a navigace**

- Přihlásit se → `POST /auth/login` → S8, nebo S6, pokud onboarding nebyl dokončen.
- Zapomenuté heslo → S5 (předvyplní zadaný e-mail). Registrace → S3.

**Stavy**

- Načítání: spinner v tlačítku.
- Chyba: „Nesprávný e-mail nebo heslo“ (bez rozlišení, co je špatně). Chyba sítě: toast.
- Po 5 neúspěšných pokusech dočasné zablokování na straně serveru, zpráva „Zkuste to za pár minut“.

**Validace:** obě pole povinná, e-mail ve správném formátu.

### S5 – Zapomenuté heslo

**Účel:** obnovit přístup k účtu přes odkaz v e-mailu.

**Obsah a komponenty**

- Krok 1: pole E-mail, tlačítko Poslat odkaz.
- Krok 2: potvrzení „Zkontrolujte e-mail“ s ilustrací, tlačítko Otevřít e-mail (otevře poštovní appku), odkaz Poslat znovu (aktivní po 60 s).
- Krok 3 (deep link z e-mailu): Nové heslo + Zopakovat heslo, tlačítko Uložit heslo.

**Akce a navigace**

- Poslat odkaz → `POST /auth/forgot-password` → krok 2. Zobrazí se vždy, i když e-mail neexistuje (bezpečnost).
- Uložit heslo → `POST /auth/reset-password` → toast „Heslo změněno“ → S4.
- Zpět → S4.

**Stavy**

- Načítání: spinner v tlačítku.
- Neplatný nebo prošlý odkaz (platnost 1 hodina): hláška a tlačítko Poslat nový odkaz.

**Validace**

- E-mail ve správném formátu.
- Nové heslo min. 8 znaků, obě hesla se musí shodovat.

### S6 – Nastavení měny a notifikací

**Účel:** nastavit dvě věci, bez kterých appka nedává smysl: hlavní měnu a povolení notifikací.

**Obsah a komponenty**

- Indikátor průběhu onboardingu (krok 1 ze 2).
- Sekce Hlavní měna: výběr předvyplněný podle regionu telefonu (CZ → CZK, neznámý region → EUR), po klepnutí seznam měn s vyhledáváním (nahoře EUR, USD, CZK).
- Sekce Připomínky: ilustrace notifikace, vysvětlení „Dáme vám vědět den před platbou, ať stihnete předplatné zrušit“.
- Tlačítko Povolit notifikace, odkaz Teď ne.

**Akce a navigace**

- Povolit notifikace → systémový dialog → bez ohledu na výsledek pokračuje na S7.
- Teď ne → S7, připomínky zůstanou vypnuté a S8 později nabídne jejich zapnutí.
- Uloží měnu přes `PATCH /me`.

**Stavy**

- Chyba uložení: měna se uloží lokálně a odešle při dalším spojení.
- Notifikace dříve zamítnuté v systému: místo dialogu tlačítko Otevřít nastavení telefonu.

**Validace:** měna je povinná (vždy předvyplněná).

### S7 – Rychlý výběr služeb

**Účel:** během minuty přidat první předplatná, aby uživatel hned viděl hodnotu (měřítko úspěchu: 3 předplatná do 3 minut).

**Obsah a komponenty**

- Indikátor průběhu (krok 2 ze 2), nadpis „Co platíte?“.
- Vyhledávací pole.
- Mřížka log populárních služeb (3 sloupce, cca 24 položek: Netflix, Spotify, YouTube Premium, iCloud, Disney+, HBO Max, ChatGPT…). Označená položka má zaškrtnutí a zvýraznění.
- Spodní panel s počtem označených a tlačítkem Pokračovat.
- Krok 2 na stejném screenu: seznam označených služeb, u každé výběr tarifu (předvyplněná cena) a datum příští platby.

**Akce a navigace**

- Klepnutí označí/odznačí službu. Pokračovat → krok s tarify a daty.
- Hotovo → hromadně `POST /subscriptions` → S8.
- Přeskočit → S8 v prázdném stavu.

**Stavy**

- Načítání katalogu: skeleton mřížky. Katalog je zabalený i v appce jako záloha, takže funguje i offline.
- Vyhledávání bez výsledku: „Nenašli jsme ji. Přidáte ji později jako vlastní.“
- Chyba uložení: toast a možnost zkusit znovu, výběr se neztratí.

**Validace:** u každé označené služby je povinné datum příští platby; dokud chybí, je Hotovo neaktivní a řádek zvýrazněný.

### S8 – Přehled (Dashboard)

**Účel:** odpovědět na otázku „kolik mě to stojí a co mě čeká“ hned po otevření appky.

**Obsah a komponenty**

- Horní lišta: pozdrav nebo název měsíce, vpravo tlačítko + (→ S11) a avatar (→ S13).
- Hlavní karta: měsíční součet v hlavní měně (velké číslo), pod ním roční součet a počet aktivních předplatných.
- Upozornění na konec trialu (zvýrazněná karta, pokud nějaký končí do 7 dní): „Trial Disney+ končí za 2 dny“.
- Sekce Nejbližší platby: 5 položek (logo, název, částka, relativní datum „zítra“, „za 3 dny“), odkaz Zobrazit vše (→ S9).
- Sekce Podle kategorií: pruhový graf, kategorie s částkou a podílem.
- Spodní tab bar: Přehled / Předplatná / Nastavení.

**Akce a navigace**

- Klepnutí na platbu nebo trial → S10. Zobrazit vše → S9. + → S11.
- Pull-to-refresh obnoví data (`GET /summary`).

**Stavy**

- Prázdný: ilustrace, text „Přidejte první předplatné a uvidíte, kolik měsíčně platíte“, velké tlačítko Přidat předplatné.
- Načítání: skeleton karet. Data z cache se zobrazí hned a obnoví na pozadí.
- Chyba: data z cache + toast; bez cache chybová karta s tlačítkem Zkusit znovu.
- Offline: lišta „Jste offline, zobrazujeme poslední data“.
- Notifikace vypnuté: nenápadný banner „Zapněte připomínky“ (lze zavřít).

**Validace:** žádná.

### S9 – Seznam předplatných

**Účel:** spravovat všechna předplatná na jednom místě.

**Obsah a komponenty**

- Horní lišta s nadpisem Předplatná, vyhledáváním a tlačítkem + (→ S11).
- Řádek s čipy filtrů: Vše / Aktivní / Trial / Pozastavené / Zrušené, tlačítko Řadit a filtr kategorie.
- Přepínač zobrazení částek: „jak se platí“ / „měsíčně“.
- Řádky seznamu: logo, název, kategorie, částka + interval („259 Kč / měsíc“), datum příští platby, štítek Trial / Pozastaveno.
- Pod seznamem součet zobrazených položek.

**Akce a navigace**

- Klepnutí na řádek → S10. Swipe vlevo: Upravit (→ S12), Smazat (potvrzovací dialog). + → S11.
- Řazení: nejbližší platba (výchozí), cena, název.
- Zrušená předplatná jsou jen ve filtru Zrušené a nezapočítávají se do součtů.

**Stavy**

- Prázdný (žádné předplatné): stejná výzva jako na S8.
- Prázdný výsledek filtru nebo hledání: „Nic neodpovídá filtru“ + Zrušit filtry.
- Načítání: skeleton řádků. Chyba: chybová karta se Zkusit znovu. Offline lišta.
- Smazání: toast s možností Vrátit zpět (5 s).

**Validace:** žádná.

### S10 – Detail předplatného

**Účel:** ukázat vše o jednom předplatném a nabídnout akce.

**Obsah a komponenty**

- Hlavička: logo, název, kategorie, štítek stavu.
- Karta Platba: částka a interval, přepočet na měsíc a rok, přepočet do hlavní měny, pokud se liší („9,99 € ≈ 246 Kč“).
- Karta Termíny: příští platba (datum + „za 5 dní“), začátek předplatného, konec trialu (pokud je), celkem zaplaceno od začátku (odhad).
- Karta Detaily: připomínka (např. „1 den předem v 9:00“), způsob platby, poznámka.
- Tlačítko Jak zrušit (otevře URL pro zrušení, jen pokud existuje).
- Akce dole: Pozastavit / Obnovit, Označit jako zrušené, Smazat (červeně). Vpravo nahoře Upravit.

**Akce a navigace**

- Upravit → S12 v režimu úprav.
- Pozastavit: přestane se počítat a připomínat; Obnovit vrátí do aktivních s novým datem platby.
- Označit jako zrušené: dialog „Od kdy?“ → přesune do archivu.
- Smazat: potvrzovací dialog „Smazat trvale?“ → zpět na předchozí screen + toast.
- Otevírá se i z notifikace (deep link).

**Stavy**

- Načítání: skeleton karet (při otevření z notifikace). Data ze seznamu se zobrazí hned.
- Chyba nebo neexistující předplatné (smazané na jiném zařízení): „Předplatné už neexistuje“ + Zpět.
- Chyba akce: toast, stav se vrátí.

**Validace:** žádná (validace je v S12).

### S11 – Výběr z katalogu

**Účel:** najít službu v katalogu a předvyplnit formulář, případně přejít na vlastní předplatné.

**Obsah a komponenty**

- Modální screen s titulkem Přidat předplatné a křížkem.
- Vyhledávací pole s automatickým fokusem.
- První položka „Vlastní předplatné“ (ikona +).
- Sekce Populární (vodorovný seznam log) a seznam služeb podle kategorií (logo, název, typická cena).
- Při hledání se zobrazí jen výsledky.

**Akce a navigace**

- Výběr služby → S12 s předvyplněným názvem, logem, kategorií, cenou tarifu a URL pro zrušení. Má-li služba víc tarifů, nejprve bottom sheet s tarify.
- Vlastní předplatné → prázdný S12 (název předvyplněný z hledaného textu).
- Křížek → zavře modal.

**Stavy**

- Načítání: skeleton seznamu (katalog je v cache i v balíčku appky).
- Bez výsledku: „Služba „xyz“ v katalogu není“ + tlačítko Přidat jako vlastní.

**Validace:** žádná.

### S12 – Formulář předplatného (přidat / upravit)

**Účel:** zadat nebo upravit všechny údaje předplatného.

**Obsah a komponenty**

- Modální screen, titulek Nové předplatné / Upravit, vlevo Zrušit, vpravo Uložit.
- Hlavička: logo z katalogu, nebo kruh s písmenem a výběrem barvy.
- Povinná pole: Název; Částka + Měna (výchozí hlavní měna); Interval (Týdně / Měsíčně / Čtvrtletně / Ročně / Vlastní → „každých N dní/týdnů/měsíců“); Datum příští platby (date picker).
- Přepínač Zkušební doba → Datum konce trialu (cena se začne počítat po něm).
- Volitelná pole: Kategorie, Způsob platby (volný text, např. „Revolut“), URL pro zrušení, Poznámka.
- Připomínka: Výchozí (z nastavení) / Vlastní (počet dní předem) / Vypnuto.

**Akce a navigace**

- Uložit → `POST` nebo `PATCH /subscriptions` → zavře modal, otevře S10 nového předplatného, toast „Uloženo“, přeplánuje notifikace.
- Zrušit s neuloženými změnami → dialog „Zahodit změny?“.

**Stavy**

- Ukládání: spinner v tlačítku Uložit, formulář zamčený.
- Chyba uložení: toast, data ve formuláři zůstanou.
- Offline: Uložit je neaktivní s vysvětlením (MVP neukládá offline) [P].

**Validace**

- Název: povinný, max. 50 znaků.
- Částka: povinná, číslo větší než 0, max. 2 desetinná místa, desetinná čárka podle jazyka.
- Datum příští platby: povinné; v minulosti se dorovná podle intervalu na nejbližší budoucí datum (s upozorněním).
- Konec trialu: povinný, pokud je trial zapnutý, nesmí být v minulosti.
- Vlastní interval: N je celé číslo 1–365.
- URL pro zrušení: platná adresa http(s).

### S13 – Nastavení

**Účel:** upravit preference appky a dostat se k účtu.

**Obsah a komponenty**

- Hlavička s e-mailem uživatele (→ S15).
- Sekce Obecné: Hlavní měna, Jazyk (Čeština / English / podle systému), Vzhled (podle systému / světlý / tmavý).
- Sekce Připomínky: přepínač Zapnuto, Kolik dní předem (0, 1, 3, 7), Čas (výchozí 9:00), Upozornit na konec trialu.
- Sekce Data: Kategorie (→ S14).
- Sekce O appce: Zpětná vazba (e-mail), Ohodnoťte appku, Podmínky, Zásady ochrany soukromí, Verze appky.

**Akce a navigace**

- Změny se ukládají okamžitě (`PATCH /me`), bez tlačítka Uložit.
- Změna připomínek přeplánuje všechny notifikace.
- Zapnutí připomínek bez systémového povolení → dialog s odkazem do nastavení telefonu.

**Stavy**

- Chyba uložení: přepínač se vrátí + toast.

**Validace:** žádná (pouze výběr z hodnot).

### S14 – Kategorie

**Účel:** spravovat kategorie, podle kterých se počítá graf na Přehledu.

**Obsah a komponenty**

- Seznam kategorií: barevná tečka, název, počet předplatných. Nejdřív výchozí (Zábava, Hudba, Software, Cloud, Zdraví a sport, Zprávy, Telefon a internet, Ostatní), pak vlastní.
- Tlačítko Přidat kategorii.
- Bottom sheet pro přidání/úpravu: název, výběr barvy (8 barev).

**Akce a navigace**

- Klepnutí → úprava. Swipe → Smazat (dialog: „Předplatná se přesunou do Ostatní“).
- Výchozí kategorie lze přejmenovat a přebarvit, ne smazat [P]. Kategorii Ostatní nelze smazat.

**Stavy**

- Načítání: skeleton. Chyba: toast a vrácení změny.

**Validace:** název povinný, max. 30 znaků, unikátní (bez ohledu na velikost písmen).

### S15 – Účet

**Účel:** spravovat účet: přihlášení, heslo, odhlášení a smazání.

**Obsah a komponenty**

- E-mail a způsob přihlášení (E-mail / Apple / Google).
- Změnit heslo (jen u e-mailového účtu): současné heslo, nové heslo, zopakovat.
- Export dat [P]: v MVP odkaz „Požádat o export e-mailem“, export v appce až později.
- Odhlásit se.
- Smazat účet (červeně, dole).

**Akce a navigace**

- Odhlásit se → dialog → smaže tokeny a lokální data, zruší notifikace → S4.
- Smazat účet → dialog s vysvětlením nevratnosti → druhé potvrzení napsáním „SMAZAT“ (nebo znovu přihlášení přes Apple/Google) → `DELETE /me` → S2.

**Stavy**

- Načítání: spinner v tlačítkách. Chyba: toast, nic se nesmaže.

**Validace**

- Změna hesla: současné heslo povinné, nové min. 8 znaků a odlišné od současného, obě nová se shodují.
- Smazání: potvrzovací text musí přesně odpovídat.

## Návrh datového modelu a API

Backend potřebuje 5 tabulek a zhruba 15 endpointů. Je to návrh pro diskusi, ne finální schéma. [P]

| Entita | Klíčová pole |
| --- | --- |
| User | id, email, passwordHash (nullable), authProvider (email/apple/google), baseCurrency, locale, reminderDaysBefore, reminderTime, createdAt |
| Subscription | id, userId, catalogServiceId (nullable), name, amount (v haléřích/centech, integer), currency, intervalUnit (day/week/month/year), intervalCount, nextPaymentDate, startDate, trialEndDate (nullable), status (active/trial/paused/cancelled), categoryId, paymentMethod, cancelUrl, note, reminderOverride (nullable), color, createdAt, updatedAt |
| Category | id, userId (null = výchozí), name, color, icon |
| CatalogService | id, name, slug, logoUrl, defaultCategory, plans [{name, amount, currency, interval}], cancelUrl |
| ExchangeRate | date, base, quote, rate |

Ceny ukládat jako celé číslo v nejmenší jednotce, aby nevznikaly zaokrouhlovací chyby. Přepočty na měsíc/rok a do hlavní měny počítat na jednom místě (sdílený modul pro appku i backend).

| Endpoint | Účel |
| --- | --- |
| POST /auth/register, /auth/login, /auth/apple, /auth/google | Přihlášení a registrace |
| POST /auth/refresh, /auth/logout, /auth/forgot-password, /auth/reset-password | Tokeny a reset hesla |
| GET/PATCH/DELETE /me | Profil, nastavení, smazání účtu |
| GET/POST /subscriptions, GET/PATCH/DELETE /subscriptions/:id | Správa předplatných |
| GET /summary | Součty měsíčně/ročně, podle kategorií, nejbližší platby |
| GET/POST/PATCH/DELETE /categories | Kategorie |
| GET /catalog | Katalog služeb (s verzí pro cache) |
| GET /rates | Aktuální kurzy |

## Po MVP

Tyto funkce záměrně nejsou v MVP. Pořadí je návrh podle hodnoty pro uživatele.

| Funkce | Proč až později | Hodnota |
| --- | --- | --- |
| Sdílení v domácnosti / rodině, dělení nákladů | Vyžaduje pozvánky, role a sdílená data | Vysoká |
| Kalendář plateb a výhled cashflow | Nice-to-have nad seznamem | Vysoká |
| Widgety na plochu (iOS/Android) | Nativní kód mimo React Native | Vysoká |
| Statistiky a trendy (vývoj výdajů v čase, „ušetřeno zrušením“) | Potřebuje historii plateb | Střední |
| Historie plateb a změny ceny | Nová entita Payment, složitější logika | Střední |
| Import z banky (PSD2) nebo z e-mailových faktur | Drahé, regulace, partner (např. GoCardless) | Vysoká, ale drahá |
| Přidání předplatného pomocí AI (ze screenshotu, fotky nebo textu, předvyplní formulář) | Rozhodnuto 13. 12.: až po MVP; vyžaduje backend, LLM API, limity a úpravu zásad ochrany soukromí | Vysoká |
| Push notifikace ze serveru, e-mailový týdenní souhrn | Infrastruktura navíc | Střední |
| Průvodce zrušením (návody pro konkrétní služby) | Obsah, který je potřeba udržovat | Střední |
| Rozpočet a upozornění na jeho překročení | Další obrazovky a logika | Střední |
| Offline-first s frontou změn | Řešení konfliktů | Nízká až střední |
| Biometrický zámek appky (Face ID / otisk) | Rychlé, ale ne nutné | Nízká |
| Proměnlivé částky a jednorázové závazky (energie, pojištění) | Rozšíření modelu | Nízká |
| Tally Pro (freemium, in-app nákupy) | Až po ověření zájmu | Byznys |

## Další kroky

- [ ] Odpovědět na otevřené otázky v sekci Předpoklady.
- [ ] Potvrdit nebo promlátit seznam epiků a screenů.
- [ ] Rozdělit epiky na tasky do nástroje (Linear, Jira, GitHub Issues).
- [ ] Projít [klikací wireframy všech 15 screenů](https://claude.ai/artifact/VHbvaUX2wxnfHgm67MdLQE) s kolegou a pak je doladit přes Impeccable (zdrojové HTML je v souborech projektu: tally/wireframes/index.html).
- [ ] Rozhodnout tech stack: Expo vs bare React Native, Fastify vs NestJS, hosting backendu.

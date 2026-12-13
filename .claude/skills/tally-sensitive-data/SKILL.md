---
name: tally-sensitive-data
description: "Sets the rules for secrets and sensitive financial and personal data in tally: what counts as sensitive (tokens, passwords, bank statements, transactions, payment e-mails, screenshots), where each kind may be stored (expo-secure-store versus ordinary storage), what must never reach logs, EXPO_PUBLIC variables or the repository, retention and deletion, and what leaves the device. Use when a task stores credentials or tokens, handles imported statements, receipts or e-mail, adds logging or analytics, or asks whether something is safe to store or send. Supporting guidance for implementation and review; not a workflow of its own for building features."
---

# Secrets and sensitive data in tally

tally handles what people pay for, their bank statements and potentially their mailbox. A leak is personal
and financial at once. These rules apply to every feature; reviews treat a breach as a Blocker.

## Classify first

| Class | Examples | Where it may live |
|---|---|---|
| **Secret** | session/refresh tokens, OAuth tokens (Google, Gmail), passwords, API keys of a backend the app calls | `expo-secure-store` only; in memory while used |
| **Sensitive personal/financial** | subscriptions with prices, imported transactions, bank statement files, payment e-mails, screenshots, account e-mail | app-private storage (database, app documents), never in logs; deleted when no longer needed |
| **Non-sensitive** | theme, language, display currency, onboarding flags | ordinary storage |

A secret the app itself needs to talk to a third party (an exchange-rate API key, a Google client secret) is
**not** shippable in the app at all — anything in the bundle is readable. Such calls go through a backend, or
the API must be one that is safe without a secret. Raise it as an open question when no backend exists.

## SecureStore — verified for SDK 58

- `npx expo install expo-secure-store`. API: `setItemAsync(key, value, options?)`,
  `getItemAsync(key, options?)`, `deleteItemAsync(key, options?)`; synchronous `getItem`/`setItem` exist but
  block the JS thread — keep them off render paths.
- Values are small strings; there is no Expo size limit, but platforms may reject large values. Store tokens,
  not documents.
- `keychainAccessible` (iOS) defaults to `WHEN_UNLOCKED`; prefer a `*_THIS_DEVICE_ONLY` value for tokens that
  should not move to another device via backups.
- `requireAuthentication: true` gates access behind biometrics or passcode; values become unreadable when
  biometric enrollment changes, so the app must handle that by signing the user in again. Not usable in Expo
  Go when biometrics are present; set the `faceIDPermission` plugin option.
- Android data is lost on uninstall; iOS Keychain items may survive reinstall — do not rely on either. On
  sign-out, delete every key the app wrote.
- The plugin's `configureAndroidBackup` (default `true`) keeps SecureStore out of Android Auto Backup; keep it.

## Never

- A secret in `EXPO_PUBLIC_*`, `app.json`, source code, tests, Maestro flows or the git history.
  `EXPO_PUBLIC_*` values are inlined into the bundle as plain text.
- Sensitive data in `console.*`, crash reports, analytics events, notification bodies shown on a locked
  screen without the user choosing it, or error messages shown to the user.
- Sensitive data in ordinary unencrypted key-value storage (AsyncStorage and similar).
- Real statements, e-mails or screenshots as test fixtures — fixtures are synthetic or thoroughly anonymized
  (names, account numbers, IBANs, card digits, addresses replaced).
- Uploading statements, screenshots or e-mail content anywhere without the story and `spec/analysis/`
  saying so and the user seeing it in the UI.

## Always

- **Minimum data.** Extract what the feature needs (merchant, amount, date, period) and discard the source
  file or message once processed, unless the story requires keeping it.
- **Minimum scope.** OAuth scopes and OS permissions are the narrowest that work; request them when the
  feature is used.
- **Deletion.** The user can delete their data and their account; sign-out removes tokens; deleting a
  subscription deletes its derived data.
- **Transport.** HTTPS only; no disabling certificate checks.
- **Validate inputs** from files, deep links and e-mails as untrusted.

Open banking (E8) brings licensing and regulatory responsibility for account data; it stays out of scope
until the owner decides otherwise.

## Agent sessions in this repository record what they see

The repository enables two plugins at project scope that keep records of every Claude Code session started
here (checked at the pinned commits, ponytail 5.4.0 and claude-mem 17.4.0):

- **claude-mem** hands every tool call — what the agent reads, edits and runs, inputs and results — to a local
  worker. An observer model turns that into observations and session summaries, stored in
  `~/.claude-mem/claude-mem.db` (SQLite, plus a Chroma index), and screenshots from tools in
  `~/.claude-mem/media-v1/`. Later sessions in the project get them injected. Cloud sync is opt-in;
  anonymous usage analytics are on by default (`npx claude-mem telemetry disable`). Text inside
  `<private>…</private>` in a prompt, tool input or tool result is removed before storage.
- **ponytail** writes one row per session to `~/.config/ponytail/band/<project>.csv`: the session's name (its
  sidebar title, or the first 60 characters of the first prompt), cost, tokens, turns, agent time, test result
  and model. Its webhook is empty by default, so nothing leaves the machine.

So in a session in this repository:

- **Never paste or open real bank statements, e-mails, payment screenshots, tokens or passwords** — not in a
  prompt, not as a file the agent reads, not as test output. Fixtures stay synthetic. If real data is ever
  unavoidable, turn both plugins off first (below); `<private>` covers claude-mem only, not ponytail's first
  prompt line.
- **Opt out on your own machine** with `.claude/settings.local.json` (local, not committed); it overrides the
  project's `enabledPlugins`:

  ```json
  {
    "enabledPlugins": {
      "ponytail@ponytail": false,
      "claude-mem@thedotmack": false
    }
  }
  ```

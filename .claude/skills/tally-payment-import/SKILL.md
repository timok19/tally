---
name: tally-payment-import
description: "Guides tally's import features (epics E5 to E7): bank statement import from CSV and PDF (Fio, ČSOB, KB, Moneta, …), detection of recurring payments, extracting payment details from screenshots, and finding payment receipts in e-mail or via Gmail OAuth. Covers the parsing pipeline, per-bank parsers, synthetic fixtures, detection rules, confirmation by the user, and privacy. Use when a story, analysis or task involves importing statements, receipts or screenshots, or detecting subscriptions from transactions. Does not decide where parsing runs or which services are used; those are owner decisions."
---

# Importing payments into tally

Read [tally-sensitive-data](../tally-sensitive-data/SKILL.md) first: statements, e-mails and screenshots are
the most sensitive data tally touches.

## Open decisions — ask, do not pick

- **Where parsing runs.** The epic says recurring-payment detection "v Node.js" — a backend service — but
  whether files leave the device, and which backend, is open. A device-only variant is possible for CSV.
- **PDF and image text extraction** — on-device OCR, a platform text-recognition API, or a server service;
  each has different privacy, accuracy and cost.
- **Gmail (E7)** — which Gmail API scope, Google's verification requirements for that scope, and whether
  message content is processed on the device or a server.
- **Open banking (E8)** — out of scope unless the owner reverses it.

A technical analysis lists the ones its story touches under **Otevřené otázky**.

## Pipeline — the same shape for every source

```
source (file / image / e-mail) → extract text or rows → normalize to Transaction[] → detect candidates
→ user reviews and confirms → subscriptions created or updated
```

- **Normalize early.** Every parser outputs the same `Transaction` type: booking date, amount in minor units,
  currency, counterparty name, description, the bank's transaction ID when present. Detection never sees
  bank-specific formats.
- **One parser per bank and format**, in the `imports` module's `domain/` when it is pure text processing
  (file picking, PDF text extraction, OCR and mail access are ports with adapters in `infrastructure/`), each with its own
  synthetic fixtures. Detect the bank from the file's header structure, not from the file name; an
  unrecognized file is a clear error, not a best guess.
- **CSV realities:** encodings (Windows-1250 is common in Czech bank exports), `;` separators, decimal
  commas, thousands separators, negative amounts as `-` or a separate debit column, dates as `dd.mm.yyyy`.
  Parse explicitly per bank; never rely on `Number()` or `Date()` of a localized string.
- **Detection is a pure function** of `Transaction[]`: group by normalized counterparty, find stable
  intervals (weekly, monthly, yearly with tolerance), similar amounts (price changes happen), and output
  candidates with a confidence and the transactions that support it. Deterministic, explainable, unit-tested.
- **The user confirms.** Candidates are proposals; nothing is created or changed without confirmation.
  Already-tracked subscriptions are matched and shown as such, not duplicated. Re-importing the same
  statement is idempotent (transaction IDs or a content hash).
- **Discard sources.** After processing, the file, image or message content is deleted unless the story
  requires keeping it; only the confirmed facts stay.

## Picking files and images

Use `expo-document-picker` for statements and `expo-image-picker` for screenshots (verify the SDK 58 API and
the permission texts in the versioned docs). Large PDFs and many-thousand-row CSVs are parsed off the render
path, with progress and cancel.

## Testing

- Unit: every parser against synthetic fixtures per bank (including encoding, a debit/credit edge, an empty
  statement, a malformed file); detection against hand-built transaction series (exact monthly, monthly with
  one late payment, price increase, two subscriptions at the same merchant, noise that must not match).
- Integration: import screen → parser → candidate list with a fake picker.
- E2E: Maestro can import a synthetic statement only if the file is on the device; if the flow cannot place
  it there in CI, state that and rely on integration tests.
- Fixtures are synthetic: no real names, IBANs, card numbers or e-mail addresses, ever.

---
name: tally-auth
description: "Guides sign-in work in tally (epic E2): e-mail and password, Sign in with Apple, and Google sign-in in an Expo SDK 58 app — the libraries the Expo docs point to, development-build and app.json requirements, token storage, sign-out, account deletion, routing between signed-in and signed-out screens, and how to test each. Use when a story, analysis or task involves sign-in, sign-up, sessions, OAuth, or protected routes. Does not choose the backend or identity provider; that decision is the owner's."
---

# Sign-in in tally

Read [tally-sensitive-data](../tally-sensitive-data/SKILL.md) first — every token rule there applies.

## The decision that comes first

Sign-in needs something to sign in **to**. Whether tally gets its own backend, a hosted identity service, or
stays device-only is an open product decision (see the code guide's
[domain reference](../tally-code-guide/references/domain.md#known-open-product-decisions)). Until
`spec/analysis/` records it, a technical analysis lists it under **Otevřené otázky** and an implementation
stops at that point. Do not pick a provider in code.

What follows holds whatever the backend is.

## Sign in with Apple — `expo-apple-authentication`

Verified against the SDK 58 docs:

- `npx expo install expo-apple-authentication`; set `ios.usesAppleSignIn: true` in `app.json` (or add the
  package to `plugins`).
- iOS only (also tvOS); not Android, not web. Works in Expo Go for testing, but Expo Go returns different
  identifiers than the real app — test the real flow on a development build, on a physical device where
  possible (`getCredentialStateAsync` throws on the simulator).
- Render `AppleAuthenticationButton` only when `isAvailableAsync()` resolves `true`; style it with
  `buttonStyle` and `cornerRadius`, and give it width and height in `style`.
- `signInAsync({ requestedScopes: [AppleAuthenticationScope.FULL_NAME, AppleAuthenticationScope.EMAIL] })`.
  Cancel rejects with `ERR_REQUEST_CANCELED` — treat it as a normal outcome, not an error.
- `email` and `fullName` arrive **only on the first sign-in**; persist them then. `user` is the stable ID;
  `identityToken` is a JWT the backend verifies.
- App Store review rules on offering Sign in with Apple alongside other third-party logins apply; check the
  current App Store Review Guidelines (login services section) when the story is planned.

## Google sign-in

The Expo Google authentication guide presents two native libraries and picks neither:
`@react-native-google-signin/google-signin` (its Credential Manager support is in the paid offering) and
`react-native-nitro-google-signin` (includes Credential Manager support). Both need custom native code: **a
config plugin and a development build; they do not run in Expo Go.** Which library is used is part of the
open decision; follow the chosen library's Expo setup guide for client IDs and URL schemes, keep client
IDs in `app.json`/plugin options (they are not secrets) and never ship a client secret.

## E-mail and password

Entirely backend-dependent: registration, verification e-mail, password reset and rate limiting live there.
The app validates input format only, never stores the password, and stores only the session tokens the
backend returns (SecureStore).

## App structure

- The `auth` module (`src/modules/auth/`) owns sign-in: the session as a domain type, use cases
  (`signInWithApple`, `signOut`, `deleteAccount`) behind ports (`IdentityProvider`, `SessionStore`), adapters
  in `infrastructure/` (`expo-apple-authentication`, the Google sign-in library, `expo-secure-store`), and the
  sign-in screens in `presentation/`. Other modules learn who is signed in only through `auth`'s `index.ts`.
- Route protection uses Expo Router (a layout that redirects signed-out users, or protected route groups —
  check the SDK 58 Expo Router docs for the current API before choosing).
- Sign-out deletes every SecureStore key and clears cached user data. Account deletion removes the account on
  the backend too; apps offering account creation must offer deletion in the app.
- Errors: cancelled, network failure, account exists with another provider, token expired — each has a
  localized message and a defined next step.

## Testing

- Unit: session state transitions, token refresh decisions, validation.
- Integration: `renderRouter` with a fake auth adapter — signed-out user lands on sign-in, deep link to a
  protected route redirects and returns after sign-in, sign-out clears state.
- E2E: e-mail + password with a test account via Maestro `${VARS}` once a backend exists. Real Apple and
  Google sign-in cannot run in CI; cover them with integration tests and state the reason.

---
name: tally-notifications
description: "Guides renewal reminders and other notifications in tally (epics E1 and E9) with expo-notifications on SDK 58: permission flow, Android channels, scheduling local notifications with the right trigger types, keeping scheduled reminders in sync when subscriptions change, notification content privacy, Expo Go limits, and testing. Use when a story or task involves reminders, notifications, badges, or notification settings. Push notifications from a server are covered only as far as they depend on the open backend decision."
---

# Notifications in tally

Renewal reminders are **local notifications**: the app knows the renewal dates, so it schedules them on the
device. Server push needs a backend and push credentials — an open decision, not a default.

## API — verified against the SDK 58 docs

- `npx expo install expo-notifications`. Local notifications work in Expo Go; remote push on Android does
  not (development build needed).
- Foreground presentation: `Notifications.setNotificationHandler({ handleNotification: async () => ({
  shouldShowBanner, shouldShowList, shouldPlaySound, shouldSetBadge }) })`. `shouldShowAlert` is deprecated.
  Without a handler, notifications are not shown while the app is in the foreground.
- Permission: `getPermissionsAsync()`, then `requestPermissionsAsync()` when the user turns reminders on —
  not at first launch. On iOS read `ios.status` (`IosAuthorizationStatus`). On Android 13+ the prompt only
  appears once a channel exists.
- Android channel: `setNotificationChannelAsync('renewals', { name, importance, … })` before scheduling;
  after creation only name and description can change, so choose the ID and importance deliberately.
- Schedule: `scheduleNotificationAsync({ content, trigger })` returns an identifier. Triggers use
  `SchedulableTriggerInputTypes`: `DATE` (one-off at a date), `DAILY`, `WEEKLY`, `MONTHLY`, `YEARLY`,
  `TIME_INTERVAL` and `CALENDAR` (check its per-platform fields in the docs before using it). Trigger inputs
  take an optional `channelId` for Android.
- Manage: `getAllScheduledNotificationsAsync()`, `cancelScheduledNotificationAsync(id)`,
  `cancelAllScheduledNotificationsAsync()`.
- Plugin options in `app.json`: `icon`, `color`, `defaultChannel`, `sounds`, `enableRemoteNotifications`,
  `enableBackgroundRemoteNotifications`.

Re-check the docs for anything not listed here; trigger shapes changed between SDKs.

## Rules for renewal reminders

- **Schedule one-off `DATE` triggers per upcoming renewal**, computed with the domain's billing-cycle rules,
  rather than a repeating `MONTHLY` trigger — "every month on the 31st", yearly cycles and price changes do
  not map onto OS repeat rules.
- **The schedule is derived state.** Keep a mapping subscription → notification identifiers, and on every
  create, edit, pause, delete, currency or locale change, and on app start, **reconcile**: cancel what no
  longer matches and schedule what is missing. Never only "add".
- **Mind OS limits.** iOS caps the number of pending local notifications per app (Apple documents the limit;
  check it), so schedule only the nearest reminders and top up on app start.
- **Time.** Reminder time is local wall-clock time on the reminder day; compute the date in the user's time
  zone and recompute when it changes.
- **Content privacy.** The lock screen shows notification text. Name the service and the date; whether to
  show the amount is a product decision — ask if the story does not say. Never include account data.
- **Denied permission** is a normal state: the reminders screen says reminders are off and links to system
  settings.
- Texts are localized at scheduling time; a language change triggers reconciliation.

## Testing

- Unit: which reminders should exist for a set of subscriptions and a `now` — pure function in `domain/`,
  covering month ends, past renewals and the scheduling window.
- Integration: the reconciler against a fake `expo-notifications` module (in `__tests__/support/`),
  asserting the exact schedule/cancel calls after create, edit and delete.
- E2E: Maestro can verify the in-app settings and permission flows; that the OS actually delivers the
  notification at the right time is checked manually or through `adb` / simulator tooling in QA, and the
  test report says so.

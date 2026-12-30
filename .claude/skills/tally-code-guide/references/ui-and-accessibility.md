# UI, accessibility and performance

## Building screens

- Navigation is Expo Router only: `Link`, `router`, `useLocalSearchParams` from `expo-router`; layouts in
  `_layout.tsx`. The official Expo plugin's `expo-router`, `expo-ui` and `expo-native-ui` skills cover the
  API in depth — use them rather than memory.
- Reuse `src/components/` (`ThemedText`, `ThemedView`, `ui/`) and the palette from `@/constants/theme` via
  `useTheme()`. Support light and dark (`userInterfaceStyle: automatic`); never hardcode a color a theme
  token already names.
- Lists that can grow (subscriptions, imported transactions) use a virtualized list (`FlatList` /
  `SectionList` or an equivalent), never `ScrollView` + `map`.
- Images and service icons use `expo-image`.
- Every screen handles its loading, empty and error states, and the empty state tells the user what to do
  next ("Přidejte první předplatné").
- Respect safe areas (`react-native-safe-area-context`) and the keyboard on forms.

## Text and localization

- No user-visible string literal in components once i18n exists (E4); until then, keep strings in one file
  per module (`presentation/strings.ts`) so extraction is mechanical. Format money, dates and numbers with `Intl` and the user's locale —
  see [tally-i18n-and-currency](../../tally-i18n-and-currency/SKILL.md).

## Accessibility — not optional

- Every touchable has `accessibilityRole` and an `accessibilityLabel` when its content is not self-describing
  (icon buttons, service logos). Amounts are read as amounts ("199 korun měsíčně"), not as "199 CZK slash
  month".
- Hit areas at least 44×44 pt (`hitSlop` where the visual is smaller).
- Text scales with the system font size; layouts must not clip at large sizes.
- Information is never carried by color alone (overdue, price increase).
- Give stable `testID`s to elements tests and Maestro flows target; they double as accessibility anchors.

## Performance

- The React Compiler handles memoization; look for real causes first: unvirtualized lists, work in render,
  large images, synchronous storage reads (`SecureStore.getItem` blocks the JS thread).
- Animations use `react-native-reanimated` (already installed) so they run off the JS thread.
- Measure before optimizing and say what you measured.

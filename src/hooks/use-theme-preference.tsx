import { createContext, type PropsWithChildren, use, useEffect, useState } from 'react';
import { Appearance, Platform } from 'react-native';

import type { ColorScheme } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type ThemePreference = 'system' | ColorScheme;

type ThemePreferenceValue = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
};

const ThemePreferenceContext = createContext<ThemePreferenceValue>({
  preference: 'system',
  setPreference: () => {},
});

type ThemePreferenceProviderProps = PropsWithChildren<{ initialPreference?: ThemePreference }>;

/** Holds the choice for the running session. Storing it belongs to the settings screen (S13). */
export function ThemePreferenceProvider({
  children,
  initialPreference = 'system',
}: ThemePreferenceProviderProps) {
  const [preference, setPreference] = useState(initialPreference);

  useEffect(() => {
    // Native controls (tab bar, date picker, keyboard) read the scheme from the system.
    // react-native-web has no setColorScheme.
    if (Platform.OS !== 'web') {
      Appearance.setColorScheme(preference === 'system' ? 'unspecified' : preference);
    }
  }, [preference]);

  return (
    <ThemePreferenceContext value={{ preference, setPreference }}>{children}</ThemePreferenceContext>
  );
}

export function useThemePreference() {
  return use(ThemePreferenceContext);
}

/** The scheme to draw with: the user's choice, or the system's when they follow it. */
export function useResolvedColorScheme(): ColorScheme {
  const { preference } = useThemePreference();
  const systemScheme = useColorScheme();

  if (preference !== 'system') {
    return preference;
  }
  return systemScheme === 'dark' ? 'dark' : 'light';
}

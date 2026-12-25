import addonA11y from '@storybook/addon-a11y';
import { definePreview } from '@storybook/react-native-web-vite';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ThemePreferenceProvider } from '@/hooks/use-theme-preference';

import './fonts.css';

function Canvas({ children }: PropsWithChildren) {
  const theme = useTheme();

  return (
    <View style={[styles.canvas, { backgroundColor: theme.bg }]}>
      <View style={styles.phone}>{children}</View>
    </View>
  );
}

export default definePreview({
  addons: [addonA11y()],
  parameters: {
    layout: 'fullscreen',
    options: {
      storySort: { order: ['Foundations', 'Base', 'Forms', 'Lists and data', 'Navigation and feedback'] },
    },
  },
  globalTypes: {
    theme: {
      description: 'Colour scheme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'system', title: 'System', icon: 'browser' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => (
      <ThemePreferenceProvider key={globals.theme} initialPreference={globals.theme}>
        <SafeAreaProvider>
          <Canvas>
            <Story />
          </Canvas>
        </SafeAreaProvider>
      </ThemePreferenceProvider>
    ),
  ],
});

const styles = StyleSheet.create({
  canvas: { minHeight: '100vh' as never, alignItems: 'center' },
  // Width of the phone in the design, without its frame.
  phone: { width: '100%', maxWidth: 366, padding: Space[4], gap: Space[4] },
});

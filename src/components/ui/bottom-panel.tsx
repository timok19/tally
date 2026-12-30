import { BlurView } from 'expo-blur';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useResolvedColorScheme } from '@/hooks/use-theme-preference';

export type BottomPanelProps = PropsWithChildren<{
  /** `blurred` when content scrolls under the panel. Android shows it without the blur. */
  background?: 'none' | 'blurred';
}>;

/** One or two buttons at the bottom edge of a screen. */
export function BottomPanel({ background = 'none', children }: BottomPanelProps) {
  const theme = useTheme();
  const scheme = useResolvedColorScheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.panel, { paddingBottom: Math.max(insets.bottom, Space[3]) }]}>
      {background === 'blurred' && (
        <BlurView intensity={40} tint={scheme} style={StyleSheet.absoluteFill}>
          <View style={[styles.fill, { backgroundColor: theme.tabBarBackground }]} />
        </BlurView>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { gap: Space[2], paddingTop: Space[3], paddingHorizontal: Space[4] },
  fill: { flex: 1 },
});

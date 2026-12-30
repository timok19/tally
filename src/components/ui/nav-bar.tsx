import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Size, Space } from '@/constants/theme';

export type NavBarProps = {
  title?: string;
  /** `large` for the main tabs, `compact` for detail and modal screens. */
  size?: 'large' | 'compact';
  /** An `IconButton` or a `LinkButton`. */
  left?: ReactNode;
  right?: ReactNode;
};

/** The screen adds the top safe area, because `OfflineBar` can sit above this bar. */
export function NavBar({ title, size = 'compact', left, right }: NavBarProps) {
  if (size === 'large') {
    return (
      <View style={styles.bar}>
        <ThemedText role="heading" variant="largeTitle" style={styles.title}>
          {title}
        </ThemedText>
        {right}
      </View>
    );
  }

  return (
    <View style={styles.bar}>
      <View style={styles.side}>{left}</View>
      <View style={styles.title}>
        {title && (
          <ThemedText role="heading" variant="bodyStrong" style={styles.centered}>
            {title}
          </ThemedText>
        )}
      </View>
      <View style={[styles.side, styles.end]}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[2],
    minHeight: 48,
    paddingHorizontal: Space[4],
  },
  title: { flex: 1 },
  centered: { textAlign: 'center' },
  side: { minWidth: Size.touchMin, alignItems: 'flex-start' },
  end: { alignItems: 'flex-end' },
});

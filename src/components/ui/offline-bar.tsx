import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type OfflineBarProps = { text: string };

export function OfflineBar({ text }: OfflineBarProps) {
  const theme = useTheme();

  return (
    <View
      role="status"
      aria-live="polite"
      style={[styles.bar, { backgroundColor: theme.inkFill }]}>
      <ThemedText variant="caption" themeColor="onInk" style={styles.text}>
        {text}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingVertical: 6, paddingHorizontal: Space[4] },
  text: { fontWeight: 500, textAlign: 'center' },
});

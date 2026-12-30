import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type DividerProps = { label: string };

export function Divider({ label }: DividerProps) {
  const theme = useTheme();
  const line = <View style={[styles.line, { backgroundColor: theme.border }]} />;

  return (
    <View style={styles.divider}>
      {line}
      <ThemedText variant="footnote" themeColor="textMuted" style={styles.label}>
        {label}
      </ThemedText>
      {line}
    </View>
  );
}

const styles = StyleSheet.create({
  divider: { flexDirection: 'row', alignItems: 'center', gap: Space[3] },
  line: { flex: 1, height: 1, minWidth: Space[4] },
  label: { flexShrink: 1, textAlign: 'center' },
});

import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';

export type KeyValueListProps = { items: readonly { label: string; value: string }[] };

export function KeyValueList({ items }: KeyValueListProps) {
  return (
    <View style={styles.list}>
      {items.map(({ label, value }) => (
        <View key={label} style={styles.row}>
          <ThemedText variant="callout" themeColor="textMuted" style={styles.label}>
            {label}
          </ThemedText>
          <ThemedText variant="callout" style={styles.value}>
            {value}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: Space[3] },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: Space[3] },
  label: { flexShrink: 1 },
  value: { flexShrink: 1, fontWeight: 500, textAlign: 'right', fontVariant: ['tabular-nums'] },
});

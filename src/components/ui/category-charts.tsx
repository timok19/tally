import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type CategoryAmount = {
  id: string;
  color: string;
  /** Integer in minor units. All items of one chart must share one currency. */
  amount: number;
};

export type StackedBarProps = { segments: readonly CategoryAmount[] };

/** Decorative: `CategoryBars` or the total next to it says the same in text. */
export function StackedBar({ segments }: StackedBarProps) {
  return (
    <View aria-hidden style={styles.stack}>
      {segments.map(({ id, color, amount }) => (
        <View key={id} style={{ flexGrow: amount, flexBasis: 0, backgroundColor: color }} />
      ))}
    </View>
  );
}

export type CategoryBarsProps = {
  /** `detail` is the formatted amount and share, for example "CZK 990 · 32 %". */
  items: readonly (CategoryAmount & { name: string; detail: string })[];
};

/** Bars are relative to the largest category, not to the total. */
export function CategoryBars({ items }: CategoryBarsProps) {
  const theme = useTheme();
  const largest = Math.max(...items.map(({ amount }) => amount));

  return (
    <View style={styles.bars}>
      {items.map(({ id, name, detail, color, amount }) => (
        <View key={id} style={styles.item}>
          <View style={styles.labels}>
            <ThemedText variant="callout" style={styles.name}>
              {name}
            </ThemedText>
            <ThemedText variant="footnote" themeColor="textMuted" style={styles.detail}>
              {detail}
            </ThemedText>
          </View>
          <View aria-hidden style={[styles.track, { backgroundColor: theme.surface2 }]}>
            <View
              style={[
                styles.fill,
                { width: `${largest > 0 ? (amount / largest) * 100 : 0}%`, backgroundColor: color },
              ]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: {
    flexDirection: 'row',
    gap: 2,
    height: 8,
    marginTop: Space[3],
    borderRadius: Radius.full,
    overflow: 'hidden',
  },
  bars: { gap: 14 },
  item: { gap: 6 },
  labels: { flexDirection: 'row', alignItems: 'baseline', gap: Space[3] },
  name: { flex: 1 },
  detail: { fontVariant: ['tabular-nums'] },
  track: { height: 8, borderRadius: Radius.full, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: Radius.full },
});

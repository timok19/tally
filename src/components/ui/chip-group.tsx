import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Size, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import type { Option } from './segmented-control';

export type ChipProps = { label: string; selected: boolean; onPress: () => void };

/** One choice of a `ChipGroup`. */
export function Chip({ label, selected, onPress }: ChipProps) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <Pressable
      role="radio"
      aria-label={label}
      aria-checked={selected}
      hitSlop={{ top: 5, bottom: 5 }}
      onPress={onPress}
      style={[
        styles.chip,
        { backgroundColor: selected ? theme.inkFill : theme.surface, boxShadow: shadows.card },
      ]}>
      <ThemedText
        variant="footnote"
        themeColor={selected ? 'onInk' : 'text'}
        style={styles.label}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export type ChipGroupProps<Value extends string> = {
  /** Read by screen readers. */
  label: string;
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  layout?: 'scroll' | 'wrap';
};

export function ChipGroup<Value extends string>({
  label,
  options,
  value,
  onChange,
  layout = 'scroll',
}: ChipGroupProps<Value>) {
  const chips = options.map((option) => (
    <Chip
      key={option.value}
      label={option.label}
      selected={option.value === value}
      onPress={() => onChange(option.value)}
    />
  ));

  if (layout === 'wrap') {
    return (
      <View role="radiogroup" aria-label={label} style={[styles.chips, styles.wrap]}>
        {chips}
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}>
      <View role="radiogroup" aria-label={label} style={styles.chips}>
        {chips}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    minHeight: Size.chip,
    paddingHorizontal: 14,
    paddingVertical: Space[1],
    borderRadius: Radius.full,
    justifyContent: 'center',
  },
  label: { fontSize: 14, lineHeight: 19, fontWeight: 500 },
  chips: { flexDirection: 'row', gap: Space[2] },
  wrap: { flexWrap: 'wrap' },
  scroll: { flexGrow: 0 },
  // Room for the shadow, which a scroll view would clip.
  scrollContent: { paddingVertical: 2 },
});

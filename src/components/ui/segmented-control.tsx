import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Size, Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type Option<Value extends string> = { value: Value; label: string };

export type SegmentedControlProps<Value extends string> = {
  /** Read by screen readers. */
  label: string;
  /** Two to five options; they wrap when they do not fit. */
  options: readonly Option<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

export function SegmentedControl<Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<Value>) {
  const theme = useTheme();

  return (
    <View
      role="radiogroup"
      aria-label={label}
      style={[styles.track, { backgroundColor: theme.surface2 }]}>
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <Pressable
            key={option.value}
            role="radio"
            aria-label={option.label}
            aria-checked={selected}
            hitSlop={{ top: 5, bottom: 5 }}
            onPress={() => onChange(option.value)}
            style={[
              styles.segment,
              selected && styles.selected,
              selected && { backgroundColor: theme.segmentedActive },
            ]}>
            <ThemedText variant={selected ? 'label' : 'footnote'} style={styles.label}>
              {option.label}
            </ThemedText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
    padding: 2,
    borderRadius: Radius.sm,
  },
  segment: {
    flexGrow: 1,
    minHeight: Size.segment,
    paddingHorizontal: 6,
    paddingVertical: Space[1],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: { boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1), 0 0 0 0.5px rgba(0, 0, 0, 0.04)' },
  label: { textAlign: 'center' },
});

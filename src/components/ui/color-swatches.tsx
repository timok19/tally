import { Pressable, StyleSheet, View } from 'react-native';

import { Radius } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

export type ColorOption<Value extends string> = { value: Value; color: string; label: string };

export type ColorSwatchesProps<Value extends string> = {
  /** Read by screen readers. */
  label: string;
  options: readonly ColorOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
};

export function ColorSwatches<Value extends string>({
  label,
  options,
  value,
  onChange,
}: ColorSwatchesProps<Value>) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <View role="radiogroup" aria-label={label} style={styles.swatches}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          role="radio"
          aria-label={option.label}
          aria-checked={option.value === value}
          hitSlop={{ top: 6, bottom: 6, left: 5, right: 5 }}
          onPress={() => onChange(option.value)}
          style={[
            styles.swatch,
            {
              backgroundColor: option.color,
              boxShadow:
                option.value === value
                  ? `0 0 0 2px ${theme.bg}, 0 0 0 4px ${theme.text}`
                  : shadows.swatch,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  swatches: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    padding: 4,
  },
  swatch: { width: 32, height: 32, borderRadius: Radius.full },
});

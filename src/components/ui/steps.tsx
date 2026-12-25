import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type StepsProps = {
  /** Read by screen readers, for example "Step 1 of 2". */
  label: string;
  /** Counted from 1. */
  current: number;
  total: number;
};

const toSteps = (total: number) => Array.from({ length: total }, (_, index) => index + 1);

export function ProgressSteps({ label, current, total }: StepsProps) {
  const theme = useTheme();

  return (
    <View
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={current}
      style={styles.bars}>
      {toSteps(total).map((step) => (
        <View
          key={step}
          style={[
            styles.bar,
            { backgroundColor: step <= current ? theme.accent : theme.surface2 },
          ]}
        />
      ))}
    </View>
  );
}

/** Shows the position only; the pages are changed by swiping or by a button. */
export function PageDots({ label, current, total }: StepsProps) {
  const theme = useTheme();

  return (
    <View role="img" aria-label={label} style={styles.dots}>
      {toSteps(total).map((step) => (
        <Animated.View
          key={step}
          style={[
            styles.dot,
            step === current
              ? { width: 20, backgroundColor: theme.text }
              : { width: 7, backgroundColor: theme.border },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bars: { flexDirection: 'row', gap: 6 },
  bar: { flex: 1, height: 4, borderRadius: Radius.full },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: {
    height: 7,
    borderRadius: Radius.full,
    transitionProperty: 'width',
    transitionDuration: 200,
  },
});

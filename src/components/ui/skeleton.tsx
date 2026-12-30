import type { DimensionValue } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { Radius } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type SkeletonProps = { width?: DimensionValue; height: number; radius?: number };

/** Placeholder for one shape. The screen announces the loading state, so it stays silent. */
export function Skeleton({ width = '100%', height, radius = Radius.sm }: SkeletonProps) {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();

  return (
    <Animated.View
      aria-hidden
      style={[
        { width, height, borderRadius: radius, backgroundColor: theme.skeleton },
        !reduceMotion && {
          animationName: { '50%': { opacity: 0.55 } },
          animationDuration: '1.4s',
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
        },
      ]}
    />
  );
}

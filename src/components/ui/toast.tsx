import { useEffect, useEffectEvent } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOut } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

const DURATION = 3000;
const DURATION_WITH_ACTION = 5000;

export type ToastProps = {
  text: string;
  action?: { label: string; onPress: () => void };
  /** Called when the time runs out. Render the toast only while it should show. */
  onHide: () => void;
};

/** The screen places it above the tab bar. Give each message its own `key` to restart the time. */
export function Toast({ text, action, onHide }: ToastProps) {
  const theme = useTheme();
  const shadows = useShadows();
  const hide = useEffectEvent(onHide);
  const duration = action ? DURATION_WITH_ACTION : DURATION;

  useEffect(() => {
    const timer = setTimeout(() => hide(), duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <Animated.View
      role="status"
      aria-live="polite"
      entering={FadeInDown.duration(200)}
      exiting={FadeOut.duration(200)}
      style={[styles.toast, { backgroundColor: theme.inkFill, boxShadow: shadows.floating }]}>
      <ThemedText variant="callout" themeColor="onInk" style={styles.text}>
        {text}
      </ThemedText>
      {action && (
        <Pressable
          role="button"
          onPress={action.onPress}
          hitSlop={12}
          style={({ pressed }) => pressed && styles.pressed}>
          <ThemedText variant="callout" themeColor="onInk" style={styles.action}>
            {action.label}
          </ThemedText>
        </Pressable>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[4],
    paddingVertical: Space[3],
    paddingHorizontal: Space[4],
    borderRadius: Radius.md,
  },
  text: { flex: 1, fontWeight: 500 },
  action: { fontWeight: 700 },
  pressed: { opacity: 0.6 },
});

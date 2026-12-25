import { Pressable, StyleSheet } from 'react-native';

import { Radius, Size } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';

export type FabProps = {
  icon?: IconName;
  /** Read by screen readers; the button shows no text. */
  label: string;
  onPress: () => void;
};

/** The screen places it, because only the screen knows the height of the tab bar. */
export function Fab({ icon = 'plus', label, onPress }: FabProps) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.fab,
        { backgroundColor: theme.accent, boxShadow: shadows.fab },
        pressed && styles.pressed,
      ]}>
      <Icon name={icon} size={26} strokeWidth={2.4} themeColor="onAccent" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: Size.fab,
    height: Size.fab,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { transform: [{ scale: 0.95 }] },
});

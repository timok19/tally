import { Pressable, StyleSheet } from 'react-native';

import { Radius, Size, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';

export type IconButtonProps = {
  icon: IconName;
  /** Read by screen readers; the button shows no text. */
  label: string;
  onPress: () => void;
  themeColor?: ThemeColor;
  disabled?: boolean;
};

export function IconButton({
  icon,
  label,
  onPress,
  themeColor = 'accent',
  disabled = false,
}: IconButtonProps) {
  const theme = useTheme();

  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && { backgroundColor: theme.surface2 },
        disabled && styles.disabled,
      ]}>
      <Icon name={icon} themeColor={themeColor} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: Size.touchMin,
    height: Size.touchMin,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.38 },
});

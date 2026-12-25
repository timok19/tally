import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Size, Space, type ThemeColor } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'ghost'
  | 'danger'
  | 'destructive'
  | 'apple'
  | 'google';

type VariantColors = { background?: ThemeColor; text: ThemeColor; raised?: boolean };

const variants: Record<ButtonVariant, VariantColors> = {
  primary: { background: 'accent', text: 'onAccent' },
  secondary: { background: 'surface', text: 'text', raised: true },
  ghost: { text: 'accent' },
  danger: { background: 'surface', text: 'danger', raised: true },
  destructive: { background: 'danger', text: 'onAccent' },
  apple: { background: 'inkFill', text: 'onInk' },
  google: { background: 'surface', text: 'text' },
};

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: 'regular' | 'small';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'regular',
  icon,
  disabled = false,
  loading = false,
}: ButtonProps) {
  const theme = useTheme();
  const shadows = useShadows();
  const { background, text, raised } = variants[variant];
  const isSmall = size === 'small';

  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled || loading}
      aria-busy={loading}
      disabled={disabled || loading}
      hitSlop={isSmall ? (Size.touchMin - Size.buttonSmall) / 2 : undefined}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'ghost' && styles.ghost,
        isSmall && styles.small,
        background && { backgroundColor: theme[background] },
        raised && { boxShadow: shadows.card },
        variant === 'google' && { boxShadow: `inset 0 0 0 1px ${theme.border}` },
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {loading ? (
        <ActivityIndicator color={theme[text]} aria-hidden />
      ) : (
        <>
          {icon && <Icon name={icon} themeColor={text} />}
          <ThemedText
            variant="bodyStrong"
            themeColor={text}
            style={[styles.label, isSmall && styles.smallLabel]}>
            {label}
          </ThemedText>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: Size.button,
    paddingHorizontal: Space[5],
    paddingVertical: Space[2],
    borderRadius: Radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Space[2],
  },
  ghost: { minHeight: Size.touchMin },
  small: {
    minHeight: Size.buttonSmall,
    paddingHorizontal: Space[4],
    paddingVertical: Space[1],
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  label: { flexShrink: 1, textAlign: 'center' },
  smallLabel: { fontSize: 15, lineHeight: 20 },
  disabled: { opacity: 0.38 },
  pressed: { transform: [{ scale: 0.985 }] },
});

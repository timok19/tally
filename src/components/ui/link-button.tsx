import { Pressable, StyleSheet, Text } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Size, type TypographyStyle } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type LinkButtonProps = {
  label: string;
  onPress: () => void;
  variant?: TypographyStyle;
  disabled?: boolean;
};

export function LinkButton({
  label,
  onPress,
  variant = 'body',
  disabled = false,
}: LinkButtonProps) {
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <ThemedText variant={variant} themeColor="accent" style={styles.label}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

/** A link inside a sentence. Render it as a child of `ThemedText`, whose size it inherits. */
export function InlineLink({ label, onPress }: Pick<LinkButtonProps, 'label' | 'onPress'>) {
  const theme = useTheme();

  return (
    <Text role="link" onPress={onPress} style={[styles.label, { color: theme.accent }]}>
      {label}
    </Text>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: Size.touchMin, minWidth: Size.touchMin, justifyContent: 'center' },
  label: { fontWeight: 600 },
  pressed: { opacity: 0.6 },
  disabled: { opacity: 0.38 },
});

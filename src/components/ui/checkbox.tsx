import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Size, Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon } from './icon';

const BOX_SIZE = 22;

export type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Plain text for screen readers. */
  label: string;
  /** Shown instead of `label` when the text contains an `InlineLink`. */
  children?: ReactNode;
  disabled?: boolean;
};

export function Checkbox({ checked, onChange, label, children, disabled = false }: CheckboxProps) {
  const theme = useTheme();
  const toggle = () => onChange(!checked);

  return (
    <View style={[styles.row, disabled && styles.disabled]}>
      <Pressable
        role="checkbox"
        aria-label={label}
        aria-checked={checked}
        aria-disabled={disabled}
        disabled={disabled}
        hitSlop={(Size.touchMin - BOX_SIZE) / 2}
        onPress={toggle}
        style={[
          styles.box,
          { borderColor: checked ? theme.accent : theme.textMuted },
          checked && { backgroundColor: theme.accent },
        ]}>
        {checked && <Icon name="check" size={14} themeColor="onAccent" strokeWidth={3.5} />}
      </Pressable>
      {/* Links inside the text need their own press, so the text is not part of the checkbox. */}
      <ThemedText variant="callout" style={styles.text} onPress={disabled ? undefined : toggle}>
        {children ?? label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: Space[3] },
  box: {
    width: BOX_SIZE,
    height: BOX_SIZE,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
  disabled: { opacity: 0.38 },
});

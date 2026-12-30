import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Size, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

export type FieldBaseProps = {
  label: string;
  /** Shown after the label, for example "(optional)". */
  optionalLabel?: string;
  hint?: string;
  error?: string;
  /** For dialogs: a filled box whose label only screen readers get. */
  filled?: boolean;
};

/** Label, hint and error shared by every form field. */
export function Field({
  label,
  optionalLabel,
  hint,
  error,
  filled = false,
  children,
}: PropsWithChildren<FieldBaseProps>) {
  return (
    <View style={styles.field}>
      {!filled && (
        <ThemedText variant="label" themeColor="textMuted" style={styles.text}>
          {optionalLabel ? `${label} ${optionalLabel}` : label}
        </ThemedText>
      )}
      {children}
      {error ? (
        <ThemedText role="alert" variant="caption" themeColor="danger" style={styles.text}>
          {error}
        </ThemedText>
      ) : (
        hint && (
          <ThemedText variant="caption" themeColor="textMuted" style={styles.text}>
            {hint}
          </ThemedText>
        )
      )}
    </View>
  );
}

type FieldState = { focused?: boolean; invalid?: boolean; disabled?: boolean; filled?: boolean };

/** Box style shared by text inputs and by the fields that open a picker. */
export function useFieldBoxStyle({ focused, invalid, disabled, filled }: FieldState) {
  const theme = useTheme();
  const shadows = useShadows();
  let boxShadow: string = filled ? 'none' : shadows.card;

  if (focused) {
    boxShadow = `inset 0 0 0 2px ${theme.accent}`;
  } else if (invalid) {
    boxShadow = `inset 0 0 0 1.5px ${theme.danger}`;
  }

  return [
    styles.box,
    { backgroundColor: filled ? theme.surface2 : theme.surface, boxShadow },
    disabled && styles.disabled,
  ];
}

const styles = StyleSheet.create({
  field: { gap: 6 },
  text: { paddingHorizontal: Space[1] },
  box: {
    minHeight: Size.input,
    borderRadius: Radius.sm,
    paddingHorizontal: Space[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[2],
  },
  disabled: { opacity: 0.38 },
});

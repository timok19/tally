import { useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';

import { Size, Space, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Field, type FieldBaseProps, useFieldBoxStyle } from './field';
import { IconButton } from './icon-button';

export type TextFieldProps = FieldBaseProps &
  Omit<TextInputProps, 'style' | 'editable' | 'secureTextEntry' | 'aria-label'> & {
    disabled?: boolean;
    /** Makes this a password field; the texts label the button that reveals the password. */
    passwordToggle?: { showLabel: string; hideLabel: string };
  };

export function TextField({
  label,
  optionalLabel,
  hint,
  error,
  filled = false,
  disabled = false,
  passwordToggle,
  multiline,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const boxStyle = useFieldBoxStyle({ focused, invalid: Boolean(error), disabled, filled });

  return (
    <Field label={label} optionalLabel={optionalLabel} hint={hint} error={error} filled={filled}>
      <View style={[boxStyle, passwordToggle && styles.withToggle]}>
        <TextInput
          {...inputProps}
          aria-label={label}
          accessibilityHint={error ?? hint}
          editable={!disabled}
          multiline={multiline}
          secureTextEntry={Boolean(passwordToggle) && !revealed}
          placeholderTextColor={filled ? theme.textMutedOnFill : theme.textMuted}
          selectionColor={theme.accent}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[
            styles.input,
            { color: theme.text },
            multiline && styles.multiline,
          ]}
        />
        {passwordToggle && (
          <IconButton
            icon="eye"
            label={revealed ? passwordToggle.hideLabel : passwordToggle.showLabel}
            themeColor={revealed ? 'accent' : 'textMuted'}
            disabled={disabled}
            onPress={() => setRevealed((value) => !value)}
          />
        )}
      </View>
    </Field>
  );
}

const styles = StyleSheet.create({
  withToggle: { paddingRight: Space[1] },
  input: {
    ...Typography.body,
    // A fixed line height shifts single-line text on iOS.
    lineHeight: undefined,
    flex: 1,
    minWidth: 0,
    minHeight: Size.input,
    paddingVertical: Space[2],
    // The box around it shows the focus. `outlineStyle` replaces the browser's own ring.
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
  multiline: { minHeight: 96, paddingVertical: Space[3], textAlignVertical: 'top' },
});

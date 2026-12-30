import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

import { Field, type FieldBaseProps, useFieldBoxStyle } from './field';
import { Icon } from './icon';

export type SelectFieldProps = FieldBaseProps & {
  /** Text of the chosen option. */
  value?: string;
  placeholder?: string;
  /** Opens the choice, usually a `BottomSheet`. */
  onPress: () => void;
  expanded?: boolean;
  disabled?: boolean;
};

/** For a select inside a list, use `ListRow` with `value` and `accessory="chevron"`. */
export function SelectField({
  value,
  placeholder,
  onPress,
  expanded = false,
  disabled = false,
  ...fieldProps
}: SelectFieldProps) {
  const boxStyle = useFieldBoxStyle({
    focused: expanded,
    invalid: Boolean(fieldProps.error),
    disabled,
    filled: fieldProps.filled,
  });
  const shownText = value ?? placeholder;

  return (
    <Field {...fieldProps}>
      <Pressable
        role="button"
        aria-label={shownText ? `${fieldProps.label}, ${shownText}` : fieldProps.label}
        aria-expanded={expanded}
        aria-disabled={disabled}
        accessibilityHint={fieldProps.error ?? fieldProps.hint}
        disabled={disabled}
        onPress={onPress}
        style={boxStyle}>
        <ThemedText
          variant="body"
          themeColor={value ? 'text' : fieldProps.filled ? 'textMutedOnFill' : 'textMuted'}
          style={styles.value}>
          {shownText}
        </ThemedText>
        <View style={styles.caret}>
          <Icon name="chevron" size={16} themeColor="textMuted" />
        </View>
      </Pressable>
    </Field>
  );
}

const styles = StyleSheet.create({
  value: { flex: 1, paddingVertical: 12 },
  caret: { transform: [{ rotate: '90deg' }] },
});

import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native';

import { Radius, Size, Space, Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon } from './icon';

export type SearchFieldProps = {
  /** Read by screen readers. */
  label: string;
  value: string;
  onChangeText: (value: string) => void;
} & Pick<TextInputProps, 'placeholder' | 'autoFocus' | 'onSubmitEditing'>;

export function SearchField({ label, ...inputProps }: SearchFieldProps) {
  const theme = useTheme();

  return (
    <View style={[styles.box, { backgroundColor: theme.surface2 }]}>
      <Icon name="search" size={18} themeColor="textMutedOnFill" />
      <TextInput
        {...inputProps}
        aria-label={label}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
        placeholderTextColor={theme.textMutedOnFill}
        selectionColor={theme.accent}
        style={[styles.input, { color: theme.text }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    minHeight: Size.search,
    borderRadius: Radius.sm,
    paddingHorizontal: Space[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[2],
  },
  input: {
    ...Typography.body,
    fontSize: 16,
    lineHeight: undefined,
    flex: 1,
    minWidth: 0,
    minHeight: Size.search,
    paddingVertical: Space[1],
    // The box around it shows the focus. `outlineStyle` replaces the browser's own ring.
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
});

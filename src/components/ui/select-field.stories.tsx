import { StyleSheet, View } from 'react-native';

import preview from '#storybook/preview';
import { Space } from '@/constants/theme';

import { SelectField } from './select-field';
import { TextField } from './text-field';

const meta = preview.meta({
  title: 'Forms/SelectField',
  component: SelectField,
  args: { label: 'Category', placeholder: 'Choose a category', onPress: () => {} },
});

export const Empty = meta.story();
export const Filled = meta.story({ args: { value: 'Entertainment', optionalLabel: '(optional)' } });
export const Expanded = meta.story({ args: { value: 'Entertainment', expanded: true } });
export const Invalid = meta.story({ args: { error: 'Choose a category' } });
export const Disabled = meta.story({ args: { value: 'Entertainment', disabled: true } });

export const NextToTextField = meta.story({
  render: (args) => (
    <View style={styles.row}>
      <View style={styles.grow}>
        <TextField label="Amount" placeholder="0" inputMode="decimal" />
      </View>
      <View style={styles.narrow}>
        <SelectField {...args} label="Currency" value="CZK" />
      </View>
    </View>
  ),
});

export const LongCzech = meta.story({
  args: {
    label: 'Kategorie, do které se předplatné počítá',
    value: 'Telefon, internet a další domácí služby',
  },
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: Space[2] },
  grow: { flex: 1 },
  narrow: { width: 110 },
});

import { useState } from 'react';
import { View } from 'react-native';

import preview from '#storybook/preview';

import { BottomSheet, type BottomSheetProps } from './bottom-sheet';
import { Button } from './button';
import { List, ListRow } from './list';
import { SearchField } from './search-field';
import { TextField } from './text-field';

const noop = () => {};

function StatefulSheet(props: BottomSheetProps) {
  const [visible, setVisible] = useState(props.visible);

  return (
    <>
      <Button label="Open" onPress={() => setVisible(true)} />
      <BottomSheet {...props} visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}

function Currencies({ items }: { items: string[] }) {
  const [selected, setSelected] = useState(items[0]);

  return (
    <View role="radiogroup" aria-label="Main currency">
      <List>
        {items.map((item) => (
          <ListRow
            key={item}
            title={item}
            selected={item === selected}
            accessory={item === selected ? 'check' : undefined}
            onPress={() => setSelected(item)}
          />
        ))}
      </List>
    </View>
  );
}

const currencies = [
  'CZK – Czech koruna',
  'EUR – Euro',
  'USD – US dollar',
  'GBP – British pound',
];

const meta = preview.meta({
  title: 'Navigation and feedback/BottomSheet',
  component: BottomSheet,
  render: (args) => <StatefulSheet {...args} />,
  args: { visible: true, title: 'Main currency', onClose: noop },
});

export const Short = meta.story({
  args: {
    children: (
      <>
        <SearchField
          label="Search currencies"
          placeholder="Search currencies"
          value=""
          onChangeText={noop}
        />
        <Currencies items={currencies} />
      </>
    ),
  },
});

export const LongScrolling = meta.story({
  args: {
    children: (
      <Currencies
        items={[...currencies, ...Array.from({ length: 30 }, (_, index) => `Currency ${index + 1}`)]}
      />
    ),
  },
});

export const FormLongCzech = meta.story({
  args: {
    title: 'Změna hesla k účtu',
    children: (
      <>
        <TextField label="Současné heslo" />
        <TextField label="Nové heslo" hint="Alespoň 8 znaků, jiné než to současné" />
        <Button label="Uložit nové heslo" onPress={noop} />
      </>
    ),
  },
});

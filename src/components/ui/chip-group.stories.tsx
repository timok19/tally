import { useState } from 'react';

import preview from '#storybook/preview';

import { Chip, ChipGroup, type ChipGroupProps } from './chip-group';

function StatefulChipGroup(props: ChipGroupProps<string>) {
  const [value, setValue] = useState(props.value);

  return <ChipGroup {...props} value={value} onChange={setValue} />;
}

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));

const meta = preview.meta({
  title: 'Forms/ChipGroup',
  component: ChipGroup<string>,
  render: (args) => <StatefulChipGroup {...args} />,
  args: {
    label: 'Status',
    options: toOptions(['All', 'Active', 'Trial', 'Paused', 'Cancelled']),
    value: 'All',
    onChange: () => {},
  },
});

export const Scrolling = meta.story();
export const Wrapping = meta.story({
  args: {
    label: 'Category',
    layout: 'wrap',
    options: toOptions(['All', 'Entertainment', 'Music', 'Software', 'Cloud', 'Health and fitness']),
  },
});
export const LongCzech = meta.story({
  args: {
    label: 'Kategorie',
    layout: 'wrap',
    options: toOptions(['Vše', 'Zábava', 'Zdraví a sport', 'Telefon a internet', 'Ostatní']),
    value: 'Telefon a internet',
  },
});
export const SelectedChip = meta.story({
  render: () => <Chip label="Active" selected onPress={() => {}} />,
});
export const UnselectedChip = meta.story({
  render: () => <Chip label="Active" selected={false} onPress={() => {}} />,
});

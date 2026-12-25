import { useState } from 'react';

import preview from '#storybook/preview';
import { CategoryColors, SubscriptionSwatches } from '@/constants/theme';

import { ColorSwatches, type ColorSwatchesProps } from './color-swatches';

function StatefulColorSwatches(props: ColorSwatchesProps<string>) {
  const [value, setValue] = useState(props.value);

  return <ColorSwatches {...props} value={value} onChange={setValue} />;
}

const toOptions = (colors: Record<string, string>) =>
  Object.entries(colors).map(([value, color]) => ({ value, color, label: value }));

const meta = preview.meta({
  title: 'Forms/ColorSwatches',
  component: ColorSwatches<string>,
  render: (args) => <StatefulColorSwatches {...args} />,
  args: {
    label: 'Colour',
    options: toOptions(SubscriptionSwatches),
    value: 'blue',
    onChange: () => {},
  },
});

export const Subscription = meta.story();
export const Category = meta.story({
  args: { options: toOptions(CategoryColors), value: 'music' },
});

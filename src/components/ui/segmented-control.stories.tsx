import { useState } from 'react';

import preview from '#storybook/preview';

import { SegmentedControl, type SegmentedControlProps } from './segmented-control';

function StatefulSegmentedControl(props: SegmentedControlProps<string>) {
  const [value, setValue] = useState(props.value);

  return <SegmentedControl {...props} value={value} onChange={setValue} />;
}

const toOptions = (labels: string[]) => labels.map((label) => ({ value: label, label }));

const meta = preview.meta({
  title: 'Forms/SegmentedControl',
  component: SegmentedControl<string>,
  render: (args) => <StatefulSegmentedControl {...args} />,
  args: {
    label: 'Amounts',
    options: toOptions(['As billed', 'Monthly']),
    value: 'As billed',
    onChange: () => {},
  },
});

export const Two = meta.story();
export const Three = meta.story({
  args: {
    label: 'Sort by',
    options: toOptions(['Upcoming payments', 'Price', 'Name (A–Z)']),
    value: 'Upcoming payments',
  },
});
export const Five = meta.story({
  args: {
    label: 'Interval',
    options: toOptions(['Weekly', 'Monthly', 'Quarterly', 'Yearly', 'Custom']),
    value: 'Monthly',
  },
});
export const LongCzech = meta.story({
  args: {
    label: 'Interval',
    options: toOptions(['Týdně', 'Měsíčně', 'Čtvrtletně', 'Jednou ročně', 'Vlastní interval']),
    value: 'Čtvrtletně',
  },
});

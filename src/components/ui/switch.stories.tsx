import { useState } from 'react';

import preview from '#storybook/preview';

import { Switch, type SwitchProps } from './switch';

function StatefulSwitch(props: SwitchProps) {
  const [value, setValue] = useState(props.value);

  return <Switch {...props} value={value} onChange={setValue} />;
}

const meta = preview.meta({
  title: 'Forms/Switch',
  component: Switch,
  render: (args) => <StatefulSwitch {...args} />,
  args: { label: 'Free trial', value: false, onChange: () => {} },
});

export const Off = meta.story();
export const On = meta.story({ args: { value: true } });
export const DisabledOff = meta.story({ args: { disabled: true } });
export const DisabledOn = meta.story({ args: { value: true, disabled: true } });

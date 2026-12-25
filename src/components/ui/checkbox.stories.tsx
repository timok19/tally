import { useState } from 'react';

import preview from '#storybook/preview';

import { Checkbox, type CheckboxProps } from './checkbox';
import { InlineLink } from './link-button';

function StatefulCheckbox(props: CheckboxProps) {
  const [checked, setChecked] = useState(props.checked);

  return <Checkbox {...props} checked={checked} onChange={setChecked} />;
}

const meta = preview.meta({
  title: 'Forms/Checkbox',
  component: Checkbox,
  render: (args) => <StatefulCheckbox {...args} />,
  args: { label: 'Remind me before every payment', checked: false, onChange: () => {} },
});

export const Unchecked = meta.story();
export const Checked = meta.story({ args: { checked: true } });
export const Disabled = meta.story({ args: { checked: true, disabled: true } });
export const LongCzechWithLinks = meta.story({
  args: {
    label: 'Souhlasím s podmínkami použití a zásadami ochrany soukromí',
    children: (
      <>
        Souhlasím s <InlineLink label="podmínkami použití" onPress={() => {}} /> a{' '}
        <InlineLink label="zásadami ochrany soukromí" onPress={() => {}} />
      </>
    ),
  },
});

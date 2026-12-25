import { useState } from 'react';

import preview from '#storybook/preview';

import { DateField, type DateFieldProps, TimeField } from './date-field';

const payment = new Date(2026, 11, 11, 9, 0);

function StatefulDateField(props: DateFieldProps) {
  const [value, setValue] = useState(props.value);
  const valueText = value?.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return <DateField {...props} value={value} valueText={valueText} onChange={setValue} />;
}

function StatefulTimeField(props: DateFieldProps) {
  const [value, setValue] = useState(props.value);
  const valueText = value?.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' });

  return <TimeField {...props} value={value} valueText={valueText} onChange={setValue} />;
}

const meta = preview.meta({
  title: 'Forms/DateField and TimeField',
  component: DateField,
  render: (args) => <StatefulDateField {...args} />,
  args: {
    label: 'Next payment date',
    placeholder: 'Choose a date',
    value: null,
    initialValue: payment,
    onChange: () => {},
    confirmLabel: 'OK',
    cancelLabel: 'Cancel',
  },
});

export const Empty = meta.story();
export const Filled = meta.story({ args: { value: payment } });
export const Invalid = meta.story({ args: { error: 'Choose the next payment date' } });
export const Disabled = meta.story({ args: { value: payment, disabled: true } });
export const LongCzech = meta.story({
  args: {
    label: 'Datum konce zkušební doby',
    placeholder: 'Vyberte datum',
    hint: 'Cena se začne počítat až po jejím skončení',
  },
});

export const Time = meta.story({
  render: (args) => <StatefulTimeField {...args} />,
  args: { label: 'Time', placeholder: 'Choose a time', value: payment },
});
export const TimeEmpty = meta.story({
  render: (args) => <StatefulTimeField {...args} />,
  args: { label: 'Time', placeholder: 'Choose a time' },
});

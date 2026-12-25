import { useState } from 'react';

import preview from '#storybook/preview';

import { TextField, type TextFieldProps } from './text-field';

function StatefulTextField(props: TextFieldProps) {
  const [value, setValue] = useState(props.value ?? '');

  return <TextField {...props} value={value} onChangeText={setValue} />;
}

const meta = preview.meta({
  title: 'Forms/TextField',
  component: TextField,
  render: (args) => <StatefulTextField {...args} />,
  args: { label: 'Name', placeholder: 'e.g. Netflix' },
});

export const Empty = meta.story();
export const Filled = meta.story({ args: { value: 'Netflix' } });
export const Focused = meta.story({ args: { value: 'Netflix', autoFocus: true } });
export const Optional = meta.story({
  args: { label: 'Payment method', optionalLabel: '(optional)', placeholder: 'e.g. Revolut' },
});
export const Hint = meta.story({ args: { label: 'Password', hint: 'At least 8 characters' } });
export const Invalid = meta.story({ args: { error: 'Enter a name' } });
export const Disabled = meta.story({ args: { value: 'Netflix', disabled: true } });
export const Multiline = meta.story({
  args: { label: 'Note', multiline: true, value: 'Shared family account' },
});

export const Password = meta.story({
  args: {
    label: 'Heslo',
    value: 'tajne-heslo',
    hint: 'Alespoň 8 znaků',
    passwordToggle: { showLabel: 'Zobrazit heslo', hideLabel: 'Skrýt heslo' },
  },
});

export const LongCzech = meta.story({
  args: {
    label: 'Adresa stránky, na které se dá předplatné zrušit',
    optionalLabel: '(volitelné)',
    placeholder: 'https://',
    value: 'www.netflix.com',
    error: 'Zadejte platnou adresu, která začíná na http:// nebo https://',
  },
});

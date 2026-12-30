import { useState } from 'react';

import preview from '#storybook/preview';

import { SearchField, type SearchFieldProps } from './search-field';

function StatefulSearchField(props: SearchFieldProps) {
  const [value, setValue] = useState(props.value);

  return <SearchField {...props} value={value} onChangeText={setValue} />;
}

const meta = preview.meta({
  title: 'Forms/SearchField',
  component: SearchField,
  render: (args) => <StatefulSearchField {...args} />,
  args: { label: 'Search', placeholder: 'Search by name', value: '', onChangeText: () => {} },
});

export const Empty = meta.story();
export const Filled = meta.story({ args: { value: 'Spotify' } });
export const LongCzech = meta.story({
  args: { placeholder: 'Hledejte podle názvu služby nebo kategorie' },
});

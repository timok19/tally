import preview from '#storybook/preview';

import { KeyValueList } from './key-value-list';

const meta = preview.meta({
  title: 'Lists and data/KeyValueList',
  component: KeyValueList,
  args: {
    items: [
      { label: 'Next payment', value: 'Dec 11 (tomorrow)' },
      { label: 'Since', value: 'Feb 3, 2023' },
      { label: 'Paid in total (estimate)', value: 'CZK 7,018' },
    ],
  },
});

export const Default = meta.story();
export const LongCzech = meta.story({
  args: {
    items: [
      { label: 'Poznámka', value: 'Platíme napůl se sestrou, svou část posílá vždy na začátku roku' },
      { label: 'Zaplaceno celkem od začátku (odhad)', value: '7\u00a0018\u00a0Kč' },
    ],
  },
});

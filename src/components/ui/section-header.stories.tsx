import preview from '#storybook/preview';

import { SectionHeader } from './section-header';

const meta = preview.meta({
  title: 'Lists and data/SectionHeader',
  component: SectionHeader,
  args: { title: 'Upcoming payments' },
});

export const Default = meta.story();
export const WithAction = meta.story({
  args: { action: { label: 'See all', onPress: () => {} } },
});
export const Small = meta.story({ args: { title: 'Reminders', size: 'small' } });
export const LongCzech = meta.story({
  args: {
    title: 'Nejbližší platby v tomto měsíci',
    action: { label: 'Zobrazit vše', onPress: () => {} },
  },
});

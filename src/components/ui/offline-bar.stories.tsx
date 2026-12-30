import preview from '#storybook/preview';

import { OfflineBar } from './offline-bar';

const meta = preview.meta({
  title: 'Navigation and feedback/OfflineBar',
  component: OfflineBar,
  args: { text: 'You’re offline, showing the latest data' },
});

export const Default = meta.story();
export const LongCzech = meta.story({
  args: { text: 'Jste offline. Uložit půjde, až budete znovu připojeni k internetu.' },
});

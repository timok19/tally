import preview from '#storybook/preview';

import { Divider } from './divider';

const meta = preview.meta({
  title: 'Base/Divider',
  component: Divider,
  args: { label: 'or with email' },
});

export const Default = meta.story();
export const LongCzech = meta.story({
  args: { label: 'nebo pokračujte e-mailem a heslem, které si teď zvolíte' },
});

import preview from '#storybook/preview';

import { Fab } from './fab';

const meta = preview.meta({
  title: 'Navigation and feedback/Fab',
  component: Fab,
  args: { label: 'Add subscription', onPress: () => {} },
});

export const Default = meta.story();

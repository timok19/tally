import preview from '#storybook/preview';

import { IconButton } from './icon-button';

const meta = preview.meta({
  title: 'Base/IconButton',
  component: IconButton,
  args: { icon: 'sort', label: 'Sort and filter', onPress: () => {} },
});

export const Default = meta.story();
export const Muted = meta.story({
  args: { icon: 'close', label: 'Close', themeColor: 'textMuted' },
});
export const Disabled = meta.story({ args: { disabled: true } });

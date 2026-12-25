import preview from '#storybook/preview';

import { Banner } from './banner';

const meta = preview.meta({
  title: 'Navigation and feedback/Banner',
  component: Banner,
  args: {
    text: 'Turn on reminders so you never miss a payment.',
    closeLabel: 'Close',
    onClose: () => {},
  },
});

export const Default = meta.story();
export const LongCzech = meta.story({
  args: {
    text: 'Zapněte si upozornění, ať vám neuteče žádná platba ani konec zkušební doby.',
    closeLabel: 'Zavřít',
  },
});

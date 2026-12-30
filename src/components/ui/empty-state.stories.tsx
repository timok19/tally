import preview from '#storybook/preview';

import { EmptyState } from './empty-state';

const noop = () => {};

const meta = preview.meta({
  title: 'Navigation and feedback/EmptyState',
  component: EmptyState,
  args: {
    icon: 'wallet',
    title: 'Nothing here yet',
    text: 'Add your first subscription to see how much you pay each month.',
    action: { label: 'Add subscription', onPress: noop },
  },
});

export const Empty = meta.story();
export const LoadingFailed = meta.story({
  args: {
    icon: 'alert',
    title: 'Couldn’t load your data',
    text: 'Check your connection and try again.',
    action: { label: 'Try again', onPress: noop, variant: 'secondary' },
  },
});
export const WithoutAction = meta.story({ args: { action: undefined } });
export const LongCzech = meta.story({
  args: {
    icon: 'list',
    title: 'Zatím tu nemáte žádné předplatné',
    text: 'Přidejte první a Tally začne hlídat platby, konce zkušebních dob i to, kolik měsíčně utratíte.',
    action: { label: 'Přidat první předplatné', onPress: noop },
  },
});

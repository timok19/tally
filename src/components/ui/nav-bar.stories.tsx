import preview from '#storybook/preview';

import { IconButton } from './icon-button';
import { LinkButton } from './link-button';
import { NavBar } from './nav-bar';

const noop = () => {};
const back = <IconButton icon="back" label="Back" onPress={noop} />;

const meta = preview.meta({
  title: 'Navigation and feedback/NavBar',
  component: NavBar,
  args: { title: 'Subscriptions' },
});

export const Large = meta.story({
  args: { size: 'large', right: <IconButton icon="sort" label="Sort" onPress={noop} /> },
});
export const LargeWithTwoActions = meta.story({
  args: {
    size: 'large',
    right: (
      <>
        <IconButton icon="sort" label="Sort" onPress={noop} />
        <IconButton icon="plus" label="Add subscription" onPress={noop} />
      </>
    ),
  },
});
export const Compact = meta.story({ args: { title: 'Account', left: back } });
export const CompactWithActions = meta.story({
  args: {
    title: 'New subscription',
    left: <LinkButton label="Cancel" onPress={noop} />,
    right: <LinkButton label="Save" onPress={noop} />,
  },
});
export const WithoutTitle = meta.story({
  args: { title: undefined, left: back, right: <LinkButton label="Skip" onPress={noop} /> },
});
export const LargeLongCzech = meta.story({
  args: {
    title: 'Všechna moje předplatná',
    size: 'large',
    right: (
      <>
        <IconButton icon="sort" label="Řazení" onPress={noop} />
        <IconButton icon="plus" label="Přidat předplatné" onPress={noop} />
      </>
    ),
  },
});
export const CompactLongCzech = meta.story({
  args: {
    title: 'Úprava vlastního předplatného',
    left: <LinkButton label="Zrušit" onPress={noop} />,
    right: <LinkButton label="Uložit" onPress={noop} />,
  },
});

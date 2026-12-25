import preview from '#storybook/preview';

import { List } from './list';
import { subscriptions } from './story-data';
import { SubscriptionRow } from './subscription-row';

const meta = preview.meta({
  title: 'Lists and data/SubscriptionRow',
  component: SubscriptionRow,
  render: (args) => (
    <List>
      <SubscriptionRow {...args} />
    </List>
  ),
  args: {
    name: 'Netflix',
    subtitle: 'Entertainment · Dec 11',
    price: 'CZK 319 / month',
    onPress: () => {},
  },
});

export const AsBilled = meta.story();
export const Monthly = meta.story({
  args: { name: 'Adobe Lightroom', subtitle: 'Software · Mar 14, 2027', price: 'CZK 242 / month' },
});
export const Trial = meta.story({
  args: {
    name: 'Disney+',
    subtitle: 'Entertainment · Dec 12',
    price: 'CZK 249 / month',
    status: { label: 'Trial', tone: 'trial' },
  },
});
export const Paused = meta.story({
  args: {
    name: 'YouTube Premium',
    subtitle: 'Entertainment',
    price: 'CZK 179 / month',
    status: { label: 'Paused', tone: 'neutral' },
  },
});
export const Cancelled = meta.story({
  args: {
    name: 'HBO Max',
    subtitle: 'Entertainment',
    price: 'CZK 199 / month',
    status: { label: 'Cancelled', tone: 'neutral' },
  },
});
export const LongCzech = meta.story({
  args: {
    name: 'Microsoft 365 pro rodiny',
    subtitle: 'Software a kancelář · 14. 3. 2027',
    price: '2 699 Kč / čtvrtletí',
    status: { label: 'Zkušební doba', tone: 'trial' },
  },
});

export const Upcoming = meta.story({
  render: () => (
    <List>
      {subscriptions.map(({ name, when, price }) => (
        <SubscriptionRow key={name} name={name} subtitle={when} price={price} onPress={() => {}} />
      ))}
    </List>
  ),
});

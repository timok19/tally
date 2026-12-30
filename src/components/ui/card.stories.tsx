import preview from '#storybook/preview';
import { ThemedText } from '@/components/themed-text';

import { Card, ErrorCard, WarningCard } from './card';
import { StackedBar } from './category-charts';
import { KeyValueList } from './key-value-list';
import { categoryAmounts } from './story-data';

const meta = preview.meta({ title: 'Lists and data/Card', component: Card });

export const Default = meta.story({
  render: () => (
    <Card title="Payment">
      <ThemedText variant="title1">CZK 319 / month</ThemedText>
      <KeyValueList
        items={[
          { label: 'Monthly', value: 'CZK 319' },
          { label: 'Yearly', value: 'CZK 3,828' },
        ]}
      />
    </Card>
  ),
});

export const Hero = meta.story({
  render: () => (
    <Card variant="hero" title="Monthly on subscriptions">
      <ThemedText variant="hero">CZK 3,047</ThemedText>
      <ThemedText variant="callout" themeColor="textMuted">
        CZK 36,564 per year · 8 active
      </ThemedText>
      <StackedBar segments={categoryAmounts} />
    </Card>
  ),
});

export const Warning = meta.story({
  render: () => (
    <WarningCard
      title="Disney+ trial ends in 2 days"
      text="Then CZK 249 a month"
      onPress={() => {}}
    />
  ),
});

export const LoadingFailed = meta.story({
  render: () => (
    <ErrorCard title="Couldn’t load the list" actionLabel="Try again" onAction={() => {}} />
  ),
});

export const LongCzech = meta.story({
  render: () => (
    <>
      <WarningCard
        title="Zkušební doba služby Microsoft 365 pro rodiny končí už za 2 dny"
        text="Potom budete platit 2 699 Kč ročně, dokud předplatné nezrušíte"
        onPress={() => {}}
      />
      <ErrorCard
        title="Seznam předplatných se nepodařilo načíst"
        actionLabel="Zkusit znovu"
        onAction={() => {}}
      />
    </>
  ),
});

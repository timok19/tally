import { useState } from 'react';
import { View } from 'react-native';

import preview from '#storybook/preview';
import { CategoryColors } from '@/constants/theme';

import { CategoryDot, List, ListRow, ListRowSkeleton } from './list';
import { Logo } from './logo';
import { Switch } from './switch';

const noop = () => {};
const meta = preview.meta({ title: 'Lists and data/List', component: List });

function SwitchRow() {
  const [value, setValue] = useState(true);

  return (
    <ListRow
      title="Trial ending"
      subtitle="3 days and 1 day before"
      trailing={<Switch label="Trial ending" value={value} onChange={setValue} />}
    />
  );
}

export const Settings = meta.story({
  render: () => (
    <List>
      <ListRow title="Main currency" value="CZK" accessory="chevron" onPress={noop} />
      <ListRow title="Categories" accessory="chevron" onPress={noop} />
      <SwitchRow />
      <ListRow title="Version" value="1.0.0 (1)" />
    </List>
  ),
});

export const WithLogos = meta.story({
  render: () => (
    <List>
      {['Netflix', 'Spotify', 'iCloud+'].map((name) => (
        <ListRow
          key={name}
          leading={<Logo name={name} />}
          title={name}
          subtitle="from CZK 79"
          accessory="chevron"
          onPress={noop}
        />
      ))}
    </List>
  ),
});

export const WithDots = meta.story({
  render: () => (
    <List>
      <ListRow
        leading={<CategoryDot color={CategoryColors.fun} />}
        title="Entertainment"
        value="4"
        onPress={noop}
      />
      <ListRow
        leading={<CategoryDot color={CategoryColors.music} />}
        title="Music"
        value="1"
        onPress={noop}
      />
    </List>
  ),
});

export const Choice = meta.story({
  render: () => (
    <View role="radiogroup" aria-label="Main currency">
      <List>
        <ListRow title="CZK – Czech koruna" accessory="check" selected onPress={noop} />
        <ListRow title="EUR – Euro" selected={false} onPress={noop} />
      </List>
    </View>
  ),
});

export const Account = meta.story({
  render: () => (
    <List>
      <ListRow overline="Email" title="tereza@example.com" />
      <ListRow overline="Sign-in" title="Email and password" />
    </List>
  ),
});

export const Danger = meta.story({
  render: () => (
    <List>
      <ListRow title="Pause" subtitle="Won’t be counted or reminded" onPress={noop} />
      <ListRow title="Delete" tone="danger" onPress={noop} />
    </List>
  ),
});

export const Loading = meta.story({
  render: () => (
    <List>
      <ListRowSkeleton titleWidth="60%" subtitleWidth="40%" />
      <ListRowSkeleton titleWidth="50%" subtitleWidth="30%" />
      <ListRowSkeleton titleWidth="70%" subtitleWidth="35%" />
    </List>
  ),
});

export const LongCzech = meta.story({
  render: () => (
    <List>
      <ListRow
        title="Požádat o export všech mých dat"
        subtitle="Data vám pošleme na e-mail, který máte u účtu (GDPR)"
        accessory="chevron"
        onPress={noop}
      />
      <ListRow
        title="Upozornit na konec zkušební doby"
        value="3 dny a 1 den předem"
        accessory="chevron"
        onPress={noop}
      />
    </List>
  ),
});

import { StyleSheet, View } from 'react-native';

import preview from '#storybook/preview';
import { Space, SubscriptionSwatches } from '@/constants/theme';

import { Logo } from './logo';

const meta = preview.meta({ title: 'Base/Logo', component: Logo, args: { name: 'Netflix' } });

export const Regular = meta.story();
export const Shortcut = meta.story({ args: { size: 'shortcut' } });
export const Large = meta.story({ args: { size: 'large' } });
export const Avatar = meta.story({ args: { name: 'Tereza', shape: 'circle' } });
export const NoName = meta.story({ args: { name: '', size: 'large' } });
export const FromCatalog = meta.story({
  args: { size: 'large', source: require('@/assets/images/icon.png') },
});

export const LetterTints = meta.story({
  render: () => (
    <View style={styles.row}>
      {[...'ABCDEFGHI'].map((letter) => (
        <Logo key={letter} name={letter} />
      ))}
    </View>
  ),
});

export const CustomColors = meta.story({
  render: () => (
    <View style={styles.row}>
      {Object.values(SubscriptionSwatches).map((color) => (
        <Logo key={color} name="Čtečka" color={color} />
      ))}
    </View>
  ),
});

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[3] },
});

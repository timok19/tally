import { StyleSheet, View } from 'react-native';

import preview from '#storybook/preview';
import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';

import { Icon, iconNames } from './icon';

const meta = preview.meta({ title: 'Base/Icon', component: Icon, args: { name: 'home' } });

export const Playground = meta.story();

export const All = meta.story({
  render: () => (
    <View style={styles.grid}>
      {iconNames.map((name) => (
        <View key={name} style={styles.cell}>
          <Icon name={name} />
          <ThemedText variant="caption" themeColor="textMuted">
            {name}
          </ThemedText>
        </View>
      ))}
    </View>
  ),
});

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Space[4] },
  cell: { width: 64, alignItems: 'center', gap: Space[1] },
});

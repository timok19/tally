import { StyleSheet, View } from 'react-native';

import preview from '#storybook/preview';

import { BottomPanel } from './bottom-panel';
import { Button } from './button';
import { CategoryBars } from './category-charts';
import { categoryAmounts } from './story-data';

const noop = () => {};
const meta = preview.meta({ title: 'Navigation and feedback/BottomPanel', component: BottomPanel });

export const OneButton = meta.story({
  render: () => (
    <BottomPanel>
      <Button label="Continue (3)" onPress={noop} />
    </BottomPanel>
  ),
});
export const TwoButtons = meta.story({
  render: () => (
    <BottomPanel>
      <Button label="Allow notifications" onPress={noop} />
      <Button variant="ghost" label="Not now" onPress={noop} />
    </BottomPanel>
  ),
});
export const Blurred = meta.story({
  render: () => (
    <View>
      <CategoryBars items={categoryAmounts} />
      <View style={styles.bottom}>
        <BottomPanel background="blurred">
          <Button label="Pick services" onPress={noop} disabled />
        </BottomPanel>
      </View>
    </View>
  ),
});
export const LongCzech = meta.story({
  render: () => (
    <BottomPanel>
      <Button label="Pokračovat s vybranými předplatnými (12)" onPress={noop} />
      <Button variant="ghost" label="Teď ne, nastavím to později" onPress={noop} />
    </BottomPanel>
  ),
});

const styles = StyleSheet.create({
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0 },
});

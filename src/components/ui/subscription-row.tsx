import type { ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

import { ListRow } from './list';
import { Logo } from './logo';
import { Tag } from './tag';

export type SubscriptionRowProps = {
  name: string;
  logo?: ImageSource;
  /** Category and date, or just the date. */
  subtitle?: string;
  /** Formatted price, as billed or converted to a month. */
  price: string;
  status?: { label: string; tone: 'trial' | 'neutral' };
  onPress: () => void;
};

export function SubscriptionRow({
  name,
  logo,
  subtitle,
  price,
  status,
  onPress,
}: SubscriptionRowProps) {
  return (
    <ListRow
      title={name}
      subtitle={subtitle}
      leading={<Logo name={name} source={logo} />}
      onPress={onPress}
      trailing={
        <View style={styles.end}>
          <ThemedText variant="callout" style={styles.price}>
            {price}
          </ThemedText>
          {status && (
            <View>
              <Tag label={status.label} tone={status.tone} />
            </View>
          )}
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  end: { maxWidth: '55%', alignItems: 'flex-end', gap: 3 },
  price: { fontWeight: 600, textAlign: 'right', fontVariant: ['tabular-nums'] },
});

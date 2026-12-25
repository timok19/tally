import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Space } from '@/constants/theme';

import { LinkButton } from './link-button';

export type SectionHeaderProps = {
  title: string;
  size?: 'regular' | 'small';
  action?: { label: string; onPress: () => void };
};

export function SectionHeader({ title, size = 'regular', action }: SectionHeaderProps) {
  if (size === 'small') {
    return (
      <ThemedText role="heading" variant="caption" themeColor="textMuted" style={styles.small}>
        {title}
      </ThemedText>
    );
  }

  return (
    <View style={styles.header}>
      <ThemedText role="heading" variant="title3" style={styles.title}>
        {title}
      </ThemedText>
      {action && <LinkButton variant="callout" {...action} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[3],
    minHeight: 44,
    paddingHorizontal: Space[1],
  },
  title: { flex: 1 },
  small: { textTransform: 'uppercase', letterSpacing: 0.72 },
});

import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Icon, type IconName } from './icon';
import { IconButton } from './icon-button';

export type BannerProps = {
  icon?: IconName;
  text: string;
  closeLabel: string;
  onClose: () => void;
};

export function Banner({ icon = 'bell', text, closeLabel, onClose }: BannerProps) {
  const theme = useTheme();

  return (
    <View style={[styles.banner, { backgroundColor: theme.accentSoft }]}>
      <Icon name={icon} themeColor="accent" />
      <ThemedText variant="callout" style={styles.text}>
        {text}
      </ThemedText>
      <IconButton icon="close" label={closeLabel} themeColor="textMuted" onPress={onClose} />
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space[3],
    borderRadius: Radius.md,
    paddingVertical: Space[2],
    paddingLeft: Space[4],
    paddingRight: Space[1],
  },
  text: { flex: 1 },
});

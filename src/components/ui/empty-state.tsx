import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { Button, type ButtonVariant } from './button';
import { Icon, type IconName } from './icon';

export type EmptyStateProps = {
  icon: IconName;
  title: string;
  text: string;
  action?: { label: string; onPress: () => void; variant?: ButtonVariant };
};

/** Fills a screen that has nothing to show or that failed to load. */
export function EmptyState({ icon, title, text, action }: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.art, { backgroundColor: theme.accentSoft }]}>
        <Icon name={icon} size={42} strokeWidth={1.8} themeColor="accent" />
      </View>
      <ThemedText role="heading" variant="title3" style={styles.centered}>
        {title}
      </ThemedText>
      <ThemedText variant="callout" themeColor="textMuted" style={[styles.centered, styles.text]}>
        {text}
      </ThemedText>
      {action && (
        <View style={styles.action}>
          <Button {...action} />
        </View>
      )}
    </View>
  );
}

const MAX_TEXT_WIDTH = 280;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Space[3],
    paddingVertical: Space[6],
    paddingHorizontal: Space[5],
  },
  art: {
    width: 96,
    height: 96,
    borderRadius: Radius.emptyArt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Space[2],
  },
  centered: { textAlign: 'center' },
  text: { maxWidth: MAX_TEXT_WIDTH },
  action: { width: '100%', maxWidth: MAX_TEXT_WIDTH, marginTop: Space[2] },
});

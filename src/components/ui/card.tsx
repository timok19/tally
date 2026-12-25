import type { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Button } from './button';
import { Icon } from './icon';

export type CardProps = PropsWithChildren<{ title?: string; variant?: 'default' | 'hero' }>;

export function Card({ title, variant = 'default', children }: CardProps) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <View
      style={[
        styles.card,
        variant === 'hero' && styles.hero,
        { backgroundColor: theme.surface, boxShadow: shadows.card },
      ]}>
      {title && (
        <ThemedText variant="label" themeColor="textMuted">
          {title}
        </ThemedText>
      )}
      {children}
    </View>
  );
}

export type WarningCardProps = { title: string; text?: string; onPress: () => void };

export function WarningCard({ title, text, onPress }: WarningCardProps) {
  const theme = useTheme();

  return (
    <Pressable
      role="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        styles.warning,
        { backgroundColor: theme.warningSoft },
        pressed && styles.pressed,
      ]}>
      <Icon name="alert" themeColor="warning" />
      <View style={styles.fill}>
        <ThemedText variant="callout" style={styles.strong}>
          {title}
        </ThemedText>
        {text && (
          <ThemedText variant="caption" themeColor="textMuted">
            {text}
          </ThemedText>
        )}
      </View>
      <Icon name="chevron" themeColor="textMuted" />
    </Pressable>
  );
}

export type ErrorCardProps = { title: string; actionLabel: string; onAction: () => void };

/** Replaces a part of the screen that failed to load. For a whole screen use `EmptyState`. */
export function ErrorCard({ title, actionLabel, onAction }: ErrorCardProps) {
  return (
    <Card>
      <View style={styles.error}>
        <Icon name="alert" size={32} themeColor="danger" />
        <ThemedText variant="bodyStrong" style={styles.centered}>
          {title}
        </ThemedText>
        <View>
          <Button variant="secondary" size="small" label={actionLabel} onPress={onAction} />
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: Radius.md, padding: Space[4], gap: Space[3] },
  hero: { borderRadius: Radius.cardHero, padding: 20, gap: 6 },
  warning: { flexDirection: 'row', alignItems: 'center' },
  pressed: { opacity: 0.7 },
  fill: { flex: 1, gap: 2 },
  strong: { fontWeight: 600 },
  error: { alignItems: 'center', gap: Space[3] },
  centered: { textAlign: 'center' },
});

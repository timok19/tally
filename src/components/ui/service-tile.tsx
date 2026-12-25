import type { ImageSource } from 'expo-image';
import type { PropsWithChildren } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space } from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

import { Icon } from './icon';
import { Logo } from './logo';

export type ServiceTileProps = {
  name: string;
  logo?: ImageSource;
  selected: boolean;
  onPress: () => void;
};

export function ServiceTile({ name, logo, selected, onPress }: ServiceTileProps) {
  const theme = useTheme();
  const shadows = useShadows();

  return (
    <Pressable
      role="checkbox"
      aria-label={name}
      aria-checked={selected}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        {
          backgroundColor: theme.surface,
          boxShadow: selected ? `inset 0 0 0 2px ${theme.accent}` : shadows.card,
        },
        pressed && styles.pressed,
      ]}>
      <Logo name={name} source={logo} />
      <ThemedText variant="caption" style={styles.name}>
        {name}
      </ThemedText>
      {selected && (
        <View style={[styles.check, { backgroundColor: theme.accent }]}>
          <Icon name="check" size={12} strokeWidth={3.5} themeColor="onAccent" />
        </View>
      )}
    </Pressable>
  );
}

/** Lays `ServiceTile`s out in three columns. */
export function ServiceGrid({ children }: PropsWithChildren) {
  return <View style={styles.grid}>{children}</View>;
}

export type ServiceShortcutProps = Omit<ServiceTileProps, 'selected'>;

export function ServiceShortcut({ name, logo, onPress }: ServiceShortcutProps) {
  return (
    <Pressable
      role="button"
      aria-label={name}
      onPress={onPress}
      style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}>
      <Logo name={name} source={logo} size="shortcut" />
      <ThemedText variant="caption" style={styles.shortcutName}>
        {name}
      </ThemedText>
    </Pressable>
  );
}

/** Lays `ServiceShortcut`s out in one scrolling row. */
export function ServiceShortcuts({ children }: PropsWithChildren) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.scroll}
      contentContainerStyle={styles.shortcuts}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    flexBasis: '30%',
    flexGrow: 1,
    maxWidth: '32%',
    minHeight: 100,
    alignItems: 'center',
    gap: Space[2],
    paddingTop: 14,
    paddingBottom: Space[3],
    paddingHorizontal: Space[2],
    borderRadius: Radius.md,
  },
  name: { fontWeight: 500, textAlign: 'center' },
  check: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flexGrow: 0 },
  shortcuts: { gap: Space[2] },
  shortcut: { width: 72, alignItems: 'center', gap: 6, padding: Space[1] },
  shortcutName: { textAlign: 'center' },
  pressed: { opacity: 0.7 },
});

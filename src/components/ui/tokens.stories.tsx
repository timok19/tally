import { StyleSheet, View } from 'react-native';

import preview from '#storybook/preview';
import { ThemedText } from '@/components/themed-text';
import {
  CategoryColors,
  Colors as ThemeColors,
  LogoTints,
  Radius,
  Space,
  SubscriptionSwatches,
  Typography,
  type ThemeColor,
  type TypographyStyle,
} from '@/constants/theme';
import { useShadows, useTheme } from '@/hooks/use-theme';

const meta = preview.meta({ title: 'Foundations/Tokens' });

const templateColors = ['background', 'backgroundElement', 'backgroundSelected', 'textSecondary'];
const designColors = Object.keys(ThemeColors.light).filter(
  (name) => !templateColors.includes(name),
) as ThemeColor[];

function Swatch({ name, color }: { name: string; color: string }) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <View style={[styles.swatch, { backgroundColor: color, borderColor: theme.border }]} />
      <View style={styles.fill}>
        <ThemedText variant="callout">{name}</ThemedText>
        <ThemedText variant="caption" themeColor="textMuted">
          {color}
        </ThemedText>
      </View>
    </View>
  );
}

function ColorList() {
  const theme = useTheme();

  return designColors.map((name) => <Swatch key={name} name={name} color={theme[name]} />);
}

function ShadowList() {
  const theme = useTheme();

  return Object.entries(useShadows()).map(([name, boxShadow]) => (
    <View key={name} style={[styles.shadow, { backgroundColor: theme.surface, boxShadow }]}>
      <ThemedText variant="callout">{name}</ThemedText>
    </View>
  ));
}

function Bars({ kind }: { kind: 'space' | 'radius' }) {
  const theme = useTheme();

  return Object.entries(kind === 'space' ? Space : Radius).map(([name, value]) => (
    <View key={name} style={styles.row}>
      <View
        style={
          kind === 'space'
            ? { width: value, height: 20, backgroundColor: theme.accent }
            : { width: 72, height: 72, borderRadius: value, backgroundColor: theme.accentSoft }
        }
      />
      <ThemedText variant="callout">{`${name} · ${value}`}</ThemedText>
    </View>
  ));
}

export const Colors = meta.story({ render: () => <ColorList /> });

export const DataColors = meta.story({
  render: () => (
    <>
      {Object.entries({ ...CategoryColors, ...SubscriptionSwatches }).map(([name, color]) => (
        <Swatch key={name} name={name} color={color} />
      ))}
      {LogoTints.map((color, index) => (
        <Swatch key={color} name={`logoTint ${index}`} color={color} />
      ))}
    </>
  ),
});

export const TypeScale = meta.story({
  render: () => (
    <>
      {(Object.keys(Typography) as TypographyStyle[]).map((variant) => (
        <View key={variant}>
          <ThemedText variant={variant}>Předplatné 1 234 Kč</ThemedText>
          <ThemedText variant="caption" themeColor="textMuted">
            {`${variant} · ${Typography[variant].fontSize} / ${Typography[variant].fontWeight}`}
          </ThemedText>
        </View>
      ))}
    </>
  ),
});

export const Spacing = meta.story({ render: () => <Bars kind="space" /> });
export const Radii = meta.story({ render: () => <Bars kind="radius" /> });
export const Shadows = meta.story({ render: () => <ShadowList /> });

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Space[3] },
  fill: { flex: 1 },
  swatch: { width: 44, height: 44, borderRadius: Radius.sm, borderWidth: 1 },
  shadow: { padding: Space[5], borderRadius: Radius.md },
});

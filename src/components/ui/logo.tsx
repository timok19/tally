import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { LogoLetterColors, LogoTints, Radius, Size } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const sizes = {
  regular: { box: Size.logo, radius: Radius.logo, font: 17 },
  shortcut: { box: 54, radius: 15, font: 22 },
  large: { box: Size.logoLarge, radius: Radius.logoLarge, font: 32 },
} as const;

export type LogoProps = {
  /** Service or user name. Its first letter shows when there is no `source`. */
  name: string;
  source?: ImageSource | number;
  size?: keyof typeof sizes;
  shape?: 'tile' | 'circle';
  /** Overrides the background derived from the name; for the pastel subscription swatches. */
  color?: string;
};

/** Decorative: the name is always written next to it. */
export function Logo({ name, source, size = 'regular', shape = 'tile', color }: LogoProps) {
  const theme = useTheme();
  const { box, radius, font } = sizes[size];
  const letter = Array.from(name.trim())[0];
  const tint = letter && LogoTints[letter.toUpperCase().charCodeAt(0) % LogoTints.length];
  const frame = {
    width: box,
    height: box,
    borderRadius: shape === 'circle' ? Radius.full : radius,
  };

  if (source) {
    return <Image source={source} style={frame} contentFit="cover" aria-hidden />;
  }

  return (
    <View
      aria-hidden
      style={[styles.letterBox, frame, { backgroundColor: color ?? tint ?? theme.surface2 }]}>
      <ThemedText
        variant="bodyStrong"
        allowFontScaling={false}
        style={[
          styles.letter,
          { fontSize: font, lineHeight: Math.round(font * 1.35) },
          (color || tint) && { color: color ? LogoLetterColors.onSwatch : LogoLetterColors.onTint },
        ]}>
        {letter ?? '?'}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  letterBox: { alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  letter: { fontWeight: 700 },
});

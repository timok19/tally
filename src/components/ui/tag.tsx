import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Space, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type TagTone = 'neutral' | 'trial' | 'accent';

const tones: Record<TagTone, { background: ThemeColor; text: ThemeColor }> = {
  neutral: { background: 'surface2', text: 'textMutedOnFill' },
  trial: { background: 'warningSoft', text: 'warning' },
  accent: { background: 'accentSoft', text: 'accent' },
};

export type TagProps = { label: string; tone?: TagTone };

export function Tag({ label, tone = 'neutral' }: TagProps) {
  const theme = useTheme();
  const { background, text } = tones[tone];

  return (
    <View style={[styles.tag, { backgroundColor: theme[background] }]}>
      <ThemedText variant="tag" themeColor={text}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    alignSelf: 'flex-start',
    paddingVertical: 3,
    paddingHorizontal: Space[2],
    borderRadius: Radius.full,
  },
});

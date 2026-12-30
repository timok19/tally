import preview from '#storybook/preview';
import { Typography, type TypographyStyle } from '@/constants/theme';

import { ThemedText } from './themed-text';

const meta = preview.meta({
  title: 'Base/Text',
  component: ThemedText,
  args: { children: 'All your subscriptions in one place', variant: 'body' },
});

export const Playground = meta.story();

export const Variants = meta.story({
  render: () => (
    <>
      {(Object.keys(Typography) as TypographyStyle[]).map((variant) => (
        <ThemedText key={variant} variant={variant}>
          {variant}
        </ThemedText>
      ))}
    </>
  ),
});

export const Colors = meta.story({
  render: () => (
    <>
      {(['text', 'textMuted', 'accent', 'danger'] as const).map((color) => (
        <ThemedText key={color} variant="body" themeColor={color}>
          {color}
        </ThemedText>
      ))}
    </>
  ),
});

export const Amount = meta.story({ args: { variant: 'hero', children: 'CZK 3,047' } });

export const LongCzech = meta.story({
  args: {
    variant: 'largeTitle',
    children: 'Měsíční a roční součet ve vaší měně, i když platíte v eurech nebo dolarech',
  },
});

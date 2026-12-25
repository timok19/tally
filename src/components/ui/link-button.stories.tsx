import preview from '#storybook/preview';
import { ThemedText } from '@/components/themed-text';

import { InlineLink, LinkButton } from './link-button';

const meta = preview.meta({
  title: 'Base/LinkButton',
  component: LinkButton,
  args: { label: 'See all', onPress: () => {} },
});

export const Standalone = meta.story();
export const Callout = meta.story({ args: { variant: 'callout' } });
export const Disabled = meta.story({ args: { label: 'Resend link', disabled: true } });

export const InText = meta.story({
  render: () => (
    <ThemedText variant="callout" themeColor="textMuted">
      Souhlasím s <InlineLink label="podmínkami použití" onPress={() => {}} /> a{' '}
      <InlineLink label="zásadami ochrany soukromí" onPress={() => {}} />.
    </ThemedText>
  ),
});

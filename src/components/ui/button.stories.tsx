import preview from '#storybook/preview';

import { Button, type ButtonVariant } from './button';

const meta = preview.meta({
  title: 'Base/Button',
  component: Button,
  args: { label: 'Continue', onPress: () => {} },
});

const labels: Record<ButtonVariant, string> = {
  primary: 'Get started',
  secondary: 'Pause',
  ghost: 'Not now',
  danger: 'Delete account',
  destructive: 'Delete',
  apple: 'Continue with Apple',
  google: 'Continue with Google',
};
const variants = Object.keys(labels) as ButtonVariant[];

export const Playground = meta.story();

export const Variants = meta.story({
  render: (args) => (
    <>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} label={labels[variant]} />
      ))}
    </>
  ),
});

export const Disabled = meta.story({
  render: (args) => (
    <>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} label={labels[variant]} disabled />
      ))}
    </>
  ),
});

export const Loading = meta.story({
  render: (args) => (
    <>
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} label={labels[variant]} loading />
      ))}
    </>
  ),
});

export const Small = meta.story({ args: { size: 'small', label: 'Try again' } });

export const WithIcon = meta.story({
  args: { variant: 'secondary', icon: 'link', label: 'How to cancel' },
});

export const LongCzech = meta.story({
  args: { icon: 'plus', label: 'Přidat vlastní předplatné, které v katalogu služeb není' },
});

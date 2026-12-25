import preview from '#storybook/preview';

import { PageDots, ProgressSteps } from './steps';

const meta = preview.meta({
  title: 'Navigation and feedback/Steps',
  component: ProgressSteps,
  args: { label: 'Step 1 of 2', current: 1, total: 2 },
});

export const FirstStep = meta.story();
export const LastStep = meta.story({ args: { label: 'Step 2 of 2', current: 2 } });
export const DotsFirst = meta.story({
  render: () => <PageDots label="Page 1 of 3" current={1} total={3} />,
});
export const DotsLast = meta.story({
  render: () => <PageDots label="Page 3 of 3" current={3} total={3} />,
});

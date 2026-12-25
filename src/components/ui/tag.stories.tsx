import preview from '#storybook/preview';

import { Tag } from './tag';

const meta = preview.meta({ title: 'Base/Tag', component: Tag, args: { label: 'Paused' } });

export const Neutral = meta.story();
export const Trial = meta.story({ args: { label: 'Trial', tone: 'trial' } });
export const Accent = meta.story({ args: { label: 'Active', tone: 'accent' } });
export const LongCzech = meta.story({ args: { label: 'Zkušební doba končí zítra', tone: 'trial' } });

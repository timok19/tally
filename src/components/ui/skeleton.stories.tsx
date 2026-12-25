import preview from '#storybook/preview';
import { Radius, Size } from '@/constants/theme';

import { Skeleton } from './skeleton';

const meta = preview.meta({ title: 'Base/Skeleton', component: Skeleton, args: { height: 20 } });

export const Line = meta.story({ args: { width: '60%' } });
export const Card = meta.story({ args: { height: 164, radius: Radius.cardHero } });
export const LogoTile = meta.story({
  args: { width: Size.logo, height: Size.logo, radius: Radius.logo },
});

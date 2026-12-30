import preview from '#storybook/preview';
import { CategoryColors } from '@/constants/theme';

import { CategoryBars, StackedBar } from './category-charts';
import { categoryAmounts } from './story-data';

const meta = preview.meta({ title: 'Lists and data/Category charts', component: CategoryBars });

const eightCategories = Object.entries(CategoryColors).map(([id, color], index) => ({
  id,
  color,
  amount: 100 + index * 60,
}));

export const Bars = meta.story({ args: { items: categoryAmounts } });
export const BarsLongCzech = meta.story({
  args: {
    items: [
      { ...categoryAmounts[0], name: 'Zdraví, sport a volnočasové aktivity', detail: '12 990 Kč · 82 %' },
      { ...categoryAmounts[5], name: 'Cloud', detail: '79 Kč · 1 %' },
    ],
  },
});
export const Stacked = meta.story({ render: () => <StackedBar segments={categoryAmounts} /> });
export const StackedOne = meta.story({
  render: () => <StackedBar segments={categoryAmounts.slice(0, 1)} />,
});
export const StackedEight = meta.story({ render: () => <StackedBar segments={eightCategories} /> });

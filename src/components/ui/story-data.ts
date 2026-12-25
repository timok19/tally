import { CategoryColors } from '@/constants/theme';

/** Sample data for stories, taken from SUBS and CATEGORIES in docs/design/hifi.html. */
export const subscriptions = [
  { name: 'Netflix', category: 'Entertainment', date: 'Dec 11', when: 'tomorrow', price: 'CZK 319' },
  { name: 'Disney+', category: 'Entertainment', date: 'Dec 12', when: 'in 2 days', price: 'CZK 249' },
  { name: 'Spotify Duo', category: 'Music', date: 'Dec 13', when: 'in 3 days', price: 'CZK 249' },
  { name: 'iCloud+ 200 GB', category: 'Cloud', date: 'Dec 15', when: 'in 5 days', price: 'CZK 79' },
  { name: 'ChatGPT Plus', category: 'Software', date: 'Dec 18', when: 'Dec 18', price: '$20' },
];

export const categoryAmounts = [
  { id: 'sport', name: 'Health and fitness', amount: 990, detail: 'CZK 990 · 32 %' },
  { id: 'software', name: 'Software', amount: 712, detail: 'CZK 712 · 23 %' },
  { id: 'fun', name: 'Entertainment', amount: 568, detail: 'CZK 568 · 19 %' },
  { id: 'phone', name: 'Phone and internet', amount: 449, detail: 'CZK 449 · 15 %' },
  { id: 'music', name: 'Music', amount: 249, detail: 'CZK 249 · 8 %' },
  { id: 'cloud', name: 'Cloud', amount: 79, detail: 'CZK 79 · 3 %' },
].map((item) => ({ ...item, color: CategoryColors[item.id as keyof typeof CategoryColors] }));

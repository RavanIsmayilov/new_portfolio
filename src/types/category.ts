export const categories = [
  'web',
  'backend',
  'mobile',
  'desktop',
  'systems',
  'data',
] as const;

export type Category = (typeof categories)[number];

export type CategoryFilter = Category | 'all';

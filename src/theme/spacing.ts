export const spacing = {
  none: 0,
  xxxs: 2,
  xxs: 4,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 56,
  massive: 72,
};

export const radius = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  xxl: 24,
  pill: 999,
};

export const elevation = {
  none: 0,
  low: 2,
  mid: 4,
  high: 8,
  top: 12,
};

export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;

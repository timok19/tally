/**
 * Design tokens. The values come from docs/design/tokens.json, which mirrors docs/design/hifi.html.
 * Entries marked "starter template" serve the example screens only and go away with them.
 */

import '@/global.css';

import { Platform, type TextStyle } from 'react-native';

export const Colors = {
  light: {
    bg: '#f2f2f7',
    surface: '#ffffff',
    surface2: '#e9e9ee',
    elevated: '#ffffff',
    text: '#0b0b0f',
    textMuted: '#6b6b73',
    /** Muted text on `surface2`, where `textMuted` misses the 4.5:1 contrast of WCAG AA. */
    textMutedOnFill: '#65656d',
    border: '#d8d8de',
    accent: '#4f46e5',
    accentSoft: '#ecebfd',
    onAccent: '#ffffff',
    warning: '#a65300',
    warningSoft: '#fff1df',
    danger: '#d1001f',
    dangerSoft: '#ffe9eb',
    success: '#1f8a4c',
    skeleton: '#e4e4ea',
    overlay: 'rgba(10, 10, 15, 0.38)',
    inkFill: '#0b0b0f',
    onInk: '#ffffff',
    tabBarBackground: 'rgba(249, 249, 251, 0.82)',
    segmentedActive: '#ffffff',
    switchThumb: '#ffffff',
    splashBackground: '#4f46e5',
    // Starter template
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    bg: '#000000',
    surface: '#1c1c1e',
    surface2: '#2c2c2e',
    elevated: '#1c1c1e',
    text: '#f5f5f7',
    textMuted: '#9a9aa1',
    textMutedOnFill: '#9a9aa1',
    border: '#38383a',
    accent: '#8f8aff',
    accentSoft: '#24224a',
    onAccent: '#0b0b1f',
    warning: '#ffb74d',
    warningSoft: '#3a2a12',
    danger: '#ff6b6b',
    dangerSoft: '#3b1517',
    success: '#4cd47f',
    skeleton: '#2c2c2e',
    overlay: 'rgba(0, 0, 0, 0.6)',
    inkFill: '#f5f5f7',
    onInk: '#0b0b0f',
    tabBarBackground: 'rgba(22, 22, 24, 0.82)',
    segmentedActive: '#636366',
    switchThumb: '#ffffff',
    splashBackground: '#1a1840',
    // Starter template
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

/** Starter template spacing. New code uses `Space`. */
export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

export type ColorScheme = keyof typeof Colors;

export const CategoryColors = {
  fun: '#6366f1',
  music: '#f97316',
  software: '#14b8a6',
  cloud: '#0ea5e9',
  sport: '#eab308',
  news: '#94a3b8',
  phone: '#ec4899',
  other: '#a8a29e',
} as const;

/** Backgrounds of the letter shown when a service has no logo. All carry white text. */
export const LogoTints = [
  '#4f46e5',
  '#0f766e',
  '#c2410c',
  '#7c3aed',
  '#be123c',
  '#0369a1',
  '#4d7c0f',
  '#a16207',
  '#334155',
] as const;

/** Letter on `LogoTints` and on the pastel `SubscriptionSwatches`; the same in both schemes. */
export const LogoLetterColors = { onTint: '#ffffff', onSwatch: '#0b0b0f' } as const;

export const SubscriptionSwatches = {
  blue: '#c9d6f5',
  orange: '#f5dcc9',
  green: '#d2ecd0',
  purple: '#e6d6f2',
} as const;

export const Space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 24, 6: 32 } as const;

export const Radius = {
  sm: 10,
  md: 14,
  lg: 22,
  full: 999,
  logo: 11,
  logoLarge: 20,
  cardHero: 20,
  emptyArt: 28,
} as const;

export const Size = {
  touchMin: 44,
  button: 52,
  buttonSmall: 36,
  input: 50,
  search: 40,
  row: 52,
  chip: 34,
  segment: 34,
  logo: 40,
  logoLarge: 76,
  switchWidth: 51,
  switchHeight: 31,
  icon: 22,
  tabIcon: 25,
} as const;

export const Shadows = {
  light: {
    card: '0 1px 2px rgba(0, 0, 0, 0.06), 0 1px 1px rgba(0, 0, 0, 0.04)',
    floating: '0 8px 24px rgba(20, 20, 40, 0.14)',
    segment: '0 2px 6px rgba(0, 0, 0, 0.1), 0 0 0 0.5px rgba(0, 0, 0, 0.04)',
    swatch: 'inset 0 0 0 1px rgba(0, 0, 0, 0.06)',
  },
  dark: {
    card: 'none',
    floating: '0 8px 24px rgba(0, 0, 0, 0.5)',
    segment: '0 2px 6px rgba(0, 0, 0, 0.1), 0 0 0 0.5px rgba(0, 0, 0, 0.04)',
    swatch: 'inset 0 0 0 1px rgba(0, 0, 0, 0.06)',
  },
} as const;

/** iOS uses the system font. Android embeds Inter through the expo-font plugin in app.json. */
export const FontFamily = Platform.select({
  android: 'Inter',
  web: '-apple-system, BlinkMacSystemFont, "SF Pro Text", Inter, system-ui, sans-serif',
});

type TypeStyle = {
  size: number;
  weight: TextStyle['fontWeight'];
  lineHeight?: number;
  /** In em, as in the design. */
  tracking?: number;
  tabular?: boolean;
};

function typeStyle({ size, weight, lineHeight = 1.35, tracking = 0, tabular }: TypeStyle): TextStyle {
  return {
    fontFamily: FontFamily,
    fontSize: size,
    fontWeight: weight,
    lineHeight: Math.round(size * lineHeight),
    letterSpacing: size * tracking,
    ...(tabular && { fontVariant: ['tabular-nums'] }),
  };
}

export const Typography = {
  hero: typeStyle({ size: 46, weight: 700, tracking: -0.03, lineHeight: 1.05, tabular: true }),
  largeTitle: typeStyle({ size: 34, weight: 700, tracking: -0.022 }),
  title1: typeStyle({ size: 28, weight: 700 }),
  title3: typeStyle({ size: 20, weight: 700, tracking: -0.01 }),
  body: typeStyle({ size: 17, weight: 400 }),
  bodyStrong: typeStyle({ size: 17, weight: 600 }),
  rowTitle: typeStyle({ size: 17, weight: 500 }),
  callout: typeStyle({ size: 15, weight: 400, lineHeight: 1.45 }),
  footnote: typeStyle({ size: 13, weight: 400 }),
  label: typeStyle({ size: 13, weight: 600 }),
  caption: typeStyle({ size: 12, weight: 400 }),
  tag: typeStyle({ size: 11, weight: 600 }),
  tabLabel: typeStyle({ size: 10, weight: 500 }),
} as const;

export type TypographyStyle = keyof typeof Typography;

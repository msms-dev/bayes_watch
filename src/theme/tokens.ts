// Night Lab design tokens (mirrors the Night Lab design system).
export const colors = {
  bg: '#0E1116',
  surface: '#161A21',
  surfaceInset: '#0E1116',
  border: '#262C36',
  borderStrong: '#3A4150',
  gridLine: '#1E232C',
  ink: '#E8EAEE',
  inkSoft: '#C3C8D1',
  muted: '#9AA3B2',
  accent: '#2DD4BF',
  onAccent: '#0E1116',
  // Formula colour code: every part of a formula keeps one colour everywhere.
  param: '#A5B4FC', // the thing being learned / current value
  hyper: '#FBBF24', // a setting you choose
  gradient: '#2DD4BF', // slopes and rates of change
  op: '#FB7185', // operations that give direction
  good: '#4ADE80',
  warn: '#FBBF24',
  bad: '#FB7185',
  masteredFill: '#16261F',
  learningFill: '#11292A',
} as const;

export type FormulaRole = 'param' | 'hyper' | 'gradient' | 'op' | 'plain';

export const roleColor: Record<FormulaRole, string> = {
  param: colors.param,
  hyper: colors.hyper,
  gradient: colors.gradient,
  op: colors.op,
  plain: colors.ink,
};

export const fonts = {
  sans: 'IBMPlexSans_400Regular',
  sansMedium: 'IBMPlexSans_500Medium',
  sansSemi: 'IBMPlexSans_600SemiBold',
  mono: 'JetBrainsMono_500Medium',
  monoBold: 'JetBrainsMono_700Bold',
} as const;

export const space = { xs: 4, sm: 8, md: 14, card: 16, screen: 20 } as const;
export const radius = { sm: 8, md: 12 } as const;

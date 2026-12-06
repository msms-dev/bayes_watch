// Pastel Lab design tokens: a light theme matched to the video style.
export const colors = {
  // Pastel Lab: a warm paper background, white cards and soft pastel colours.
  bg: '#FBFAF7',
  surface: '#FFFFFF',
  surfaceInset: '#EFECE4',
  border: '#E4DFD4',
  borderStrong: '#CFC8BA',
  gridLine: '#E9E5DC',
  ink: '#1F2427',
  inkSoft: '#3F4649',
  muted: '#7A776F',
  accent: '#1F6F68',
  // Wide graph-paper lines and the faint curve drawn behind every screen.
  paperLine: 'rgba(31,111,104,0.15)',
  paperCurve: 'rgba(31,111,104,0.16)',
  onAccent: '#FFFFFF',
  // Formula colour code: every part of a formula keeps one colour everywhere.
  // These are the deeper shades of the pastels, so they stay readable as text on the light background.
  param: '#7466B8', // lavender: the thing being learned / current value
  hyper: '#C97A3C', // peach: a setting you choose
  gradient: '#3F9C94', // teal: slopes and rates of change
  op: '#C9695B', // salmon: operations that give direction
  good: '#4E9A68',
  warn: '#C97A3C',
  bad: '#C9695B',
  masteredFill: '#DDEFE3',
  learningFill: '#DAEEEC',
} as const;

/** The pastel fills behind chips, cards and bars (from the same palette). */
export const pastel = {
  teal: '#8AC6C0',
  blue: '#AECCE4',
  salmon: '#EAA296',
  peach: '#F0BA90',
  lavender: '#C0B4DE',
  green: '#C4E4CD',
  tealTint: '#D6EBE8',
  salmonTint: '#F8DCD3',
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

import Svg, { Circle, Path } from 'react-native-svg';

type P = { color: string; size?: number };
const base = (size: number, color: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const HomeIcon = ({ color, size = 22 }: P) => (
  <Svg {...base(size, color)}>
    <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
  </Svg>
);
export const AtlasIcon = ({ color, size = 22 }: P) => (
  <Svg {...base(size, color)}>
    <Circle cx={6} cy={6} r={2.5} />
    <Circle cx={18} cy={8} r={2.5} />
    <Circle cx={10} cy={18} r={2.5} />
    <Path d="M8 7l8 1M7 8l2 8M16.5 10l-5 6.5" />
  </Svg>
);
export const GymIcon = ({ color, size = 22 }: P) => (
  <Svg {...base(size, color)}>
    <Path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" />
  </Svg>
);
export const CasesIcon = ({ color, size = 22 }: P) => (
  <Svg {...base(size, color)}>
    <Path d="M4 7h16v12H4zM9 7V5h6v2" />
  </Svg>
);
export const MeIcon = ({ color, size = 22 }: P) => (
  <Svg {...base(size, color)}>
    <Circle cx={12} cy={8} r={4} />
    <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
  </Svg>
);
export const CheckIcon = ({ color, size = 14 }: P) => (
  <Svg {...base(size, color)} strokeWidth={3}>
    <Path d="M5 12l5 5 9-10" />
  </Svg>
);
export const FlameIcon = ({ color, size = 14 }: P) => (
  <Svg {...base(size, color)} strokeWidth={2.5}>
    <Path d="M12 3c2 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z" />
  </Svg>
);
export const SearchIcon = ({ color, size = 18 }: P) => (
  <Svg {...base(size, color)}>
    <Circle cx={11} cy={11} r={7} />
    <Path d="M20 20l-3.5-3.5" />
  </Svg>
);
export const ChevronIcon = ({ color, size = 18 }: P) => (
  <Svg {...base(size, color)}>
    <Path d="M9 6l6 6-6 6" />
  </Svg>
);

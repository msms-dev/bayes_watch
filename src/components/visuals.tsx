import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens.ts';
import { Body, Card, Mono, Muted } from './ui.tsx';
import { drawnFor } from './drawn2.tsx';

function Frame({ children, label, h = 120 }: { children: React.ReactNode; label: string; h?: number }) {
  const grid: React.ReactNode[] = [];
  for (let x = 0; x <= 330; x += 22) grid.push(<Line key={'x' + x} x1={x} x2={x} y1={0} y2={h} stroke={colors.gridLine} />);
  for (let y = 0; y <= h; y += 22) grid.push(<Line key={'y' + y} x1={0} x2={330} y1={y} y2={y} stroke={colors.gridLine} />);
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={label} style={{ width: '100%', aspectRatio: 330 / h, borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: colors.border }}>
      <Svg width="100%" height="100%" viewBox={`0 0 330 ${h}`}>
        <Rect x={0} y={0} width={330} height={h} fill={colors.surface} />
        {grid}
        {children}
      </Svg>
    </View>
  );
}

function NaturalFrequencyGrid() {
  const fp = new Set([37, 141, 268, 333, 412, 509, 588, 671, 802, 933]);
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 1000; i++) {
    const tp = i === 455;
    dots.push(<Circle key={i} cx={12 + (i % 40) * 7.8} cy={10 + Math.floor(i / 40) * 7.8} r={tp || fp.has(i) ? 3.2 : 2} fill={tp ? colors.good : fp.has(i) ? colors.bad : colors.borderStrong} />);
  }
  return (
    <View style={{ gap: 6 }}>
      <Frame h={206} label="1,000 people: 1 true positive in green and about 10 false positives in red">
        {dots}
      </Frame>
      <Mono style={{ fontSize: 11, color: colors.muted }}>
        <Mono style={{ fontSize: 11, color: colors.good }}>● </Mono>has it, tests positive{'   '}
        <Mono style={{ fontSize: 11, color: colors.bad }}>● </Mono>healthy, tests positive
      </Mono>
    </View>
  );
}

const visuals: Record<string, () => React.ReactElement> = {
  grid: NaturalFrequencyGrid,
  bowl: () => (
    <Frame label="A ball stepping down a bowl-shaped loss curve towards the lowest point">
      <Path d="M20 10 Q165 190 310 10" fill="none" stroke={colors.ink} strokeWidth={2.5} />
      <Circle cx={44} cy={34} r={5} fill={colors.param} opacity={0.3} />
      <Circle cx={78} cy={62} r={5} fill={colors.param} opacity={0.5} />
      <Circle cx={108} cy={80} r={5} fill={colors.param} opacity={0.7} />
      <Circle cx={134} cy={91} r={8} fill={colors.param} />
      <Circle cx={165} cy={98} r={4} fill="none" stroke={colors.gradient} strokeWidth={2} />
    </Frame>
  ),
};

export function registerVisual(id: string, render: () => React.ReactElement) {
  visuals[id] = render;
}

export { Frame as VisualFrame };

/** The Unpack it picture: a drawn visual if there is one, otherwise the real-life hook as a card. */
export function ConceptVisual({ id, conceptId, playground, hook }: { id?: string; conceptId?: string; playground?: string; hook: string }) {
  const V = id ? visuals[id] : undefined;
  if (V) return <V />;
  const d = conceptId ? drawnFor(conceptId, playground) : undefined;
  if (d)
    return (
      <View style={{ gap: 8 }}>
        <Frame h={d.h ?? 130} label={d.label}>
          {d.render()}
        </Frame>
        <Muted>{hook}</Muted>
      </View>
    );
  return (
    <Card style={{ minHeight: 110, justifyContent: 'center' }}>
      <Mono style={{ fontSize: 11, color: colors.accent, letterSpacing: 1.2 }}>PICTURE IT</Mono>
      <Body style={{ fontSize: 18, lineHeight: 26 }}>{hook}</Body>
    </Card>
  );
}

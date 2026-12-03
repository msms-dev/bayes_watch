import React from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../theme/tokens.ts';
import { Mono } from './ui.tsx';
import { VisualFrame } from './visuals.tsx';
import { betaPdf } from '../engine/maths.ts';

export function CaseVisual({ id, revealed }: { id: string; revealed: boolean }) {
  if (id === 'subs') {
    return (
      <View style={{ gap: 6 }}>
        <VisualFrame h={150} label="Illustrative subscriber trend: rising before launch, higher after, with a dashed line for the estimate without the show">
          <Path d="M10 140H320" stroke={colors.borderStrong} />
          <Path d="M170 12V140" stroke={colors.op} strokeDasharray="4 4" />
          <SvgText x={174} y={22} fontSize={10} fill={colors.op} fontFamily={fonts.mono}>launch</SvgText>
          <Path d="M14 118L50 110L86 104L122 95L158 88L170 84" fill="none" stroke={colors.ink} strokeWidth={2} />
          <Path d="M170 84L206 62L242 54L278 50L310 46" fill="none" stroke={colors.param} strokeWidth={2.25} />
          {revealed ? <Path d="M170 84L206 77L242 70L278 63L310 57" fill="none" stroke={colors.hyper} strokeWidth={2} strokeDasharray="5 4" /> : null}
        </VisualFrame>
        <Mono style={{ fontSize: 11, color: colors.muted }}>
          <Mono style={{ fontSize: 11, color: colors.param }}>— </Mono>actual subscribers{revealed ? '   ' : ''}
          {revealed ? <Mono style={{ fontSize: 11, color: colors.hyper }}>- - </Mono> : null}
          {revealed ? 'without the show (estimated)' : ''} · illustrative data
        </Mono>
      </View>
    );
  }
  if (id === 'grid1000') {
    const dots: React.ReactNode[] = [];
    // 40 × 25 grid = 1,000 people. 1 true positive, 10 false positives.
    const fp = new Set([37, 141, 268, 333, 412, 509, 588, 671, 802, 933]);
    for (let i = 0; i < 1000; i++) {
      const x = 12 + (i % 40) * 7.8;
      const y = 10 + Math.floor(i / 40) * 7.8;
      const color = i === 455 ? colors.good : fp.has(i) ? colors.bad : colors.borderStrong;
      dots.push(<Circle key={i} cx={x} cy={y} r={i === 455 || fp.has(i) ? 3.2 : 2} fill={color} />);
    }
    return (
      <View style={{ gap: 6 }}>
        <VisualFrame h={206} label="1,000 people: 1 true positive in green, about 10 false positives in red">
          {dots}
        </VisualFrame>
        <Mono style={{ fontSize: 11, color: colors.muted }}>
          <Mono style={{ fontSize: 11, color: colors.good }}>● </Mono>has it, tests positive{'   '}
          <Mono style={{ fontSize: 11, color: colors.bad }}>● </Mono>healthy, tests positive
        </Mono>
      </View>
    );
  }
  if (id === 'trailers') {
    const X = (p: number) => 10 + ((p - 0.04) / 0.06) * 310;
    const curve = (a: number, b: number) => {
      const pts: string[] = [];
      let max = 0;
      for (let p = 0.04; p <= 0.1; p += 0.0005) max = Math.max(max, betaPdf(p, a, b));
      for (let p = 0.04; p <= 0.1001; p += 0.0005) pts.push(`${pts.length ? 'L' : 'M'}${X(p).toFixed(1)} ${(132 - (betaPdf(p, a, b) / max) * 110).toFixed(1)}`);
      return pts.join('');
    };
    return (
      <View style={{ gap: 6 }}>
        <VisualFrame h={150} label="Two posterior curves for the trailers' play rates; B sits to the right of A with some overlap">
          <Line x1={10} x2={320} y1={132} y2={132} stroke={colors.borderStrong} />
          <Path d={curve(121, 1881)} stroke={colors.param} strokeWidth={2} fill="none" />
          {revealed ? <Path d={curve(151, 1851)} stroke={colors.hyper} strokeWidth={2} fill="none" /> : null}
          {[0.04, 0.06, 0.08, 0.1].map((p) => (
            <SvgText key={p} x={X(p)} y={146} fontSize={10} fill={colors.muted} fontFamily={fonts.mono} textAnchor="middle">
              {Math.round(p * 100)}%
            </SvgText>
          ))}
        </VisualFrame>
        <Mono style={{ fontSize: 11, color: colors.muted }}>
          <Mono style={{ fontSize: 11, color: colors.param }}>— </Mono>trailer A{'   '}
          {revealed ? <Mono style={{ fontSize: 11, color: colors.hyper }}>— </Mono> : null}
          {revealed ? 'trailer B' : ''} · play rate
        </Mono>
      </View>
    );
  }
  if (id === 'doors') {
    return (
      <VisualFrame h={120} label="Three doors: door 1 is your pick, door 3 is open with a goat">
        {[0, 1, 2].map((i) => {
          const x = 30 + i * 100;
          const open = i === 2;
          const picked = i === 0;
          return (
            <React.Fragment key={i}>
              <Rect x={x} y={16} width={70} height={92} rx={6} fill={open ? colors.bg : colors.surface} stroke={picked ? colors.accent : colors.borderStrong} strokeWidth={picked ? 2.5 : 1.5} />
              <SvgText x={x + 35} y={open ? 70 : 66} fontSize={open ? 12 : 22} fill={open ? colors.muted : colors.ink} fontFamily={fonts.monoBold} textAnchor="middle">
                {open ? 'goat' : String(i + 1)}
              </SvgText>
              {revealed && i === 1 ? <Rect x={x - 4} y={12} width={78} height={100} rx={8} fill="none" stroke={colors.good} strokeWidth={2} strokeDasharray="5 4" /> : null}
            </React.Fragment>
          );
        })}
      </VisualFrame>
    );
  }
  return null;
}

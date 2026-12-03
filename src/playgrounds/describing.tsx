import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Mono } from '../components/ui.tsx';
import { mean, median, normalCdf, normalPdf, pearson, sd } from '../engine/maths.ts';
import { mulberry32, normalSample } from '../engine/random.ts';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

export function MeanMedian({ concept }: { concept: Concept }) {
  const [big, setBig] = useState(40);
  const xs = [30, 32, 35, 38, big];
  const m = mean(xs);
  const md = median(xs);
  const H = 120;
  const X = scale(0, 1000, 16, W - 16);
  const Xz = (v: number) => X(Math.min(v, 1000));
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok(fmt(m, 1), 'param'), tok(' = '), tok(`(30+32+35+38+${big})`, 'op'), tok(' / '), tok('5', 'hyper')]} />
            <Mono style={{ color: colors.inkSoft }}>median = middle value = {fmt(md, 0)}</Mono>
          </View>
        }
      />
      <Plot title="// salaries in the room (£k)" h={H} label="Five salaries on a line with the mean and median marked" legend={[{ color: colors.param, text: 'mean' }, { color: colors.hyper, text: 'median' }]}>
        <Line x1={X(0)} x2={X(1000)} y1={70} y2={70} stroke={colors.borderStrong} />
        {xs.map((v, i) => (
          <Circle key={i} cx={Xz(v)} cy={70} r={6} fill={colors.ink} opacity={0.85} />
        ))}
        <Line x1={Xz(m)} x2={Xz(m)} y1={30} y2={92} stroke={colors.param} strokeWidth={2.5} />
        <Line x1={Xz(md)} x2={Xz(md)} y1={40} y2={92} stroke={colors.hyper} strokeWidth={2.5} strokeDasharray="4 3" />
        <AxisLabel x={X(0)} y={112} text="0" anchor="start" />
        <AxisLabel x={X(1000)} y={112} text="1,000" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="the top earner (£k)" color={colors.param} value={big} min={40} max={1000} step={10} onChange={setBig} display={fmt(big, 0)} />
      </Controls>
      <Insight text={big > 100 ? 'Drag the top earner up and only the mean chases them. The median stays with the crowd, because it only cares who is in the middle.' : 'With no outlier, mean and median sit together. Now drag the top earner up.'} footer={`mean ${fmt(m, 1)} · median ${fmt(md, 1)}`} />
    </View>
  );
}

export function Spread({ concept }: { concept: Concept }) {
  const [s, setS] = useState(2);
  const pts = useMemo(() => {
    const r = mulberry32(7);
    return Array.from({ length: 40 }, () => normalSample(r));
  }, []);
  const xs = pts.map((z) => 10 + s * z);
  const sigma = sd(xs);
  const H = 150;
  const X = scale(-5, 25, 12, W - 12);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok('σ', 'param'), tok(' ≈ '), tok(fmt(sigma), 'param'), tok(' min')]} />} />
      <Plot title="// 40 journeys, average 10 min" h={H} label={`Forty journey times centred on 10 minutes, standard deviation about ${fmt(sigma, 1)}`} legend={[{ color: colors.hyper, text: 'mean' }, { color: colors.param, text: '± 1 standard deviation' }]}>
        <Rect x={X(10 - sigma)} y={20} width={X(10 + sigma) - X(10 - sigma)} height={100} fill={colors.param} fillOpacity={0.12} />
        {xs.map((v, i) => (
          <Circle key={i} cx={X(v)} cy={40 + (i % 8) * 10} r={4} fill={colors.ink} opacity={0.8} />
        ))}
        <Line x1={X(10)} x2={X(10)} y1={14} y2={128} stroke={colors.hyper} strokeWidth={2} />
        <AxisLabel x={X(0)} y={H - 4} text="0" />
        <AxisLabel x={X(10)} y={H - 4} text="10" />
        <AxisLabel x={X(20)} y={H - 4} text="20 min" />
      </Plot>
      <Controls>
        <ParamSlider label="how unreliable the route is" color={colors.param} value={s} min={0.3} max={5} step={0.1} onChange={setS} display={fmt(s, 1)} />
      </Controls>
      <Insight text={`Same average every time, very different experience. About two-thirds of journeys land within one standard deviation: here roughly ${fmt(10 - sigma, 0)} to ${fmt(10 + sigma, 0)} minutes.`} />
    </View>
  );
}

export function Skew() {
  const [sig, setSig] = useState(0.6);
  const mu = 3; // log scale; median = e^3 ≈ 20
  const med = Math.exp(mu);
  const mn = Math.exp(mu + (sig * sig) / 2);
  const H = 170;
  const xmax = 120;
  const X = scale(0, xmax, 12, W - 12);
  const pdf = (x: number) => (x <= 0 ? 0 : Math.exp(-((Math.log(x) - mu) ** 2) / (2 * sig * sig)) / (x * sig * Math.sqrt(2 * Math.PI)));
  const pts: [number, number][] = [];
  let pmax = 0;
  for (let x = 0.5; x <= xmax; x += 0.5) pmax = Math.max(pmax, pdf(x));
  for (let x = 0.5; x <= xmax; x += 0.5) pts.push([X(x), H - 18 - (pdf(x) / pmax) * (H - 34)]);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok('mean '), tok(fmt(mn, 1), 'param'), tok('  vs  '), tok('median '), tok(fmt(med, 1), 'hyper')]} />} />
      <Plot title="// minutes watched per session" h={H} label="A right-skewed distribution with the mean to the right of the median" legend={[{ color: colors.param, text: 'mean' }, { color: colors.hyper, text: 'median' }]}>
        <Path d={pathOf(pts) + `L${X(xmax)} ${H - 18}L${X(0.5)} ${H - 18}Z`} fill={colors.accent} fillOpacity={0.12} stroke={colors.ink} strokeWidth={2} />
        <Line x1={X(Math.min(mn, xmax))} x2={X(Math.min(mn, xmax))} y1={10} y2={H - 18} stroke={colors.param} strokeWidth={2.5} />
        <Line x1={X(med)} x2={X(med)} y1={10} y2={H - 18} stroke={colors.hyper} strokeWidth={2.5} strokeDasharray="4 3" />
        <AxisLabel x={X(xmax)} y={H - 4} text="120 min" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="how long the tail is" color={colors.param} value={sig} min={0.1} max={1.4} step={0.05} onChange={setSig} />
      </Controls>
      <Insight text={sig < 0.25 ? 'A short tail: nearly symmetric, so mean and median agree.' : 'Stretch the tail and the median stays put while the mean is dragged right by the binge sessions. Here the "average" session is longer than most actual sessions.'} footer={`mean ÷ median = ${fmt(mn / med)}`} />
    </View>
  );
}

export function ZScore({ concept }: { concept: Concept }) {
  const [x, setX] = useState(72);
  const [mu, setMu] = useState(60);
  const [s, setS] = useState(8);
  const z = (x - mu) / s;
  const H = 170;
  const X = scale(20, 100, 12, W - 12);
  const peak = normalPdf(mu, mu, s);
  const Y = (v: number) => H - 18 - (normalPdf(v, mu, s) / peak) * (H - 40);
  const curve: [number, number][] = [];
  for (let v = 20; v <= 100; v += 0.5) curve.push([X(v), Y(v)]);
  const below = normalCdf(z);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok(fmt(z)), tok(' = ('), tok(String(x), 'param'), tok(' − ', 'op'), tok(String(mu), 'hyper'), tok(') / '), tok(String(s), 'gradient')]} />} />
      <Plot title="// exam marks" h={H} label={`Bell curve of marks with your mark at z equals ${fmt(z, 1)}`} legend={[{ color: colors.param, text: 'your mark' }, { color: colors.hyper, text: 'mean' }]}>
        <Path d={pathOf(curve)} stroke={colors.ink} strokeWidth={2} fill="none" />
        {[-2, -1, 1, 2].map((k) => (
          <Line key={k} x1={X(mu + k * s)} x2={X(mu + k * s)} y1={Y(mu + k * s)} y2={H - 18} stroke={colors.borderStrong} strokeDasharray="3 3" />
        ))}
        <Line x1={X(mu)} x2={X(mu)} y1={Y(mu)} y2={H - 18} stroke={colors.hyper} strokeWidth={2} />
        <Line x1={X(x)} x2={X(x)} y1={14} y2={H - 18} stroke={colors.param} strokeWidth={2.5} />
        <AxisLabel x={X(20)} y={H - 4} text="20" anchor="start" />
        <AxisLabel x={X(100)} y={H - 4} text="100" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="x · your mark" color={colors.param} value={x} min={20} max={100} step={1} onChange={setX} display={String(x)} />
        <ParamSlider label="μ · class average" color={colors.hyper} value={mu} min={30} max={90} step={1} onChange={setMu} display={String(mu)} />
        <ParamSlider label="σ · spread of marks" color={colors.gradient} value={s} min={2} max={20} step={1} onChange={setS} display={String(s)} />
      </Controls>
      <Insight text={`A z of ${fmt(z, 1)} means ${Math.abs(z) < 0.5 ? 'about average' : `${fmt(Math.abs(z), 1)} standard deviations ${z > 0 ? 'above' : 'below'} average`}. If marks are roughly bell-shaped, about ${fmt(below * 100, 0)}% of the class scored lower.`} footer="the dashed lines are ±1 and ±2 standard deviations" />
    </View>
  );
}

export function Correlation({ concept }: { concept: Concept }) {
  const [target, setTarget] = useState(0.7);
  const base = useMemo(() => {
    const r = mulberry32(11);
    return Array.from({ length: 60 }, () => [normalSample(r), normalSample(r)] as [number, number]);
  }, []);
  const pts = base.map(([a, b]) => [a, target * a + Math.sqrt(Math.max(0, 1 - target * target)) * b] as [number, number]);
  const r = pearson(pts.map((p) => p[0]), pts.map((p) => p[1]));
  const H = 220;
  const X = scale(-3, 3, 12, W - 12);
  const Y = scale(-3, 3, H - 12, 12);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok('r = '), tok(fmt(r), 'plain'), tok('   r² = '), tok(fmt(r * r), 'param')]} />} />
      <Plot title="// 60 users" h={H} label={`Scatter plot of 60 points with correlation ${fmt(r)}`}>
        <Line x1={X(-3)} x2={X(3)} y1={Y(0)} y2={Y(0)} stroke={colors.borderStrong} />
        <Line x1={X(0)} x2={X(0)} y1={Y(-3)} y2={Y(3)} stroke={colors.borderStrong} />
        {pts.map(([a, b], i) => (
          <Circle key={i} cx={X(Math.max(-3, Math.min(3, a)))} cy={Y(Math.max(-3, Math.min(3, b)))} r={4} fill={colors.param} opacity={0.75} />
        ))}
      </Plot>
      <Controls>
        <ParamSlider label="strength of the link" color={colors.param} value={target} min={-1} max={1} step={0.05} onChange={setTarget} />
      </Controls>
      <Insight text={Math.abs(r) > 0.8 ? 'Points hug a line: knowing x tells you a lot about y.' : Math.abs(r) > 0.3 ? 'A visible trend, but lots of scatter. Notice how much r² shrinks compared with r.' : 'A shapeless cloud: no straight-line relationship worth using.'} footer={`a straight line explains ${fmt(r * r * 100, 0)}% of the variation`} />
    </View>
  );
}

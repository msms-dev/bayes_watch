import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Mono, Segmented } from '../components/ui.tsx';
import { mulberry32, normalSample } from '../engine/random.ts';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

export function Regression({ concept }: { concept: Concept }) {
  const [noise, setNoise] = useState(6);
  const [outlier, setOutlier] = useState(0);
  const pts = useMemo(() => {
    const r = mulberry32(9);
    const base = Array.from({ length: 20 }, (_, i) => {
      const x = 1 + (i * 9) / 19;
      return [x, 50 + 3 * x, normalSample(r)] as [number, number, number];
    });
    return base;
  }, []);
  const data: [number, number][] = pts.map(([x, y, e]) => [x, y + noise * e]);
  data.push([9.5, 50 + 3 * 9.5 + outlier]);
  const n = data.length;
  const mx = data.reduce((s, p) => s + p[0], 0) / n;
  const my = data.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0;
  let sxx = 0;
  data.forEach(([x, y]) => {
    sxy += (x - mx) * (y - my);
    sxx += (x - mx) ** 2;
  });
  const b1 = sxy / sxx;
  const b0 = my - b1 * mx;
  const rss = data.reduce((s, [x, y]) => s + (y - (b0 + b1 * x)) ** 2, 0);
  const H = 210;
  const X = scale(0, 11, 16, W - 10);
  const Y = scale(30, 130, H - 14, 10);
  const cl = (v: number) => Math.max(30, Math.min(130, v));
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok('ŷ', 'param'), tok(' = '), tok(fmt(b0, 1), 'hyper'), tok(' + ', 'op'), tok(fmt(b1, 2), 'gradient'), tok(' × size')]} />} />
      <Plot title="// price vs size" h={H} label={`Best-fit line with slope ${fmt(b1, 2)} through 21 points, residuals drawn`} legend={[{ color: colors.gradient, text: 'least-squares line' }, { color: colors.op, text: 'residuals' }, { color: colors.muted, text: 'true line', dashed: true }]}>
        <Path d={pathOf([[X(0), Y(50)], [X(11), Y(83)]])} stroke={colors.muted} strokeDasharray="5 4" />
        {data.map(([x, y], i) => (
          <Line key={'r' + i} x1={X(x)} x2={X(x)} y1={Y(cl(y))} y2={Y(cl(b0 + b1 * x))} stroke={colors.op} strokeWidth={1} opacity={0.7} />
        ))}
        <Path d={pathOf([[X(0), Y(cl(b0))], [X(11), Y(cl(b0 + b1 * 11))]])} stroke={colors.gradient} strokeWidth={2.5} />
        {data.map(([x, y], i) => (
          <Circle key={i} cx={X(x)} cy={Y(cl(y))} r={i === n - 1 && outlier !== 0 ? 6 : 4} fill={i === n - 1 && outlier !== 0 ? colors.hyper : colors.ink} />
        ))}
        <AxisLabel x={X(11)} y={H - 2} text="size" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="noise around the line" color={colors.param} value={noise} min={0} max={20} step={1} onChange={setNoise} display={String(noise)} />
        <ParamSlider label="push one house up or down (£k)" color={colors.hyper} value={outlier} min={-60} max={60} step={5} onChange={setOutlier} display={String(outlier)} />
      </Controls>
      <Insight text={Math.abs(outlier) >= 30 ? 'One extreme point at the edge drags the whole line towards it: squared residuals make big misses very expensive. That’s the outlier sensitivity of least squares.' : 'The line sits where the squared red residuals add up to the smallest total. More noise means more scatter, but the line stays close to the truth.'} footer={`true slope 3.00 · fitted ${fmt(b1, 2)} · sum of squared residuals ${fmt(rss, 0)}`} />
    </View>
  );
}

export function Logistic({ concept }: { concept: Concept }) {
  const [b0, setB0] = useState(-2);
  const [b1, setB1] = useState(0.5);
  const [x, setX] = useState(6);
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const z = b0 + b1 * x;
  const p = sig(z);
  const H = 190;
  const X = scale(0, 12, 16, W - 10);
  const Y = scale(0, 1, H - 16, 10);
  const curve: [number, number][] = [];
  for (let h = 0; h <= 12.0001; h += 0.1) curve.push([X(h), Y(sig(b0 + b1 * h))]);
  const tip = b1 !== 0 ? -b0 / b1 : NaN;
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <Mono style={{ color: colors.inkSoft }}>
              z = {fmt(b0, 1)} + {fmt(b1, 2)} × {fmt(x, 1)} = <Mono style={{ color: colors.gradient }}>{fmt(z)}</Mono>
            </Mono>
            <NumLine tokens={[tok(fmt(p, 3), 'param'), tok(' = 1 / (1 + e', 'op'), tok(`^${fmt(-z)}`, 'gradient'), tok(')', 'op')]} />
          </View>
        }
      />
      <Plot title="// chance of renewing vs hours watched" h={H} label={`S-shaped curve; at ${fmt(x, 1)} hours the probability is ${fmt(p * 100, 0)} percent`}>
        <Line x1={X(0)} x2={X(12)} y1={Y(0.5)} y2={Y(0.5)} stroke={colors.border} strokeDasharray="4 4" />
        <Path d={pathOf(curve)} stroke={colors.ink} strokeWidth={2.5} fill="none" />
        <Line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(p)} stroke={colors.param} strokeDasharray="3 3" />
        <Circle cx={X(x)} cy={Y(p)} r={6} fill={colors.param} />
        <AxisLabel x={X(12)} y={H - 2} text="12 hrs" anchor="end" />
        <AxisLabel x={16} y={Y(0.5) - 4} text="50%" anchor="start" />
      </Plot>
      <Controls>
        <ParamSlider label="β₀ · intercept" color={colors.hyper} value={b0} min={-6} max={4} step={0.5} onChange={setB0} display={fmt(b0, 1)} />
        <ParamSlider label="β₁ · effect per hour" color={colors.gradient} value={b1} min={-1} max={2} step={0.05} onChange={setB1} />
        <ParamSlider label="x · hours watched" color={colors.param} value={x} min={0} max={12} step={0.5} onChange={setX} display={fmt(x, 1)} />
      </Controls>
      <Insight text={`The intercept slides the S left or right; the coefficient sets how steep it is (negative flips it). The 50% tipping point is where z = 0${isFinite(tip) ? `: here at ${fmt(tip, 1)} hours` : ''}.`} footer={`odds = ${fmt(p / (1 - p), 2)} to 1`} />
    </View>
  );
}

export function DiffInDiff({ concept }: { concept: Concept }) {
  const [effect, setEffect] = useState(8);
  const [trendGap, setTrendGap] = useState(0);
  const months = 12;
  const launch = 6;
  const control = (t: number) => 90 + 2 * t;
  const treated = (t: number) => 100 + (2 + trendGap) * t + (t >= launch ? effect : 0);
  const cf = (t: number) => 100 + (2 + trendGap) * t;
  const before = (f: (t: number) => number) => (f(launch - 1) + f(launch - 2)) / 2;
  const after = (f: (t: number) => number) => (f(launch) + f(launch + 1)) / 2;
  const did = after(treated) - before(treated) - (after(control) - before(control));
  const H = 200;
  const X = scale(0, months - 1, 16, W - 10);
  const Y = scale(80, 160, H - 14, 10);
  const line = (f: (t: number) => number, from = 0, to = months - 1) => pathOf(Array.from({ length: to - from + 1 }, (_, i) => [X(from + i), Y(f(from + i))]));
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <NumLine
            tokens={[
              tok(fmt(did, 1), 'param'),
              tok(' = '),
              tok(`(${fmt(after(treated), 0)} − ${fmt(before(treated), 0)})`, 'hyper'),
              tok(' − ', 'op'),
              tok(`(${fmt(after(control), 0)} − ${fmt(before(control), 0)})`, 'gradient'),
            ]}
          />
        }
      />
      <Plot title="// subscribers (thousands)" h={H} label="Treated and control lines before and after a launch, with the counterfactual dashed" legend={[{ color: colors.hyper, text: 'treated market' }, { color: colors.gradient, text: 'control market' }, { color: colors.muted, text: 'treated without launch', dashed: true }]}>
        <Line x1={X(launch - 0.5)} x2={X(launch - 0.5)} y1={8} y2={H - 14} stroke={colors.op} strokeDasharray="4 4" />
        <AxisLabel x={X(launch - 0.5) + 4} y={20} text="launch" anchor="start" />
        <Path d={line(cf, launch - 1)} stroke={colors.muted} strokeDasharray="5 4" strokeWidth={1.5} fill="none" />
        <Path d={line(control)} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Path d={line(treated)} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
      </Plot>
      <Controls>
        <ParamSlider label="true effect of the launch" color={colors.param} value={effect} min={0} max={20} step={1} onChange={setEffect} display={String(effect)} />
        <ParamSlider label="extra pre-existing growth in treated" color={colors.op} value={trendGap} min={0} max={3} step={0.5} onChange={setTrendGap} display={`+${fmt(trendGap, 1)}/month`} />
      </Controls>
      <Insight
        text={
          trendGap === 0
            ? 'With parallel trends, the control’s change is exactly what the treated market would have done anyway, so the estimate recovers the true effect.'
            : `The treated market was already growing faster, so parallel trends fails and the estimate (${fmt(did, 1)}) overstates the true effect (${effect}). Always check the pre-period.`
        }
        footer="estimate uses the two months either side of launch"
      />
    </View>
  );
}

export function Seasonality() {
  const [trend, setTrend] = useState(10);
  const [season, setSeason] = useState(30);
  const [noise, setNoise] = useState(8);
  const [show, setShow] = useState<'total' | 'parts'>('total');
  const days = 56;
  const eps = useMemo(() => {
    const r = mulberry32(17);
    return Array.from({ length: days }, () => normalSample(r));
  }, []);
  const tr = (d: number) => 200 + (trend / 7) * d;
  const se = (d: number) => (d % 7 === 5 || d % 7 === 6 ? season : d % 7 === 4 ? season / 2 : 0);
  const y = (d: number) => tr(d) + se(d) + noise * eps[d];
  const H = 190;
  const X = scale(0, days - 1, 14, W - 10);
  const lo = 150;
  const hi = 320;
  const Y = scale(lo, hi, H - 14, 10);
  const Y2 = scale(-30, 80, H - 14, 10);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok('views = '), tok('trend', 'gradient'), tok(' + ', 'op'), tok('season', 'hyper'), tok(' + ', 'op'), tok('noise', 'param')]} />} />
      <Segmented label="View" value={show} onChange={setShow} options={[{ value: 'total', label: 'What you see' }, { value: 'parts', label: 'The parts' }]} />
      <Plot title="// daily views over 8 weeks" h={H} label="Daily views combining a trend, a weekend pattern and noise">
        {show === 'total' ? (
          <>
            <Path d={pathOf(Array.from({ length: days }, (_, d) => [X(d), Y(Math.max(lo, Math.min(hi, y(d))))]))} stroke={colors.ink} strokeWidth={2} fill="none" />
            <Path d={pathOf(Array.from({ length: days }, (_, d) => [X(d), Y(tr(d))]))} stroke={colors.gradient} strokeWidth={1.5} strokeDasharray="5 4" fill="none" />
          </>
        ) : (
          <>
            <Path d={pathOf(Array.from({ length: days }, (_, d) => [X(d), Y2(tr(d) - 200)]))} stroke={colors.gradient} strokeWidth={2} fill="none" />
            <Path d={pathOf(Array.from({ length: days }, (_, d) => [X(d), Y2(se(d))]))} stroke={colors.hyper} strokeWidth={2} fill="none" />
            <Path d={pathOf(Array.from({ length: days }, (_, d) => [X(d), Y2(noise * eps[d])]))} stroke={colors.param} strokeWidth={1.2} fill="none" opacity={0.8} />
          </>
        )}
        <AxisLabel x={X(days - 1)} y={H - 2} text="8 weeks" anchor="end" />
      </Plot>
      {show === 'parts' ? (
        <Mono style={{ fontSize: 11, color: colors.muted }}>
          <Mono style={{ fontSize: 11, color: colors.gradient }}>■ </Mono>trend{'   '}
          <Mono style={{ fontSize: 11, color: colors.hyper }}>■ </Mono>weekend pattern{'   '}
          <Mono style={{ fontSize: 11, color: colors.param }}>■ </Mono>noise
        </Mono>
      ) : null}
      <Controls>
        <ParamSlider label="trend · growth per week" color={colors.gradient} value={trend} min={-10} max={30} step={1} onChange={setTrend} display={String(trend)} />
        <ParamSlider label="season · weekend boost" color={colors.hyper} value={season} min={0} max={60} step={5} onChange={setSeason} display={String(season)} />
        <ParamSlider label="noise" color={colors.param} value={noise} min={0} max={25} step={1} onChange={setNoise} display={String(noise)} />
      </Controls>
      <Insight text={noise > season ? 'With noise bigger than the weekly pattern, it’s hard to see the season by eye. Decomposition methods average over many weeks to pull it out.' : 'The raw line zig-zags every weekend on top of a steady climb. Switch to "The parts" to see the three ingredients separately.'} />
    </View>
  );
}

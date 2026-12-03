import React, { useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Mono } from '../components/ui.tsx';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

export function StraightLine({ concept }: { concept: Concept }) {
  const [m, setM] = useState(2);
  const [c, setC] = useState(3);
  const [x, setX] = useState(5);
  const H = 190;
  const X = scale(0, 20, 16, W - 10);
  const Y = scale(0, 60, H - 16, 10);
  const y = m * x + c;
  const xEnd = m * 20 + c > 60 ? (60 - c) / m : 20;
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>TAXI FARE FOR {fmt(x, 0)} MILES</Mono>
            <NumLine tokens={[tok(`£${fmt(y)}`), tok(' = '), tok(fmt(m), 'gradient'), tok(' × '), tok(fmt(x, 0), 'param'), tok(' + ', 'op'), tok(fmt(c), 'hyper')]} />
          </View>
        }
      />
      <Plot title="// fare vs miles" h={H} label={`Straight line with slope ${fmt(m)} and intercept ${fmt(c)}`} legend={[{ color: colors.gradient, text: 'the line' }, { color: colors.param, text: 'your trip' }]}>
        <Line x1={X(0)} x2={X(20)} y1={Y(0)} y2={Y(0)} stroke={colors.borderStrong} />
        <Line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(60)} stroke={colors.borderStrong} />
        <Path d={pathOf([[X(0), Y(c)], [X(xEnd), Y(m * xEnd + c)]])} stroke={colors.gradient} strokeWidth={2.5} />
        <Circle cx={X(0)} cy={Y(c)} r={5} fill={colors.hyper} />
        <Line x1={X(x)} x2={X(x)} y1={Y(0)} y2={Y(Math.min(y, 60))} stroke={colors.param} strokeDasharray="3 3" />
        <Circle cx={X(x)} cy={Y(Math.min(y, 60))} r={6} fill={colors.param} />
        <AxisLabel x={X(20)} y={H - 2} text="20 mi" anchor="end" />
        <AxisLabel x={X(0) + 4} y={14} text="£60" anchor="start" />
      </Plot>
      <Controls>
        <ParamSlider label="m · price per mile" color={colors.gradient} value={m} min={0} max={5} step={0.5} onChange={setM} />
        <ParamSlider label="c · fixed charge" color={colors.hyper} value={c} min={0} max={20} step={1} onChange={setC} display={fmt(c, 0)} />
        <ParamSlider label="x · miles" color={colors.param} value={x} min={0} max={20} step={1} onChange={setX} display={fmt(x, 0)} />
      </Controls>
      <Insight text={m === 0 ? 'With a slope of zero every trip costs the same: the line is flat and miles don’t matter.' : `Each extra mile adds £${fmt(m)}, whatever the trip length: that steady rate is what makes it a straight line. Changing c slides the whole line up or down without changing its steepness.`} />
    </View>
  );
}

export function Tangent({ concept }: { concept: Concept }) {
  const [a, setA] = useState(1);
  const [h, setH] = useState(2);
  const f = (x: number) => (x * x) / 4;
  const H = 200;
  const X = scale(-4, 4, 12, W - 12);
  const Y = scale(0, 4.5, H - 14, 10);
  const secant = (f(a + h) - f(a)) / h;
  const tangent = a / 2;
  const curve = pathOf(Array.from({ length: 81 }, (_, i) => -4 + i * 0.1).map((x) => [X(x), Y(f(x))]));
  const line = (s: number) => pathOf([[X(a - 3), Y(f(a) - 3 * s)], [X(a + 3), Y(f(a) + 3 * s)]]);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>CURVE y = x² ÷ 4, FROM x = {fmt(a, 1)} TO {fmt(a + h, 1)}</Mono>
            <NumLine tokens={[tok(fmt(secant), 'gradient'), tok(' = '), tok(`(${fmt(f(a + h))} − ${fmt(f(a))})`, 'param'), tok(' ÷ ', 'op'), tok(fmt(h, 1), 'hyper')]} />
            <Mono style={{ color: colors.inkSoft }}>slope right at x = {fmt(a, 1)}: {fmt(tangent)}</Mono>
          </View>
        }
      />
      <Plot title="// slope on a curve" h={H} label="A curve with a secant line between two points and the tangent at the first point" legend={[{ color: colors.gradient, text: 'average slope (secant)' }, { color: colors.hyper, text: 'slope at the point' }]}>
        <Path d={curve} stroke={colors.ink} strokeWidth={2} fill="none" />
        <Path d={line(tangent)} stroke={colors.hyper} strokeWidth={1.5} strokeDasharray="5 4" />
        <Path d={line(secant)} stroke={colors.gradient} strokeWidth={2} />
        <Circle cx={X(a)} cy={Y(f(a))} r={6} fill={colors.param} />
        <Circle cx={X(a + h)} cy={Y(f(a + h))} r={5} fill="none" stroke={colors.param} strokeWidth={2} />
      </Plot>
      <Controls>
        <ParamSlider label="x · where you stand" color={colors.param} value={a} min={-3} max={2} step={0.5} onChange={setA} display={fmt(a, 1)} />
        <ParamSlider label="Δx · how far you look" color={colors.hyper} value={h} min={0.1} max={2} step={0.1} onChange={setH} display={fmt(h, 1)} />
      </Controls>
      <Insight
        text={
          h <= 0.2
            ? 'With a tiny step, the average slope and the slope at the point nearly match. Shrinking Δx towards zero is exactly how the derivative is defined.'
            : 'The solid line is the average slope over the gap. Shrink Δx and watch it swing towards the dashed line: the slope right at the point.'
        }
        footer={`average ${fmt(secant)} · at the point ${fmt(tangent)}`}
      />
    </View>
  );
}

export function Area() {
  const [n, setN] = useState(4);
  const [top, setTop] = useState(20);
  const T = 10;
  const v = (t: number) => (top * t) / T; // steady acceleration
  const H = 190;
  const X = scale(0, T, 16, W - 10);
  const Y = scale(0, 30, H - 14, 10);
  const dt = T / n;
  let est = 0;
  const rects: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const hgt = v((i + 1) * dt); // right-hand rectangles (overestimate)
    est += hgt * dt;
    rects.push(<Rect key={i} x={X(i * dt)} y={Y(hgt)} width={X(dt) - X(0)} height={Y(0) - Y(hgt)} fill={colors.param} fillOpacity={0.18} stroke={colors.param} strokeWidth={1} />);
  }
  const exact = 0.5 * T * top;
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        numbers={
          <View style={{ gap: 6 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>DISTANCE = AREA UNDER SPEED</Mono>
            <NumLine tokens={[tok(fmt(est, 1), 'param'), tok(' m ≈ '), tok(String(n), 'hyper'), tok(' slices'), tok(' vs exact ', 'plain'), tok(fmt(exact, 1), 'gradient')]} />
          </View>
        }
      />
      <Plot title="// speed over 10 seconds" h={H} label={`Speed rising to ${top} metres per second, with ${n} rectangles under the line`} legend={[{ color: colors.ink, text: 'speed' }, { color: colors.param, text: 'rectangle estimate' }]}>
        {rects}
        <Path d={pathOf([[X(0), Y(0)], [X(T), Y(top)]])} stroke={colors.ink} strokeWidth={2.5} />
        <Line x1={X(0)} x2={X(T)} y1={Y(0)} y2={Y(0)} stroke={colors.borderStrong} />
        <AxisLabel x={X(T)} y={H - 2} text="10 s" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="slices" color={colors.hyper} value={n} min={1} max={40} step={1} onChange={setN} display={String(n)} />
        <ParamSlider label="top speed (m/s)" color={colors.param} value={top} min={5} max={30} step={1} onChange={setTop} display={String(top)} />
      </Controls>
      <Insight text={`The rectangles overshoot because each uses the speed at the end of its slice. With more, thinner slices the estimate closes in on the true area, ½ × 10 × ${top} = ${fmt(exact, 0)} m. That limit is the integral.`} footer={`error: ${fmt(est - exact, 1)} m`} />
    </View>
  );
}

export function Compound({ concept }: { concept: Concept }) {
  const [P, setP] = useState(1000);
  const [r, setR] = useState(5);
  const [n, setN] = useState(10);
  const H = 190;
  const max = Math.max(P * Math.pow(1 + r / 100, 30), P * (1 + (r / 100) * 30));
  const X = scale(0, 30, 16, W - 10);
  const Y = scale(0, max, H - 14, 10);
  const comp = pathOf(Array.from({ length: 31 }, (_, t) => [X(t), Y(P * Math.pow(1 + r / 100, t))]));
  const simple = pathOf(Array.from({ length: 31 }, (_, t) => [X(t), Y(P * (1 + (r / 100) * t))]));
  const A = P * Math.pow(1 + r / 100, n);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={<NumLine tokens={[tok(`£${fmt(A)}`), tok(' = '), tok(fmt(P, 0), 'param'), tok(' × ', 'op'), tok(fmt(1 + r / 100, 2), 'hyper'), tok(` ^ ${n}`, 'gradient')]} />}
      />
      <Plot title="// growth over 30 years" h={H} label="Compound growth curving upwards above a straight line of simple growth" legend={[{ color: colors.hyper, text: 'compound (multiply)' }, { color: colors.muted, text: 'simple (add)', dashed: true }]}>
        <Path d={simple} stroke={colors.muted} strokeWidth={1.5} strokeDasharray="5 4" fill="none" />
        <Path d={comp} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Circle cx={X(n)} cy={Y(A)} r={6} fill={colors.param} />
        <AxisLabel x={X(30)} y={H - 2} text="30 yrs" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="P · starting amount (£)" color={colors.param} value={P} min={100} max={5000} step={100} onChange={setP} display={fmt(P, 0)} />
        <ParamSlider label="r · growth per year (%)" color={colors.hyper} value={r} min={0} max={20} step={1} onChange={setR} display={`${r}%`} />
        <ParamSlider label="n · years" color={colors.gradient} value={n} min={0} max={30} step={1} onChange={setN} display={String(n)} />
      </Controls>
      <Insight text={`Compounding earns growth on earlier growth, so the curve bends upwards and pulls away from the straight line. At ${r}% it roughly doubles every ${r > 0 ? fmt(Math.log(2) / Math.log(1 + r / 100), 0) : '∞'} years.`} footer={`after ${n} years: £${fmt(A)} compound vs £${fmt(P * (1 + (r / 100) * n))} simple`} />
    </View>
  );
}

export function LogScale({ concept }: { concept: Concept }) {
  const [e, setE] = useState(3); // x = 10^e
  const x = Math.pow(10, e);
  const H = 120;
  const X = scale(-2, 6, 16, W - 16);
  const ticks = [-2, -1, 0, 1, 2, 3, 4, 5, 6];
  const label = (k: number) => (k >= 0 ? (k >= 4 ? `10^${k}` : String(Math.pow(10, k))) : String(Math.pow(10, k)));
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok('log'), tok('10', 'hyper', true), tok('('), tok(x >= 1e4 ? x.toExponential(1) : fmt(x, x < 1 ? 3 : 1), 'param'), tok(') = '), tok(fmt(e, 1), 'gradient')]} />
            <Mono style={{ color: colors.inkSoft }}>log₂ of the same number: {fmt(Math.log2(x), 2)}</Mono>
          </View>
        }
      />
      <Plot title="// a log scale" h={H} label="A number line where each step multiplies by 10">
        <Line x1={X(-2)} x2={X(6)} y1={60} y2={60} stroke={colors.ink} strokeWidth={2} />
        {ticks.map((k) => (
          <React.Fragment key={k}>
            <Line x1={X(k)} x2={X(k)} y1={52} y2={68} stroke={colors.muted} />
            <AxisLabel x={X(k)} y={88} text={label(k)} />
          </React.Fragment>
        ))}
        <Circle cx={X(e)} cy={60} r={8} fill={colors.param} />
      </Plot>
      <Controls>
        <ParamSlider label="log₁₀ x · steps of ×10" color={colors.gradient} value={e} min={-2} max={6} step={0.1} onChange={setE} display={fmt(e, 1)} />
      </Controls>
      <Insight text="Every tick is ten times the last, yet they’re evenly spaced. Moving one step right always means ×10, whether from 1 to 10 or from 100,000 to 1,000,000. That’s how logs tame huge ranges like video views." footer={`x = ${x >= 1e4 ? x.toExponential(2) : fmt(x, 3)}`} />
    </View>
  );
}

export function Distance({ concept }: { concept: Concept }) {
  const [dx, setDx] = useState(3);
  const [dy, setDy] = useState(4);
  const H = 200;
  const X = scale(0, 10, 20, W - 20);
  const Y = scale(0, 10, H - 14, 10);
  const eu = Math.hypot(dx, dy);
  const man = Math.abs(dx) + Math.abs(dy);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok(fmt(eu)), tok(' = '), tok('√', 'op'), tok(`(${dx}² + ${dy}²)`, 'param')]} />
            <Mono style={{ color: colors.inkSoft }}>Manhattan: {dx} + {dy} = {fmt(man, 0)}</Mono>
          </View>
        }
      />
      <Plot title="// two routes" h={H} label="Straight-line route and city-grid route between two points" legend={[{ color: colors.param, text: 'as the crow flies' }, { color: colors.hyper, text: 'along the streets' }]}>
        <Path d={pathOf([[X(1), Y(1)], [X(1 + dx), Y(1)], [X(1 + dx), Y(1 + dy)]])} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Path d={pathOf([[X(1), Y(1)], [X(1 + dx), Y(1 + dy)]])} stroke={colors.param} strokeWidth={2.5} />
        <Circle cx={X(1)} cy={Y(1)} r={6} fill={colors.ink} />
        <Circle cx={X(1 + dx)} cy={Y(1 + dy)} r={6} fill={colors.ink} />
      </Plot>
      <Controls>
        <ParamSlider label="Δx · gap across" color={colors.param} value={dx} min={0} max={8} step={1} onChange={setDx} display={String(dx)} />
        <ParamSlider label="Δy · gap up" color={colors.param} value={dy} min={0} max={8} step={1} onChange={setDy} display={String(dy)} />
      </Controls>
      <Insight text={dx === 0 || dy === 0 ? 'Along a single direction both distances agree: there’s only one way to go.' : 'The street route is always at least as long as the straight line. The gap between them is biggest when the two gaps are equal.'} footer={`ratio street ÷ straight = ${fmt(man / (eu || 1))}`} />
    </View>
  );
}

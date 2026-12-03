import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Button, Mono } from '../components/ui.tsx';
import { normalCdf, normalPdf } from '../engine/maths.ts';
import { mulberry32 } from '../engine/random.ts';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

/** Simulate 40 polls and draw their 95% intervals around the truth. */
export function CiCoverage({ concept }: { concept: Concept }) {
  const [n, setN] = useState(200);
  const [seed, setSeed] = useState(1);
  const p = 0.3;
  const polls = useMemo(() => {
    const r = mulberry32(seed * 31 + n);
    return Array.from({ length: 40 }, () => {
      let s = 0;
      for (let i = 0; i < n; i++) if (r() < p) s++;
      const ph = s / n;
      const se = Math.sqrt((ph * (1 - ph)) / n);
      return { ph, lo: ph - 1.96 * se, hi: ph + 1.96 * se };
    });
  }, [n, seed]);
  const miss = polls.filter((q) => q.lo > p || q.hi < p).length;
  const se = Math.sqrt((p * (1 - p)) / n);
  const H = 250;
  const X = scale(0.1, 0.5, 12, W - 12);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok('SE = √(0.3 × 0.7 / '), tok(String(n), 'hyper'), tok(') = '), tok(fmt(se, 3), 'gradient')]} />} />
      <Plot title="// 40 polls of the same population" h={H} label={`Forty 95% intervals, ${miss} of which miss the true value`} legend={[{ color: colors.hyper, text: 'true value 30%' }, { color: colors.param, text: 'interval catches it' }, { color: colors.bad, text: 'misses' }]}>
        <Line x1={X(p)} x2={X(p)} y1={4} y2={H - 16} stroke={colors.hyper} strokeWidth={1.5} strokeDasharray="4 3" />
        {polls.map((q, i) => {
          const y = 8 + i * ((H - 28) / 40);
          const ok = !(q.lo > p || q.hi < p);
          const c = ok ? colors.param : colors.bad;
          return (
            <React.Fragment key={i}>
              <Line x1={X(Math.max(0.1, q.lo))} x2={X(Math.min(0.5, q.hi))} y1={y} y2={y} stroke={c} strokeWidth={2} />
              <Circle cx={X(q.ph)} cy={y} r={2.5} fill={c} />
            </React.Fragment>
          );
        })}
        <AxisLabel x={X(0.1)} y={H - 2} text="10%" anchor="start" />
        <AxisLabel x={X(0.3)} y={H - 2} text="30%" />
        <AxisLabel x={X(0.5)} y={H - 2} text="50%" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="n · people per poll" color={colors.hyper} value={n} min={20} max={2000} step={20} onChange={setN} display={String(n)} />
        <Button kind="secondary" label="Run 40 new polls" onPress={() => setSeed((x) => x + 1)} />
      </Controls>
      <Insight text="Every poll gives a different answer: that wobble is the standard error. Bigger polls give shorter intervals, but about 1 in 20 still miss the truth. That’s what 95% means: a property of the method, not of any one interval." footer={`${40 - miss} of 40 intervals caught the true value`} />
    </View>
  );
}

export function AbTest({ concept }: { concept: Concept }) {
  const [pa, setPa] = useState(10);
  const [lift, setLift] = useState(1);
  const [n, setN] = useState(5000);
  const a = pa / 100;
  const b = (pa + lift) / 100;
  const se = Math.sqrt((a * (1 - a)) / n + (b * (1 - b)) / n);
  const z = (b - a) / se;
  const pval = 2 * (1 - normalCdf(Math.abs(z)));
  const power = 1 - normalCdf(1.96 - Math.abs(z)) + normalCdf(-1.96 - Math.abs(z));
  const H = 180;
  const X = scale(-6, 8, 12, W - 12);
  const peak = normalPdf(0);
  const Y = (v: number, mu: number) => H - 18 - (normalPdf(v, mu, 1) / peak) * (H - 36);
  const nullCurve: [number, number][] = [];
  const altCurve: [number, number][] = [];
  for (let v = -6; v <= 8; v += 0.1) {
    nullCurve.push([X(v), Y(v, 0)]);
    altCurve.push([X(v), Y(v, z)]);
  }
  const tail: [number, number][] = [[X(1.96), H - 18]];
  for (let v = 1.96; v <= 8; v += 0.1) tail.push([X(v), Y(v, 0)]);
  tail.push([X(8), H - 18]);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula?.parts.some((x) => x.key === 'diff') ? concept.formula : undefined}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok(`z = ${fmt(z)}`, 'param'), tok(' = '), tok(fmt((b - a) * 100, 1) + ' pts', 'gradient'), tok(' / ', 'op'), tok(fmt(se * 100, 2) + ' pts', 'hyper')]} />
            <Mono style={{ color: colors.inkSoft }}>p = {fmt(pval, 3)} · power ≈ {fmt(power * 100, 0)}%</Mono>
          </View>
        }
      />
      <Plot
        title="// where z lands"
        status={pval < 0.05 ? 'SIGNIFICANT' : 'NOT SIGNIFICANT'}
        statusColor={pval < 0.05 ? colors.good : colors.warn}
        h={H}
        label={`Null distribution and the distribution of z for a real lift; z is ${fmt(z)}`}
        legend={[{ color: colors.muted, text: 'if no effect' }, { color: colors.param, text: 'with this lift' }, { color: colors.bad, text: 'false-alarm zone' }]}
      >
        <Path d={pathOf(tail) + 'Z'} fill={colors.bad} fillOpacity={0.25} />
        <Path d={pathOf(nullCurve)} stroke={colors.muted} strokeWidth={2} fill="none" />
        <Path d={pathOf(altCurve)} stroke={colors.param} strokeWidth={2} fill="none" />
        <Line x1={X(1.96)} x2={X(1.96)} y1={12} y2={H - 18} stroke={colors.bad} strokeDasharray="3 3" />
        <AxisLabel x={X(0)} y={H - 4} text="0" />
        <AxisLabel x={X(1.96)} y={H - 4} text="1.96" />
      </Plot>
      <Controls>
        <ParamSlider label="A · baseline conversion (%)" color={colors.hyper} value={pa} min={1} max={50} step={1} onChange={setPa} display={`${pa}%`} />
        <ParamSlider label="true lift (points)" color={colors.gradient} value={lift} min={0} max={5} step={0.1} onChange={setLift} display={fmt(lift, 1)} />
        <ParamSlider label="users per arm" color={colors.param} value={n} min={500} max={100000} step={500} onChange={setN} display={n.toLocaleString('en-GB')} />
      </Controls>
      <Insight
        text={
          lift === 0
            ? 'With no real lift, z hovers around 0 and lands in the red zone 5% of the time: those are your false alarms.'
            : power < 0.5
              ? 'The purple curve mostly sits left of the line: with this traffic you’d miss this real effect more often than you’d catch it. That’s an underpowered test.'
              : power < 0.8
                ? 'Getting there. Aim for about 80% power: the purple curve should sit mostly past the line.'
                : 'Well powered: a lift this size would usually be detected. More users push the purple curve further right.'
        }
        footer={`expected z ≈ ${fmt(z)} for a ${fmt(lift, 1)}-point lift`}
      />
    </View>
  );
}

export function MultipleTesting({ concept }: { concept: Concept }) {
  const [m, setM] = useState(20);
  const [alpha, setAlpha] = useState(0.05);
  const fw = 1 - Math.pow(1 - alpha, m);
  const H = 170;
  const X = scale(1, 100, 14, W - 10);
  const Y = scale(0, 1, H - 16, 10);
  const pts: [number, number][] = [];
  for (let k = 1; k <= 100; k++) pts.push([X(k), Y(1 - Math.pow(1 - alpha, k))]);
  const bonf: [number, number][] = [];
  for (let k = 1; k <= 100; k++) bonf.push([X(k), Y(1 - Math.pow(1 - alpha / k, k))]);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok(fmt(fw * 100, 1) + '%', 'param'), tok(' = 1 − ', 'op'), tok(`(1 − ${fmt(alpha)})`, 'hyper'), tok(`^${m}`, 'gradient')]} />} />
      <Plot title="// chance of at least one false alarm" h={H} label={`With ${m} tests, the chance of a false alarm is ${fmt(fw * 100, 0)} percent`} legend={[{ color: colors.param, text: 'no correction' }, { color: colors.good, text: 'Bonferroni' }]}>
        <Path d={pathOf(pts)} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Path d={pathOf(bonf)} stroke={colors.good} strokeWidth={2} strokeDasharray="5 4" fill="none" />
        <Circle cx={X(m)} cy={Y(fw)} r={6} fill={colors.param} />
        <Rect x={X(1)} y={Y(alpha)} width={X(100) - X(1)} height={1} fill={colors.border} />
        <AxisLabel x={X(100)} y={H - 2} text="100 tests" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="m · number of tests" color={colors.gradient} value={m} min={1} max={100} step={1} onChange={setM} display={String(m)} />
        <ParamSlider label="α · threshold per test" color={colors.hyper} value={alpha} min={0.01} max={0.1} step={0.01} onChange={setAlpha} />
      </Controls>
      <Insight text={`Even if nothing is real, ${m} tests at α = ${fmt(alpha)} give a ${fmt(fw * 100, 0)}% chance of at least one "discovery". Bonferroni (dashed) tests each at α ÷ m to keep the overall rate near α, at the cost of power.`} footer={`expected false alarms: ${fmt(m * alpha, 1)}`} />
    </View>
  );
}

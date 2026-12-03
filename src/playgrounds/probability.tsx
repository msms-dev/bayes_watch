import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Button, Mono, Segmented } from '../components/ui.tsx';
import { betaPdf, binomPmf, birthdayProb, normalCdf, normalPdf, poissonPmf } from '../engine/maths.ts';
import { mulberry32 } from '../engine/random.ts';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, Presets, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

/** 1,000 people: Bayes by counting. */
export function BayesGrid({ concept }: { concept: Concept }) {
  const [prev, setPrev] = useState(1); // per 1,000
  const [sens, setSens] = useState(99);
  const [fpr, setFpr] = useState(1);
  const sick = prev; // out of 1,000
  const tp = Math.round((sick * sens) / 100);
  const fp = Math.round(((1000 - sick) * fpr) / 100);
  const exact = (prev / 1000) * (sens / 100) / ((prev / 1000) * (sens / 100) + (1 - prev / 1000) * (fpr / 100));
  const H = 206;
  // Lay out: sick first (top-left), then healthy. Mark true positives and false positives.
  const dots = useMemo(() => {
    const r = mulberry32(3);
    const order = Array.from({ length: 1000 }, (_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }, []);
  const kind = (pos: number): 'tp' | 'fn' | 'fp' | 'tn' => {
    const person = dots[pos];
    if (person < sick) return person < tp ? 'tp' : 'fn';
    return person - sick < fp ? 'fp' : 'tn';
  };
  const fill = { tp: colors.good, fn: colors.param, fp: colors.bad, tn: colors.borderStrong };
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 6 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>OUT OF 1,000 PEOPLE</Mono>
            <NumLine tokens={[tok(fmt(exact * 100, 1) + '%', 'param'), tok(' = '), tok(String(tp), 'gradient'), tok(' ÷ ', 'op'), tok(`(${tp} + ${fp})`, 'op')]} />
            <Mono style={{ color: colors.inkSoft }}>real positives ÷ all positives</Mono>
          </View>
        }
      />
      <Plot
        title="// 1,000 people tested"
        h={H}
        label={`${tp} true positives in green and ${fp} false positives in red among 1,000 people`}
        legend={[
          { color: colors.good, text: `has it, positive (${tp})` },
          { color: colors.bad, text: `healthy, positive (${fp})` },
          { color: colors.param, text: `has it, missed (${sick - tp})` },
        ]}
      >
        {dots.map((_, i) => {
          const k = kind(i);
          const x = 12 + (i % 40) * 7.6;
          const y = 10 + Math.floor(i / 40) * 7.6;
          return <Circle key={i} cx={x} cy={y} r={k === 'tn' ? 1.8 : 3.1} fill={fill[k]} />;
        })}
      </Plot>
      <Controls>
        <ParamSlider label="prior · how many in 1,000 have it" color={colors.hyper} value={prev} min={1} max={300} step={1} onChange={setPrev} display={String(prev)} />
        <ParamSlider label="likelihood · % of cases caught" color={colors.gradient} value={sens} min={50} max={100} step={1} onChange={setSens} display={`${sens}%`} />
        <ParamSlider label="false-alarm rate · % of healthy flagged" color={colors.op} value={fpr} min={0} max={20} step={0.5} onChange={setFpr} display={`${fmt(fpr, 1)}%`} />
      </Controls>
      <Insight
        text={
          exact < 0.5
            ? 'Most positives are false alarms: the healthy group is so big that even a small false-alarm rate swamps the real cases. Raise the prior and watch the picture flip.'
            : 'Now most positives are real. A higher prior, or fewer false alarms, makes a positive result trustworthy.'
        }
        footer={`P(has it | positive) ≈ ${fmt(exact * 100, 1)}%`}
      />
    </View>
  );
}

export function BetaBinomial({ concept }: { concept: Concept }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(2);
  const [n, setN] = useState(20);
  const [s, setS] = useState(6);
  const succ = Math.min(s, n);
  const A = a + succ;
  const B = b + (n - succ);
  const H = 190;
  const X = scale(0, 1, 12, W - 12);
  const grid = Array.from({ length: 199 }, (_, i) => (i + 1) / 200);
  const prior = grid.map((p) => betaPdf(p, a, b));
  const post = grid.map((p) => betaPdf(p, A, B));
  const ymax = Math.max(...prior, ...post, 1e-9);
  const Y = (v: number) => H - 18 - (v / ymax) * (H - 34);
  const mean = A / (A + B);
  const sd = Math.sqrt((A * B) / ((A + B) ** 2 * (A + B + 1)));
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula?.parts.some((p) => p.key === 'a') ? concept.formula : undefined}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok('Beta('), tok(String(a), 'hyper'), tok(' + ', 'op'), tok(String(succ), 'param'), tok(', '), tok(String(b), 'hyper'), tok(' + ', 'op'), tok(String(n - succ), 'param'), tok(')')]} />
            <Mono style={{ color: colors.inkSoft }}>
              = Beta({A}, {B}) · mean {fmt(mean * 100, 1)}%
            </Mono>
          </View>
        }
      />
      <Plot title="// belief about the play rate" h={H} label="Prior curve and narrower posterior curve for the play rate" legend={[{ color: colors.hyper, text: 'prior', dashed: true }, { color: colors.param, text: 'posterior' }]}>
        <Rect x={X(Math.max(0, mean - 2 * sd))} y={10} width={X(Math.min(1, mean + 2 * sd)) - X(Math.max(0, mean - 2 * sd))} height={H - 28} fill={colors.param} fillOpacity={0.1} />
        <Path d={pathOf(grid.map((p, i) => [X(p), Y(prior[i])]))} stroke={colors.hyper} strokeWidth={2} strokeDasharray="5 4" fill="none" />
        <Path d={pathOf(grid.map((p, i) => [X(p), Y(post[i])]))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Line x1={X(0)} x2={X(1)} y1={H - 18} y2={H - 18} stroke={colors.borderStrong} />
        {[0, 0.25, 0.5, 0.75, 1].map((p) => (
          <AxisLabel key={p} x={X(p)} y={H - 4} text={`${p * 100}%`} />
        ))}
      </Plot>
      <Controls>
        <ParamSlider label="a · prior successes" color={colors.hyper} value={a} min={1} max={50} step={1} onChange={setA} display={String(a)} />
        <ParamSlider label="b · prior failures" color={colors.hyper} value={b} min={1} max={50} step={1} onChange={setB} display={String(b)} />
        <ParamSlider label="impressions seen" color={colors.param} value={n} min={0} max={200} step={1} onChange={(v) => { setN(v); setS((x) => Math.min(x, v)); }} display={String(n)} />
        <ParamSlider label="plays seen" color={colors.param} value={succ} min={0} max={Math.max(n, 1)} step={1} onChange={setS} display={String(succ)} />
      </Controls>
      <Insight
        text={
          n === 0
            ? 'No data yet: the posterior is just the prior. Add impressions and watch it move and narrow.'
            : a + b > n
              ? 'The prior is worth more imaginary data than you’ve actually seen, so it still dominates. Collect more, or use a weaker prior.'
              : 'The data now outweighs the prior: the posterior sits near the observed rate and narrows as impressions grow.'
        }
        footer={`95% credible interval ≈ ${fmt(Math.max(0, mean - 2 * sd) * 100, 1)}% to ${fmt(Math.min(1, mean + 2 * sd) * 100, 1)}%`}
      />
    </View>
  );
}

export function Binomial({ concept }: { concept: Concept }) {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.8);
  const [k, setK] = useState(8);
  const kk = Math.min(k, n);
  const probs = Array.from({ length: n + 1 }, (_, i) => binomPmf(i, n, p));
  const ymax = Math.max(...probs);
  const H = 180;
  const bw = (W - 24) / (n + 1);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok(`P(${kk})`, 'param'), tok(' = '), tok(fmt(probs[kk], 3), 'param'), tok('   mean = '), tok(fmt(n * p, 1), 'hyper')]} />} />
      <Plot title="// successes out of n" h={H} label={`Binomial distribution with n ${n} and p ${fmt(p)}`} legend={[{ color: colors.param, text: `exactly ${kk}` }]}>
        {probs.map((v, i) => (
          <Rect key={i} x={12 + i * bw + 1} y={H - 18 - (v / ymax) * (H - 34)} width={Math.max(1, bw - 2)} height={(v / ymax) * (H - 34)} fill={i === kk ? colors.param : colors.borderStrong} />
        ))}
        <AxisLabel x={12} y={H - 4} text="0" anchor="start" />
        <AxisLabel x={W - 12} y={H - 4} text={String(n)} anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="n · tries" value={n} min={1} max={50} step={1} onChange={setN} display={String(n)} />
        <ParamSlider label="p · chance each succeeds" color={colors.hyper} value={p} min={0.01} max={0.99} step={0.01} onChange={setP} />
        <ParamSlider label="k · successes to check" color={colors.param} value={kk} min={0} max={n} step={1} onChange={setK} display={String(kk)} />
      </Controls>
      <Insight text={n >= 30 ? 'With many tries the bars form a bell curve: the central limit theorem at work.' : 'The peak sits near n × p. Push p towards 0 or 1 and the shape becomes lopsided.'} footer={`P(at most ${kk}) = ${fmt(probs.slice(0, kk + 1).reduce((x, y) => x + y, 0), 3)}`} />
    </View>
  );
}

export function Poisson({ concept }: { concept: Concept }) {
  const [lam, setLam] = useState(4);
  const [k, setK] = useState(2);
  const K = 20;
  const probs = Array.from({ length: K + 1 }, (_, i) => poissonPmf(i, lam));
  const ymax = Math.max(...probs);
  const H = 180;
  const bw = (W - 24) / (K + 1);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok(`P(${k})`, 'param'), tok(' = '), tok(fmt(probs[k], 3), 'param'), tok('   λ = '), tok(fmt(lam, 1), 'hyper')]} />} />
      <Plot title="// events per hour" h={H} label={`Poisson distribution with rate ${fmt(lam, 1)}`} legend={[{ color: colors.param, text: `exactly ${k}` }]}>
        {probs.map((v, i) => (
          <Rect key={i} x={12 + i * bw + 1} y={H - 18 - (v / ymax) * (H - 34)} width={bw - 2} height={(v / ymax) * (H - 34)} fill={i === k ? colors.param : colors.borderStrong} />
        ))}
        <AxisLabel x={12} y={H - 4} text="0" anchor="start" />
        <AxisLabel x={W - 12} y={H - 4} text="20" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="λ · average per hour" color={colors.hyper} value={lam} min={0.2} max={12} step={0.2} onChange={setLam} display={fmt(lam, 1)} />
        <ParamSlider label="k · count to check" color={colors.param} value={k} min={0} max={K} step={1} onChange={setK} display={String(k)} />
      </Controls>
      <Insight text={`On average ${fmt(lam, 1)} events, but anything from about ${Math.max(0, Math.round(lam - 2 * Math.sqrt(lam)))} to ${Math.round(lam + 2 * Math.sqrt(lam))} is unremarkable. The spread grows with √λ.`} footer={`P(none) = ${fmt(probs[0], 3)}`} />
    </View>
  );
}

export function Normal({ concept }: { concept: Concept }) {
  const [mu, setMu] = useState(170);
  const [s, setS] = useState(10);
  const [k, setK] = useState(1);
  const H = 180;
  const X = scale(110, 230, 12, W - 12);
  const peak = normalPdf(mu, mu, s);
  const Y = (v: number) => H - 18 - (normalPdf(v, mu, s) / peak) * (H - 34);
  const curve: [number, number][] = [];
  for (let v = 110; v <= 230; v += 0.5) curve.push([X(v), Y(v)]);
  const lo = mu - k * s;
  const hi = mu + k * s;
  const shade: [number, number][] = [[X(lo), H - 18]];
  for (let v = lo; v <= hi; v += 0.5) shade.push([X(v), Y(v)]);
  shade.push([X(hi), H - 18]);
  const share = normalCdf(k) - normalCdf(-k);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok(`${fmt(share * 100, 1)}%`, 'param'), tok(' within '), tok(`μ ± ${fmt(k, 1)}σ`, 'gradient')]} />} />
      <Plot title="// heights (cm)" h={H} label={`Normal curve with mean ${mu} and sd ${s}, shading ${fmt(share * 100, 0)} percent`}>
        <Path d={pathOf(shade) + 'Z'} fill={colors.param} fillOpacity={0.22} />
        <Path d={pathOf(curve)} stroke={colors.ink} strokeWidth={2} fill="none" />
        <Line x1={X(mu)} x2={X(mu)} y1={Y(mu)} y2={H - 18} stroke={colors.hyper} strokeWidth={2} />
        <AxisLabel x={X(130)} y={H - 4} text="130" />
        <AxisLabel x={X(170)} y={H - 4} text="170" />
        <AxisLabel x={X(210)} y={H - 4} text="210" />
      </Plot>
      <Controls>
        <ParamSlider label="μ · mean" color={colors.hyper} value={mu} min={140} max={200} step={1} onChange={setMu} display={String(mu)} />
        <ParamSlider label="σ · spread" color={colors.gradient} value={s} min={3} max={20} step={1} onChange={setS} display={String(s)} />
        <ParamSlider label="shade within ± how many σ" color={colors.param} value={k} min={0.5} max={3} step={0.5} onChange={setK} display={fmt(k, 1)} />
      </Controls>
      <Insight text="Whatever μ and σ are, the share within ±1σ is always about 68%, ±2σ about 95% and ±3σ about 99.7%. Only the units change." footer={`${fmt(lo, 0)} to ${fmt(hi, 0)} cm`} />
    </View>
  );
}

export function LawLargeNumbers() {
  const [n, setN] = useState(50);
  const [seed, setSeed] = useState(1);
  const flips = useMemo(() => {
    const r = mulberry32(seed * 7919);
    return Array.from({ length: 2000 }, () => (r() < 0.5 ? 1 : 0));
  }, [seed]);
  const running: number[] = [];
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += flips[i];
    running.push(sum / (i + 1));
  }
  const H = 180;
  const X = scale(1, Math.max(2, n), 14, W - 10);
  const Y = scale(0, 1, H - 16, 10);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok('share of heads = '), tok(fmt(running[running.length - 1] * 100, 1) + '%', 'param'), tok(`  after ${n}`)]} />} />
      <Plot title="// running share of heads" h={H} label="Running proportion of heads settling towards 50 percent">
        <Line x1={X(1)} x2={X(Math.max(2, n))} y1={Y(0.5)} y2={Y(0.5)} stroke={colors.hyper} strokeDasharray="4 4" />
        <Path d={pathOf(running.map((v, i) => [X(i + 1), Y(v)]))} stroke={colors.param} strokeWidth={2} fill="none" />
        <AxisLabel x={14} y={Y(0.5) - 4} text="50%" anchor="start" />
      </Plot>
      <Controls>
        <ParamSlider label="number of flips" value={n} min={5} max={2000} step={5} onChange={setN} display={String(n)} />
        <Button kind="secondary" label="Flip a new sequence" onPress={() => setSeed((x) => x + 1)} />
      </Controls>
      <Insight text={n < 100 ? 'Early on the share lurches around: a few lucky flips move it a lot.' : 'With more flips each new one matters less, so the line settles towards 50%. Streaks aren’t corrected; they’re diluted.'} />
    </View>
  );
}

export function CentralLimit({ concept }: { concept: Concept }) {
  const [n, setN] = useState(1);
  const [src, setSrc] = useState<'die' | 'skewed'>('skewed');
  const means = useMemo(() => {
    const r = mulberry32(42 + n + (src === 'die' ? 1000 : 0));
    const draw = () => (src === 'die' ? 1 + Math.floor(r() * 6) : -Math.log(Math.max(r(), 1e-9)) * 3.5);
    return Array.from({ length: 1500 }, () => {
      let s = 0;
      for (let i = 0; i < n; i++) s += draw();
      return s / n;
    });
  }, [n, src]);
  const lo = 0;
  const hi = src === 'die' ? 7 : 14;
  const bins = 35;
  const counts = new Array(bins).fill(0);
  means.forEach((m) => {
    const b = Math.min(bins - 1, Math.max(0, Math.floor(((m - lo) / (hi - lo)) * bins)));
    counts[b] += 1;
  });
  const cmax = Math.max(...counts);
  const H = 180;
  const bw = (W - 24) / bins;
  const sigma = src === 'die' ? 1.708 : 3.5;
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={[tok('sd of averages ≈ '), tok(fmt(sigma, 2), 'gradient'), tok(' / √'), tok(String(n), 'hyper'), tok(' = '), tok(fmt(sigma / Math.sqrt(n), 2), 'param')]} />} />
      <Segmented
        label="Source distribution"
        value={src}
        onChange={setSrc}
        options={[
          { value: 'skewed', label: 'Skewed (waiting times)' },
          { value: 'die', label: 'Flat (a die)' },
        ]}
      />
      <Plot title={`// 1,500 averages of ${n}`} h={H} label={`Histogram of 1,500 sample averages of size ${n}`}>
        {counts.map((c, i) => (
          <Rect key={i} x={12 + i * bw + 0.5} y={H - 18 - (c / cmax) * (H - 34)} width={bw - 1} height={(c / cmax) * (H - 34)} fill={colors.param} opacity={0.85} />
        ))}
        <AxisLabel x={12} y={H - 4} text="0" anchor="start" />
        <AxisLabel x={W - 12} y={H - 4} text={String(hi)} anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="n · values in each average" color={colors.hyper} value={n} min={1} max={50} step={1} onChange={setN} display={String(n)} />
        <Presets items={[{ label: '1', v: 1 }, { label: '2', v: 2 }, { label: '10', v: 10 }, { label: '50', v: 50 }]} value={n} onPick={setN} color={colors.hyper} />
      </Controls>
      <Insight text={n === 1 ? 'With n = 1 you just see the raw distribution. Increase n and watch the averages form a bell curve, whatever the starting shape.' : n < 8 ? 'Already the lumps are smoothing out and the shape is becoming symmetric.' : 'A clear bell curve, and narrower each time n grows. That’s the central limit theorem: it’s why tests on averages can assume normality.'} />
    </View>
  );
}

export function Birthday() {
  const [n, setN] = useState(23);
  const H = 170;
  const X = scale(1, 70, 14, W - 10);
  const Y = scale(0, 1, H - 16, 10);
  const pts: [number, number][] = [];
  for (let k = 1; k <= 70; k++) pts.push([X(k), Y(birthdayProb(k))]);
  const p = birthdayProb(n);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok(`${n} people → `), tok(fmt(p * 100, 1) + '%', 'param'), tok(` · ${(n * (n - 1)) / 2} pairs`, 'hyper')]} />} />
      <Plot title="// chance of a shared birthday" h={H} label={`Probability of a shared birthday rising with group size; ${n} people gives ${fmt(p * 100, 0)} percent`}>
        <Line x1={X(1)} x2={X(70)} y1={Y(0.5)} y2={Y(0.5)} stroke={colors.border} strokeDasharray="4 4" />
        <Path d={pathOf(pts)} stroke={colors.ink} strokeWidth={2} fill="none" />
        <Circle cx={X(n)} cy={Y(p)} r={6} fill={colors.param} />
        <AxisLabel x={X(70)} y={H - 2} text="70 people" anchor="end" />
        <AxisLabel x={14} y={Y(0.5) - 4} text="50%" anchor="start" />
      </Plot>
      <Controls>
        <ParamSlider label="people in the room" color={colors.param} value={n} min={2} max={70} step={1} onChange={setN} display={String(n)} />
      </Controls>
      <Insight text={n < 23 ? 'Still under 50%, but climbing faster than intuition expects.' : 'Past 23 people a match is more likely than not; by 57 it’s 99%. Pairs grow roughly with n², which is why.'} />
    </View>
  );
}

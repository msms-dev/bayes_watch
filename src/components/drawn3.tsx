import React from 'react';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens.ts';
import { mulberry32 as random } from '../engine/random.ts';
import { Arrow, Box, line, Node, series, T } from './drawn.tsx';

// Third batch of drawn "Unpack it" pictures.

type Pic = { label: string; h?: number; render: () => React.ReactNode };

const curve = (f: (x: number) => number, x0: number, x1: number, n = 60): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / (n - 1);
    return [x, f(x)] as [number, number];
  });
const bellY = (x: number, mu: number, sd: number, h: number, base: number) => base - h * Math.exp(-0.5 * ((x - mu) / sd) ** 2);

const bars = (vals: number[], x0: number, w: number, base: number, scale: number, color: string, gap = 4) =>
  vals.map((v, i) => <Rect key={i} x={x0 + i * (w + gap)} y={base - v * scale} width={w} height={v * scale} rx={2} fill={color} />);

export const drawn3: Record<string, Pic> = {
  functions: {
    label: 'A number goes into a machine and a new number comes out',
    h: 100,
    render: () => (
      <G>
        <Box x={20} y={34} w={50} h={30} label="x = 3" c={colors.hyper} />
        <Rect x={120} y={22} width={90} height={54} rx={10} fill={colors.bg} stroke={colors.param} strokeWidth={2} />
        <T x={165} y={46} c={colors.param} s={12}>f(x)</T>
        <T x={165} y={62} s={9}>double, add 1</T>
        <Box x={260} y={34} w={56} h={30} label="7" c={colors.gradient} />
        <Arrow x1={70} y1={49} x2={120} y2={49} />
        <Arrow x1={210} y1={49} x2={260} y2={49} />
      </G>
    ),
  },
  percentiles: {
    label: 'Sorted values along a line with the 25th, 50th and 75th percentiles marked, and a box around the middle half',
    h: 100,
    render: () => {
      const r = random(81);
      const v = Array.from({ length: 41 }, () => r() ** 1.6).sort();
      const X = (t: number) => 20 + t * 290;
      return (
        <G>
          <Rect x={X(v[10])} y={30} width={X(v[30]) - X(v[10])} height={28} rx={4} fill={colors.param} opacity={0.25} />
          {v.map((t, i) => <Circle key={i} cx={X(t)} cy={44} r={3} fill={colors.ink} opacity={0.8} />)}
          {[
            [10, 'P25'],
            [20, 'median'],
            [30, 'P75'],
          ].map(([i, l]) => (
            <G key={l as string}>
              <Line x1={X(v[i as number])} x2={X(v[i as number])} y1={22} y2={66} stroke={colors.hyper} strokeWidth={2} />
              <T x={X(v[i as number])} y={80} c={colors.hyper} s={9}>{l as string}</T>
            </G>
          ))}
          <T x={165} y={96} s={9}>the middle half lives in the box</T>
        </G>
      );
    },
  },
  'probability-rules': {
    label: 'Two overlapping circles A and B; the overlap is counted once when adding',
    h: 120,
    render: () => (
      <G>
        <Circle cx={130} cy={58} r={44} fill={colors.hyper} opacity={0.3} stroke={colors.hyper} />
        <Circle cx={195} cy={58} r={44} fill={colors.gradient} opacity={0.3} stroke={colors.gradient} />
        <T x={108} y={62} c={colors.hyper} s={12}>A</T>
        <T x={218} y={62} c={colors.gradient} s={12}>B</T>
        <T x={162} y={62} c={colors.ink} s={9}>both</T>
        <T x={165} y={116} s={9}>P(A or B) = P(A) + P(B) − P(both)</T>
      </G>
    ),
  },
  'total-probability': {
    label: 'A tree splitting into scenarios, each with its own chance of the outcome, combined into one total',
    h: 130,
    render: () => (
      <G>
        <Circle cx={30} cy={65} r={6} fill={colors.ink} />
        <Line x1={30} y1={65} x2={150} y2={25} stroke={colors.hyper} strokeWidth={2} />
        <Line x1={30} y1={65} x2={150} y2={105} stroke={colors.gradient} strokeWidth={2} />
        <T x={80} y={34} c={colors.hyper} s={9}>TV 0.4</T>
        <T x={80} y={104} c={colors.gradient} s={9}>mobile 0.6</T>
        <Box x={152} y={12} w={96} h={26} label="finish 0.7" c={colors.hyper} />
        <Box x={152} y={92} w={96} h={26} label="finish 0.3" c={colors.gradient} />
        <T x={292} y={56} c={colors.param} s={10}>0.4×0.7</T>
        <T x={292} y={70} c={colors.param} s={10}>+ 0.6×0.3</T>
        <T x={292} y={86} c={colors.param} s={10}>= 0.46</T>
      </G>
    ),
  },
  'inverse-conditional': {
    label: 'Of all hits most had big budgets, but of all big-budget titles only some became hits',
    h: 130,
    render: () => (
      <G>
        <Rect x={20} y={20} width={130} height={80} rx={8} fill={colors.hyper} opacity={0.15} stroke={colors.hyper} />
        <Rect x={20} y={20} width={110} height={80} rx={8} fill={colors.hyper} opacity={0.35} />
        <T x={85} y={64} c={colors.ink} s={10}>big budget</T>
        <T x={85} y={116} c={colors.hyper} s={9}>of hits: 85% big budget</T>
        <Rect x={180} y={20} width={130} height={80} rx={8} fill={colors.gradient} opacity={0.15} stroke={colors.gradient} />
        <Rect x={180} y={20} width={30} height={80} rx={8} fill={colors.gradient} opacity={0.4} />
        <T x={196} y={64} c={colors.ink} s={10}>hit</T>
        <T x={245} y={116} c={colors.gradient} s={9}>of big budgets: 20% hit</T>
      </G>
    ),
  },
  'bayes-odds': {
    label: 'Prior odds on a balance, multiplied by the strength of the evidence, tip to posterior odds',
    h: 110,
    render: () => (
      <G>
        <Box x={8} y={38} w={84} h={32} label="prior 1 : 4" c={colors.hyper} />
        <T x={112} y={58} c={colors.op} s={14}>×</T>
        <Box x={130} y={38} w={84} h={32} label="evidence × 6" c={colors.gradient} />
        <T x={232} y={58} c={colors.op} s={14}>=</T>
        <Box x={248} y={38} w={74} h={32} label="6 : 4" c={colors.param} />
        <T x={285} y={92} c={colors.param} s={9}>= 60% chance</T>
        <T x={172} y={92} c={colors.gradient} s={9}>likelihood ratio</T>
      </G>
    ),
  },
  'sequential-updating': {
    label: 'Three belief curves: flat at the start, then narrower after some data, then sharp after lots of data',
    h: 130,
    render: () => (
      <G>
        <Path d={line(curve((x) => bellY(x, 165, 90, 30, 115), 10, 320))} stroke={colors.muted} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bellY(x, 190, 40, 60, 115), 10, 320))} stroke={colors.hyper} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bellY(x, 205, 14, 100, 115), 10, 320))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <T x={40} y={78} s={9} a="start">day 0</T>
        <T x={110} y={60} c={colors.hyper} s={9}>day 1</T>
        <T x={250} y={26} c={colors.gradient} s={9} a="start">day 7</T>
        <T x={165} y={128} s={9}>each posterior becomes the next prior</T>
      </G>
    ),
  },
  'expected-value': {
    label: 'Outcomes on a seesaw with weights by probability; the balance point is the expected value',
    h: 110,
    render: () => (
      <G>
        <Line x1={20} x2={310} y1={60} y2={60} stroke={colors.inkSoft} strokeWidth={3} />
        {[
          [40, 0.5],
          [140, 0.3],
          [290, 0.2],
        ].map(([x, p]) => (
          <G key={x}>
            <Rect x={x - 12} y={60 - p * 80} width={24} height={p * 80} rx={3} fill={colors.hyper} />
            <T x={x} y={78} s={9}>{`p=${p}`}</T>
          </G>
        ))}
        <Path d="M120 64 L110 88 L130 88 Z" fill={colors.param} />
        <T x={120} y={104} c={colors.param} s={9}>balance point = expected value</T>
      </G>
    ),
  },
  'variance-rv': {
    label: 'Two bell curves with the same centre, one narrow and one wide',
    h: 110,
    render: () => (
      <G>
        <Path d={line(curve((x) => bellY(x, 165, 20, 85, 95), 10, 320))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Path d={line(curve((x) => bellY(x, 165, 60, 40, 95), 10, 320))} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Line x1={165} x2={165} y1={6} y2={98} stroke={colors.borderStrong} strokeDasharray="3 3" />
        <T x={200} y={22} c={colors.gradient} s={9} a="start">small variance</T>
        <T x={250} y={70} c={colors.hyper} s={9} a="start">large variance</T>
        <T x={165} y={108} s={9}>same mean</T>
      </G>
    ),
  },
  entropy: {
    label: 'Two bar charts: four equal bars with high entropy, and one tall bar with low entropy',
    h: 120,
    render: () => (
      <G>
        {bars([0.25, 0.25, 0.25, 0.25], 30, 26, 95, 220, colors.gradient)}
        {bars([0.85, 0.05, 0.05, 0.05], 190, 26, 95, 90, colors.hyper)}
        <T x={88} y={112} c={colors.gradient} s={9}>unpredictable: 2 bits</T>
        <T x={248} y={112} c={colors.hyper} s={9}>predictable: 0.85 bits</T>
      </G>
    ),
  },
  mle: {
    label: 'A likelihood curve over possible parameter values, with its peak marked as the best estimate',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bellY(x, 200, 45, 85, 100), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Line x1={200} x2={200} y1={15} y2={100} stroke={colors.hyper} strokeDasharray="4 3" />
        <Circle cx={200} cy={15} r={5} fill={colors.hyper} />
        <T x={192} y={20} c={colors.hyper} s={9} a="end">most likely value: MLE</T>
        <T x={165} y={116} s={9}>possible parameter values →</T>
      </G>
    ),
  },
  gradient: {
    label: 'Contour rings of a hill with an arrow pointing straight uphill',
    h: 130,
    render: () => (
      <G>
        {[60, 45, 30, 15].map((r) => <Circle key={r} cx={200} cy={65} r={r} fill="none" stroke={colors.gradient} strokeOpacity={0.5} />)}
        <Circle cx={200} cy={65} r={3} fill={colors.gradient} />
        <Circle cx={120} cy={90} r={5} fill={colors.param} />
        <Arrow x1={120} y1={90} x2={160} y2={77} c={colors.op} w={2.5} />
        <Arrow x1={120} y1={90} x2={90} y2={100} c={colors.hyper} w={2.5} />
        <T x={150} y={100} c={colors.op} s={9} a="start">gradient: steepest up</T>
        <T x={20} y={122} c={colors.hyper} s={9} a="start">descent goes the other way</T>
      </G>
    ),
  },
  'chain-rule': {
    label: 'Three linked gears: turning the first turns the second, which turns the third; the speed-ups multiply',
    h: 110,
    render: () => (
      <G>
        <Circle cx={60} cy={52} r={30} fill="none" stroke={colors.hyper} strokeWidth={3} strokeDasharray="6 4" />
        <Circle cx={142} cy={52} r={22} fill="none" stroke={colors.param} strokeWidth={3} strokeDasharray="5 4" />
        <Circle cx={208} cy={52} r={14} fill="none" stroke={colors.gradient} strokeWidth={3} strokeDasharray="4 3" />
        <T x={60} y={56} c={colors.hyper} s={10}>x</T>
        <T x={142} y={56} c={colors.param} s={10}>u</T>
        <T x={208} y={56} c={colors.gradient} s={10}>y</T>
        <T x={101} y={100} s={9}>× 2</T>
        <T x={175} y={100} s={9}>× 3</T>
        <T x={278} y={56} c={colors.op} s={11}>dy/dx = 6</T>
      </G>
    ),
  },
  'loss-functions': {
    label: 'Squared loss curves up steeply for big errors; absolute loss rises in a straight V',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => 100 - ((x - 165) / 145) ** 2 * 90, 20, 310))} stroke={colors.op} strokeWidth={2.5} fill="none" />
        <Path d={line([[20, 40], [165, 100], [310, 40]])} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <T x={24} y={64} c={colors.gradient} s={9} a="start">absolute</T>
        <T x={292} y={20} c={colors.op} s={9} a="end">squared: big misses hurt most</T>
        <T x={165} y={116} s={9}>error →  (0 in the middle)</T>
      </G>
    ),
  },
  'curse-dimensionality': {
    label: 'A line split into 4 cells, a square into 16, a cube into 64: the same points spread thinner with each dimension',
    h: 120,
    render: () => (
      <G>
        {[0, 1, 2, 3].map((i) => <Rect key={'a' + i} x={14 + i * 20} y={50} width={18} height={18} fill="none" stroke={colors.hyper} />)}
        {Array.from({ length: 16 }, (_, i) => <Rect key={'b' + i} x={120 + (i % 4) * 16} y={28 + Math.floor(i / 4) * 16} width={14} height={14} fill="none" stroke={colors.param} />)}
        {Array.from({ length: 16 }, (_, i) => <Rect key={'c' + i} x={232 + (i % 4) * 14} y={34 + Math.floor(i / 4) * 14} width={12} height={12} fill="none" stroke={colors.gradient} />)}
        {Array.from({ length: 16 }, (_, i) => <Rect key={'d' + i} x={242 + (i % 4) * 14} y={24 + Math.floor(i / 4) * 14} width={12} height={12} fill="none" stroke={colors.gradient} strokeOpacity={0.4} />)}
        <T x={54} y={96} c={colors.hyper} s={9}>1D: 4 cells</T>
        <T x={150} y={106} c={colors.param} s={9}>2D: 16</T>
        <T x={270} y={106} c={colors.gradient} s={9}>3D: 64</T>
      </G>
    ),
  },
  perceptron: {
    label: 'Three inputs with weights feed into a sum, then a threshold step decides yes or no',
    h: 120,
    render: () => (
      <G>
        {[25, 60, 95].map((y, i) => (
          <G key={y}>
            <Node x={30} y={y} label={`x${i + 1}`} c={colors.hyper} r={14} />
            <Line x1={44} y1={y} x2={150} y2={60} stroke={colors.borderStrong} strokeWidth={1.5 + i} />
            <T x={92} y={y + (y < 60 ? 14 : y > 60 ? -6 : -6)} c={colors.gradient} s={9}>{`w${i + 1}`}</T>
          </G>
        ))}
        <Node x={170} y={60} label="Σ" c={colors.param} r={20} />
        <Arrow x1={190} y1={60} x2={232} y2={60} />
        <Path d="M240 80 L262 80 L262 40 L290 40" stroke={colors.op} strokeWidth={2.5} fill="none" />
        <T x={265} y={100} c={colors.op} s={9}>step: 0 or 1</T>
      </G>
    ),
  },
  rnns: {
    label: 'The same cell repeated across a sentence, passing its memory along from word to word',
    h: 110,
    render: () => {
      const w = ['I', 'loved', 'the', 'ending'];
      return (
        <G>
          {w.map((t, i) => {
            const x = 30 + i * 80;
            return (
              <G key={t}>
                <Rect x={x} y={30} width={50} height={32} rx={8} fill={colors.bg} stroke={colors.param} strokeWidth={2} />
                <T x={x + 25} y={50} c={colors.param} s={10}>cell</T>
                <T x={x + 25} y={88} c={colors.hyper} s={10}>{t}</T>
                <Arrow x1={x + 25} y1={78} x2={x + 25} y2={62} c={colors.hyper} w={1.5} />
                {i < 3 ? <Arrow x1={x + 50} y1={46} x2={x + 80} y2={46} c={colors.gradient} /> : null}
              </G>
            );
          })}
          <T x={165} y={18} c={colors.gradient} s={9}>memory flows along</T>
        </G>
      );
    },
  },
  llms: {
    label: 'A prompt, then bars showing the probability of each possible next word',
    h: 130,
    render: () => {
      const opts = [
        ['twist', 0.46],
        ['ending', 0.28],
        ['cast', 0.14],
        ['music', 0.08],
      ] as const;
      return (
        <G>
          <T x={12} y={20} c={colors.ink} s={11} a="start">"The best part was the …"</T>
          {opts.map(([t, p], i) => (
            <G key={t}>
              <T x={80} y={46 + i * 22} c={colors.inkSoft} s={10} a="end">{t}</T>
              <Rect x={88} y={36 + i * 22} width={p * 420} height={14} rx={3} fill={i === 0 ? colors.param : colors.borderStrong} />
              <T x={94 + p * 420} y={47 + i * 22} s={9} a="start">{p.toFixed(2)}</T>
            </G>
          ))}
          <T x={318} y={126} s={9} a="end">pick one, append it, repeat</T>
        </G>
      );
    },
  },
  'generative-models': {
    label: 'Noise on the left gradually becomes a clear shape on the right, step by step',
    h: 110,
    render: () => {
      const r = random(91);
      const panels = [0, 1, 2, 3];
      return (
        <G>
          {panels.map((k) => {
            const x0 = 12 + k * 80;
            const dots: React.ReactNode[] = [];
            for (let i = 0; i < 40; i++) {
              const t = (i / 40) * Math.PI * 2;
              const tx = x0 + 32 + 22 * Math.cos(t);
              const ty = 48 + 22 * Math.sin(t);
              const nx = x0 + 6 + r() * 54;
              const ny = 20 + r() * 56;
              const a = k / 3;
              dots.push(<Circle key={i} cx={nx + (tx - nx) * a} cy={ny + (ty - ny) * a} r={2} fill={k === 3 ? colors.gradient : colors.inkSoft} />);
            }
            return (
              <G key={k}>
                <Rect x={x0} y={14} width={64} height={68} rx={6} fill="none" stroke={colors.border} />
                {dots}
                {k < 3 ? <Arrow x1={x0 + 64} y1={48} x2={x0 + 80} y2={48} c={colors.borderStrong} w={1.2} /> : null}
              </G>
            );
          })}
          <T x={165} y={102} s={9}>denoise, step by step</T>
        </G>
      );
    },
  },
  ipw: {
    label: 'Treated people drawn with sizes by their weight: rare cases are large, common ones small',
    h: 110,
    render: () => (
      <G>
        {[
          [40, 0.9],
          [80, 0.8],
          [120, 0.7],
          [165, 0.5],
          [215, 0.3],
          [275, 0.12],
        ].map(([x, p]) => (
          <G key={x}>
            <Circle cx={x} cy={50} r={Math.min(30, 6 / p)} fill={colors.hyper} opacity={0.5} stroke={colors.hyper} />
            <T x={x} y={96} s={9}>{`p=${p}`}</T>
          </G>
        ))}
        <T x={165} y={108} s={9}>weight = 1 ÷ p: surprising cases speak for more people</T>
      </G>
    ),
  },
  'heterogeneous-effects': {
    label: 'Bars showing the effect of an offer by segment: large for new users, near zero for loyal users',
    h: 120,
    render: () => {
      const segs = [
        ['new', 0.08],
        ['lapsing', 0.05],
        ['casual', 0.02],
        ['loyal', 0.005],
      ] as const;
      return (
        <G>
          {segs.map(([n, v], i) => (
            <G key={n}>
              <Rect x={40 + i * 70} y={95 - v * 900} width={40} height={v * 900} rx={3} fill={i === 0 ? colors.good : colors.param} opacity={0.85} />
              <T x={60 + i * 70} y={110} s={9}>{n}</T>
            </G>
          ))}
          <T x={318} y={14} s={9} a="end">effect of the offer by segment</T>
        </G>
      );
    },
  },
  'sensitivity-analysis': {
    label: 'A hidden confounder drawn with a dial: how strong it would need to be to erase the effect',
    h: 110,
    render: () => (
      <G>
        <Node x={60} y={75} label="X" c={colors.hyper} />
        <Node x={270} y={75} label="Y" c={colors.gradient} />
        <Arrow x1={60} y1={75} x2={270} y2={75} pad={20} />
        <Arrow x1={165} y1={26} x2={60} y2={75} c={colors.op} pad={20} w={1.5} />
        <Arrow x1={165} y1={26} x2={270} y2={75} c={colors.op} pad={20} w={1.5} />
        <Circle cx={165} cy={26} r={18} fill={colors.bg} stroke={colors.op} strokeWidth={2} strokeDasharray="4 3" />
        <T x={165} y={30} c={colors.op} s={11}>U?</T>
        <T x={165} y={104} s={9}>how strong would U have to be?</T>
      </G>
    ),
  },
  stationarity: {
    label: 'A trending series on the left; its differences on the right bounce around a flat middle',
    h: 120,
    render: () => {
      const y = series(20, 101, (i) => 100 - i * 3.5, 4);
      const left = y.map((v, i) => [12 + i * 7, v] as [number, number]);
      const right = y.slice(1).map((v, i) => [186 + i * 7.5, 60 + (v - y[i]) * 3] as [number, number]);
      return (
        <G>
          <Path d={line(left)} stroke={colors.hyper} strokeWidth={2} fill="none" />
          <Line x1={186} x2={322} y1={60} y2={60} stroke={colors.borderStrong} strokeDasharray="3 3" />
          <Path d={line(right)} stroke={colors.gradient} strokeWidth={2} fill="none" />
          <Arrow x1={150} y1={60} x2={176} y2={60} />
          <T x={80} y={114} c={colors.hyper} s={9}>levels: drifting</T>
          <T x={254} y={114} c={colors.gradient} s={9}>changes: stable</T>
        </G>
      );
    },
  },
  'ts-baselines': {
    label: 'History, then a naive forecast that repeats the last week’s pattern',
    h: 120,
    render: () => {
      const wk = [50, 55, 52, 58, 70, 85, 80];
      const hist = [...wk, ...wk.map((v) => v + 3)].map((v, i) => [12 + i * 11, 110 - v] as [number, number]);
      const fc = wk.map((v, i) => [12 + (14 + i) * 11, 110 - v - 3] as [number, number]);
      return (
        <G>
          <Path d={line(hist)} stroke={colors.ink} strokeWidth={2} fill="none" />
          <Path d={line([hist[hist.length - 1], ...fc])} stroke={colors.hyper} strokeWidth={2} strokeDasharray="5 4" fill="none" />
          <T x={300} y={116} c={colors.hyper} s={9} a="end">seasonal naive: same as last week</T>
        </G>
      );
    },
  },
  'ml-forecasting': {
    label: 'A time series turned into a table: each row has lag features and the value to predict',
    h: 130,
    render: () => (
      <G>
        {['lag 7', 'lag 1', 'holiday', 'target'].map((h, j) => (
          <T key={h} x={70 + j * 70} y={18} c={j === 3 ? colors.param : colors.hyper} s={9}>{h}</T>
        ))}
        {[
          ['520', '610', '0', '640'],
          ['540', '640', '0', '600'],
          ['500', '600', '1', '820'],
          ['560', '820', '0', '650'],
        ].map((row, i) =>
          row.map((v, j) => (
            <G key={`${i}${j}`}>
              <Rect x={40 + j * 70} y={26 + i * 24} width={60} height={20} rx={3} fill={colors.bg} stroke={j === 3 ? colors.param : colors.border} />
              <T x={70 + j * 70} y={40 + i * 24} c={colors.inkSoft} s={9}>{v}</T>
            </G>
          )),
        )}
        <T x={165} y={128} s={9}>then train any model on the table</T>
      </G>
    ),
  },
  nowcasting: {
    label: 'A bar for today that is only partly filled so far, with the estimated final total dashed above',
    h: 120,
    render: () => (
      <G>
        {bars([60, 72, 65, 70], 30, 36, 100, 1, colors.borderStrong, 14)}
        <Rect x={230} y={74} width={36} height={26} rx={2} fill={colors.gradient} />
        <Rect x={230} y={30} width={36} height={70} rx={2} fill="none" stroke={colors.param} strokeDasharray="4 3" />
        <T x={248} y={24} c={colors.param} s={9}>estimate</T>
        <T x={248} y={114} c={colors.gradient} s={9}>today so far</T>
      </G>
    ),
  },
  'global-local': {
    label: 'Several separate small models, one per series, versus one shared model fed by all series',
    h: 120,
    render: () => (
      <G>
        {[0, 1, 2].map((i) => (
          <G key={i}>
            <Path d={line(series(10, 110 + i, (k) => 30 + i * 30 - k, 3).map((v, k) => [12 + k * 6, v] as [number, number]))} stroke={colors.hyper} strokeWidth={1.5} fill="none" />
            <Box x={80} y={18 + i * 30} w={44} h={20} label="model" c={colors.hyper} />
          </G>
        ))}
        <T x={70} y={114} c={colors.hyper} s={9}>local: one each</T>
        {[0, 1, 2].map((i) => (
          <G key={'g' + i}>
            <Path d={line(series(10, 120 + i, (k) => 30 + i * 30 - k, 3).map((v, k) => [180 + k * 6, v] as [number, number]))} stroke={colors.gradient} strokeWidth={1.5} fill="none" />
            <Arrow x1={240} y1={28 + i * 30} x2={268} y2={58} c={colors.borderStrong} w={1.2} />
          </G>
        ))}
        <Box x={268} y={44} w={54} h={28} label="model" c={colors.gradient} />
        <T x={250} y={114} c={colors.gradient} s={9}>global: shared</T>
      </G>
    ),
  },
  'content-based': {
    label: 'A watched title and candidate titles described by tags; the one sharing most tags is recommended',
    h: 120,
    render: () => (
      <G>
        <Box x={8} y={44} w={86} h={30} label="you watched" c={colors.param} />
        {[
          ['heist · witty · London', 20, colors.good],
          ['heist · dark · NYC', 58, colors.hyper],
          ['romcom · Paris', 96, colors.borderStrong],
        ].map(([t, y, c]) => (
          <G key={t as string}>
            <Arrow x1={94} y1={59} x2={132} y2={(y as number) - 4} c={colors.borderStrong} w={1.2} />
            <Box x={136} y={(y as number) - 16} w={186} h={24} label={t as string} c={c as string} />
          </G>
        ))}
      </G>
    ),
  },
  'nlp-basics': {
    label: 'A sentence split into tokens, each turned into a number',
    h: 100,
    render: () => {
      const toks = ['the', 'heist', 'was', 'brilliant'];
      const ids = ['0.0', '2.3', '0.1', '1.8'];
      return (
        <G>
          {toks.map((t, i) => (
            <G key={t}>
              <Box x={14 + i * 78} y={14} w={70} h={26} label={t} c={colors.hyper} />
              <Arrow x1={49 + i * 78} y1={40} x2={49 + i * 78} y2={60} c={colors.borderStrong} w={1.2} />
              <T x={49 + i * 78} y={76} c={colors.gradient} s={11}>{ids[i]}</T>
            </G>
          ))}
          <T x={165} y={96} s={9}>TF-IDF weights: common words near 0</T>
        </G>
      );
    },
  },
  'missing-data': {
    label: 'A table grid with scattered empty cells; few rows are complete',
    h: 120,
    render: () => {
      const r = random(131);
      const cells: React.ReactNode[] = [];
      let complete = 0;
      for (let i = 0; i < 8; i++) {
        let rowOk = true;
        for (let j = 0; j < 10; j++) {
          const miss = r() < 0.12;
          if (miss) rowOk = false;
          cells.push(<Rect key={`${i}${j}`} x={20 + j * 22} y={8 + i * 12} width={20} height={10} rx={2} fill={miss ? colors.bg : colors.param} opacity={miss ? 1 : 0.5} stroke={miss ? colors.op : 'none'} />);
        }
        if (rowOk) complete++;
        cells.push(<T key={'r' + i} x={250} y={16 + i * 12} c={rowOk ? colors.good : colors.op} s={9} a="start">{rowOk ? 'complete' : 'gap'}</T>);
      }
      return (
        <G>
          {cells}
          <T x={165} y={116} s={9}>{`only ${complete} of 8 rows survive "drop incomplete rows"`}</T>
        </G>
      );
    },
  },
  'feature-engineering': {
    label: 'Raw event logs on the left become meaningful features on the right',
    h: 120,
    render: () => (
      <G>
        <Rect x={8} y={12} width={120} height={96} rx={6} fill={colors.bg} stroke={colors.border} />
        {['09:12 play t42', '09:55 stop t42', '21:03 play t17', '21:40 rate 5', '22:30 stop t17'].map((t, i) => (
          <T key={t} x={16} y={30 + i * 17} c={colors.muted} s={9} a="start">{t}</T>
        ))}
        <Arrow x1={130} y1={60} x2={170} y2={60} />
        {['days since visit: 0', 'evening share: 0.6', 'avg session: 40m', 'ratings given: 1'].map((t, i) => (
          <Box key={t} x={174} y={12 + i * 24} w={148} h={20} label={t} c={colors.hyper} />
        ))}
      </G>
    ),
  },
  'problem-framing': {
    label: 'A vague request narrowed into a decision, a target, a metric and a baseline',
    h: 120,
    render: () => (
      <G>
        <Box x={8} y={44} w={92} h={30} label="'reduce churn'" c={colors.op} />
        <Arrow x1={100} y1={59} x2={134} y2={59} />
        {[
          ['decision: who gets an offer', colors.param],
          ['target: cancels in 30 days', colors.hyper],
          ['metric: retained per £', colors.gradient],
          ['baseline: no model', colors.muted],
        ].map(([t, c], i) => (
          <Box key={t} x={138} y={8 + i * 27} w={184} h={22} label={t} c={c} />
        ))}
      </G>
    ),
  },
  fairness: {
    label: 'Selection rates for two groups shown as bars, with the four-fifths line marked',
    h: 120,
    render: () => (
      <G>
        <Rect x={80} y={95 - 50 * 1.5} width={50} height={50 * 1.5} rx={3} fill={colors.param} />
        <Rect x={200} y={95 - 30 * 1.5} width={50} height={30 * 1.5} rx={3} fill={colors.hyper} />
        <Line x1={180} x2={270} y1={95 - 40 * 1.5} y2={95 - 40 * 1.5} stroke={colors.op} strokeDasharray="4 3" />
        <T x={105} y={110} s={9}>group A 50%</T>
        <T x={225} y={110} s={9}>group B 30%</T>
        <T x={276} y={38} c={colors.op} s={9} a="start">4/5 of A</T>
      </G>
    ),
  },
  'communicating-uncertainty': {
    label: 'A single number on the left versus the same estimate with a range on the right',
    h: 100,
    render: () => (
      <G>
        <T x={80} y={50} c={colors.inkSoft} s={18}>1.4m</T>
        <T x={80} y={76} c={colors.op} s={9}>false precision</T>
        <Line x1={180} x2={310} y1={44} y2={44} stroke={colors.hyper} strokeWidth={6} strokeOpacity={0.35} />
        <Line x1={200} x2={290} y1={44} y2={44} stroke={colors.hyper} strokeWidth={10} strokeOpacity={0.6} />
        <Circle cx={240} cy={44} r={7} fill={colors.param} />
        <T x={240} y={72} c={colors.good} s={9}>about 1.4m, likely 0.9–2.3m</T>
      </G>
    ),
  },
  sql: {
    label: 'Joining one user row to many session rows repeats the user’s revenue once per session',
    h: 130,
    render: () => (
      <G>
        <Box x={8} y={50} w={96} h={28} label="ana · £10" c={colors.hyper} />
        {[16, 50, 84].map((y, i) => (
          <G key={y}>
            <Arrow x1={104} y1={64} x2={150} y2={y + 12} c={colors.borderStrong} w={1.2} />
            <Box x={152} y={y} w={168} h={24} label={`ana · session ${i + 1} · £10`} c={colors.op} />
          </G>
        ))}
        <T x={236} y={124} c={colors.op} s={9}>SUM(revenue) = £30, not £10</T>
      </G>
    ),
  },
  'data-modelling': {
    label: 'A star schema: a fact table of views in the middle, joined to title, user and date tables around it',
    h: 140,
    render: () => (
      <G>
        <Box x={120} y={56} w={90} h={30} label="views (fact)" c={colors.param} />
        <Box x={10} y={14} w={80} h={26} label="titles" c={colors.hyper} />
        <Box x={240} y={14} w={80} h={26} label="users" c={colors.hyper} />
        <Box x={10} y={102} w={80} h={26} label="dates" c={colors.hyper} />
        <Box x={240} y={102} w={80} h={26} label="devices" c={colors.hyper} />
        <Line x1={90} y1={27} x2={120} y2={60} stroke={colors.borderStrong} />
        <Line x1={240} y1={27} x2={210} y2={60} stroke={colors.borderStrong} />
        <Line x1={90} y1={115} x2={120} y2={84} stroke={colors.borderStrong} />
        <Line x1={240} y1={115} x2={210} y2={84} stroke={colors.borderStrong} />
      </G>
    ),
  },
  warehouses: {
    label: 'Raw files in a lake are cleaned into structured tables in a warehouse',
    h: 110,
    render: () => {
      const r = random(141);
      return (
        <G>
          <Path d="M10 80 Q80 50 150 80 L150 100 L10 100 Z" fill={colors.gradient} opacity={0.2} />
          {Array.from({ length: 14 }, (_, i) => <Rect key={i} x={20 + r() * 115} y={60 + r() * 30} width={8} height={10} fill={colors.inkSoft} opacity={0.7} />)}
          <T x={80} y={30} c={colors.gradient} s={10}>lake: raw anything</T>
          <Arrow x1={152} y1={70} x2={196} y2={70} />
          {[0, 1, 2].map((i) => (
            <Rect key={'t' + i} x={200} y={40 + i * 20} width={118} height={16} rx={3} fill={colors.param} opacity={0.35} stroke={colors.param} />
          ))}
          <T x={259} y={30} c={colors.param} s={10}>warehouse: tables</T>
        </G>
      );
    },
  },
  'feature-stores': {
    label: 'One feature definition feeds both model training and live predictions',
    h: 110,
    render: () => (
      <G>
        <Box x={110} y={40} w={110} h={30} label="feature store" c={colors.param} />
        <Box x={8} y={14} w={86} h={26} label="training" c={colors.hyper} />
        <Box x={236} y={14} w={86} h={26} label="live API" c={colors.gradient} />
        <Arrow x1={110} y1={50} x2={94} y2={34} />
        <Arrow x1={220} y1={50} x2={236} y2={34} />
        <T x={165} y={96} s={9}>one definition, computed the same way for both</T>
      </G>
    ),
  },
  reproducibility: {
    label: 'Code, data, environment and settings all recorded together produce the same model',
    h: 110,
    render: () => (
      <G>
        {['code v1.4', 'data 2026-11', 'packages', 'seed 42'].map((t, i) => (
          <G key={t}>
            <Box x={8} y={8 + i * 24} w={100} h={20} label={t} c={colors.hyper} />
            <Arrow x1={108} y1={18 + i * 24} x2={196} y2={52} c={colors.borderStrong} w={1.2} />
          </G>
        ))}
        <Box x={196} y={38} w={126} h={30} label="same model again" c={colors.good} />
      </G>
    ),
  },
  'ci-cd-ml': {
    label: 'A change passes code tests, data checks and a model comparison before it is deployed',
    h: 100,
    render: () => (
      <G>
        {[
          ['change', colors.muted],
          ['tests', colors.hyper],
          ['data', colors.hyper],
          ['vs live', colors.hyper],
          ['deploy', colors.good],
        ].map(([t, c], i) => (
          <G key={t}>
            <Box x={4 + i * 66} y={34} w={58} h={28} label={t} c={c} />
            {i < 4 ? <Arrow x1={62 + i * 66} y1={48} x2={70 + i * 66} y2={48} w={1.5} /> : null}
          </G>
        ))}
        <T x={165} y={88} s={9}>any red gate stops the release</T>
      </G>
    ),
  },
  retraining: {
    label: 'Model accuracy slowly decays, then jumps back up at each retrain, in a sawtooth',
    h: 110,
    render: () => {
      const pts: [number, number][] = [];
      for (let k = 0; k < 4; k++) for (let i = 0; i <= 10; i++) pts.push([12 + k * 78 + i * 7, 20 + i * 5.5]);
      return (
        <G>
          <Path d={line(pts)} stroke={colors.gradient} strokeWidth={2} fill="none" />
          {[1, 2, 3].map((k) => <Circle key={k} cx={12 + k * 78} cy={20} r={4} fill={colors.hyper} />)}
          <Line x1={10} x2={320} y1={70} y2={70} stroke={colors.op} strokeDasharray="4 3" />
          <T x={318} y={84} c={colors.op} s={9} a="end">alert threshold</T>
          <T x={12} y={104} c={colors.hyper} s={9} a="start">● retrain</T>
        </G>
      );
    },
  },
  'cost-latency': {
    label: 'Three options plotted by cost and quality; the middle one gives most of the quality for a fraction of the cost',
    h: 120,
    render: () => (
      <G>
        <Line x1={30} x2={310} y1={100} y2={100} stroke={colors.borderStrong} />
        <Line x1={30} x2={30} y1={10} y2={100} stroke={colors.borderStrong} />
        <Path d="M30 95 Q80 25 310 18" stroke={colors.borderStrong} strokeDasharray="4 3" fill="none" />
        {[
          [60, 70, 'small', colors.hyper],
          [120, 36, 'medium', colors.good],
          [290, 19, 'large', colors.op],
        ].map(([x, y, t, c]) => (
          <G key={t as string}>
            <Circle cx={x as number} cy={y as number} r={6} fill={c as string} />
            <T x={x as number} y={(y as number) - 10} c={c as string} s={9}>{t as string}</T>
          </G>
        ))}
        <T x={300} y={114} s={9} a="end">cost →</T>
        <T x={36} y={10} s={9} a="start">quality</T>
      </G>
    ),
  },
  'tool-use': {
    label: 'The model asks for a tool call, your code runs it, and the result goes back to the model',
    h: 110,
    render: () => (
      <G>
        <Box x={10} y={38} w={80} h={30} label="model" c={colors.param} />
        <Box x={232} y={38} w={90} h={30} label="SQL tool" c={colors.hyper} />
        <Path d="M90 46 Q160 10 232 46" stroke={colors.inkSoft} strokeWidth={2} fill="none" />
        <Arrow x1={220} y1={40} x2={232} y2={46} />
        <Path d="M232 62 Q160 98 90 62" stroke={colors.gradient} strokeWidth={2} fill="none" />
        <Arrow x1={102} y1={68} x2={90} y2={62} c={colors.gradient} />
        <T x={160} y={22} s={9}>run_sql("…")</T>
        <T x={160} y={98} c={colors.gradient} s={9}>rows back</T>
      </G>
    ),
  },
  'agent-memory': {
    label: 'Short-term memory in the current context, long-term notes stored outside and retrieved when relevant',
    h: 110,
    render: () => (
      <G>
        <Box x={110} y={40} w={110} h={30} label="model + context" c={colors.param} />
        <Box x={8} y={40} w={84} h={30} label="this chat" c={colors.hyper} />
        <Box x={238} y={40} w={84} h={30} label="saved notes" c={colors.gradient} />
        <Arrow x1={92} y1={55} x2={110} y2={55} />
        <Arrow x1={238} y1={50} x2={220} y2={50} c={colors.gradient} />
        <Arrow x1={220} y1={62} x2={238} y2={62} c={colors.gradient} />
        <T x={50} y={90} c={colors.hyper} s={9}>notepad</T>
        <T x={280} y={90} c={colors.gradient} s={9}>diary</T>
      </G>
    ),
  },
  'multi-agent': {
    label: 'An orchestrator hands parts of a task to three specialist agents and merges their results',
    h: 130,
    render: () => (
      <G>
        <Box x={115} y={8} w={100} h={28} label="orchestrator" c={colors.param} />
        {['UK', 'US', 'DE'].map((t, i) => (
          <G key={t}>
            <Box x={20 + i * 105} y={60} w={80} h={26} label={`analyst · ${t}`} c={colors.hyper} />
            <Arrow x1={165} y1={36} x2={60 + i * 105} y2={60} c={colors.borderStrong} w={1.2} />
            <Arrow x1={60 + i * 105} y1={86} x2={165} y2={104} c={colors.borderStrong} w={1.2} />
          </G>
        ))}
        <Box x={120} y={104} w={90} h={22} label="summary" c={colors.good} />
      </G>
    ),
  },
  'agent-cost': {
    label: 'Bars showing the chance of a task fully succeeding fall as the number of steps grows',
    h: 120,
    render: () => {
      const steps = [1, 5, 10, 20, 40];
      return (
        <G>
          {steps.map((n, i) => {
            const p = 0.95 ** n;
            return (
              <G key={n}>
                <Rect x={30 + i * 60} y={95 - p * 80} width={36} height={p * 80} rx={3} fill={colors.param} opacity={0.4 + 0.6 * p} />
                <T x={48 + i * 60} y={88 - p * 80} c={colors.ink} s={9}>{`${Math.round(p * 100)}%`}</T>
                <T x={48 + i * 60} y={110} s={9}>{n === 1 ? '1 step' : `${n} steps`}</T>
              </G>
            );
          })}
        </G>
      );
    },
  },
  'agents-for-ds': {
    label: 'A question becomes SQL, runs, gets checked, and turns into a chart and summary',
    h: 100,
    render: () => (
      <G>
        {[
          ['question', colors.hyper],
          ['SQL', colors.param],
          ['run', colors.param],
          ['check', colors.op],
          ['chart', colors.good],
        ].map(([t, c], i) => (
          <G key={t}>
            <Box x={4 + i * 66} y={34} w={58} h={28} label={t} c={c} />
            {i < 4 ? <Arrow x1={62 + i * 66} y1={48} x2={70 + i * 66} y2={48} w={1.5} /> : null}
          </G>
        ))}
        <T x={165} y={88} c={colors.op} s={9}>the check step stays yours</T>
      </G>
    ),
  },
  'agent-evals': {
    label: 'A fixed set of test cases scored by a rubric, giving a pass rate with an error margin',
    h: 110,
    render: () => {
      const r = random(151);
      return (
        <G>
          {Array.from({ length: 40 }, (_, i) => {
            const pass = r() < 0.8;
            return <Rect key={i} x={14 + (i % 20) * 15} y={14 + Math.floor(i / 20) * 18} width={12} height={12} rx={2} fill={pass ? colors.good : colors.op} opacity={0.8} />;
          })}
          <Line x1={60} x2={270} y1={74} y2={74} stroke={colors.hyper} strokeWidth={6} strokeOpacity={0.4} />
          <Circle cx={165} cy={74} r={6} fill={colors.param} />
          <T x={165} y={98} s={9}>pass rate 80% ± 8 points with 100 cases</T>
        </G>
      );
    },
  },
};

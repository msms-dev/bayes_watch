import React from 'react';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens.ts';
import { mulberry32 as random } from '../engine/random.ts';
import { Arrow, Box, line, Node, series, T } from './drawn.tsx';

// Fourth batch of drawn "Unpack it" pictures: the remaining concepts.

type Pic = { label: string; h?: number; render: () => React.ReactNode };

const curve = (f: (x: number) => number, x0: number, x1: number, n = 60): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / (n - 1);
    return [x, f(x)] as [number, number];
  });
const bell = (x: number, mu: number, sd: number, h: number, base: number) => base - h * Math.exp(-0.5 * ((x - mu) / sd) ** 2);

/** A row of labelled boxes joined by arrows. */
const Flow = ({ items, y = 34, w = 58, gap = 8, x0 = 4 }: { items: [string, string][]; y?: number; w?: number; gap?: number; x0?: number }) => (
  <G>
    {items.map(([t, c], i) => (
      <G key={t}>
        <Box x={x0 + i * (w + gap)} y={y} w={w} h={28} label={t} c={c} />
        {i < items.length - 1 ? <Arrow x1={x0 + i * (w + gap) + w} y1={y + 14} x2={x0 + (i + 1) * (w + gap)} y2={y + 14} w={1.5} /> : null}
      </G>
    ))}
  </G>
);

export const drawn4: Record<string, Pic> = {
  sigma: {
    label: 'Five numbers each feed into a big sigma sign, which adds them into one total',
    h: 100,
    render: () => (
      <G>
        {[3, 5, 2, 6, 4].map((v, i) => (
          <G key={i}>
            <Box x={10 + i * 40} y={14} w={32} h={26} label={String(v)} c={colors.hyper} />
            <Arrow x1={26 + i * 40} y1={40} x2={240} y2={56} c={colors.borderStrong} w={1} />
          </G>
        ))}
        <T x={256} y={64} c={colors.op} s={22}>Σ</T>
        <T x={300} y={62} c={colors.param} s={14}>20</T>
        <T x={165} y={94} s={9}>add every term, i = 1 to 5</T>
      </G>
    ),
  },
  'counting-sets': {
    label: 'Three shirts times two trousers gives a grid of six outfits',
    h: 120,
    render: () => (
      <G>
        {[colors.hyper, colors.gradient, colors.op].map((c, i) => (
          <G key={i}>
            <Rect x={20} y={28 + i * 28} width={30} height={20} rx={4} fill={c} opacity={0.7} />
            {[0, 1].map((j) => (
              <G key={j}>
                <Rect x={100 + j * 60} y={28 + i * 28} width={20} height={20} rx={4} fill={c} opacity={0.7} />
                <Rect x={122 + j * 60} y={28 + i * 28} width={14} height={20} rx={3} fill={j ? colors.param : colors.inkSoft} />
              </G>
            ))}
          </G>
        ))}
        <T x={35} y={18} s={9}>3 shirts</T>
        <T x={148} y={18} s={9}>× 2 trousers</T>
        <T x={270} y={70} c={colors.param} s={14}>= 6</T>
      </G>
    ),
  },
  'data-types': {
    label: 'Four kinds of data: numbers, categories, ordered levels and free text, each with an example',
    h: 120,
    render: () => (
      <G>
        {[
          ['numeric', '42 minutes', colors.param],
          ['categorical', 'drama, comedy', colors.hyper],
          ['ordinal', '★ < ★★ < ★★★', colors.gradient],
          ['text', '"loved it"', colors.op],
        ].map(([t, e, c], i) => (
          <G key={t}>
            <Rect x={6 + (i % 2) * 162} y={8 + Math.floor(i / 2) * 56} width={154} height={48} rx={8} fill={colors.bg} stroke={c} />
            <T x={83 + (i % 2) * 162} y={28 + Math.floor(i / 2) * 56} c={c} s={10}>{t}</T>
            <T x={83 + (i % 2) * 162} y={44 + Math.floor(i / 2) * 56} s={9}>{e}</T>
          </G>
        ))}
      </G>
    ),
  },
  'visualising-data': {
    label: 'Four small charts: a histogram, a bar chart, a line chart and a scatter plot',
    h: 110,
    render: () => {
      const r = random(161);
      return (
        <G>
          {[18, 34, 50, 40, 22, 10].map((h, i) => <Rect key={'h' + i} x={10 + i * 11} y={80 - h} width={10} height={h} fill={colors.param} />)}
          {[40, 25, 55, 15].map((h, i) => <Rect key={'b' + i} x={92 + i * 15} y={80 - h} width={12} height={h} fill={colors.hyper} />)}
          <Path d={line(series(10, 162, (i) => 70 - i * 4, 6).map((v, i) => [170 + i * 7, v] as [number, number]))} stroke={colors.gradient} strokeWidth={2} fill="none" />
          {Array.from({ length: 18 }, (_, i) => {
            const x = r();
            return <Circle key={'s' + i} cx={250 + x * 66} cy={78 - x * 50 + (r() - 0.5) * 16} r={2.5} fill={colors.op} />;
          })}
          <T x={42} y={98} s={9}>shape</T>
          <T x={115} y={98} s={9}>compare</T>
          <T x={200} y={98} s={9}>over time</T>
          <T x={283} y={98} s={9}>relationship</T>
        </G>
      );
    },
  },
  'sample-spaces': {
    label: 'A six by six grid of two-dice outcomes with the six cells that sum to seven highlighted',
    h: 140,
    render: () => (
      <G>
        {Array.from({ length: 36 }, (_, k) => {
          const i = Math.floor(k / 6);
          const j = k % 6;
          const seven = i + j === 5;
          return <Rect key={k} x={40 + j * 18} y={14 + i * 18} width={16} height={16} rx={3} fill={seven ? colors.hyper : colors.bg} stroke={seven ? colors.hyper : colors.border} />;
        })}
        <T x={94} y={132} s={9}>36 equally likely pairs</T>
        <T x={244} y={64} c={colors.hyper} s={10}>6 make a 7</T>
        <T x={244} y={82} c={colors.hyper} s={10}>P = 6/36</T>
      </G>
    ),
  },
  combinatorics: {
    label: 'Three slots to fill in order with 5, then 4, then 3 choices, giving 60 arrangements',
    h: 100,
    render: () => (
      <G>
        {[5, 4, 3].map((n, i) => (
          <G key={i}>
            <Rect x={30 + i * 70} y={24} width={52} height={40} rx={6} fill={colors.bg} stroke={colors.hyper} />
            <T x={56 + i * 70} y={49} c={colors.hyper} s={14}>{String(n)}</T>
            {i < 2 ? <T x={91 + i * 70} y={49} c={colors.op} s={14}>×</T> : null}
          </G>
        ))}
        <T x={270} y={49} c={colors.param} s={14}>= 60</T>
        <T x={165} y={90} s={9}>first slot, second, third: choices shrink as you go</T>
      </G>
    ),
  },
  independence: {
    label: 'Two coins: the first coin’s result leaves the second coin’s chances unchanged at 50/50',
    h: 110,
    render: () => (
      <G>
        <Node x={60} y={50} label="H" c={colors.hyper} r={24} />
        <Arrow x1={90} y1={50} x2={150} y2={50} c={colors.borderStrong} />
        <T x={120} y={40} s={9}>no effect</T>
        <Rect x={170} y={30} width={60} height={40} rx={4} fill={colors.gradient} opacity={0.6} />
        <Rect x={234} y={30} width={60} height={40} rx={4} fill={colors.param} opacity={0.6} />
        <T x={200} y={54} c={colors.ink} s={10}>H 50%</T>
        <T x={264} y={54} c={colors.ink} s={10}>T 50%</T>
        <T x={165} y={100} s={9}>P(second = H | first = H) = P(second = H)</T>
      </G>
    ),
  },
  'joint-marginal': {
    label: 'A two by two table of counts with row and column totals around it',
    h: 130,
    render: () => {
      const cells = [
        ['40', '360'],
        ['90', '510'],
      ];
      return (
        <G>
          <T x={150} y={16} s={9}>converted</T>
          <T x={220} y={16} s={9}>not</T>
          <T x={290} y={16} c={colors.gradient} s={9}>total</T>
          {['mobile', 'desktop'].map((r, i) => (
            <G key={r}>
              <T x={70} y={42 + i * 34} s={9}>{r}</T>
              {cells[i].map((v, j) => (
                <G key={j}>
                  <Rect x={118 + j * 70} y={26 + i * 34} width={64} height={26} rx={4} fill={colors.hyper} opacity={0.25} stroke={colors.hyper} />
                  <T x={150 + j * 70} y={43 + i * 34} c={colors.ink} s={10}>{v}</T>
                </G>
              ))}
              <T x={290} y={43 + i * 34} c={colors.gradient} s={10}>{i ? '600' : '400'}</T>
            </G>
          ))}
          <T x={150} y={112} c={colors.gradient} s={10}>130</T>
          <T x={220} y={112} c={colors.gradient} s={10}>870</T>
          <T x={290} y={112} c={colors.gradient} s={10}>1,000</T>
          <T x={70} y={112} c={colors.gradient} s={9}>total</T>
        </G>
      );
    },
  },
  'bayesian-networks': {
    label: 'Rain and sprinkler both point to wet grass; learning it rained makes the sprinkler less likely',
    h: 120,
    render: () => (
      <G>
        <Arrow x1={80} y1={30} x2={165} y2={90} c={colors.hyper} pad={24} />
        <Arrow x1={262} y1={34} x2={165} y2={90} c={colors.gradient} pad={24} />
        <Node x={80} y={30} label="rain" c={colors.hyper} r={24} />
        <Node x={262} y={34} label="sprinkler" c={colors.gradient} r={36} />
        <Node x={165} y={90} label="wet" c={colors.param} r={22} />
        <T x={165} y={24} c={colors.op} s={9}>explaining away</T>
      </G>
    ),
  },
  'random-variables': {
    label: 'Outcomes on the left are mapped by arrows to numbers on the right',
    h: 110,
    render: () => (
      <G>
        {['0 goals', '1 goal', '2 goals'].map((t, i) => (
          <G key={t}>
            <Box x={14} y={10 + i * 32} w={86} h={24} label={t} c={colors.hyper} />
            <Arrow x1={100} y1={22 + i * 32} x2={200} y2={22 + i * 32} c={colors.borderStrong} />
            <Box x={204} y={10 + i * 32} w={40} h={24} label={String(i)} c={colors.param} />
            <T x={290} y={26 + i * 32} s={9}>{['p = 0.3', 'p = 0.4', 'p = 0.3'][i]}</T>
          </G>
        ))}
      </G>
    ),
  },
  'linearity-expectation': {
    label: 'Two average bars stacked add up to the average of the total',
    h: 110,
    render: () => (
      <G>
        <Rect x={40} y={60} width={50} height={30} rx={3} fill={colors.hyper} />
        <T x={65} y={104} s={9}>E[X] = 2</T>
        <T x={112} y={74} c={colors.op} s={14}>+</T>
        <Rect x={134} y={45} width={50} height={45} rx={3} fill={colors.gradient} />
        <T x={159} y={104} s={9}>E[Y] = 3</T>
        <T x={206} y={74} c={colors.op} s={14}>=</T>
        <Rect x={228} y={60} width={50} height={30} rx={3} fill={colors.hyper} />
        <Rect x={228} y={15} width={50} height={45} rx={3} fill={colors.gradient} />
        <T x={253} y={104} c={colors.param} s={9}>E[X+Y] = 5</T>
      </G>
    ),
  },
  geometric: {
    label: 'Bars for the chance that the first success comes on try 1, 2, 3 and so on, each smaller than the last',
    h: 110,
    render: () => (
      <G>
        {Array.from({ length: 10 }, (_, k) => {
          const p = 0.25 * 0.75 ** k;
          return (
            <G key={k}>
              <Rect x={20 + k * 30} y={90 - p * 300} width={22} height={p * 300} rx={2} fill={colors.param} opacity={1 - k * 0.07} />
              <T x={31 + k * 30} y={104} s={9}>{String(k + 1)}</T>
            </G>
          );
        })}
        <T x={318} y={16} s={9} a="end">p = 0.25: mean 4 tries</T>
      </G>
    ),
  },
  uniform: {
    label: 'A flat rectangle of probability across the range; the shaded part shows the chance of the first 3 minutes',
    h: 110,
    render: () => (
      <G>
        <Rect x={30} y={30} width={270} height={56} fill={colors.param} opacity={0.15} stroke={colors.param} />
        <Rect x={30} y={30} width={81} height={56} fill={colors.hyper} opacity={0.5} />
        <T x={70} y={62} c={colors.ink} s={10}>30%</T>
        <T x={30} y={102} s={9}>0</T>
        <T x={111} y={102} s={9}>3</T>
        <T x={300} y={102} s={9}>10 min</T>
      </G>
    ),
  },
  'exponential-dist': {
    label: 'A curve of waiting times that starts high and decays: short waits are most common',
    h: 110,
    render: () => (
      <G>
        <Path d={line(curve((x) => 15 + 80 * (1 - Math.exp(-(x - 20) / 50)), 20, 320))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Line x1={70} x2={70} y1={20} y2={95} stroke={colors.hyper} strokeDasharray="3 3" />
        <T x={76} y={30} c={colors.hyper} s={9} a="start">mean wait 1/λ</T>
        <T x={300} y={108} s={9} a="end">waiting time →</T>
      </G>
    ),
  },
  mixtures: {
    label: 'Two separate humps, casual and binge viewers, adding into one two-humped curve',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 90, 28, 60, 100), 10, 320))} stroke={colors.hyper} strokeWidth={1.5} fill="none" strokeDasharray="4 3" />
        <Path d={line(curve((x) => bell(x, 230, 34, 36, 100), 10, 320))} stroke={colors.gradient} strokeWidth={1.5} fill="none" strokeDasharray="4 3" />
        <Path d={line(curve((x) => 100 - (100 - bell(x, 90, 28, 60, 100)) - (100 - bell(x, 230, 34, 36, 100)), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <T x={90} y={116} c={colors.hyper} s={9}>casual</T>
        <T x={230} y={116} c={colors.gradient} s={9}>binge</T>
      </G>
    ),
  },
  'cross-entropy-kl': {
    label: 'True outcome frequencies next to a model’s predicted probabilities; the mismatch is the extra cost',
    h: 110,
    render: () => {
      const t = [0.6, 0.3, 0.1];
      const q = [0.3, 0.3, 0.4];
      return (
        <G>
          {t.map((p, i) => (
            <G key={i}>
              <Rect x={60 + i * 80} y={86 - p * 110} width={24} height={p * 110} rx={2} fill={colors.gradient} />
              <Rect x={86 + i * 80} y={86 - q[i] * 110} width={24} height={q[i] * 110} rx={2} fill={colors.op} opacity={0.7} />
              <T x={85 + i * 80} y={100} s={9}>{['A', 'B', 'C'][i]}</T>
            </G>
          ))}
          <T x={12} y={14} c={colors.gradient} s={9} a="start">■ what happens</T>
          <T x={318} y={14} c={colors.op} s={9} a="end">■ what the model says</T>
        </G>
      );
    },
  },
  'common-tests': {
    label: 'A decision guide: comparing means uses a t-test, proportions a z-test, category counts a chi-squared test, skewed data a rank test',
    h: 130,
    render: () => (
      <G>
        {[
          ['two means', 't-test'],
          ['two proportions', 'z-test'],
          ['counts in categories', 'chi-squared'],
          ['skewed or ranks', 'Mann–Whitney'],
        ].map(([a, b], i) => (
          <G key={a}>
            <Box x={8} y={6 + i * 30} w={150} h={24} label={a} c={colors.hyper} />
            <Arrow x1={158} y1={18 + i * 30} x2={196} y2={18 + i * 30} w={1.5} />
            <Box x={198} y={6 + i * 30} w={124} h={24} label={b} c={colors.gradient} />
          </G>
        ))}
      </G>
    ),
  },
  'bayesian-inference': {
    label: 'A wide prior curve and a likelihood curve combine into a narrower posterior between them',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 110, 60, 40, 100), 10, 320))} stroke={colors.hyper} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bell(x, 220, 35, 55, 100), 10, 320))} stroke={colors.gradient} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bell(x, 195, 28, 85, 100), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <T x={60} y={54} c={colors.hyper} s={9}>prior</T>
        <T x={272} y={50} c={colors.gradient} s={9}>likelihood</T>
        <T x={195} y={10} c={colors.param} s={9}>posterior</T>
      </G>
    ),
  },
  'frequentist-vs-bayesian': {
    label: 'Two questions side by side: how surprising is this data if there is no effect, versus how likely is an effect given this data',
    h: 110,
    render: () => (
      <G>
        <Rect x={8} y={14} width={150} height={70} rx={8} fill={colors.bg} stroke={colors.hyper} />
        <T x={83} y={34} c={colors.hyper} s={10}>frequentist</T>
        <T x={83} y={54} s={9}>P(data this extreme</T>
        <T x={83} y={68} s={9}>| no effect)</T>
        <Rect x={172} y={14} width={150} height={70} rx={8} fill={colors.bg} stroke={colors.gradient} />
        <T x={247} y={34} c={colors.gradient} s={10}>Bayesian</T>
        <T x={247} y={54} s={9}>P(effect | data)</T>
        <T x={247} y={68} s={9}>with a stated prior</T>
        <T x={165} y={104} s={9}>different questions, often similar answers</T>
      </G>
    ),
  },
  'matrices-data': {
    label: 'A grid where each row is a user and each column is a feature',
    h: 120,
    render: () => (
      <G>
        {['tenure', 'hours', 'genres'].map((h, j) => <T key={h} x={130 + j * 64} y={16} c={colors.hyper} s={9}>{h}</T>)}
        {['ana', 'ben', 'cal', 'dee'].map((u, i) => (
          <G key={u}>
            <T x={70} y={38 + i * 22} c={colors.param} s={9}>{u}</T>
            {[0, 1, 2].map((j) => <Rect key={j} x={100 + j * 64} y={26 + i * 22} width={60} height={18} rx={3} fill={colors.bg} stroke={colors.border} />)}
          </G>
        ))}
        <T x={70} y={118} c={colors.param} s={9}>rows: examples</T>
        <T x={230} y={118} c={colors.hyper} s={9}>columns: features</T>
      </G>
    ),
  },
  'matrix-multiplication': {
    label: 'A highlighted row of the first matrix times a highlighted column of the second gives one cell of the result',
    h: 120,
    render: () => (
      <G>
        {[0, 1, 2].map((i) => [0, 1, 2].map((j) => <Rect key={`a${i}${j}`} x={14 + j * 26} y={24 + i * 26} width={22} height={22} rx={3} fill={i === 1 ? colors.hyper : colors.bg} opacity={i === 1 ? 0.7 : 1} stroke={colors.border} />))}
        <T x={104} y={64} c={colors.op} s={14}>×</T>
        {[0, 1, 2].map((i) => [0, 1, 2].map((j) => <Rect key={`b${i}${j}`} x={124 + j * 26} y={24 + i * 26} width={22} height={22} rx={3} fill={j === 2 ? colors.gradient : colors.bg} opacity={j === 2 ? 0.7 : 1} stroke={colors.border} />))}
        <T x={214} y={64} c={colors.op} s={14}>=</T>
        {[0, 1, 2].map((i) => [0, 1, 2].map((j) => <Rect key={`c${i}${j}`} x={234 + j * 26} y={24 + i * 26} width={22} height={22} rx={3} fill={i === 1 && j === 2 ? colors.param : colors.bg} stroke={colors.border} />))}
        <T x={165} y={114} s={9}>row 2 · column 3 → cell (2, 3)</T>
      </G>
    ),
  },
  rank: {
    label: 'Three columns where the third is just the first in different units, so it adds nothing new',
    h: 120,
    render: () => (
      <G>
        {['height cm', 'weight', 'height in'].map((h, j) => (
          <G key={h}>
            <T x={70 + j * 95} y={16} c={j === 2 ? colors.op : colors.hyper} s={9}>{h}</T>
            {[0, 1, 2, 3].map((i) => <Rect key={i} x={30 + j * 95} y={24 + i * 20} width={80} height={16} rx={3} fill={colors.bg} stroke={j === 2 ? colors.op : colors.border} strokeDasharray={j === 2 ? '4 3' : undefined} />)}
          </G>
        ))}
        <T x={322} y={114} c={colors.op} s={9} a="end">just cm ÷ 2.54: rank 2, not 3</T>
      </G>
    ),
  },
  projections: {
    label: 'A point casting a perpendicular shadow onto a line; the shadow is the closest point on the line',
    h: 120,
    render: () => (
      <G>
        <Line x1={20} y1={100} x2={310} y2={30} stroke={colors.gradient} strokeWidth={2.5} />
        <Circle cx={150} cy={20} r={6} fill={colors.hyper} />
        <Line x1={150} y1={20} x2={168} y2={60} stroke={colors.hyper} strokeDasharray="4 3" />
        <Circle cx={168} cy={64} r={6} fill={colors.param} />
        <T x={130} y={16} c={colors.hyper} s={9} a="end">point</T>
        <T x={184} y={84} c={colors.param} s={9} a="start">projection: the shadow</T>
      </G>
    ),
  },
  svd: {
    label: 'A matrix shown as the sum of a strong layer, a medium layer and a faint layer',
    h: 100,
    render: () => (
      <G>
        <Rect x={10} y={24} width={52} height={52} rx={4} fill={colors.param} opacity={0.6} />
        <T x={76} y={56} c={colors.op} s={14}>=</T>
        {[0.9, 0.45, 0.15].map((o, k) => (
          <G key={k}>
            <Rect x={96 + k * 78} y={24} width={52} height={52} rx={4} fill={colors.gradient} opacity={o} />
            {k < 2 ? <T x={160 + k * 78} y={56} c={colors.op} s={14}>+</T> : null}
          </G>
        ))}
        <T x={122} y={92} s={9}>strongest</T>
        <T x={278} y={92} s={9}>mostly noise</T>
      </G>
    ),
  },
  convexity: {
    label: 'A smooth bowl with one lowest point next to a bumpy curve with several dips',
    h: 110,
    render: () => (
      <G>
        <Path d={line(curve((x) => 90 - ((x - 85) / 70) ** 2 * 70, 15, 155))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Circle cx={85} cy={90} r={5} fill={colors.good} />
        <Path d={line(curve((x) => 60 - 25 * Math.sin((x - 175) / 18) - ((x - 250) / 70) ** 2 * 20, 175, 320))} stroke={colors.op} strokeWidth={2.5} fill="none" />
        <T x={85} y={104} c={colors.gradient} s={9}>convex: one bottom</T>
        <T x={248} y={104} c={colors.op} s={9}>not: many dips</T>
      </G>
    ),
  },
  'what-is-learning': {
    label: 'Examples go into a model; its mistakes shrink over training rounds',
    h: 110,
    render: () => (
      <G>
        <Box x={8} y={34} w={80} h={28} label="examples" c={colors.hyper} />
        <Arrow x1={88} y1={48} x2={118} y2={48} />
        <Box x={120} y={34} w={70} h={28} label="model" c={colors.param} />
        <Path d={line(curve((x) => 85 - 65 * Math.exp(-(x - 210) / 30), 210, 320))} stroke={colors.op} strokeWidth={2.5} fill="none" />
        <T x={318} y={100} c={colors.op} s={9} a="end">mistakes ↓ with each round</T>
      </G>
    ),
  },
  'learning-types': {
    label: 'Three panels: labelled points, unlabelled points forming groups, and an agent getting rewards',
    h: 120,
    render: () => {
      const r = random(171);
      return (
        <G>
          {Array.from({ length: 12 }, (_, i) => <Circle key={'a' + i} cx={14 + r() * 80} cy={14 + r() * 70} r={4} fill={i % 2 ? colors.hyper : colors.gradient} />)}
          {Array.from({ length: 14 }, (_, i) => <Circle key={'b' + i} cx={(i % 2 ? 130 : 175) + r() * 30} cy={(i % 2 ? 20 : 50) + r() * 30} r={4} fill={colors.inkSoft} />)}
          <Box x={244} y={20} w={70} h={24} label="agent" c={colors.param} />
          <Path d="M314 32 Q330 60 280 66" stroke={colors.good} fill="none" strokeWidth={1.5} />
          <T x={278} y={76} c={colors.good} s={9}>reward</T>
          <T x={54} y={112} c={colors.hyper} s={9}>supervised</T>
          <T x={165} y={112} s={9}>unsupervised</T>
          <T x={280} y={112} c={colors.param} s={9}>reinforcement</T>
        </G>
      );
    },
  },
  'features-labels': {
    label: 'A table with feature columns on the left and the label column, the thing to predict, on the right',
    h: 110,
    render: () => (
      <G>
        {['tenure', 'hours', 'device', 'churned?'].map((h, j) => <T key={h} x={50 + j * 76} y={16} c={j === 3 ? colors.param : colors.hyper} s={9}>{h}</T>)}
        {[
          ['14', '22', 'TV', 'no'],
          ['2', '1', 'mobile', 'yes'],
          ['30', '9', 'TV', 'no'],
        ].map((row, i) =>
          row.map((v, j) => (
            <G key={`${i}${j}`}>
              <Rect x={14 + j * 76} y={24 + i * 22} width={72} height={18} rx={3} fill={colors.bg} stroke={j === 3 ? colors.param : colors.border} />
              <T x={50 + j * 76} y={37 + i * 22} c={colors.inkSoft} s={9}>{v}</T>
            </G>
          )),
        )}
        <T x={126} y={104} c={colors.hyper} s={9}>features (inputs)</T>
        <T x={278} y={104} c={colors.param} s={9}>label</T>
      </G>
    ),
  },
  'no-free-lunch': {
    label: 'Three kinds of data each paired with the model whose assumptions fit it',
    h: 110,
    render: () => (
      <G>
        {[
          ['tables', 'boosted trees'],
          ['images', 'CNNs'],
          ['text', 'transformers'],
        ].map(([a, b], i) => (
          <G key={a}>
            <Box x={14 + i * 106} y={14} w={90} h={26} label={a} c={colors.hyper} />
            <Arrow x1={59 + i * 106} y1={40} x2={59 + i * 106} y2={62} w={1.5} />
            <Box x={14 + i * 106} y={62} w={90} h={26} label={b} c={colors.gradient} />
          </G>
        ))}
        <T x={165} y={104} s={9}>no single winner: match assumptions to data</T>
      </G>
    ),
  },
  'naive-bayes': {
    label: 'Each word in an email multiplies the spam odds up or down',
    h: 110,
    render: () => (
      <G>
        <Box x={4} y={40} w={46} h={26} label="prior" c={colors.muted} />
        {[
          ['free ×10', colors.op],
          ['meeting ×0.2', colors.gradient],
          ['win ×5', colors.op],
        ].map(([t, c], i) => (
          <G key={t}>
            <Arrow x1={50 + i * 90} y1={53} x2={58 + i * 90} y2={53} w={1.2} />
            <Box x={58 + i * 90} y={40} w={82} h={26} label={t} c={c} />
          </G>
        ))}
        <T x={165} y={94} s={9}>each word treated as independent evidence</T>
      </G>
    ),
  },
  baselines: {
    label: 'A simple baseline bar next to the model’s bar; only the gap above the baseline is the model’s real contribution',
    h: 110,
    render: () => (
      <G>
        <Rect x={80} y={30} width={60} height={60} rx={3} fill={colors.borderStrong} />
        <Rect x={190} y={22} width={60} height={68} rx={3} fill={colors.borderStrong} />
        <Rect x={190} y={22} width={60} height={8} rx={2} fill={colors.good} />
        <Line x1={70} x2={260} y1={30} y2={30} stroke={colors.hyper} strokeDasharray="4 3" />
        <T x={110} y={104} s={9}>baseline 95%</T>
        <T x={220} y={104} s={9}>model 96%</T>
        <T x={300} y={30} c={colors.good} s={9}>real gain</T>
      </G>
    ),
  },
  'regression-metrics': {
    label: 'Points around a fitted line with vertical lines showing each error',
    h: 120,
    render: () => {
      const r = random(181);
      const pts = Array.from({ length: 12 }, (_, i) => {
        const x = 24 + i * 25;
        const fit = 100 - (x - 20) * 0.25;
        return [x, fit, fit + (r() - 0.5) * 40] as const;
      });
      return (
        <G>
          <Line x1={20} y1={100} x2={310} y2={27.5} stroke={colors.gradient} strokeWidth={2} />
          {pts.map(([x, f, y], i) => (
            <G key={i}>
              <Line x1={x} x2={x} y1={f} y2={y} stroke={colors.op} strokeWidth={1.5} />
              <Circle cx={x} cy={y} r={3.5} fill={colors.ink} />
            </G>
          ))}
          <T x={318} y={114} c={colors.op} s={9} a="end">MAE averages these; RMSE squares them first</T>
        </G>
      );
    },
  },
  interpretability: {
    label: 'A waterfall: start at the base value, each feature pushes up or down, ending at the prediction',
    h: 120,
    render: () => {
      const steps = [
        ['base', 0.2, colors.muted],
        ['tenure', 0.15, colors.op],
        ['viewing', -0.05, colors.gradient],
        ['payments', 0.1, colors.op],
      ] as const;
      let level = 0;
      const S = 200;
      return (
        <G>
          {steps.map(([t, v, c], i) => {
            const from = level;
            level += v;
            const top = 100 - Math.max(from, level) * S;
            const h = Math.abs(v) * S;
            return (
              <G key={t}>
                <Rect x={20 + i * 62} y={i === 0 ? 100 - v * S : top} width={44} height={i === 0 ? v * S : h} rx={2} fill={c} />
                <T x={42 + i * 62} y={114} s={9}>{t}</T>
              </G>
            );
          })}
          <Rect x={268} y={100 - 0.4 * S} width={44} height={0.4 * S} rx={2} fill={colors.param} />
          <T x={290} y={114} c={colors.param} s={9}>0.40</T>
        </G>
      );
    },
  },
  'tsne-umap': {
    label: 'A tangled high-dimensional cloud on the left flattened into three tidy 2D clusters on the right',
    h: 120,
    render: () => {
      const r = random(191);
      const cs = [colors.hyper, colors.gradient, colors.op];
      return (
        <G>
          {Array.from({ length: 45 }, (_, i) => <Circle key={'a' + i} cx={20 + r() * 110} cy={14 + r() * 86} r={3} fill={cs[i % 3]} opacity={0.8} />)}
          <Arrow x1={140} y1={57} x2={180} y2={57} />
          {Array.from({ length: 45 }, (_, i) => {
            const c = i % 3;
            const cx = [215, 290, 250][c];
            const cy = [35, 40, 90][c];
            return <Circle key={'b' + i} cx={cx + (r() - 0.5) * 30} cy={cy + (r() - 0.5) * 26} r={3} fill={cs[c]} />;
          })}
          <T x={322} y={118} s={9} a="end">neighbours kept; distances not</T>
        </G>
      );
    },
  },
  'association-rules': {
    label: 'Baskets containing items; bread and butter appear together far more than chance',
    h: 110,
    render: () => (
      <G>
        {[0, 1, 2, 3, 4].map((k) => (
          <G key={k}>
            <Rect x={10 + k * 64} y={14} width={54} height={46} rx={6} fill={colors.bg} stroke={colors.border} />
            {k < 4 ? <Circle cx={26 + k * 64} cy={30} r={6} fill={colors.hyper} /> : null}
            {k < 3 ? <Circle cx={46 + k * 64} cy={30} r={6} fill={colors.gradient} /> : null}
            {k % 2 ? <Circle cx={36 + k * 64} cy={48} r={5} fill={colors.muted} /> : null}
          </G>
        ))}
        <T x={60} y={80} c={colors.hyper} s={9}>● bread</T>
        <T x={140} y={80} c={colors.gradient} s={9}>● butter</T>
        <T x={165} y={102} s={9}>lift = P(butter | bread) ÷ P(butter)</T>
      </G>
    ),
  },
  arima: {
    label: 'A series where each new point is predicted from the previous points, shown by arrows from the past',
    h: 110,
    render: () => {
      const s = series(12, 201, (i) => 60 + 20 * Math.sin(i / 2), 5).map((v, i) => [20 + i * 24, v] as [number, number]);
      const last = s[s.length - 1];
      const nx = last[0] + 26;
      return (
        <G>
          <Path d={line(s)} stroke={colors.ink} strokeWidth={2} fill="none" />
          {s.map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={3} fill={colors.ink} />)}
          <Path d={`M${s[s.length - 2][0]} ${s[s.length - 2][1] - 8} Q${nx - 20} 10 ${nx} ${last[1] - 6}`} stroke={colors.hyper} fill="none" />
          <Arrow x1={last[0]} y1={last[1]} x2={nx} y2={last[1] + 4} c={colors.gradient} />
          <Circle cx={nx} cy={last[1] + 4} r={5} fill="none" stroke={colors.param} strokeWidth={2} />
          <T x={165} y={106} s={9}>next = constant + φ × recent values + past surprises</T>
        </G>
      );
    },
  },
  'forecast-evaluation': {
    label: 'Actual values and forecasts side by side, with the gaps marked as errors',
    h: 110,
    render: () => {
      const a = [60, 72, 55, 80, 66, 75];
      const f = [64, 66, 60, 70, 68, 78];
      const Y = (v: number) => 88 - (v - 52) * 2.4;
      return (
        <G>
          {a.map((v, i) => (
            <G key={i}>
              <Line x1={30 + i * 50} x2={30 + i * 50} y1={Y(v)} y2={Y(f[i])} stroke={colors.op} strokeWidth={2} />
              <Circle cx={30 + i * 50} cy={Y(v)} r={5} fill={colors.ink} />
              <Circle cx={30 + i * 50} cy={Y(f[i])} r={5} fill="none" stroke={colors.hyper} strokeWidth={2} />
            </G>
          ))}
          <T x={12} y={104} c={colors.ink} s={9} a="start">● actual</T>
          <T x={90} y={104} c={colors.hyper} s={9} a="start">○ forecast</T>
          <T x={318} y={104} c={colors.op} s={9} a="end">| error</T>
        </G>
      );
    },
  },
  'deep-forecasting': {
    label: 'Millions of series pre-train one big model, which then forecasts a brand-new series',
    h: 110,
    render: () => (
      <G>
        {[0, 1, 2, 3].map((i) => (
          <Path key={i} d={line(series(10, 210 + i, (k) => 20 + i * 18 - k * 0.5, 4).map((v, k) => [10 + k * 7, v] as [number, number]))} stroke={colors.muted} strokeWidth={1.2} fill="none" />
        ))}
        <T x={8} y={100} s={9} a="start">millions of series</T>
        <Arrow x1={84} y1={50} x2={110} y2={50} />
        <Box x={112} y={34} w={112} h={32} label="foundation model" c={colors.param} />
        <Arrow x1={224} y1={50} x2={238} y2={50} />
        <Path d={line(series(8, 220, (k) => 60 - k * 2, 3).map((v, k) => [240 + k * 6, v] as [number, number]))} stroke={colors.ink} strokeWidth={1.5} fill="none" />
        <Path d={`M282 ${46} L318 ${38}`} stroke={colors.gradient} strokeWidth={2} strokeDasharray="4 3" />
        <T x={322} y={100} c={colors.gradient} s={9} a="end">new series, no training</T>
      </G>
    ),
  },
  'experiment-design': {
    label: 'Steps of a good experiment: hypothesis, metric, sample size, randomise, run full weeks, analyse as planned',
    h: 100,
    render: () => <Flow items={[['idea', colors.hyper], ['metric', colors.hyper], ['size', colors.hyper], ['random', colors.param], ['run', colors.gradient]]} w={56} gap={10} x0={6} />,
  },
  'when-not-ml': {
    label: 'A decision path: if a simple rule or query answers it, stop there before building a model',
    h: 120,
    render: () => (
      <G>
        <Box x={8} y={14} w={150} h={26} label="does a rule work?" c={colors.hyper} />
        <Arrow x1={158} y1={27} x2={196} y2={27} c={colors.good} />
        <Box x={198} y={14} w={124} h={26} label="use the rule" c={colors.good} />
        <Arrow x1={83} y1={40} x2={83} y2={64} c={colors.op} />
        <Box x={8} y={64} w={150} h={26} label="enough data?" c={colors.hyper} />
        <Arrow x1={158} y1={77} x2={196} y2={77} c={colors.op} />
        <Box x={198} y={64} w={124} h={26} label="collect first" c={colors.op} />
        <T x={176} y={20} c={colors.good} s={8}>yes</T>
        <T x={92} y={56} c={colors.op} s={8} a="start">no</T>
        <T x={176} y={70} c={colors.op} s={8}>no</T>
        <T x={83} y={110} s={9}>only then: a model</T>
      </G>
    ),
  },
  'data-quality': {
    label: 'A checklist of data tests with ticks for passing and a cross for a failing duplicate check',
    h: 132,
    render: () => (
      <G>
        {[
          ['no duplicate keys', false],
          ['no nulls in user_id', true],
          ['row count within 10%', true],
          ['data arrived today', true],
        ].map(([t, ok], i) => (
          <G key={t as string}>
            <Rect x={30} y={10 + i * 26} width={270} height={22} rx={4} fill={colors.bg} stroke={ok ? colors.border : colors.op} />
            <T x={50} y={25 + i * 26} c={ok ? colors.good : colors.op} s={11}>{ok ? '✓' : '✗'}</T>
            <T x={70} y={25 + i * 26} c={colors.inkSoft} s={10} a="start">{t as string}</T>
          </G>
        ))}
        <T x={165} y={126} c={colors.op} s={9}>stop the pipeline before the dashboard is wrong</T>
      </G>
    ),
  },
  spark: {
    label: 'A big dataset split into partitions, each processed by a different worker, then combined',
    h: 120,
    render: () => (
      <G>
        <Rect x={10} y={20} width={60} height={80} rx={6} fill={colors.param} opacity={0.4} />
        <T x={40} y={64} c={colors.ink} s={10}>data</T>
        {[0, 1, 2, 3].map((i) => (
          <G key={i}>
            <Arrow x1={70} y1={60} x2={110} y2={22 + i * 26} c={colors.borderStrong} w={1.2} />
            <Box x={112} y={12 + i * 26} w={86} h={20} label={`worker ${i + 1}`} c={colors.hyper} />
            <Arrow x1={198} y1={22 + i * 26} x2={240} y2={60} c={colors.borderStrong} w={1.2} />
          </G>
        ))}
        <Box x={242} y={46} w={80} h={28} label="combine" c={colors.gradient} />
      </G>
    ),
  },
  serving: {
    label: 'Batch serving scores everyone overnight into a table; real-time serving answers each request as it arrives',
    h: 120,
    render: () => (
      <G>
        <T x={80} y={16} c={colors.hyper} s={10}>batch</T>
        <Box x={10} y={26} w={60} h={26} label="model" c={colors.param} />
        <Arrow x1={70} y1={39} x2={92} y2={39} />
        <Box x={94} y={26} w={64} h={26} label="table" c={colors.hyper} />
        <T x={84} y={74} s={9}>nightly: cheap, simple</T>
        <T x={250} y={16} c={colors.gradient} s={10}>real-time</T>
        <Box x={176} y={26} w={56} h={26} label="app" c={colors.muted} />
        <Path d="M232 34 L262 34" stroke={colors.inkSoft} strokeWidth={1.5} />
        <Arrow x1={232} y1={34} x2={264} y2={34} w={1.5} />
        <Box x={266} y={26} w={56} h={26} label="API" c={colors.gradient} />
        <Arrow x1={266} y1={46} x2={232} y2={46} c={colors.gradient} w={1.5} />
        <T x={250} y={74} s={9}>per request: fresh</T>
      </G>
    ),
  },
  prompting: {
    label: 'A briefing card with sections for context, task, constraints, format and examples',
    h: 130,
    render: () => (
      <G>
        <Rect x={60} y={8} width={210} height={114} rx={10} fill={colors.bg} stroke={colors.param} />
        {[
          ['context', 'who it’s for, why'],
          ['task', 'tag comments by theme'],
          ['constraints', 'use only these 6 tags'],
          ['format', 'JSON, one line each'],
          ['examples', '3 labelled samples'],
        ].map(([a, b], i) => (
          <G key={a}>
            <T x={74} y={30 + i * 20} c={colors.hyper} s={9} a="start">{a}</T>
            <T x={152} y={30 + i * 20} c={colors.inkSoft} s={9} a="start">{b}</T>
          </G>
        ))}
      </G>
    ),
  },
};

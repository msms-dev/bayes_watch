import React from 'react';
import { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens.ts';
import { mulberry32 as random } from '../engine/random.ts';
import { Arrow, line, series, T } from './drawn.tsx';

// Drawn "Unpack it" pictures for concepts that also have a playground.
// Keyed by playground id: concepts sharing a playground share a picture,
// and the playground lets you move it.

type Pic = { label: string; h?: number; render: () => React.ReactNode };

const curve = (f: (x: number) => number, x0: number, x1: number, n = 70): [number, number][] =>
  Array.from({ length: n }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / (n - 1);
    return [x, f(x)] as [number, number];
  });
const bell = (x: number, mu: number, sd: number, h: number, base: number) => base - h * Math.exp(-0.5 * ((x - mu) / sd) ** 2);
const Axis = ({ base = 100 }: { base?: number }) => <Line x1={10} x2={320} y1={base} y2={base} stroke={colors.borderStrong} />;
const dots = (seed: number, n: number, f: (r: () => number, i: number) => [number, number], c: string, rad = 3) => {
  const r = random(seed);
  return Array.from({ length: n }, (_, i) => {
    const [x, y] = f(r, i);
    return <Circle key={i} cx={x} cy={y} r={rad} fill={c} opacity={0.85} />;
  });
};

export const byPlayground: Record<string, Pic> = {
  'straight-line': {
    label: 'A straight line rising across a grid, with its slope shown as a step right and a step up',
    h: 120,
    render: () => (
      <G>
        <Line x1={20} y1={100} x2={310} y2={20} stroke={colors.param} strokeWidth={2.5} />
        <Path d="M120 72.4 L200 72.4 L200 50.3" stroke={colors.hyper} strokeWidth={2} fill="none" strokeDasharray="4 3" />
        <T x={160} y={86} c={colors.hyper} s={9}>across 1</T>
        <T x={206} y={64} c={colors.hyper} s={9} a="start">up m (slope)</T>
        <Circle cx={20} cy={100} r={5} fill={colors.gradient} />
        <T x={26} y={114} c={colors.gradient} s={9} a="start">starts at c (intercept)</T>
      </G>
    ),
  },
  tangent: {
    label: 'A curve with a straight tangent line touching it at one point, showing the slope there',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => 105 - ((x - 20) / 290) ** 2 * 95, 20, 310))} stroke={colors.ink} strokeWidth={2.5} fill="none" />
        <Line x1={110} y1={113} x2={300} y2={37} stroke={colors.gradient} strokeWidth={2} />
        <Circle cx={200} cy={77} r={5} fill={colors.param} />
        <T x={196} y={98} c={colors.gradient} s={9} a="start">tangent: slope right here</T>
      </G>
    ),
  },
  area: {
    label: 'The area under a curve filled in with thin rectangles that add up to the total',
    h: 120,
    render: () => {
      const f = (x: number) => 100 - 70 * Math.sin(((x - 20) / 290) * Math.PI);
      return (
        <G>
          {Array.from({ length: 14 }, (_, i) => {
            const x = 20 + i * 20.7;
            const y = f(x + 10);
            return <Rect key={i} x={x} y={y} width={19.7} height={100 - y} fill={colors.gradient} opacity={0.35} />;
          })}
          <Path d={line(curve(f, 20, 310))} stroke={colors.ink} strokeWidth={2.5} fill="none" />
          <Axis />
          <T x={165} y={116} s={9}>thinner slices → exact area</T>
        </G>
      );
    },
  },
  compound: {
    label: 'A curve that starts slowly and then shoots up, as growth builds on growth',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => 100 - 90 * (Math.exp((x - 20) / 75) - 1) / (Math.exp(290 / 75) - 1), 20, 310))} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Line x1={20} y1={100} x2={310} y2={72} stroke={colors.muted} strokeDasharray="4 3" />
        <T x={300} y={86} s={9} a="end">steady growth</T>
        <T x={250} y={20} c={colors.hyper} s={9} a="end">compounding</T>
        <Axis />
      </G>
    ),
  },
  'log-scale': {
    label: 'Two axes: on a normal scale steps add, on a log scale each step multiplies by ten',
    h: 118,
    render: () => (
      <G>
        <Line x1={20} x2={310} y1={30} y2={30} stroke={colors.borderStrong} />
        {[0, 1, 2, 3, 4].map((i) => (
          <G key={'a' + i}>
            <Line x1={20 + i * 72} x2={20 + i * 72} y1={25} y2={35} stroke={colors.param} />
            <T x={20 + i * 72} y={18} c={colors.param} s={9}>{String(i * 250)}</T>
          </G>
        ))}
        <T x={165} y={50} c={colors.param} s={9}>linear: +250 each step</T>
        <Line x1={20} x2={310} y1={74} y2={74} stroke={colors.borderStrong} />
        {[1, 10, 100, 1000, '10k'].map((v, i) => (
          <G key={'b' + i}>
            <Line x1={20 + i * 72} x2={20 + i * 72} y1={69} y2={79} stroke={colors.gradient} />
            <T x={20 + i * 72} y={92} c={colors.gradient} s={9}>{String(v)}</T>
          </G>
        ))}
        <T x={165} y={110} c={colors.gradient} s={9}>log: ×10 each step</T>
      </G>
    ),
  },
  distance: {
    label: 'Two points joined by a straight line, with the horizontal and vertical differences forming a right triangle',
    h: 120,
    render: () => (
      <G>
        <Path d="M60 100 L260 100 L260 25" stroke={colors.hyper} strokeWidth={2} fill="none" strokeDasharray="4 3" />
        <Line x1={60} y1={100} x2={260} y2={25} stroke={colors.param} strokeWidth={2.5} />
        <Circle cx={60} cy={100} r={6} fill={colors.gradient} />
        <Circle cx={260} cy={25} r={6} fill={colors.gradient} />
        <T x={160} y={114} c={colors.hyper} s={9}>Δx</T>
        <T x={272} y={66} c={colors.hyper} s={9} a="start">Δy</T>
        <T x={140} y={54} c={colors.param} s={9}>√(Δx² + Δy²)</T>
      </G>
    ),
  },
  'mean-median': {
    label: 'A row of values with one huge outlier: the mean is pulled towards it while the median stays put',
    h: 110,
    render: () => (
      <G>
        <Line x1={10} x2={320} y1={60} y2={60} stroke={colors.borderStrong} />
        {[30, 45, 55, 62, 70, 82, 300].map((x, i) => <Circle key={i} cx={x} cy={60} r={6} fill={i === 6 ? colors.op : colors.ink} />)}
        <Line x1={62} x2={62} y1={34} y2={86} stroke={colors.gradient} strokeWidth={2} />
        <T x={62} y={28} c={colors.gradient} s={9}>median</T>
        <Line x1={92} x2={92} y1={34} y2={86} stroke={colors.hyper} strokeWidth={2} />
        <T x={98} y={100} c={colors.hyper} s={9} a="start">mean: dragged by the outlier</T>
        <T x={300} y={44} c={colors.op} s={9}>outlier</T>
      </G>
    ),
  },
  spread: {
    label: 'Two groups with the same average: one tightly bunched, one widely spread',
    h: 110,
    render: () => (
      <G>
        {dots(301, 20, (r) => [165 + (r() - 0.5) * 40, 34 + (r() - 0.5) * 12], colors.gradient)}
        {dots(302, 20, (r) => [165 + (r() - 0.5) * 270, 78 + (r() - 0.5) * 12], colors.hyper)}
        <Line x1={165} x2={165} y1={14} y2={96} stroke={colors.borderStrong} strokeDasharray="3 3" />
        <T x={318} y={38} c={colors.gradient} s={9} a="end">small SD</T>
        <T x={318} y={102} c={colors.hyper} s={9} a="end">large SD</T>
      </G>
    ),
  },
  skew: {
    label: 'A right-skewed distribution with a long tail; mode, median and mean marked in that order',
    h: 120,
    render: () => {
      const f = (x: number) => {
        const t = (x - 20) / 60;
        return t <= 0 ? 100 : 100 - 80 * t * Math.exp(1 - t);
      };
      return (
        <G>
          <Path d={line(curve(f, 20, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
          <Axis />
          {[
            [80, 'mode', colors.ink],
            [122, 'median', colors.gradient],
            [166, 'mean', colors.hyper],
          ].map(([x, t, c]) => (
            <G key={t as string}>
              <Line x1={x as number} x2={x as number} y1={20} y2={100} stroke={c as string} strokeDasharray="3 3" />
              <T x={x as number} y={114} c={c as string} s={9}>{t as string}</T>
            </G>
          ))}
          <T x={300} y={84} s={9} a="end">long right tail →</T>
        </G>
      );
    },
  },
  'z-score': {
    label: 'A bell curve marked in standard deviations, with one point far out at three standard deviations',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 150, 36, 80, 100), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Axis />
        {[-2, -1, 0, 1, 2, 3].map((k) => (
          <G key={k}>
            <Line x1={150 + k * 36} x2={150 + k * 36} y1={96} y2={104} stroke={colors.borderStrong} />
            <T x={150 + k * 36} y={116} s={9}>{k > 0 ? `+${k}` : String(k)}</T>
          </G>
        ))}
        <Circle cx={258} cy={96} r={6} fill={colors.op} />
        <T x={258} y={84} c={colors.op} s={9}>z = 3: unusual</T>
      </G>
    ),
  },
  correlation: {
    label: 'Three scatter plots: strong positive, none, and strong negative correlation',
    h: 110,
    render: () => (
      <G>
        {dots(311, 22, (r) => {
          const t = r();
          return [14 + t * 86, 86 - t * 66 + (r() - 0.5) * 14];
        }, colors.gradient)}
        {dots(312, 22, (r) => [122 + r() * 86, 18 + r() * 70], colors.muted)}
        {dots(313, 22, (r) => {
          const t = r();
          return [230 + t * 86, 20 + t * 66 + (r() - 0.5) * 14];
        }, colors.op)}
        <T x={57} y={104} c={colors.gradient} s={9}>r ≈ +0.9</T>
        <T x={165} y={104} s={9}>r ≈ 0</T>
        <T x={273} y={104} c={colors.op} s={9}>r ≈ −0.9</T>
      </G>
    ),
  },
  birthday: {
    label: 'A curve of the chance of a shared birthday rising past 50% at just 23 people',
    h: 120,
    render: () => {
      const p = (n: number) => {
        let q = 1;
        for (let k = 0; k < n; k++) q *= (365 - k) / 365;
        return 1 - q;
      };
      const X = (n: number) => 20 + (n / 60) * 290;
      return (
        <G>
          <Path d={line(Array.from({ length: 61 }, (_, n) => [X(n), 100 - p(n) * 85] as [number, number]))} stroke={colors.param} strokeWidth={2.5} fill="none" />
          <Line x1={X(23)} x2={X(23)} y1={15} y2={100} stroke={colors.hyper} strokeDasharray="4 3" />
          <Line x1={20} x2={310} y1={57.5} y2={57.5} stroke={colors.borderStrong} strokeDasharray="3 3" />
          <T x={X(23) + 6} y={80} c={colors.hyper} s={9} a="start">23 people: 50%</T>
          <Axis />
          <T x={300} y={114} s={9} a="end">people in the room →</T>
        </G>
      );
    },
  },
  'bayes-grid': {
    label: 'A prior belief, multiplied by the evidence, gives a posterior that has shifted towards the evidence',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 100, 45, 50, 100), 10, 320))} stroke={colors.hyper} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bell(x, 220, 40, 60, 100), 10, 320))} stroke={colors.gradient} strokeWidth={2} fill="none" strokeDasharray="4 3" />
        <Path d={line(curve((x) => bell(x, 170, 30, 85, 100), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Axis />
        <T x={60} y={60} c={colors.hyper} s={9}>prior</T>
        <T x={270} y={50} c={colors.gradient} s={9}>evidence</T>
        <T x={170} y={10} c={colors.param} s={9}>posterior</T>
      </G>
    ),
  },
  'beta-binomial': {
    label: 'Belief about a rate starts as a wide curve, then narrows around the observed rate as data arrives',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 140, 70, 25, 100), 20, 310))} stroke={colors.muted} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bell(x, 190, 30, 55, 100), 20, 310))} stroke={colors.hyper} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => bell(x, 200, 12, 88, 100), 20, 310))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Axis />
        <T x={20} y={114} s={9} a="start">0%</T>
        <T x={310} y={114} s={9} a="end">100%</T>
        <T x={60} y={72} s={9}>prior</T>
        <T x={140} y={52} c={colors.hyper} s={9}>10 views</T>
        <T x={240} y={20} c={colors.gradient} s={9} a="start">1,000 views</T>
      </G>
    ),
  },
  poisson: {
    label: 'Bars for the chance of 0, 1, 2 and more events in a period, peaking around the average rate',
    h: 120,
    render: () => {
      const lam = 3;
      let p = Math.exp(-lam);
      return (
        <G>
          {Array.from({ length: 11 }, (_, k) => {
            if (k > 0) p = (p * lam) / k;
            return (
              <G key={k}>
                <Rect x={24 + k * 27} y={100 - p * 360} width={20} height={p * 360} rx={2} fill={colors.param} />
                <T x={34 + k * 27} y={114} s={9}>{String(k)}</T>
              </G>
            );
          })}
          <T x={318} y={16} s={9} a="end">λ = 3 per hour</T>
        </G>
      );
    },
  },
  normal: {
    label: 'A bell curve with the middle 68% and 95% bands shaded',
    h: 120,
    render: () => {
      const f = (x: number) => bell(x, 165, 40, 85, 100);
      const band = (a: number, b: number) => line([[a, 100], ...curve(f, a, b, 30), [b, 100]]) + 'Z';
      return (
        <G>
          <Path d={band(85, 245)} fill={colors.gradient} opacity={0.15} />
          <Path d={band(125, 205)} fill={colors.gradient} opacity={0.3} />
          <Path d={line(curve(f, 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
          <Axis />
          <T x={165} y={70} c={colors.ink} s={9}>68%</T>
          <T x={232} y={94} c={colors.gradient} s={9}>95%</T>
          <T x={165} y={114} s={9}>mean ± 1 SD, ± 2 SD</T>
        </G>
      );
    },
  },
  binomial: {
    label: 'Bars for the number of successes out of ten tries, centred around the expected count',
    h: 120,
    render: () => {
      const n = 10;
      const q = 0.3;
      const c = (k: number) => {
        let r = 1;
        for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
        return r;
      };
      return (
        <G>
          {Array.from({ length: 11 }, (_, k) => {
            const p = c(k) * q ** k * (1 - q) ** (n - k);
            return (
              <G key={k}>
                <Rect x={24 + k * 27} y={100 - p * 320} width={20} height={p * 320} rx={2} fill={colors.hyper} />
                <T x={34 + k * 27} y={114} s={9}>{String(k)}</T>
              </G>
            );
          })}
          <T x={318} y={16} s={9} a="end">10 tries, 30% each</T>
        </G>
      );
    },
  },
  lln: {
    label: 'A running average that swings wildly at first and settles onto the true value as trials pile up',
    h: 120,
    render: () => {
      const r = random(321);
      let sum = 0;
      const pts: [number, number][] = [];
      for (let i = 1; i <= 120; i++) {
        sum += r() < 0.5 ? 1 : 0;
        pts.push([15 + i * 2.5, 100 - (sum / i) * 85]);
      }
      return (
        <G>
          <Line x1={10} x2={320} y1={57.5} y2={57.5} stroke={colors.hyper} strokeDasharray="4 3" />
          <Path d={line(pts)} stroke={colors.param} strokeWidth={2} fill="none" />
          <T x={318} y={50} c={colors.hyper} s={9} a="end">true value 50%</T>
          <T x={318} y={114} s={9} a="end">number of trials →</T>
        </G>
      );
    },
  },
  clt: {
    label: 'A lopsided population on the left; the averages of many samples from it form a bell curve on the right',
    h: 120,
    render: () => (
      <G>
        {[60, 30, 16, 9, 6, 4, 3, 2].map((h, i) => <Rect key={i} x={14 + i * 16} y={95 - h} width={14} height={h} rx={1} fill={colors.hyper} />)}
        <T x={75} y={112} c={colors.hyper} s={9}>population: skewed</T>
        <Arrow x1={150} y1={60} x2={182} y2={60} />
        <Path d={line(curve((x) => bell(x, 255, 22, 75, 95), 190, 320))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <T x={255} y={112} c={colors.gradient} s={9}>sample means: bell</T>
      </G>
    ),
  },
  'ci-coverage': {
    label: 'Twenty intervals from repeated samples; most cross the true value line, one misses',
    h: 130,
    render: () => {
      const r = random(331);
      return (
        <G>
          <Line x1={165} x2={165} y1={6} y2={118} stroke={colors.hyper} strokeWidth={2} />
          {Array.from({ length: 20 }, (_, i) => {
            const c = 165 + (r() - 0.5) * 70 + (i === 13 ? 80 : 0);
            const miss = Math.abs(c - 165) > 40;
            return <Line key={i} x1={c - 40} x2={c + 40} y1={10 + i * 5.4} y2={10 + i * 5.4} stroke={miss ? colors.op : colors.gradient} strokeWidth={2.5} />;
          })}
          <T x={165} y={128} s={9}>95% of intervals catch the true value</T>
        </G>
      );
    },
  },
  'ab-test': {
    label: 'Two overlapping bell curves for variants A and B; the gap between their centres is the effect',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 140, 30, 80, 100), 10, 320))} stroke={colors.muted} strokeWidth={2.5} fill="none" />
        <Path d={line(curve((x) => bell(x, 190, 30, 80, 100), 10, 320))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Axis />
        <Line x1={140} x2={190} y1={14} y2={14} stroke={colors.hyper} strokeWidth={2} />
        <T x={165} y={10} c={colors.hyper} s={9}>effect</T>
        <T x={110} y={114} s={9}>A (control)</T>
        <T x={225} y={114} c={colors.gradient} s={9}>B (variant)</T>
      </G>
    ),
  },
  'multiple-testing': {
    label: 'Twenty tests with no real effect; one crosses the significance line by chance',
    h: 120,
    render: () => {
      const r = random(341);
      return (
        <G>
          <Line x1={10} x2={320} y1={30} y2={30} stroke={colors.op} strokeDasharray="4 3" />
          <T x={318} y={24} c={colors.op} s={9} a="end">{'p < 0.05'}</T>
          {Array.from({ length: 20 }, (_, i) => {
            const h = i === 11 ? 76 : 15 + r() * 50;
            return <Rect key={i} x={14 + i * 15.3} y={100 - h} width={11} height={h} rx={2} fill={i === 11 ? colors.op : colors.borderStrong} />;
          })}
          <T x={165} y={116} s={9}>test 20 things and expect about one false winner</T>
        </G>
      );
    },
  },
  'dot-product': {
    label: 'Two arrows from the same point; the dot product is large when they point the same way and zero at right angles',
    h: 120,
    render: () => (
      <G>
        <Arrow x1={40} y1={100} x2={130} y2={40} c={colors.param} w={2.5} />
        <Arrow x1={40} y1={100} x2={150} y2={70} c={colors.hyper} w={2.5} />
        <T x={95} y={116} c={colors.good} s={9}>same way: large</T>
        <Arrow x1={210} y1={100} x2={210} y2={30} c={colors.param} w={2.5} />
        <Arrow x1={210} y1={100} x2={300} y2={100} c={colors.hyper} w={2.5} />
        <T x={260} y={116} c={colors.muted} s={9}>right angle: 0</T>
      </G>
    ),
  },
  matrix: {
    label: 'A grid of squares stretched and tilted by a matrix into a grid of parallelograms',
    h: 120,
    render: () => {
      const g: React.ReactNode[] = [];
      const P = (u: number, v: number) => [190 + 24 * u + 12 * v, 100 - 20 * v] as const;
      for (let i = 0; i <= 4; i++) {
        g.push(<Line key={'h' + i} x1={20} x2={100} y1={20 + i * 20} y2={20 + i * 20} stroke={colors.borderStrong} />);
        g.push(<Line key={'v' + i} x1={20 + i * 20} x2={20 + i * 20} y1={20} y2={100} stroke={colors.borderStrong} />);
        const [a1, b1] = P(0, i);
        const [a2, b2] = P(4, i);
        g.push(<Line key={'H' + i} x1={a1} y1={b1} x2={a2} y2={b2} stroke={colors.gradient} />);
        const [c1, d1] = P(i, 0);
        const [c2, d2] = P(i, 4);
        g.push(<Line key={'V' + i} x1={c1} y1={d1} x2={c2} y2={d2} stroke={colors.gradient} />);
      }
      return (
        <G>
          {g}
          <Arrow x1={112} y1={60} x2={170} y2={60} />
          <T x={141} y={50} c={colors.op} s={10}>A</T>
          <T x={255} y={114} c={colors.gradient} s={9}>stretched and sheared</T>
        </G>
      );
    },
  },
  overfit: {
    label: 'Training error keeps falling as complexity grows, while validation error falls then rises',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => 20 + 75 * (1 - Math.exp(-(x - 20) / 70)), 20, 310))} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
        <Path d={line(curve((x) => 20 + 60 * (1 - Math.exp(-(x - 20) / 60)) - ((x - 140) / 170) ** 2 * 60 * (x > 140 ? 1 : 0), 20, 310))} stroke={colors.op} strokeWidth={2.5} fill="none" />
        <Line x1={140} x2={140} y1={10} y2={104} stroke={colors.hyper} strokeDasharray="4 3" />
        <T x={146} y={20} c={colors.hyper} s={9} a="start">sweet spot</T>
        <T x={310} y={88} c={colors.gradient} s={9} a="end">training error</T>
        <T x={310} y={48} c={colors.op} s={9} a="end">validation error</T>
        <T x={165} y={116} s={9}>model complexity →</T>
      </G>
    ),
  },
  regression: {
    label: 'Scattered points with a best-fit line through the middle of them',
    h: 120,
    render: () => (
      <G>
        {dots(351, 30, (r) => {
          const x = 20 + r() * 290;
          return [x, 100 - (x - 20) * 0.25 + (r() - 0.5) * 30];
        }, colors.ink)}
        <Line x1={20} y1={100} x2={310} y2={27.5} stroke={colors.param} strokeWidth={2.5} />
        <T x={318} y={114} c={colors.param} s={9} a="end">least squares: smallest total squared miss</T>
      </G>
    ),
  },
  logistic: {
    label: 'An S-shaped curve squashing scores into probabilities between 0 and 1, with yes and no points at the top and bottom',
    h: 120,
    render: () => (
      <G>
        {dots(361, 16, (r) => [20 + r() * 150, 96], colors.op)}
        {dots(362, 16, (r) => [160 + r() * 150, 16], colors.gradient)}
        <Path d={line(curve((x) => 96 - 80 / (1 + Math.exp(-(x - 165) / 22)), 10, 320))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Line x1={10} x2={320} y1={56} y2={56} stroke={colors.borderStrong} strokeDasharray="3 3" />
        <T x={14} y={52} s={9} a="start">0.5</T>
        <T x={318} y={114} s={9} a="end">score →</T>
      </G>
    ),
  },
  threshold: {
    label: 'Scores for negatives and positives overlap; a threshold line splits them into four outcomes',
    h: 120,
    render: () => {
      const f1 = (x: number) => bell(x, 120, 35, 75, 100);
      const f2 = (x: number) => bell(x, 210, 35, 75, 100);
      const t = 175;
      return (
        <G>
          <Path d={line([[t, 100], ...curve(f1, t, 320, 30), [320, 100]]) + 'Z'} fill={colors.op} opacity={0.4} />
          <Path d={line([[10, 100], ...curve(f2, 10, t, 30), [t, 100]]) + 'Z'} fill={colors.hyper} opacity={0.4} />
          <Path d={line(curve(f1, 10, 320))} stroke={colors.muted} strokeWidth={2} fill="none" />
          <Path d={line(curve(f2, 10, 320))} stroke={colors.gradient} strokeWidth={2} fill="none" />
          <Line x1={t} x2={t} y1={10} y2={104} stroke={colors.ink} strokeWidth={2} />
          <T x={t} y={10} c={colors.ink} s={9}>threshold</T>
          <T x={60} y={114} s={9}>negatives</T>
          <T x={270} y={114} c={colors.gradient} s={9}>positives</T>
          <T x={210} y={92} c={colors.op} s={8}>FP</T>
          <T x={150} y={92} c={colors.hyper} s={8}>FN</T>
        </G>
      );
    },
  },
  kmeans: {
    label: 'Three clusters of points, each with its centre marked by a cross',
    h: 120,
    render: () => {
      const centres: [number, number, string][] = [
        [70, 40, colors.hyper],
        [230, 35, colors.gradient],
        [160, 82, colors.op],
      ];
      return (
        <G>
          {centres.map(([cx, cy, c], k) => (
            <G key={k}>
              {dots(371 + k, 16, (r) => [cx + (r() - 0.5) * 70, cy + (r() - 0.5) * 30], c)}
              <Path d={`M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx - 7} ${cy + 7} L${cx + 7} ${cy - 7}`} stroke={colors.ink} strokeWidth={3} />
            </G>
          ))}
          <T x={318} y={116} s={9} a="end">assign to nearest centre, move centres, repeat</T>
        </G>
      );
    },
  },
  'gradient-descent': {
    label: 'A ball stepping down a bowl-shaped loss curve towards the lowest point',
    h: 120,
    render: () => (
      <G>
        <Path d="M20 10 Q165 190 310 10" fill="none" stroke={colors.ink} strokeWidth={2.5} />
        {[
          [44, 34, 0.3],
          [78, 62, 0.5],
          [108, 80, 0.7],
          [134, 91, 1],
        ].map(([x, y, o], i) => <Circle key={i} cx={x} cy={y} r={6} fill={colors.param} opacity={o} />)}
        <Circle cx={165} cy={100} r={4} fill="none" stroke={colors.gradient} strokeWidth={2} />
        <T x={318} y={114} s={9} a="end">each step goes downhill; momentum adds speed</T>
      </G>
    ),
  },
  did: {
    label: 'Treated and control lines run parallel before a change; afterwards the treated line jumps above the dashed counterfactual',
    h: 120,
    render: () => (
      <G>
        <Line x1={165} x2={165} y1={8} y2={108} stroke={colors.borderStrong} strokeDasharray="3 3" />
        <Path d="M20 90 L165 70 L310 50" stroke={colors.muted} strokeWidth={2.5} fill="none" />
        <Path d="M20 60 L165 40" stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Path d="M165 40 L310 20" stroke={colors.hyper} strokeWidth={1.5} strokeDasharray="5 4" fill="none" />
        <Path d="M165 40 L310 4" stroke={colors.hyper} strokeWidth={2.5} fill="none" />
        <Line x1={300} x2={300} y1={7} y2={21} stroke={colors.param} strokeWidth={3} />
        <T x={294} y={36} c={colors.param} s={9} a="end">effect</T>
        <T x={20} y={52} c={colors.hyper} s={9} a="start">treated</T>
        <T x={20} y={104} s={9} a="start">control</T>
        <T x={170} y={104} s={9} a="start">change</T>
      </G>
    ),
  },
  seasonality: {
    label: 'A series made of a rising trend plus a repeating weekly wave plus small noise',
    h: 120,
    render: () => {
      const s = series(70, 381, (i) => 90 - i * 0.6 - 14 * Math.sin((i * 2 * Math.PI) / 7), 3).map((v, i) => [12 + i * 4.4, v] as [number, number]);
      return (
        <G>
          <Path d={line(s)} stroke={colors.ink} strokeWidth={1.8} fill="none" />
          <Line x1={12} y1={90} x2={316} y2={48.6} stroke={colors.hyper} strokeWidth={2} strokeDasharray="5 4" />
          <T x={318} y={114} c={colors.hyper} s={9} a="end">trend + weekly cycle + noise</T>
        </G>
      );
    },
  },
};

// A few concepts get their own picture rather than their playground's.
export const playgroundOverrides: Record<string, Pic> = {
  'pmf-pdf-cdf': {
    label: 'Bars of individual probabilities on the left and the rising staircase of cumulative probability on the right',
    h: 120,
    render: () => {
      const p = [0.1, 0.2, 0.3, 0.25, 0.15];
      let acc = 0;
      return (
        <G>
          {p.map((v, i) => <Rect key={i} x={20 + i * 26} y={100 - v * 230} width={20} height={v * 230} rx={2} fill={colors.hyper} />)}
          <T x={80} y={114} c={colors.hyper} s={9}>PMF: each value</T>
          {p.map((v, i) => {
            acc += v;
            return <Rect key={'c' + i} x={190 + i * 26} y={100 - acc * 85} width={20} height={acc * 85} rx={2} fill={colors.gradient} opacity={0.8} />;
          })}
          <T x={250} y={114} c={colors.gradient} s={9}>CDF: up to here</T>
        </G>
      );
    },
  },
  'heavy-tails': {
    label: 'A normal curve whose tails vanish quickly next to a heavy-tailed curve whose tail stays fat far out',
    h: 120,
    render: () => (
      <G>
        <Path d={line(curve((x) => bell(x, 60, 22, 85, 100), 10, 320))} stroke={colors.muted} strokeWidth={2} fill="none" />
        <Path d={line(curve((x) => 100 - 85 / (1 + ((x - 60) / 22) ** 2), 10, 320))} stroke={colors.op} strokeWidth={2.5} fill="none" />
        <Axis />
        <T x={300} y={80} c={colors.op} s={9} a="end">heavy tail: giants happen</T>
        <T x={150} y={60} s={9} a="start">normal tail: gone</T>
      </G>
    ),
  },
  'anomaly-detection': {
    label: 'A dense cloud of normal points with a few isolated points far away flagged as anomalies',
    h: 120,
    render: () => (
      <G>
        {dots(391, 60, (r) => [150 + (r() - 0.5) * 120, 60 + (r() - 0.5) * 60], colors.param)}
        {[
          [30, 20],
          [300, 100],
          [290, 18],
        ].map(([x, y], i) => (
          <G key={i}>
            <Circle cx={x} cy={y} r={5} fill={colors.op} />
            <Circle cx={x} cy={y} r={11} fill="none" stroke={colors.op} />
          </G>
        ))}
        <T x={165} y={116} c={colors.op} s={9}>easy to isolate = likely anomaly</T>
      </G>
    ),
  },
  'ts-anomalies': {
    label: 'A daily series with an expected band; one sudden drop falls far below it and is flagged',
    h: 120,
    render: () => {
      const exp = Array.from({ length: 40 }, (_, i) => [12 + i * 7.6, 50 - 12 * Math.sin((i * 2 * Math.PI) / 7)] as [number, number]);
      const r = random(401);
      const act = exp.map(([x, y], i) => [x, i === 28 ? 104 : y + (r() - 0.5) * 8] as [number, number]);
      return (
        <G>
          <Path d={line(exp)} stroke={colors.good} strokeOpacity={0.18} strokeWidth={24} fill="none" />
          <Path d={line(act)} stroke={colors.ink} strokeWidth={2} fill="none" />
          <Circle cx={act[28][0]} cy={act[28][1]} r={7} fill="none" stroke={colors.op} strokeWidth={2} />
          <T x={act[28][0] - 12} y={108} c={colors.op} s={9} a="end">outage?</T>
          <T x={14} y={14} c={colors.good} s={9} a="start">expected range</T>
        </G>
      );
    },
  },
  autocorrelation: {
    label: 'Bars of correlation at each lag, with peaks at lags 7 and 14 showing a weekly pattern',
    h: 120,
    render: () => (
      <G>
        <Line x1={10} x2={320} y1={70} y2={70} stroke={colors.borderStrong} />
        {Array.from({ length: 15 }, (_, k) => {
          const v = k === 0 ? 1 : 0.6 * Math.cos((k * 2 * Math.PI) / 7) * Math.exp(-k / 20);
          return <Rect key={k} x={20 + k * 20} y={v > 0 ? 70 - v * 60 : 70} width={10} height={Math.abs(v) * 60} rx={1} fill={k % 7 === 0 && k ? colors.hyper : colors.param} />;
        })}
        <T x={165} y={114} s={9}>lag (days) → peaks at 7 and 14: weekly cycle</T>
      </G>
    ),
  },
  covariance: {
    label: 'Points spread along a tilted ellipse; the tilt shows the two quantities move together',
    h: 120,
    render: () => (
      <G>
        {dots(411, 50, (r) => {
          const t = (r() - 0.5) * 2;
          const u = (r() - 0.5) * 2;
          return [165 + t * 110 + u * 18, 60 - t * 40 + u * 18];
        }, colors.param)}
        <T x={318} y={116} s={9} a="end">positive covariance: up together</T>
      </G>
    ),
  },
  'multivariate-normal': {
    label: 'Contour ellipses of a two-dimensional bell curve, tilted by correlation',
    h: 120,
    render: () => (
      <G>
        {[1, 0.7, 0.4].map((k) => (
          <Path
            key={k}
            d={line(Array.from({ length: 61 }, (_, i) => {
              const a = (i / 60) * Math.PI * 2;
              const x = 120 * k * Math.cos(a);
              const y = 40 * k * Math.sin(a);
              return [165 + x * 0.87 - y * 0.5, 60 - (x * 0.5 + y * 0.87) * 0.6] as [number, number];
            }))}
            stroke={colors.gradient}
            strokeOpacity={0.4 + (1 - k) * 0.8}
            strokeWidth={2}
            fill="none"
          />
        ))}
        <T x={318} y={116} s={9} a="end">tilt = covariance</T>
      </G>
    ),
  },
  glms: {
    label: 'Count data rising with a feature, fitted by a curve that bends upward and never goes below zero',
    h: 120,
    render: () => (
      <G>
        {dots(421, 30, (r) => {
          const x = 20 + r() * 290;
          const mu = Math.exp((x - 20) / 110);
          return [x, 100 - Math.round(mu + (r() - 0.5) * mu) * 6];
        }, colors.ink)}
        <Path d={line(curve((x) => 100 - Math.exp((x - 20) / 110) * 6, 20, 310))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <T x={318} y={114} c={colors.param} s={9} a="end">rate = e^(b₀ + b₁x)</T>
      </G>
    ),
  },
  'hierarchical-models': {
    label: 'Raw group estimates spread wide; shrunk estimates are pulled towards the overall average, small groups most',
    h: 120,
    render: () => (
      <G>
        <Line x1={165} x2={165} y1={10} y2={104} stroke={colors.hyper} strokeDasharray="4 3" />
        {[
          [40, 20, 0.7],
          [290, 40, 0.6],
          [100, 60, 0.2],
          [250, 80, 0.15],
        ].map(([x, y, s], i) => {
          const nx = x + (165 - x) * s;
          return (
            <G key={i}>
              <Circle cx={x} cy={y} r={5} fill={colors.muted} />
              <Arrow x1={x} y1={y} x2={nx} y2={y} c={colors.gradient} w={1.5} />
              <Circle cx={nx} cy={y} r={5} fill={colors.gradient} />
            </G>
          );
        })}
        <T x={165} y={116} c={colors.hyper} s={9}>overall average</T>
        <T x={8} y={10} s={8} a="start">small groups: pulled a lot</T>
        <T x={322} y={102} s={8} a="end">big groups: barely move</T>
      </G>
    ),
  },
};

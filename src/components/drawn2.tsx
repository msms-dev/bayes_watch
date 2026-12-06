import React from 'react';
import { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { colors } from '../theme/tokens.ts';
import { mulberry32 as random } from '../engine/random.ts';
import { Arrow, Box, drawn, line, Node, series, T } from './drawn.tsx';
import { drawn3 } from './drawn3.tsx';
import { drawn4 } from './drawn4.tsx';
import { byPlayground, playgroundOverrides } from './drawn5.tsx';

// Second batch of drawn "Unpack it" pictures.

const bell = (mu: number, sd: number, h: number, base: number, x0 = 10, x1 = 320): [number, number][] =>
  Array.from({ length: 80 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 79;
    return [x, base - h * Math.exp(-0.5 * ((x - mu) / sd) ** 2)] as [number, number];
  });

export const drawn2: Record<string, { label: string; h?: number; render: () => React.ReactNode }> = {
  'conditional-probability': {
    label: 'All users in a big box; the "watched on TV" group is zoomed into, and within it the share who finished',
    h: 144,
    render: () => (
      <G>
        <Rect x={10} y={10} width={150} height={110} rx={8} fill="none" stroke={colors.borderStrong} />
        <Rect x={20} y={40} width={60} height={70} rx={6} fill={colors.hyper} opacity={0.3} />
        <T x={85} y={28} s={9}>everyone</T>
        <T x={50} y={78} c={colors.hyper} s={9}>TV</T>
        <Arrow x1={84} y1={75} x2={178} y2={75} c={colors.inkSoft} />
        <Rect x={182} y={10} width={138} height={110} rx={8} fill={colors.hyper} opacity={0.15} stroke={colors.hyper} />
        <Rect x={182} y={10} width={96} height={110} rx={8} fill={colors.gradient} opacity={0.35} />
        <T x={230} y={68} c={colors.ink} s={10}>finished</T>
        <T x={165} y={138} c={colors.muted} s={9}>P(finished | TV): zoom in to TV first, then count</T>
      </G>
    ),
  },
  'regression-to-mean': {
    label: 'Titles that scored highest in week one score closer to average in week two',
    h: 130,
    render: () => {
      const r = random(21);
      const rows = Array.from({ length: 6 }, (_, i) => {
        const w1 = 20 + i * 18 + r() * 4;
        return [w1, 65 + (w1 - 65) * 0.45 + (r() - 0.5) * 6] as const;
      });
      return (
        <G>
          <Line x1={0} x2={330} y1={65} y2={65} stroke={colors.borderStrong} strokeDasharray="4 4" />
          <T x={326} y={60} s={9} a="end">average</T>
          {rows.map(([a, b], i) => (
            <G key={i}>
              <Line x1={90} x2={240} y1={a} y2={b} stroke={colors.inkSoft} strokeWidth={1} />
              <Circle cx={90} cy={a} r={5} fill={colors.hyper} />
              <Circle cx={240} cy={b} r={5} fill={colors.gradient} />
            </G>
          ))}
          <T x={90} y={126} c={colors.hyper} s={9}>week 1</T>
          <T x={240} y={126} c={colors.gradient} s={9}>week 2: pulled to the middle</T>
        </G>
      );
    },
  },
  'sampling-bias': {
    label: 'A population with many kinds of people, but the survey net only catches one corner',
    h: 142,
    render: () => {
      const r = random(13);
      const dots: React.ReactNode[] = [];
      for (let i = 0; i < 90; i++) {
        const x = 15 + r() * 300;
        const y = 12 + r() * 106;
        const c = x < 110 ? colors.hyper : x < 220 ? colors.param : colors.gradient;
        dots.push(<Circle key={i} cx={x} cy={y} r={3} fill={c} opacity={0.85} />);
      }
      return (
        <G>
          {dots}
          <Rect x={226} y={8} width={96} height={114} rx={10} fill="none" stroke={colors.op} strokeWidth={2.5} strokeDasharray="6 4" />
          <T x={274} y={137} c={colors.op} s={9}>who answered</T>
        </G>
      );
    },
  },
  bootstrapping: {
    label: 'One sample resampled with replacement many times, giving a spread of averages',
    h: 140,
    render: () => {
      const r = random(17);
      const vals = Array.from({ length: 300 }, () => {
        let s = 0;
        for (let k = 0; k < 6; k++) s += r();
        return s / 6;
      });
      const bins = new Array(20).fill(0);
      vals.forEach((v) => (bins[Math.min(19, Math.floor(((v - 0.2) / 0.6) * 20))] += 1));
      const max = Math.max(...bins);
      return (
        <G>
          <Rect x={10} y={14} width={90} height={26} rx={5} fill={colors.bg} stroke={colors.param} />
          <T x={55} y={31} c={colors.param} s={9}>your sample</T>
          <Arrow x1={100} y1={27} x2={124} y2={27} c={colors.borderStrong} w={1.5} />
          <T x={130} y={31} s={9} a="start">resample with replacement × 1,000</T>
          {bins.map((b, i) => (
            <Rect key={i} x={120 + i * 9.5} y={128 - (b / max) * 70} width={8} height={(b / max) * 70} rx={1} fill={colors.gradient} opacity={0.8} />
          ))}
          <T x={215} y={140 - 2} s={9}>spread of averages = uncertainty</T>
        </G>
      );
    },
  },
  'errors-power': {
    label: 'Two overlapping bell curves, no effect and real effect, with a cut-off line; the areas show false alarms and misses',
    h: 140,
    render: () => {
      const a = bell(120, 30, 95, 120);
      const b = bell(210, 30, 95, 120);
      const cut = 175;
      const tail = (pts: [number, number][], right: boolean) => {
        const sel = pts.filter(([x]) => (right ? x >= cut : x <= cut));
        if (!sel.length) return '';
        return line([[sel[0][0], 120], ...sel, [sel[sel.length - 1][0], 120]]) + 'Z';
      };
      return (
        <G>
          <Path d={tail(a, true)} fill={colors.op} opacity={0.5} />
          <Path d={tail(b, false)} fill={colors.hyper} opacity={0.45} />
          <Path d={line(a)} stroke={colors.muted} strokeWidth={2} fill="none" />
          <Path d={line(b)} stroke={colors.gradient} strokeWidth={2} fill="none" />
          <Line x1={cut} x2={cut} y1={10} y2={124} stroke={colors.ink} strokeDasharray="4 3" />
          <T x={120} y={136} s={9}>no effect</T>
          <T x={215} y={136} c={colors.gradient} s={9}>real effect</T>
          <T x={240} y={50} c={colors.op} s={9} a="start">false alarm</T>
          <T x={84} y={50} c={colors.hyper} s={9} a="start">miss</T>
          <Line x1={190} y1={100} x2={240} y2={54} stroke={colors.op} strokeWidth={1} />
          <Line x1={160} y1={100} x2={112} y2={54} stroke={colors.hyper} strokeWidth={1} />
        </G>
      );
    },
  },
  knn: {
    label: 'A new point with a circle around its five nearest neighbours; most are one colour, so it takes that label',
    h: 130,
    render: () => {
      const r = random(31);
      const pts = Array.from({ length: 40 }, () => [20 + r() * 290, 12 + r() * 106] as const);
      return (
        <G>
          {pts.map(([x, y], i) => (
            <Circle key={i} cx={x} cy={y} r={4} fill={x + y * 0.6 < 200 ? colors.hyper : colors.gradient} opacity={0.85} />
          ))}
          <Circle cx={170} cy={62} r={34} fill="none" stroke={colors.param} strokeWidth={2} strokeDasharray="4 3" />
          <Circle cx={170} cy={62} r={6} fill={colors.param} stroke={colors.bg} strokeWidth={2} />
          <T x={170} y={126} c={colors.param} s={9}>new point takes its neighbours’ majority</T>
        </G>
      );
    },
  },
  'class-imbalance': {
    label: 'A thousand grey dots with only a handful of red positives among them',
    h: 120,
    render: () => {
      const pos = new Set([47, 212, 388, 590, 731]);
      const dots: React.ReactNode[] = [];
      for (let i = 0; i < 600; i++) dots.push(<Circle key={i} cx={10 + (i % 40) * 7.9} cy={8 + Math.floor(i / 40) * 6.5} r={pos.has(i) ? 3.5 : 1.8} fill={pos.has(i) ? colors.op : colors.borderStrong} />);
      for (const p of [47, 212, 388, 590]) dots.push(<Circle key={'h' + p} cx={10 + (p % 40) * 7.9} cy={8 + Math.floor(p / 40) * 6.5} r={7} fill="none" stroke={colors.op} />);
      return (
        <G>
          {dots}
          <T x={165} y={116} c={colors.op} s={9}>"always say no" is 99% accurate and useless</T>
        </G>
      );
    },
  },
  'data-leakage': {
    label: 'A timeline with a prediction date; a feature reaching across from the future side is marked as leakage',
    h: 110,
    render: () => (
      <G>
        <Line x1={10} x2={320} y1={60} y2={60} stroke={colors.borderStrong} strokeWidth={2} />
        <Line x1={180} x2={180} y1={20} y2={96} stroke={colors.hyper} strokeWidth={2} />
        <T x={180} y={14} c={colors.hyper} s={9}>prediction date</T>
        <T x={90} y={84} c={colors.good} s={9}>known then: OK</T>
        <T x={255} y={84} c={colors.op} s={9}>future: not allowed</T>
        <Path d="M265 54 Q220 20 120 52" stroke={colors.op} strokeWidth={2} fill="none" strokeDasharray="5 3" />
        <Circle cx={265} cy={56} r={5} fill={colors.op} />
        <T x={200} y={30} c={colors.op} s={9} a="start">"cancelled_at" leaks</T>
        <Circle cx={60} cy={60} r={5} fill={colors.good} />
        <Circle cx={130} cy={60} r={5} fill={colors.good} />
      </G>
    ),
  },
  backprop: {
    label: 'Information flows forward through layers to a loss; blame flows backward along the same path',
    h: 120,
    render: () => (
      <G>
        <Node x={30} y={60} label="x" c={colors.hyper} r={16} />
        <Node x={110} y={60} label="h₁" c={colors.param} r={16} />
        <Node x={190} y={60} label="h₂" c={colors.param} r={16} />
        <Node x={280} y={60} label="loss" c={colors.op} r={22} />
        <Arrow x1={30} y1={50} x2={110} y2={50} pad={16} />
        <Arrow x1={110} y1={50} x2={190} y2={50} pad={16} />
        <Arrow x1={190} y1={50} x2={280} y2={50} pad={22} />
        <Path d="M262 84 Q190 110 120 84" stroke={colors.gradient} strokeWidth={2} fill="none" />
        <Arrow x1={130} y1={89} x2={116} y2={82} c={colors.gradient} />
        <T x={160} y={18} s={9}>forward: make a prediction</T>
        <T x={190} y={116} c={colors.gradient} s={9}>backward: pass the blame</T>
      </G>
    ),
  },
  'hierarchical-clustering': {
    label: 'A dendrogram where nearby points merge low down and distant groups merge near the top, with a dashed cut line',
    h: 140,
    render: () => {
      const xs = [30, 60, 100, 130, 190, 220, 270, 300];
      const base = 120;
      const u = (a: number, b: number, h: number, ya: number, yb: number, c: string) => (
        <Path d={`M${a} ${ya} L${a} ${h} L${b} ${h} L${b} ${yb}`} stroke={c} strokeWidth={2} fill="none" />
      );
      return (
        <G>
          {u(30, 60, 100, base, base, colors.hyper)}
          {u(100, 130, 95, base, base, colors.hyper)}
          {u(45, 115, 70, 100, 95, colors.hyper)}
          {u(190, 220, 102, base, base, colors.gradient)}
          {u(270, 300, 98, base, base, colors.gradient)}
          {u(205, 285, 64, 102, 98, colors.gradient)}
          {u(80, 245, 20, 70, 64, colors.borderStrong)}
          {xs.map((x) => <Circle key={x} cx={x} cy={base + 4} r={4} fill={colors.ink} />)}
          <Line x1={10} x2={320} y1={45} y2={45} stroke={colors.op} strokeDasharray="5 4" />
          <T x={318} y={40} c={colors.op} s={9} a="end">cut here → 2 clusters</T>
        </G>
      );
    },
  },
  dbscan: {
    label: 'Two dense, oddly shaped clusters, with scattered points far from them marked as noise',
    h: 130,
    render: () => {
      const r = random(41);
      const dots: React.ReactNode[] = [];
      for (let i = 0; i < 60; i++) {
        const t = (i / 60) * Math.PI;
        dots.push(<Circle key={'a' + i} cx={90 + 55 * Math.cos(t) + (r() - 0.5) * 12} cy={90 - 55 * Math.sin(t) + (r() - 0.5) * 12} r={3} fill={colors.hyper} />);
        dots.push(<Circle key={'b' + i} cx={220 + (r() - 0.5) * 50} cy={70 + (r() - 0.5) * 50} r={3} fill={colors.gradient} />);
      }
      [[30, 120], [310, 20], [160, 115], [300, 120], [150, 20]].forEach(([x, y], i) => dots.push(<Circle key={'n' + i} cx={x} cy={y} r={3.5} fill="none" stroke={colors.op} strokeWidth={1.5} />));
      return (
        <G>
          {dots}
          <T x={318} y={126} c={colors.op} s={9} a="end">○ noise</T>
        </G>
      );
    },
  },
  backtesting: {
    label: 'Rows of training windows growing over time, each followed by a short test window',
    h: 130,
    render: () => (
      <G>
        {[0, 1, 2, 3].map((k) => (
          <G key={k}>
            <Rect x={20} y={14 + k * 24} width={140 + k * 40} height={16} rx={3} fill={colors.param} opacity={0.3} />
            <Rect x={164 + k * 40} y={14 + k * 24} width={36} height={16} rx={3} fill={colors.hyper} opacity={0.8} />
          </G>
        ))}
        <T x={90} y={124} c={colors.param} s={9}>train on the past</T>
        <T x={250} y={124} c={colors.hyper} s={9}>test on what came next</T>
        <T x={318} y={10} s={9} a="end">time →</T>
      </G>
    ),
  },
  cem: {
    label: 'People sorted into coarse buckets; comparisons happen only inside buckets that contain both groups',
    h: 130,
    render: () => {
      const buckets = [
        ['new · basic', 3, 4],
        ['new · premium', 2, 0],
        ['loyal · basic', 4, 3],
        ['loyal · premium', 2, 3],
      ] as const;
      return (
        <G>
          {buckets.map(([name, t, c], k) => {
            const x = 8 + k * 80;
            const ok = t > 0 && c > 0;
            return (
              <G key={name}>
                <Rect x={x} y={20} width={74} height={84} rx={8} fill={colors.bg} stroke={ok ? colors.good : colors.borderStrong} strokeDasharray={ok ? undefined : '4 3'} />
                <T x={x + 37} y={14} s={8}>{name}</T>
                {Array.from({ length: t }, (_, i) => <Circle key={'t' + i} cx={x + 16 + i * 14} cy={46} r={5} fill={colors.hyper} />)}
                {Array.from({ length: c }, (_, i) => <Circle key={'c' + i} cx={x + 16 + i * 14} cy={76} r={5} fill={colors.gradient} />)}
                <T x={x + 37} y={120} c={ok ? colors.good : colors.op} s={9}>{ok ? 'compare' : 'dropped'}</T>
              </G>
            );
          })}
        </G>
      );
    },
  },
  'double-ml': {
    label: 'Two ML models remove what confounders explain from the treatment and the outcome; the leftovers are compared',
    h: 140,
    render: () => (
      <G>
        <Box x={8} y={56} w={74} h={28} label="confounders" c={colors.op} />
        <Box x={110} y={12} w={96} h={28} label="ML: treatment" c={colors.hyper} />
        <Box x={110} y={100} w={96} h={28} label="ML: outcome" c={colors.gradient} />
        <Arrow x1={82} y1={62} x2={110} y2={30} />
        <Arrow x1={82} y1={78} x2={110} y2={110} />
        <Box x={232} y={12} w={90} h={28} label="leftover d̃" c={colors.hyper} />
        <Box x={232} y={100} w={90} h={28} label="leftover ỹ" c={colors.gradient} />
        <Arrow x1={206} y1={26} x2={232} y2={26} />
        <Arrow x1={206} y1={114} x2={232} y2={114} />
        <Path d="M277 40 L277 100" stroke={colors.param} strokeWidth={2} strokeDasharray="4 3" />
        <T x={286} y={74} c={colors.param} s={9} a="start">slope</T>
        <T x={286} y={86} c={colors.param} s={9} a="start">= θ</T>
      </G>
    ),
  },
  uplift: {
    label: 'Four kinds of customer: sure things, persuadables, lost causes and sleeping dogs; only persuadables are worth targeting',
    h: 140,
    render: () => {
      const q = [
        ['sure things', 'stay either way', colors.muted, 10, 10],
        ['persuadables', 'stay only if offered', colors.good, 168, 10],
        ['lost causes', 'leave either way', colors.muted, 10, 74],
        ['sleeping dogs', 'leave if contacted', colors.op, 168, 74],
      ] as const;
      return (
        <G>
          {q.map(([t, sub, c, x, y]) => (
            <G key={t}>
              <Rect x={x} y={y} width={152} height={56} rx={8} fill={colors.bg} stroke={c} strokeWidth={t === 'persuadables' ? 2.5 : 1.2} />
              <T x={x + 76} y={y + 24} c={c === colors.muted ? colors.ink : c} s={11}>{t}</T>
              <T x={x + 76} y={y + 42} s={9}>{sub}</T>
            </G>
          ))}
        </G>
      );
    },
  },
  goodhart: {
    label: 'The target metric keeps rising while the real value rises at first and then falls',
    h: 130,
    render: () => {
      const xs = Array.from({ length: 30 }, (_, i) => i);
      const target = xs.map((i) => [15 + i * 10, 110 - i * 3.1] as [number, number]);
      const value = xs.map((i) => [15 + i * 10, 110 - 70 * Math.sin((i / 29) * Math.PI * 0.85)] as [number, number]);
      return (
        <G>
          <Path d={line(target)} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
          <Path d={line(value)} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
          <T x={312} y={14} c={colors.hyper} s={9} a="end">target metric ↑</T>
          <T x={312} y={98} c={colors.gradient} s={9} a="end">what you care about ↓</T>
          <T x={20} y={126} s={9} a="start">optimisation pressure →</T>
        </G>
      );
    },
  },
  drift: {
    label: 'The distribution a model was trained on, and today’s distribution shifted to the right',
    h: 120,
    render: () => (
      <G>
        <Path d={line(bell(120, 34, 85, 100))} stroke={colors.param} strokeWidth={2.5} fill="none" />
        <Path d={line(bell(205, 40, 70, 100))} stroke={colors.op} strokeWidth={2.5} fill="none" strokeDasharray="6 4" />
        <Line x1={10} x2={320} y1={100} y2={100} stroke={colors.borderStrong} />
        <T x={100} y={116} c={colors.param} s={9}>training data</T>
        <T x={225} y={116} c={colors.op} s={9}>live data today</T>
      </G>
    ),
  },
  pipelines: {
    label: 'Sources flow through extract, transform with tests, and load into tables that feed a model',
    h: 110,
    render: () => (
      <G>
        <Box x={4} y={38} w={58} h={30} label="sources" c={colors.muted} />
        <Box x={84} y={38} w={64} h={30} label="extract" c={colors.hyper} />
        <Box x={170} y={38} w={70} h={30} label="transform" c={colors.hyper} />
        <Box x={262} y={38} w={62} h={30} label="tables" c={colors.gradient} />
        <Arrow x1={62} y1={53} x2={84} y2={53} />
        <Arrow x1={148} y1={53} x2={170} y2={53} />
        <Arrow x1={240} y1={53} x2={262} y2={53} />
        <T x={205} y={88} c={colors.good} s={9}>✓ tests: rows, nulls, freshness</T>
        <T x={165} y={22} s={9}>scheduled, retried, alerted</T>
      </G>
    ),
  },
  monitoring: {
    label: 'A live metric line that stays within a band, then drifts below it and triggers an alert',
    h: 120,
    render: () => {
      const s = series(34, 51, (i) => (i < 24 ? 50 : 50 + (i - 23) * 4), 5).map((v, i) => [12 + i * 9.2, v] as [number, number]);
      return (
        <G>
          <Rect x={10} y={36} width={312} height={28} fill={colors.good} opacity={0.12} />
          <Path d={line(s)} stroke={colors.ink} strokeWidth={2} fill="none" />
          <Circle cx={s[30][0]} cy={s[30][1]} r={7} fill="none" stroke={colors.op} strokeWidth={2} />
          <T x={12} y={28} c={colors.good} s={9} a="start">expected range</T>
          <T x={318} y={114} c={colors.op} s={9} a="end">alert: precision dropping</T>
        </G>
      );
    },
  },
  'vector-search': {
    label: 'Document chunks as points; the query point is circled with its three nearest chunks',
    h: 130,
    render: () => {
      const r = random(61);
      const pts = Array.from({ length: 34 }, () => [20 + r() * 290, 12 + r() * 104] as [number, number]);
      const q: [number, number] = [190, 60];
      const near = pts.map((p, i) => [Math.hypot(p[0] - q[0], p[1] - q[1]), i] as const).sort((a, b) => a[0] - b[0]).slice(0, 3).map(([, i]) => i);
      return (
        <G>
          {pts.map(([x, y], i) => (
            <G key={i}>
              {near.includes(i) ? <Line x1={q[0]} y1={q[1]} x2={x} y2={y} stroke={colors.gradient} strokeWidth={1.5} /> : null}
              <Rect x={x - 4} y={y - 5} width={8} height={10} rx={1.5} fill={near.includes(i) ? colors.gradient : colors.borderStrong} />
            </G>
          ))}
          <Circle cx={q[0]} cy={q[1]} r={7} fill={colors.hyper} />
          <T x={q[0]} y={q[1] - 12} c={colors.hyper} s={9}>question</T>
          <T x={318} y={126} c={colors.gradient} s={9} a="end">nearest 3 chunks go to the LLM</T>
        </G>
      );
    },
  },
  guardrails: {
    label: 'Untrusted content passes through input checks, the model, then output and permission checks before any action',
    h: 110,
    render: () => (
      <G>
        <Box x={4} y={40} w={62} h={30} label="content" c={colors.op} />
        <Rect x={78} y={26} width={8} height={58} rx={3} fill={colors.hyper} />
        <Box x={98} y={40} w={60} h={30} label="model" c={colors.param} />
        <Rect x={170} y={26} width={8} height={58} rx={3} fill={colors.hyper} />
        <Box x={190} y={40} w={66} h={30} label="approve?" c={colors.good} />
        <Box x={268} y={40} w={56} h={30} label="action" c={colors.gradient} />
        <Arrow x1={66} y1={55} x2={98} y2={55} />
        <Arrow x1={158} y1={55} x2={190} y2={55} />
        <Arrow x1={256} y1={55} x2={268} y2={55} />
        <T x={82} y={100} c={colors.hyper} s={9}>filter</T>
        <T x={174} y={100} c={colors.hyper} s={9}>check</T>
        <T x={165} y={16} s={9}>data is data, never commands</T>
      </G>
    ),
  },
  mcmc: {
    label: 'A random walk wandering over a hill-shaped landscape, spending most steps near the top',
    h: 140,
    render: () => {
      const r = random(71);
      let x = 40;
      let y = 110;
      const pts: [number, number][] = [[x, y]];
      const dens = (a: number, b: number) => Math.exp(-(((a - 170) / 60) ** 2) - ((b - 70) / 30) ** 2);
      for (let i = 0; i < 160; i++) {
        const nx = x + (r() - 0.5) * 34;
        const ny = y + (r() - 0.5) * 22;
        if (r() < dens(nx, ny) / dens(x, y)) {
          x = nx;
          y = ny;
        }
        pts.push([x, y]);
      }
      return (
        <G>
          {[1, 0.75, 0.5, 0.25].map((k) => (
            <Ellipse key={k} cx={170} cy={70} rx={135 * k} ry={62 * k} fill={colors.gradient} opacity={0.08} stroke={colors.gradient} strokeOpacity={0.3} />
          ))}
          <Path d={line(pts)} stroke={colors.param} strokeWidth={1.2} fill="none" opacity={0.9} />
          <Circle cx={40} cy={110} r={4} fill={colors.hyper} />
          <T x={40} y={128} c={colors.hyper} s={9}>start</T>
          <T x={318} y={134} s={9} a="end">where it lingers = the posterior</T>
        </G>
      );
    },
  },
  'markov-chains': {
    label: 'Three states, browse, watch and leave, with arrows showing the chance of moving between them',
    h: 140,
    render: () => (
      <G>
        <Node x={60} y={70} label="browse" c={colors.hyper} r={28} />
        <Node x={200} y={40} label="watch" c={colors.gradient} r={28} />
        <Node x={200} y={112} label="leave" c={colors.op} r={22} />
        <Arrow x1={88} y1={62} x2={172} y2={46} pad={0} />
        <Arrow x1={176} y1={56} x2={86} y2={78} pad={0} c={colors.borderStrong} />
        <Arrow x1={84} y1={84} x2={180} y2={106} pad={0} c={colors.borderStrong} />
        <T x={130} y={42} s={9}>0.6</T>
        <T x={124} y={80} s={9}>0.3</T>
        <T x={126} y={108} s={9}>0.1</T>
        <Path d="M224 26 Q262 14 250 46 Q246 58 228 54" stroke={colors.gradient} strokeWidth={1.5} fill="none" />
        <T x={268} y={42} c={colors.gradient} s={9} a="start">0.7 next</T>
        <T x={268} y={54} c={colors.gradient} s={9} a="start">episode</T>
      </G>
    ),
  },
};

// Concepts that share a picture with a closely related one.
export const drawnAliases: Record<string, string> = {
  'agent-loops': 'what-is-agent',
  'thompson-sampling': 'bandits',
  'distribution-shift': 'drift',
  'ate-att-cate': 'potential-outcomes',
};

const all = { ...drawn, ...drawn2, ...drawn3, ...drawn4, ...playgroundOverrides };

/** The drawn picture for a concept: its own, an alias's, or its playground's. */
export function drawnFor(id: string, playground?: string) {
  return all[id] ?? (drawnAliases[id] ? all[drawnAliases[id]] : undefined) ?? (playground ? byPlayground[playground] : undefined);
}

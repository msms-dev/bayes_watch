import React from 'react';
import { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../theme/tokens.ts';
import { mulberry32 as random } from '../engine/random.ts';

// Drawn "Unpack it" pictures, keyed by concept id. Each is a small schematic,
// 330 wide, using the formula colour code where it helps.

export const T = ({ x, y, children, c = colors.muted, s = 10, a = 'middle' as 'start' | 'middle' | 'end' }: { x: number; y: number; children: React.ReactNode; c?: string; s?: number; a?: 'start' | 'middle' | 'end' }) => (
  <SvgText x={x} y={y} fill={c} fontSize={s} fontFamily={fonts.mono} textAnchor={a}>
    {children}
  </SvgText>
);

export const Arrow = ({ x1, y1, x2: ex, y2: ey, c = colors.inkSoft, w = 2, pad = 0 }: { x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; pad?: number }) => {
  const ang = Math.atan2(ey - y1, ex - x1);
  const x2 = ex - pad * Math.cos(ang);
  const y2 = ey - pad * Math.sin(ang);
  const h = 7;
  const p1 = `${x2},${y2}`;
  const p2 = `${x2 - h * Math.cos(ang - 0.45)},${y2 - h * Math.sin(ang - 0.45)}`;
  const p3 = `${x2 - h * Math.cos(ang + 0.45)},${y2 - h * Math.sin(ang + 0.45)}`;
  return (
    <G>
      <Line x1={x1} y1={y1} x2={x2 - 4 * Math.cos(ang)} y2={y2 - 4 * Math.sin(ang)} stroke={c} strokeWidth={w} />
      <Polygon points={`${p1} ${p2} ${p3}`} fill={c} />
    </G>
  );
};

export const Node = ({ x, y, label, c = colors.ink, r = 20 }: { x: number; y: number; label: string; c?: string; r?: number }) => (
  <G>
    <Circle cx={x} cy={y} r={r} fill={colors.bg} stroke={c} strokeWidth={2} />
    <T x={x} y={y + 4} c={c} s={11}>
      {label}
    </T>
  </G>
);

export const Box = ({ x, y, w, h, label, c = colors.ink }: { x: number; y: number; w: number; h: number; label: string; c?: string }) => (
  <G>
    <Rect x={x} y={y} width={w} height={h} rx={6} fill={colors.bg} stroke={c} strokeWidth={1.5} />
    <T x={x + w / 2} y={y + h / 2 + 4} c={c}>
      {label}
    </T>
  </G>
);

export const line = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

/** A deterministic noisy series for decoration. */
export function series(n: number, seed: number, f: (i: number) => number, noise: number): number[] {
  const r = random(seed);
  return Array.from({ length: n }, (_, i) => f(i) + (r() - 0.5) * 2 * noise);
}

export const drawn: Record<string, { label: string; h?: number; render: () => React.ReactNode }> = {
  dags: {
    label: 'A confounder Z with arrows into both X and Y, and an arrow from X to Y',
    render: () => (
      <G>
        <Arrow x1={165} y1={28} x2={70} y2={100} c={colors.op} pad={22} />
        <Arrow x1={165} y1={28} x2={260} y2={100} c={colors.op} pad={22} />
        <Arrow x1={70} y1={100} x2={260} y2={100} c={colors.inkSoft} pad={22} />
        <Node x={165} y={28} label="Z" c={colors.op} />
        <Node x={70} y={100} label="X" c={colors.hyper} />
        <Node x={260} y={100} label="Y" c={colors.gradient} />
        <T x={165} y={95} s={9}>effect?</T>
        <T x={60} y={58} c={colors.op} s={9}>confounder</T>
      </G>
    ),
  },
  'instrumental-variables': {
    label: 'An instrument Z points only to treatment X; a hidden confounder U points to both X and Y',
    render: () => (
      <G>
        <Arrow x1={30} y1={90} x2={135} y2={90} c={colors.hyper} pad={22} />
        <Arrow x1={135} y1={90} x2={260} y2={90} pad={22} />
        <Arrow x1={195} y1={24} x2={135} y2={90} c={colors.op} pad={22} />
        <Arrow x1={195} y1={24} x2={260} y2={90} c={colors.op} pad={22} />
        <Node x={30} y={90} label="Z" c={colors.hyper} />
        <Node x={135} y={90} label="X" c={colors.param} />
        <Node x={260} y={90} label="Y" c={colors.gradient} />
        <Circle cx={195} cy={24} r={18} fill={colors.bg} stroke={colors.op} strokeWidth={2} strokeDasharray="4 3" />
        <T x={195} y={28} c={colors.op} s={11}>U</T>
        <T x={30} y={122} c={colors.hyper} s={9}>instrument</T>
        <T x={260} y={122} s={9}>no Z → Y arrow</T>
      </G>
    ),
  },
  'simpsons-paradox': {
    label: 'Two groups each trend upwards, but the line through all the points trends downwards',
    h: 140,
    render: () => {
      const a = series(8, 3, (i) => 0, 6).map((n, i) => [30 + i * 14, 50 - i * 3 + n] as [number, number]);
      const b = series(8, 7, (i) => 0, 6).map((n, i) => [190 + i * 14, 115 - i * 3 + n] as [number, number]);
      return (
        <G>
          {a.map(([x, y], i) => <Circle key={'a' + i} cx={x} cy={y} r={4} fill={colors.hyper} />)}
          {b.map(([x, y], i) => <Circle key={'b' + i} cx={x} cy={y} r={4} fill={colors.gradient} />)}
          <Line x1={22} y1={56} x2={136} y2={22} stroke={colors.hyper} strokeWidth={2} />
          <Line x1={182} y1={122} x2={296} y2={90} stroke={colors.gradient} strokeWidth={2} />
          <Line x1={20} y1={30} x2={310} y2={118} stroke={colors.op} strokeWidth={2} strokeDasharray="6 4" />
          <T x={300} y={136} c={colors.op} s={9} a="end">all together: down</T>
          <T x={30} y={84} c={colors.hyper} s={9} a="start">group A: up</T>
          <T x={250} y={68} c={colors.gradient} s={9}>group B: up</T>
        </G>
      );
    },
  },
  'synthetic-control': {
    label: 'The treated line and a synthetic blend track each other until the change, then the treated line pulls ahead',
    h: 140,
    render: () => {
      const base = series(30, 11, (i) => 100 - i * 1.2 - 8 * Math.sin(i / 3), 3);
      const synth = base.map((v, i) => [15 + i * 10.5, v] as [number, number]);
      const treated = base.map((v, i) => [15 + i * 10.5, v + (i >= 18 ? -(i - 17) * 2.6 : 0) + (i % 3 ? 1 : -1)] as [number, number]);
      return (
        <G>
          <Line x1={204} x2={204} y1={8} y2={132} stroke={colors.borderStrong} strokeDasharray="3 3" />
          <T x={208} y={20} s={9} a="start">change</T>
          <Path d={line(synth)} stroke={colors.muted} strokeWidth={2} strokeDasharray="5 4" fill="none" />
          <Path d={line(treated)} stroke={colors.hyper} strokeWidth={2.5} fill="none" />
          <T x={20} y={130} c={colors.hyper} s={9} a="start">treated</T>
          <T x={80} y={130} s={9} a="start">- - synthetic blend</T>
          <T x={300} y={80} c={colors.param} s={9} a="end">gap = effect</T>
        </G>
      );
    },
  },
  rdd: {
    label: 'Outcomes rise smoothly with score, with a jump at the cut-off',
    h: 140,
    render: () => {
      const r = random(5);
      const pts: React.ReactNode[] = [];
      for (let i = 0; i < 60; i++) {
        const x = 15 + i * 5;
        const above = x > 165;
        const y = 115 - (x - 15) * 0.25 - (above ? 25 : 0) + (r() - 0.5) * 20;
        pts.push(<Circle key={i} cx={x} cy={y} r={3} fill={above ? colors.hyper : colors.gradient} opacity={0.85} />);
      }
      return (
        <G>
          <Line x1={165} x2={165} y1={6} y2={134} stroke={colors.op} strokeWidth={1.5} strokeDasharray="4 3" />
          {pts}
          <Line x1={15} y1={115} x2={165} y2={77.5} stroke={colors.gradient} strokeWidth={2} />
          <Line x1={165} y1={52.5} x2={310} y2={16} stroke={colors.hyper} strokeWidth={2} />
          <Arrow x1={180} y1={78} x2={180} y2={56} c={colors.param} w={2} />
          <T x={186} y={72} c={colors.param} s={9} a="start">jump = effect</T>
          <T x={160} y={132} c={colors.op} s={9} a="end">cut-off</T>
        </G>
      );
    },
  },
  'survival-analysis': {
    label: 'A stepped survival curve dropping fast at first, flattening, with tick marks for censored subscribers',
    h: 140,
    render: () => {
      const steps = [1, 0.86, 0.76, 0.7, 0.66, 0.63, 0.58, 0.56, 0.55, 0.54, 0.53];
      let d = `M20 ${130 - 115 * steps[0]}`;
      steps.forEach((s, i) => {
        if (i === 0) return;
        const x = 20 + i * 28;
        d += ` L${x} ${130 - 115 * steps[i - 1]} L${x} ${130 - 115 * s}`;
      });
      d += ` L310 ${130 - 115 * steps[steps.length - 1]}`;
      return (
        <G>
          <Path d={d} stroke={colors.gradient} strokeWidth={2.5} fill="none" />
          {[62, 118, 190, 246, 290].map((x, i) => {
            const s = steps[Math.min(steps.length - 1, Math.floor((x - 20) / 28))];
            const y = 130 - 115 * s;
            return <Line key={i} x1={x} x2={x} y1={y - 5} y2={y + 5} stroke={colors.hyper} strokeWidth={2} />;
          })}
          <T x={310} y={100} s={9} a="end">share still subscribed</T>
          <T x={310} y={128} c={colors.hyper} s={9} a="end">| still subscribed (censored)</T>
          <T x={130} y={128} s={9} a="end">weeks →</T>
        </G>
      );
    },
  },
  'decision-trees': {
    label: 'A tree of yes/no questions splitting users into leaves with predictions',
    h: 150,
    render: () => (
      <G>
        <Line x1={165} y1={36} x2={85} y2={70} stroke={colors.borderStrong} strokeWidth={2} />
        <Line x1={165} y1={36} x2={245} y2={70} stroke={colors.borderStrong} strokeWidth={2} />
        <Line x1={85} y1={92} x2={45} y2={118} stroke={colors.borderStrong} strokeWidth={2} />
        <Line x1={85} y1={92} x2={125} y2={118} stroke={colors.borderStrong} strokeWidth={2} />
        <Box x={95} y={12} w={140} h={26} label="tenure < 3 months?" c={colors.hyper} />
        <Box x={25} y={68} w={120} h={26} label="watched < 2 hrs?" c={colors.hyper} />
        <Box x={205} y={70} w={80} h={24} label="stay 92%" c={colors.good} />
        <Box x={8} y={116} w={76} h={24} label="churn 70%" c={colors.bad} />
        <Box x={92} y={116} w={76} h={24} label="stay 75%" c={colors.good} />
        <T x={115} y={56} s={9}>yes</T>
        <T x={215} y={56} s={9}>no</T>
      </G>
    ),
  },
  'random-forests': {
    label: 'Several small trees each vote, and the forest averages their votes',
    h: 120,
    render: () => (
      <G>
        {[0, 1, 2, 3, 4].map((k) => {
          const x = 30 + k * 62;
          return (
            <G key={k}>
              <Line x1={x} y1={18} x2={x - 14} y2={40} stroke={colors.gradient} strokeWidth={2} />
              <Line x1={x} y1={18} x2={x + 14} y2={40} stroke={colors.gradient} strokeWidth={2} />
              <Line x1={x - 14} y1={40} x2={x - 22} y2={58} stroke={colors.gradient} strokeWidth={1.5} />
              <Line x1={x - 14} y1={40} x2={x - 6} y2={58} stroke={colors.gradient} strokeWidth={1.5} />
              <Circle cx={x} cy={18} r={4} fill={colors.gradient} />
              <T x={x} y={76} c={colors.ink} s={10}>{['0.7', '0.6', '0.8', '0.5', '0.7'][k]}</T>
              <Arrow x1={x} y1={82} x2={165 + (x - 154) * 0.25} y2={98} c={colors.borderStrong} w={1.5} />
            </G>
          );
        })}
        <T x={165} y={114} c={colors.param} s={11}>average = 0.66</T>
      </G>
    ),
  },
  'gradient-boosting': {
    label: 'Each new small tree fixes what is left of the previous trees’ errors, so the remaining error shrinks',
    h: 120,
    render: () => (
      <G>
        {[70, 44, 26, 15, 9].map((h, k) => (
          <G key={k}>
            <Rect x={30 + k * 60} y={96 - h} width={34} height={h} rx={4} fill={colors.op} opacity={0.35 + k * 0.1} />
            <T x={47 + k * 60} y={112} s={9}>{k === 0 ? 'start' : `+tree ${k}`}</T>
          </G>
        ))}
        <T x={310} y={20} c={colors.op} s={9} a="end">error left after each tree</T>
      </G>
    ),
  },
  mlp: {
    label: 'A neural network with an input layer, two hidden layers and one output, every node connected to the next layer',
    h: 140,
    render: () => {
      const layers = [4, 5, 5, 1];
      const xs = [40, 125, 210, 290];
      const pos = layers.map((n, l) => Array.from({ length: n }, (_, i) => [xs[l], 70 + (i - (n - 1) / 2) * 24] as [number, number]));
      const edges: React.ReactNode[] = [];
      for (let l = 0; l < 3; l++)
        for (const a of pos[l]) for (const b of pos[l + 1]) edges.push(<Line key={`${l}${a[1]}${b[1]}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={colors.borderStrong} strokeWidth={0.8} />);
      const fills = [colors.hyper, colors.param, colors.param, colors.gradient];
      return (
        <G>
          {edges}
          {pos.map((ps, l) => ps.map(([x, y], i) => <Circle key={`n${l}${i}`} cx={x} cy={y} r={7} fill={colors.bg} stroke={fills[l]} strokeWidth={2} />))}
          <T x={40} y={134} c={colors.hyper} s={9}>inputs</T>
          <T x={167} y={134} c={colors.param} s={9}>hidden layers</T>
          <T x={290} y={134} c={colors.gradient} s={9}>output</T>
        </G>
      );
    },
  },
  transformers: {
    label: 'Each word attends to every other word; thicker lines show stronger attention',
    h: 120,
    render: () => {
      const words = ['the', 'show', 'was', 'not', 'good'];
      const xs = words.map((_, i) => 40 + i * 62);
      const w = [0.1, 0.2, 0.15, 0.9, 1];
      return (
        <G>
          {xs.map((x, i) => i === 4 ? null : (
            <Path key={i} d={`M${xs[4]} 82 Q${(x + xs[4]) / 2} ${20 + Math.abs(xs[4] - x) * 0.05} ${x} 82`} stroke={colors.gradient} strokeWidth={0.8 + 4 * w[i]} opacity={0.3 + 0.7 * w[i]} fill="none" />
          ))}
          {words.map((t, i) => (
            <T key={t} x={xs[i]} y={100} c={i === 4 ? colors.param : colors.ink} s={12}>{t}</T>
          ))}
          <T x={165} y={116} s={9}>"good" looks hardest at "not"</T>
        </G>
      );
    },
  },
  embeddings: {
    label: 'Words placed as points so that similar meanings sit close together',
    h: 140,
    render: () => {
      const pts: [string, number, number, string][] = [
        ['thriller', 70, 40, colors.op], ['crime', 100, 58, colors.op], ['heist', 62, 72, colors.op],
        ['cartoon', 240, 40, colors.hyper], ['family', 262, 66, colors.hyper], ['kids', 222, 76, colors.hyper],
        ['romance', 160, 112, colors.param], ['love', 190, 120, colors.param],
      ];
      return (
        <G>
          {pts.map(([t, x, y, c]) => (
            <G key={t}>
              <Circle cx={x} cy={y} r={4} fill={c} />
              <T x={x + 7} y={y + 4} c={colors.inkSoft} s={10} a="start">{t}</T>
            </G>
          ))}
          <T x={8} y={134} s={9} a="start">near = similar meaning</T>
        </G>
      );
    },
  },
  'collaborative-filtering': {
    label: 'A grid of users by titles with ticks for watched; one gap is predicted from similar users',
    h: 168,
    render: () => {
      const m = [
        [1, 1, 0, 1, 0],
        [1, 1, 0, 2, 0],
        [0, 0, 1, 0, 1],
        [0, 1, 1, 0, 1],
      ];
      return (
        <G>
          {['T1', 'T2', 'T3', 'T4', 'T5'].map((t, j) => <T key={t} x={110 + j * 40} y={20} s={9}>{t}</T>)}
          {['you', 'ana', 'ben', 'cal'].map((u, i) => <T key={u} x={70} y={46 + i * 28} c={i === 0 ? colors.param : colors.muted} s={10} a="end">{u}</T>)}
          {m.map((row, i) =>
            row.map((v, j) => (
              <G key={`${i}${j}`}>
                <Rect x={94 + j * 40} y={30 + i * 28} width={32} height={22} rx={4} fill={colors.bg} stroke={i === 0 && j === 3 ? colors.param : colors.border} strokeWidth={i === 0 && j === 3 ? 2 : 1} />
                {v === 1 ? <Circle cx={110 + j * 40} cy={41 + i * 28} r={5} fill={colors.gradient} /> : null}
                {v === 2 ? <Circle cx={110 + j * 40} cy={41 + i * 28} r={5} fill={colors.gradient} /> : null}
              </G>
            )),
          )}
          <Rect x={94 + 3 * 40} y={30} width={32} height={22} rx={4} fill={colors.param} opacity={0.25} />
          <T x={110 + 3 * 40} y={45} c={colors.param} s={11}>?</T>
          <T x={165} y={160} s={9}>ana watches like you and loved T4 → recommend it</T>
        </G>
      );
    },
  },
  rag: {
    label: 'A question goes to search, which returns relevant passages, which go with the question to the language model, which answers with sources',
    h: 130,
    render: () => (
      <G>
        <Box x={6} y={20} w={70} h={30} label="question" c={colors.hyper} />
        <Box x={110} y={20} w={90} h={30} label="search docs" c={colors.gradient} />
        <Box x={232} y={20} w={92} h={30} label="top passages" c={colors.gradient} />
        <Box x={110} y={86} w={90} h={30} label="LLM" c={colors.param} />
        <Box x={232} y={86} w={92} h={30} label="answer + cites" c={colors.good} />
        <Arrow x1={76} y1={35} x2={110} y2={35} />
        <Arrow x1={200} y1={35} x2={232} y2={35} />
        <Arrow x1={278} y1={50} x2={196} y2={86} />
        <Arrow x1={41} y1={50} x2={110} y2={98} />
        <Arrow x1={200} y1={101} x2={232} y2={101} />
      </G>
    ),
  },
  'what-is-agent': {
    label: 'A loop: think, act with a tool, observe the result, then think again until the goal is met',
    h: 140,
    render: () => (
      <G>
        <Box x={120} y={8} w={90} h={28} label="think" c={colors.param} />
        <Box x={232} y={90} w={90} h={28} label="act (tool)" c={colors.hyper} />
        <Box x={8} y={90} w={90} h={28} label="observe" c={colors.gradient} />
        <Arrow x1={210} y1={28} x2={262} y2={90} />
        <Arrow x1={232} y1={108} x2={98} y2={108} />
        <Arrow x1={68} y1={90} x2={120} y2={28} />
        <T x={165} y={70} c={colors.muted} s={10}>repeat until done</T>
        <T x={165} y={134} c={colors.op} s={9}>…with a step limit</T>
      </G>
    ),
  },
  bandits: {
    label: 'Three options with estimated rates and uncertainty bars; the best is shown most, others are still tried sometimes',
    h: 140,
    render: () => {
      const arms = [
        ['A', 0.3, 0.1, 15],
        ['B', 0.55, 0.05, 70],
        ['C', 0.4, 0.18, 15],
      ] as const;
      return (
        <G>
          {arms.map(([n, m, u, share], i) => {
            const x = 60 + i * 100;
            const y = 120 - m * 180;
            return (
              <G key={n}>
                <Line x1={x} x2={x} y1={y - u * 180} y2={y + u * 180} stroke={colors.hyper} strokeWidth={2} />
                <Circle cx={x} cy={y} r={6} fill={colors.param} />
                <T x={x} y={134} c={colors.ink} s={10}>{`${n} · shown ${share}%`}</T>
              </G>
            );
          })}
          <T x={8} y={14} s={9} a="start">rate ± uncertainty</T>
        </G>
      );
    },
  },
  'survivorship-bias': {
    label: 'A plane outline with bullet holes on the wings and body, and none on the engines',
    h: 150,
    render: () => {
      const r = random(9);
      const holes: React.ReactNode[] = [];
      for (let i = 0; i < 30; i++) {
        const onWing = i % 2 === 0;
        const x = onWing ? 40 + r() * 250 : 152 + r() * 26;
        const y = onWing ? 50 + r() * 14 : 10 + r() * 96;
        if (onWing && (Math.abs(x - 110) < 15 || Math.abs(x - 220) < 15)) continue;
        holes.push(<Circle key={i} cx={x} cy={y} r={2.5} fill={colors.op} />);
      }
      return (
        <G>
          <Rect x={150} y={6} width={30} height={104} rx={14} fill="none" stroke={colors.inkSoft} strokeWidth={2} />
          <Rect x={30} y={46} width={270} height={22} rx={10} fill="none" stroke={colors.inkSoft} strokeWidth={2} />
          <Circle cx={110} cy={57} r={12} fill={colors.bg} stroke={colors.good} strokeWidth={2.5} />
          <Circle cx={220} cy={57} r={12} fill={colors.bg} stroke={colors.good} strokeWidth={2.5} />
          {holes}
          <T x={165} y={128} c={colors.op} s={9}>● holes on the planes that came back</T>
          <T x={165} y={143} c={colors.good} s={9}>○ engines: no holes, because those planes didn’t return</T>
        </G>
      );
    },
  },
  regularisation: {
    label: 'A wiggly overfit curve and a smoother regularised curve through the same points',
    h: 130,
    render: () => {
      const r = random(4);
      const xs = Array.from({ length: 12 }, (_, i) => 20 + i * 26);
      const ys = xs.map((x) => 95 - (x - 20) * 0.22 + (r() - 0.5) * 30);
      const wiggle = xs.map((x, i) => [x, ys[i]] as [number, number]);
      return (
        <G>
          <Path d={line(wiggle)} stroke={colors.op} strokeWidth={1.5} fill="none" opacity={0.8} />
          <Line x1={20} y1={95} x2={306} y2={32} stroke={colors.gradient} strokeWidth={2.5} />
          {wiggle.map(([x, y], i) => <Circle key={i} cx={x} cy={y} r={3.5} fill={colors.ink} />)}
          <T x={20} y={124} c={colors.op} s={9} a="start">no penalty: chases noise</T>
          <T x={310} y={124} c={colors.gradient} s={9} a="end">penalty: simpler, steadier</T>
        </G>
      );
    },
  },
  'train-test': {
    label: 'Data split into a large training block, a validation block and a locked test block',
    h: 90,
    render: () => (
      <G>
        <Rect x={10} y={24} width={200} height={34} rx={6} fill={colors.param} opacity={0.3} />
        <Rect x={214} y={24} width={50} height={34} rx={6} fill={colors.hyper} opacity={0.35} />
        <Rect x={268} y={24} width={52} height={34} rx={6} fill={colors.op} opacity={0.35} />
        <T x={110} y={45} c={colors.ink} s={11}>train 70%</T>
        <T x={239} y={45} c={colors.ink} s={10}>val</T>
        <T x={294} y={45} c={colors.ink} s={10}>test</T>
        <T x={110} y={78} s={9}>learn</T>
        <T x={239} y={78} s={9}>tune</T>
        <T x={294} y={78} s={9}>final</T>
      </G>
    ),
  },
  'cross-validation': {
    label: 'Five rows, each with a different fifth of the data held out for testing',
    h: 142,
    render: () => (
      <G>
        {[0, 1, 2, 3, 4].map((k) => (
          <G key={k}>
            <T x={24} y={26 + k * 22} s={9}>{`fold ${k + 1}`}</T>
            {[0, 1, 2, 3, 4].map((j) => (
              <Rect key={j} x={52 + j * 54} y={14 + k * 22} width={50} height={16} rx={3} fill={j === k ? colors.hyper : colors.param} opacity={j === k ? 0.8 : 0.25} />
            ))}
          </G>
        ))}
        <T x={165} y={136} s={9}>each part is the test set once; average the 5 scores</T>
      </G>
    ),
  },
  calibration: {
    label: 'A reliability plot: predicted probability against observed rate, with the diagonal as perfect calibration and an overconfident curve',
    h: 160,
    render: () => {
      const pts: [number, number][] = [0.05, 0.15, 0.3, 0.5, 0.7, 0.85, 0.95].map((p) => [p, 0.5 + (p - 0.5) * 0.6]);
      const X = (p: number) => 30 + p * 280;
      const Y = (p: number) => 140 - p * 125;
      return (
        <G>
          <Line x1={X(0)} y1={Y(0)} x2={X(1)} y2={Y(1)} stroke={colors.muted} strokeDasharray="4 4" />
          <Path d={line(pts.map(([p, o]) => [X(p), Y(o)]))} stroke={colors.op} strokeWidth={2.5} fill="none" />
          {pts.map(([p, o], i) => <Circle key={i} cx={X(p)} cy={Y(o)} r={4} fill={colors.op} />)}
          <T x={X(0.86)} y={Y(0.97)} s={9} a="end">perfect</T>
          <T x={X(0.98)} y={Y(0.5)} c={colors.op} s={9} a="end">overconfident model</T>
          <T x={165} y={156} s={9}>predicted probability →</T>
        </G>
      );
    },
  },
  'probabilistic-forecasts': {
    label: 'A history line followed by a forecast fan that widens with the horizon',
    h: 140,
    render: () => {
      const hist = series(20, 2, (i) => 90 - i * 1.5 - 6 * Math.sin(i / 2), 3).map((v, i) => [12 + i * 8.5, v] as [number, number]);
      const x0 = hist[hist.length - 1][0];
      const y0 = hist[hist.length - 1][1];
      const f = (k: number) => [x0 + k * 14, y0 - k * 1.2] as [number, number];
      const ks = Array.from({ length: 11 }, (_, k) => k);
      const band = (w: number) => [...ks.map((k) => [f(k)[0], f(k)[1] - w * Math.sqrt(k)] as [number, number]), ...ks.slice().reverse().map((k) => [f(k)[0], f(k)[1] + w * Math.sqrt(k)] as [number, number])];
      return (
        <G>
          <Path d={line(band(14)) + 'Z'} fill={colors.gradient} opacity={0.15} />
          <Path d={line(band(7)) + 'Z'} fill={colors.gradient} opacity={0.25} />
          <Path d={line(ks.map(f))} stroke={colors.gradient} strokeWidth={2} fill="none" />
          <Path d={line(hist)} stroke={colors.ink} strokeWidth={2} fill="none" />
          <T x={310} y={134} c={colors.gradient} s={9} a="end">50% and 90% ranges widen</T>
        </G>
      );
    },
  },
  changepoints: {
    label: 'A series that sits at one level, then shifts to a higher level after a changepoint',
    h: 120,
    render: () => {
      const s = series(36, 8, (i) => (i < 20 ? 80 : 45), 6).map((v, i) => [10 + i * 8.7, v] as [number, number]);
      return (
        <G>
          <Path d={line(s)} stroke={colors.ink} strokeWidth={1.8} fill="none" />
          <Line x1={10} x2={180} y1={80} y2={80} stroke={colors.hyper} strokeWidth={2} />
          <Line x1={180} x2={320} y1={45} y2={45} stroke={colors.gradient} strokeWidth={2} />
          <Line x1={180} x2={180} y1={10} y2={112} stroke={colors.op} strokeDasharray="4 3" />
          <T x={186} y={110} c={colors.op} s={9} a="start">changepoint</T>
        </G>
      );
    },
  },
  'hierarchical-forecasting': {
    label: 'A tree: total at the top, splitting into genres, splitting into titles; forecasts must add up',
    h: 140,
    render: () => (
      <G>
        <Box x={120} y={8} w={90} h={26} label="total 100" c={colors.param} />
        <Box x={40} y={58} w={90} h={26} label="drama 60" c={colors.hyper} />
        <Box x={200} y={58} w={90} h={26} label="comedy 40" c={colors.hyper} />
        {[['A 35', 8], ['B 25', 92], ['C 22', 176], ['D 18', 260]].map(([t, x]) => (
          <Box key={t as string} x={x as number} y={108} w={62} h={24} label={t as string} c={colors.gradient} />
        ))}
        <Line x1={165} y1={34} x2={85} y2={58} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Line x1={165} y1={34} x2={245} y2={58} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Line x1={85} y1={84} x2={39} y2={108} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Line x1={85} y1={84} x2={123} y2={108} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Line x1={245} y1={84} x2={207} y2={108} stroke={colors.borderStrong} strokeWidth={1.5} />
        <Line x1={245} y1={84} x2={291} y2={108} stroke={colors.borderStrong} strokeWidth={1.5} />
      </G>
    ),
  },
  'propensity-matching': {
    label: 'Treated and untreated people placed along a propensity score line, with each treated person linked to a nearby untreated match',
    h: 110,
    render: () => {
      const t = [0.3, 0.45, 0.6, 0.75];
      const c = [0.1, 0.28, 0.33, 0.47, 0.58, 0.77, 0.9];
      const X = (p: number) => 20 + p * 290;
      return (
        <G>
          <Line x1={20} x2={310} y1={55} y2={55} stroke={colors.borderStrong} />
          {c.map((p, i) => <Circle key={'c' + i} cx={X(p)} cy={78} r={6} fill={colors.gradient} opacity={0.9} />)}
          {t.map((p, i) => {
            const m = c.reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a));
            return (
              <G key={'t' + i}>
                <Line x1={X(p)} y1={32} x2={X(m)} y2={78} stroke={colors.param} strokeWidth={1.5} strokeDasharray="3 3" />
                <Circle cx={X(p)} cy={32} r={6} fill={colors.hyper} />
              </G>
            );
          })}
          <T x={20} y={16} c={colors.hyper} s={9} a="start">treated</T>
          <T x={20} y={102} c={colors.gradient} s={9} a="start">untreated</T>
          <T x={310} y={102} s={9} a="end">propensity score →</T>
        </G>
      );
    },
  },
  'potential-outcomes': {
    label: 'Two parallel worlds for the same person: with the treatment and without; we only ever see one',
    h: 120,
    render: () => (
      <G>
        <Node x={40} y={60} label="you" c={colors.ink} r={22} />
        <Arrow x1={62} y1={52} x2={150} y2={28} c={colors.hyper} />
        <Arrow x1={62} y1={68} x2={150} y2={92} c={colors.gradient} />
        <Box x={152} y={14} w={160} h={28} label="with offer → stays" c={colors.hyper} />
        <Box x={152} y={78} w={160} h={28} label="without → ?" c={colors.gradient} />
        <T x={232} y={66} c={colors.op} s={9}>you only ever see one world</T>
      </G>
    ),
  },
};

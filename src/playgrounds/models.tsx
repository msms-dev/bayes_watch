import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors, fonts } from '../theme/tokens.ts';
import { Mono } from '../components/ui.tsx';
import { normalCdf, normalPdf } from '../engine/maths.ts';
import { mulberry32, normalSample } from '../engine/random.ts';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

/** Solve A x = b by Gaussian elimination with partial pivoting. */
function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    const d = M[c][c] || 1e-12;
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const f = M[r][c] / d;
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-12));
}

export function fitPoly(xs: number[], ys: number[], deg: number, ridge = 1e-6): number[] {
  const m = deg + 1;
  const A = Array.from({ length: m }, () => new Array(m).fill(0));
  const b = new Array(m).fill(0);
  xs.forEach((x, i) => {
    const pw = Array.from({ length: m }, (_, k) => Math.pow(x, k));
    for (let r = 0; r < m; r++) {
      b[r] += pw[r] * ys[i];
      for (let c = 0; c < m; c++) A[r][c] += pw[r] * pw[c];
    }
  });
  for (let r = 1; r < m; r++) A[r][r] += ridge;
  return solve(A, b);
}

const evalPoly = (w: number[], x: number) => w.reduce((s, c, k) => s + c * Math.pow(x, k), 0);
const truth = (x: number) => Math.sin(Math.PI * x);

export function Overfit() {
  const [deg, setDeg] = useState(3);
  const [nTrain, setNTrain] = useState(12);
  const data = useMemo(() => {
    const r = mulberry32(5);
    const train = Array.from({ length: 40 }, (_, i) => {
      const x = -1 + (2 * (i + r())) / 40;
      return [x, truth(x) + 0.25 * normalSample(r)] as [number, number];
    });
    const test = Array.from({ length: 60 }, () => {
      const x = -1 + 2 * r();
      return [x, truth(x) + 0.25 * normalSample(r)] as [number, number];
    });
    return { train, test };
  }, []);
  const tr = useMemo(() => {
    // spread the chosen number of training points across the range
    const step = data.train.length / nTrain;
    return Array.from({ length: nTrain }, (_, i) => data.train[Math.floor(i * step)]);
  }, [nTrain, data]);
  const mse = (w: number[], pts: [number, number][]) => pts.reduce((s, [x, y]) => s + (y - evalPoly(w, x)) ** 2, 0) / pts.length;
  const curves = useMemo(
    () =>
      Array.from({ length: 12 }, (_, d) => {
        const w = fitPoly(tr.map((p) => p[0]), tr.map((p) => p[1]), d);
        return { w, train: mse(w, tr), test: mse(w, data.test) };
      }),
    [tr, data],
  );
  const cur = curves[deg];
  const H = 190;
  const X = scale(-1, 1, 12, W - 12);
  const Y = scale(-2, 2, H - 10, 10);
  const fitPath: [number, number][] = [];
  for (let x = -1; x <= 1.0001; x += 0.01) fitPath.push([X(x), Y(Math.max(-2, Math.min(2, evalPoly(cur.w, x))))]);
  const truePath: [number, number][] = [];
  for (let x = -1; x <= 1.0001; x += 0.02) truePath.push([X(x), Y(truth(x))]);
  const H2 = 150;
  const Xd = scale(0, 11, 22, W - 12);
  const emax = 0.6;
  const Ye = (e: number) => H2 - 18 - (Math.min(e, emax) / emax) * (H2 - 30);
  const best = curves.reduce((bi, c, i) => (c.test < curves[bi].test ? i : bi), 0);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok('train '), tok(fmt(cur.train, 3), 'gradient'), tok('   test '), tok(fmt(cur.test, 3), 'param')]} />} />
      <Plot title={`// a degree-${deg} curve through ${nTrain} points`} h={H} label={`Polynomial of degree ${deg} fitted to ${nTrain} noisy points`} legend={[{ color: colors.param, text: 'model' }, { color: colors.muted, text: 'true pattern', dashed: true }]}>
        <Path d={pathOf(truePath)} stroke={colors.muted} strokeWidth={1.5} strokeDasharray="5 4" fill="none" />
        {tr.map(([x, y], i) => (
          <Circle key={i} cx={X(x)} cy={Y(y)} r={4} fill={colors.ink} />
        ))}
        <Path d={pathOf(fitPath)} stroke={colors.param} strokeWidth={2.5} fill="none" />
      </Plot>
      <Plot title="// error vs complexity" h={H2} label="Training error falls with complexity while test error falls then rises" legend={[{ color: colors.gradient, text: 'training error' }, { color: colors.param, text: 'test error' }]}>
        <Path d={pathOf(curves.map((c, d) => [Xd(d), Ye(c.train)]))} stroke={colors.gradient} strokeWidth={2} fill="none" />
        <Path d={pathOf(curves.map((c, d) => [Xd(d), Ye(c.test)]))} stroke={colors.param} strokeWidth={2} fill="none" />
        <Line x1={Xd(deg)} x2={Xd(deg)} y1={8} y2={H2 - 18} stroke={colors.hyper} strokeDasharray="3 3" />
        <AxisLabel x={Xd(0)} y={H2 - 4} text="simple" anchor="start" />
        <AxisLabel x={Xd(11)} y={H2 - 4} text="complex" anchor="end" />
      </Plot>
      <Controls>
        <ParamSlider label="complexity (polynomial degree)" color={colors.hyper} value={deg} min={0} max={11} step={1} onChange={setDeg} display={String(deg)} />
        <ParamSlider label="training points" color={colors.param} value={nTrain} min={12} max={40} step={1} onChange={setNTrain} display={String(nTrain)} />
      </Controls>
      <Insight
        text={
          deg <= 1
            ? 'Underfitting: a straight line can’t follow the wave, so both errors are high. That’s high bias.'
            : deg >= 8
              ? 'Overfitting: the curve bends to hit noisy points, so training error is tiny but test error climbs. That’s high variance. Add training points and watch it calm down.'
              : 'Around here the model follows the real pattern without chasing the noise: low test error.'
        }
        footer={`lowest test error at degree ${best}`}
      />
    </View>
  );
}

/** Two score distributions and a threshold: confusion matrix, precision, recall and ROC. */
export function Threshold({ concept }: { concept: Concept }) {
  const [t, setT] = useState(0.5);
  const [sep, setSep] = useState(0.3);
  const [base, setBase] = useState(10); // % positives
  const s = 0.15;
  const muN = 0.5 - sep / 2;
  const muP = 0.5 + sep / 2;
  const tpr = 1 - normalCdf(t, muP, s);
  const fpr = 1 - normalCdf(t, muN, s);
  const pi = base / 100;
  const N = 1000;
  const TP = Math.round(N * pi * tpr);
  const FN = Math.round(N * pi) - TP;
  const FP = Math.round(N * (1 - pi) * fpr);
  const TN = Math.round(N * (1 - pi)) - FP;
  const precision = TP + FP ? TP / (TP + FP) : 0;
  const recall = tpr;
  const auc = normalCdf(sep / (s * Math.SQRT2));
  const H = 160;
  const X = scale(0, 1, 12, W - 12);
  const peak = normalPdf(0, 0, s);
  const Yd = (v: number) => H - 18 - (v / peak) * (H - 34);
  const neg: [number, number][] = [];
  const pos: [number, number][] = [];
  for (let x = 0; x <= 1.0001; x += 0.01) {
    neg.push([X(x), Yd(normalPdf(x, muN, s) * (1 - pi) * 2)]);
    pos.push([X(x), Yd(normalPdf(x, muP, s) * pi * 2)]);
  }
  const R = 130;
  const Xr = scale(0, 1, 40, 40 + R);
  const Yr = scale(0, 1, R + 14, 14);
  const roc: [number, number][] = [];
  for (let u = 1.2; u >= -0.2; u -= 0.02) roc.push([Xr(1 - normalCdf(u, muN, s)), Yr(1 - normalCdf(u, muP, s))]);
  const cell = (x: number, y: number, label: string, n: number, c: string) => (
    <>
      <Rect x={x} y={y} width={58} height={44} rx={6} fill={colors.bg} stroke={c} strokeWidth={1.5} />
      <SvgText x={x + 29} y={y + 18} fontSize={9} fill={colors.muted} fontFamily={fonts.mono} textAnchor="middle">{label}</SvgText>
      <SvgText x={x + 29} y={y + 35} fontSize={14} fill={c} fontFamily={fonts.monoBold} textAnchor="middle">{String(n)}</SvgText>
    </>
  );
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula?.parts.some((x) => x.key === 'tp') ? concept.formula : undefined}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok('precision '), tok(fmt(precision), 'param'), tok(' = '), tok(String(TP), 'gradient'), tok(' / ', 'op'), tok(`(${TP} + ${FP})`, 'hyper')]} />
            <Mono style={{ color: colors.inkSoft }}>recall {fmt(recall)} · AUC {fmt(auc)}</Mono>
          </View>
        }
      />
      <Plot title="// model scores" h={H} label="Score distributions for negatives and positives with a threshold line" legend={[{ color: colors.muted, text: 'negatives' }, { color: colors.param, text: 'positives' }, { color: colors.hyper, text: 'threshold' }]}>
        <Path d={pathOf(neg)} stroke={colors.muted} strokeWidth={2} fill="none" />
        <Path d={pathOf(pos)} stroke={colors.param} strokeWidth={2} fill="none" />
        <Line x1={X(t)} x2={X(t)} y1={8} y2={H - 18} stroke={colors.hyper} strokeWidth={2} />
        <AxisLabel x={X(0)} y={H - 4} text="score 0" anchor="start" />
        <AxisLabel x={X(1)} y={H - 4} text="1" anchor="end" />
      </Plot>
      <Plot title="// confusion matrix & ROC" h={R + 34} label={`Confusion matrix: ${TP} true positives, ${FP} false positives, ${FN} false negatives, ${TN} true negatives; ROC curve with the current point`}>
        <Path d={pathOf([[Xr(0), Yr(0)], [Xr(1), Yr(1)]])} stroke={colors.border} strokeDasharray="3 3" />
        <Path d={pathOf(roc)} stroke={colors.param} strokeWidth={2} fill="none" />
        <Rect x={Xr(0)} y={Yr(1)} width={R} height={R} fill="none" stroke={colors.borderStrong} />
        <Circle cx={Xr(fpr)} cy={Yr(tpr)} r={5} fill={colors.hyper} />
        <AxisLabel x={Xr(0.5)} y={R + 30} text="false-positive rate" />
        {cell(190, 18, 'TP', TP, colors.good)}
        {cell(254, 18, 'FN', FN, colors.param)}
        {cell(190, 68, 'FP', FP, colors.bad)}
        {cell(254, 68, 'TN', TN, colors.muted)}
      </Plot>
      <Controls>
        <ParamSlider label="threshold" color={colors.hyper} value={t} min={0} max={1} step={0.01} onChange={setT} />
        <ParamSlider label="how well the model separates" color={colors.gradient} value={sep} min={0} max={0.6} step={0.02} onChange={setSep} />
        <ParamSlider label="% of cases that are positive" color={colors.param} value={base} min={1} max={50} step={1} onChange={setBase} display={`${base}%`} />
      </Controls>
      <Insight
        text={
          base <= 5 && precision < 0.5
            ? 'Positives are rare, so even a decent model’s alerts are mostly false alarms. AUC didn’t change, but precision collapsed: that’s the base rate at work.'
            : t > 0.6
              ? 'A strict threshold: fewer, more trustworthy flags (higher precision), but more real cases slip through (lower recall).'
              : t < 0.4
                ? 'A lenient threshold: you catch most real cases (high recall) at the cost of many false alarms (lower precision).'
                : 'Move the threshold to trade precision against recall. Separation changes AUC; the base rate changes precision.'
        }
        footer={`per 1,000 cases · accuracy ${fmt(((TP + TN) / N) * 100, 0)}%`}
      />
    </View>
  );
}

const clusterColors = [colors.param, colors.hyper, colors.gradient, colors.op, colors.good, colors.inkSoft];

export function KMeans() {
  const [k, setK] = useState(3);
  const [iter, setIter] = useState(0);
  const pts = useMemo(() => {
    const r = mulberry32(21);
    const centres: [number, number][] = [[-1.5, 1], [1.5, 1.2], [0, -1.4]];
    return centres.flatMap(([cx, cy]) => Array.from({ length: 30 }, () => [cx + 0.55 * normalSample(r), cy + 0.55 * normalSample(r)] as [number, number]));
  }, []);
  const run = useMemo(() => {
    // deterministic starting centres on a ring around the data, so the iterations are visible
    let cs: [number, number][] = Array.from({ length: k }, (_, i) => {
      const a = Math.PI / 2 + (2 * Math.PI * i) / k + 0.6;
      return [2.6 * Math.cos(a), 2.6 * Math.sin(a)] as [number, number];
    });
    const history: { cs: [number, number][]; assign: number[] }[] = [];
    for (let it = 0; it <= 8; it++) {
      const assign = pts.map(([x, y]) => {
        let best = 0;
        let bd = Infinity;
        cs.forEach(([cx, cy], j) => {
          const d = (x - cx) ** 2 + (y - cy) ** 2;
          if (d < bd) { bd = d; best = j; }
        });
        return best;
      });
      history.push({ cs, assign });
      cs = cs.map((c, j) => {
        const mine = pts.filter((_, i) => assign[i] === j);
        if (!mine.length) return c;
        return [mine.reduce((s, p) => s + p[0], 0) / mine.length, mine.reduce((s, p) => s + p[1], 0) / mine.length] as [number, number];
      });
    }
    return history;
  }, [k, pts]);
  const step = run[Math.min(iter, run.length - 1)];
  const sse = pts.reduce((s, [x, y], i) => s + (x - step.cs[step.assign[i]][0]) ** 2 + (y - step.cs[step.assign[i]][1]) ** 2, 0);
  const H = 230;
  const X = scale(-3.2, 3.2, (W - (H - 20)) / 2, (W + (H - 20)) / 2);
  const Y = scale(-3.2, 3.2, H - 10, 10);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers numbers={<NumLine tokens={[tok('total squared distance '), tok(fmt(sse, 1), 'param'), tok(`  · step ${iter}`, 'hyper')]} />} />
      <Plot title={`// k = ${k} clusters`} h={H} label={`k-means with ${k} clusters after ${iter} steps`}>
        {pts.map(([x, y], i) => (
          <Circle key={i} cx={X(x)} cy={Y(y)} r={3.5} fill={clusterColors[step.assign[i] % clusterColors.length]} opacity={0.75} />
        ))}
        {step.cs.map(([cx, cy], j) => (
          <React.Fragment key={'c' + j}>
            <Circle cx={X(cx)} cy={Y(cy)} r={9} fill={colors.bg} stroke={clusterColors[j % clusterColors.length]} strokeWidth={3} />
            <Line x1={X(cx) - 4} x2={X(cx) + 4} y1={Y(cy)} y2={Y(cy)} stroke={colors.ink} strokeWidth={2} />
            <Line x1={X(cx)} x2={X(cx)} y1={Y(cy) - 4} y2={Y(cy) + 4} stroke={colors.ink} strokeWidth={2} />
          </React.Fragment>
        ))}
      </Plot>
      <Controls>
        <ParamSlider label="k · number of clusters" color={colors.hyper} value={k} min={1} max={6} step={1} onChange={(v) => { setK(v); setIter(0); }} display={String(k)} />
        <ParamSlider label="steps of assign → move" color={colors.param} value={iter} min={0} max={8} step={1} onChange={setIter} display={String(iter)} />
      </Controls>
      <Insight text={iter === 0 ? 'The centres start in poor places. Each step: every point joins its nearest centre, then each centre moves to the middle of its points. Slide the steps up.' : k === 3 ? 'With k = 3 the centres settle on the three real groups and the total distance stops falling.' : `With k = ${k} the algorithm still finds ${k} groups, whether or not ${k} real groups exist. Choosing k is your job.`} />
    </View>
  );
}

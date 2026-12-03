import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Button, Mono, Soft } from '../components/ui.tsx';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, Presets, W, fmt, pathOf } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

const L = (w: number) => (w - 3) * (w - 3);

export function gdPath(w0: number, eta: number, n: number): number[] {
  const ws = [w0];
  for (let i = 0; i < n; i++) ws.push(ws[i] - eta * 2 * (ws[i] - 3));
  return ws;
}

export function gdStatus(eta: number): { status: string; color: string; insight: string } {
  const r = 1 - 2 * eta;
  if (Math.abs(r) > 1.0001)
    return { status: 'DIVERGING', color: colors.bad, insight: 'Each step overshoots by more than it corrects, so w flies further from 3 every time and the loss explodes. This is what a too-high learning rate does to training.' };
  if (Math.abs(r) > 0.9999 && r < 0)
    return { status: 'BOUNCING', color: colors.bad, insight: 'The step lands exactly as far on the other side, so w bounces back and forth forever and never settles.' };
  if (r < 0)
    return { status: 'OVERSHOOTING', color: colors.warn, insight: 'Steps jump past the bottom and zig-zag across the valley. It still settles, but wastefully. A slightly smaller learning rate would be smoother.' };
  if (eta < 0.05)
    return { status: 'CRAWLING', color: colors.warn, insight: 'Tiny steps: it is heading the right way, but needs far more steps to get there. Real training would be slow and might stop before it arrives.' };
  return { status: 'CONVERGING', color: colors.good, insight: 'Each step moves downhill and the steps shrink as the slope flattens near w = 3. That shrinking slope is why gradient descent slows down naturally near the bottom.' };
}

export default function GradientDescent({ concept }: { concept: Concept }) {
  const [eta, setEta] = useState(0.1);
  const [w0, setW0] = useState(0);
  const [n, setN] = useState(5);
  const [k, setK] = useState(1);
  const ws = useMemo(() => gdPath(w0, eta, n), [w0, eta, n]);
  const step = Math.min(Math.max(k, 1), n);
  const wPrev = ws[step - 1];
  const wNew = ws[step];
  const slope = 2 * (wPrev - 3);
  const st = gdStatus(eta);

  const H = 200;
  const X = (w: number) => 14 + ((Math.max(-2, Math.min(8, w)) + 2) / 10) * (W - 28);
  const Y = (l: number) => H - 18 - (Math.min(l, 25) / 25) * (H - 30);
  const curve = pathOf(Array.from({ length: 41 }, (_, i) => -2 + i * 0.25).map((w) => [X(w), Y(L(w))]));
  const trail = pathOf(ws.map((w) => [X(w), Y(L(w))]));
  const dw = 1.2;

  return (
    <View style={{ gap: 14 }}>
      <Soft>Example loss: L(w) = (w − 3)². The lowest point is at w = 3, so that's where good steps should head.</Soft>
      <SymbolsOrNumbers
        formula={concept.formula}
        numbers={
          <View style={{ gap: 8 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>STEP {step} OF {n}</Mono>
            <Mono style={{ color: colors.inkSoft }}>
              slope = 2 × (<Mono style={{ color: colors.param }}>{fmt(wPrev)}</Mono> − 3) = <Mono style={{ color: colors.gradient }}>{fmt(slope)}</Mono>
            </Mono>
            <NumLine
              tokens={[
                tok(fmt(wNew), 'param'),
                tok(' = '),
                tok(fmt(wPrev), 'param'),
                tok(' − ', 'op'),
                tok(fmt(eta), 'hyper'),
                tok(' × '),
                tok(slope < 0 ? `(${fmt(slope)})` : fmt(slope), 'gradient'),
              ]}
            />
            <Mono style={{ color: colors.inkSoft }}>
              loss: {fmt(L(wPrev))} → {fmt(L(wNew))}
            </Mono>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Button label="‹ step" kind="secondary" onPress={() => setK(Math.max(1, step - 1))} style={{ flex: 1 }} />
              <Button label="step ›" kind="secondary" onPress={() => setK(Math.min(n, step + 1))} style={{ flex: 1 }} />
            </View>
          </View>
        }
      />
      <Plot
        title="// the loss curve"
        status={st.status}
        statusColor={st.color}
        h={H}
        label={`Loss curve with ${n} gradient descent steps, ${st.status.toLowerCase()}`}
        legend={[
          { color: colors.param, text: 'current w' },
          { color: colors.hyper, text: 'after this step' },
          { color: colors.gradient, text: 'slope' },
        ]}
      >
        <Line x1={X(3)} x2={X(3)} y1={8} y2={H - 18} stroke={colors.border} strokeDasharray="3 4" />
        <AxisLabel x={X(3)} y={H - 4} text="w = 3" />
        <Path d={curve} stroke={colors.ink} strokeWidth={2} fill="none" />
        <Path d={trail} stroke={colors.param} strokeWidth={1.5} strokeDasharray="4 3" fill="none" opacity={0.8} />
        {ws.map((w, i) => (
          <Circle key={i} cx={X(w)} cy={Y(L(w))} r={3.5} fill={colors.param} opacity={0.5} />
        ))}
        <Line x1={X(wPrev - dw)} y1={Y(Math.max(0, L(wPrev) - slope * dw))} x2={X(wPrev + dw)} y2={Y(Math.max(0, L(wPrev) + slope * dw))} stroke={colors.gradient} strokeWidth={2} />
        <Circle cx={X(wPrev)} cy={Y(L(wPrev))} r={7} fill={colors.param} stroke={colors.bg} strokeWidth={2} />
        <Circle cx={X(wNew)} cy={Y(L(wNew))} r={6} fill="none" stroke={colors.hyper} strokeWidth={2} />
      </Plot>
      <Controls>
        <ParamSlider label="η learning rate" color={colors.hyper} value={eta} min={0.01} max={1.1} step={0.01} onChange={setEta} />
        <ParamSlider label="starting w" color={colors.param} value={w0} min={-1} max={7} step={0.5} onChange={setW0} display={fmt(w0, 1)} />
        <ParamSlider label="steps" value={n} min={1} max={20} step={1} onChange={(v) => { setN(v); setK((kk) => Math.min(kk, v)); }} display={String(n)} />
        <Mono style={{ fontSize: 12, color: colors.muted }}>Try a preset learning rate</Mono>
        <Presets items={[{ label: 'tiny', v: 0.02 }, { label: 'good', v: 0.3 }, { label: 'big', v: 0.9 }, { label: 'too big', v: 1.05 }]} value={eta} onPick={setEta} />
      </Controls>
      <Insight text={st.insight} footer={`after ${n} steps: w = ${fmt(ws[n])} · loss = ${fmt(L(ws[n]))}`} />
    </View>
  );
}

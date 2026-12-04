import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors, fonts, roleColor } from '../theme/tokens.ts';
import { Card, Label, Mono } from '../components/ui.tsx';
import { AxisLabel, Controls, Insight, ParamSlider, Plot, W, fmt, pathOf, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';
import type { LabSpec, Role, Vals } from './labs/types.ts';

/** Like fmt, but big numbers get thousands separators instead of exponents. */
const show = (v: number, dp: number) => {
  if (!isFinite(v)) return '∞';
  if (Math.abs(v) < 10000) return fmt(v, dp);
  const s = Math.round(Math.abs(v)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (v < 0 ? '−' : '') + s;
};

/** Long plain-text pieces are split at spaces so the line can wrap between words. */
const splitLong = (t: string, r: Role) =>
  r === 'plain' && t.length > 14
    ? t.split(' ').map((w, i, all) => tok(i < all.length - 1 ? w + ' ' : w, r)).filter((x) => x.text !== '')
    : [tok(t, r)];

const colorOf = (r?: Role) => (r && r !== 'plain' ? roleColor[r] : colors.ink);

/** A generic interactive formula built from a LabSpec. */
export function Lab({ concept, spec }: { concept: Concept; spec: LabSpec }) {
  const [v, setV] = useState<Vals>(() => Object.fromEntries(spec.params.map((p) => [p.k, p.init])));
  const set = (k: string) => (x: number) => setV((old) => ({ ...old, [k]: x }));
  const xp = spec.params.find((p) => p.k === spec.chart.x)!;
  const outs = spec.outputs(v);

  const H = 190;
  const { lines, yMin, yMax } = useMemo(() => {
    const N = 80;
    const lines = spec.chart.series.map((s) => {
      const pts: [number, number][] = [];
      for (let i = 0; i <= N; i++) {
        const x = xp.min + ((xp.max - xp.min) * i) / N;
        const y = s.y(x, v);
        if (isFinite(y)) pts.push([x, y]);
      }
      return pts;
    });
    const ys = lines.flat().map((p) => p[1]);
    const lo = spec.chart.yMin ?? Math.min(0, ...ys);
    const hi = spec.chart.yMax ?? Math.max(...ys, lo + 1e-9);
    return { lines, yMin: lo, yMax: hi === lo ? lo + 1 : hi };
  }, [spec, v, xp]);

  const X = scale(xp.min, xp.max, 18, W - 10);
  const Y = scale(yMin, yMax, H - 16, 12);
  const clampY = (y: number) => Math.max(yMin, Math.min(yMax, y));
  const ref = spec.chart.ref ? (typeof spec.chart.ref.y === 'function' ? spec.chart.ref.y(v) : spec.chart.ref.y) : undefined;

  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers formula={concept.formula} numbers={<NumLine tokens={spec.numbers(v).flatMap(([t, r]) => splitLong(t, r ?? 'plain'))} />} />
      <Plot
        title={spec.title}
        h={H}
        label={`${spec.chart.yLabel} against ${spec.chart.xLabel}; current ${xp.label} ${fmt(v[xp.k])}`}
        legend={spec.chart.series.map((s) => ({ color: colorOf(s.role), text: s.label, dashed: s.dashed }))}
      >
        {ref !== undefined && ref >= yMin && ref <= yMax ? (
          <>
            <Line x1={18} x2={W - 10} y1={Y(ref)} y2={Y(ref)} stroke={colors.borderStrong} strokeDasharray="4 4" />
            <AxisLabel x={W - 12} y={Y(ref) - 4} text={spec.chart.ref!.label} anchor="end" />
          </>
        ) : null}
        <Line x1={X(v[xp.k])} x2={X(v[xp.k])} y1={10} y2={H - 14} stroke={colors.accent} strokeOpacity={0.35} />
        {lines.map((pts, i) => (
          <Path
            key={i}
            d={pathOf(pts.map(([x, y]) => [X(x), Y(clampY(y))]))}
            stroke={colorOf(spec.chart.series[i].role)}
            strokeWidth={2.5}
            strokeDasharray={spec.chart.series[i].dashed ? '6 4' : undefined}
            fill="none"
          />
        ))}
        {spec.chart.series.map((s, i) => {
          const y = s.y(v[xp.k], v);
          return isFinite(y) ? <Circle key={'d' + i} cx={X(v[xp.k])} cy={Y(clampY(y))} r={5} fill={colorOf(s.role)} stroke={colors.surface} strokeWidth={2} /> : null;
        })}
        <AxisLabel x={W - 10} y={H - 2} text={spec.chart.xLabel + ' →'} anchor="end" />
        <AxisLabel x={20} y={10} text={spec.chart.yLabel} anchor="start" />
      </Plot>
      <Card>
        <Label>// result</Label>
        <View style={{ gap: 6 }}>
          {outs.map((o) => (
            <View key={o.label} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
              <Mono style={{ fontSize: 13, color: colors.muted, flexShrink: 1 }}>{o.label}</Mono>
              <Mono style={{ fontSize: 15, color: colorOf(o.role) }}>{show(o.value, o.dp ?? 2) + (o.suffix ?? '')}</Mono>
            </View>
          ))}
        </View>
      </Card>
      <Controls>
        {spec.presets ? (
          <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap' }}>
            {spec.presets.map((p) => (
              <Text
                key={p.label}
                accessibilityRole="button"
                onPress={() => setV((old) => ({ ...old, ...p.values }))}
                style={{ fontFamily: fonts.monoBold, fontSize: 12, color: colors.hyper, borderWidth: 1, borderColor: colors.border, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 10, overflow: 'hidden' }}
              >
                {p.label}
              </Text>
            ))}
          </View>
        ) : null}
        {spec.params.map((p) => (
          <ParamSlider key={p.k} label={p.label} color={colorOf(p.role)} value={v[p.k]} min={p.min} max={p.max} step={p.step} onChange={set(p.k)} display={p.show ? p.show(v[p.k]) : undefined} />
        ))}
      </Controls>
      <Insight text={spec.insight(v)} />
    </View>
  );
}

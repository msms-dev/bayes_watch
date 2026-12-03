import React from 'react';
import { Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';
import { colors, fonts } from '../theme/tokens.ts';
import { Body, Card, Label, Mono } from '../components/ui.tsx';

export const W = 320; // chart width in SVG units; scales to the card width
export const fmt = (v: number, dp = 2): string => {
  if (!isFinite(v)) return '∞';
  if (Math.abs(v) >= 10000) return v.toExponential(1);
  const s = v.toFixed(dp);
  return s.startsWith('-') ? '−' + s.slice(1) : s;
};

export function ParamSlider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  color = colors.ink,
  display,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  color?: string;
  display?: string;
}) {
  return (
    <View style={{ gap: 2 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Mono style={{ fontSize: 13, color }}>{label}</Mono>
        <Mono style={{ fontSize: 13 }}>{display ?? fmt(value)}</Mono>
      </View>
      <Slider
        accessibilityLabel={label}
        value={value}
        minimumValue={min}
        maximumValue={max}
        step={step}
        onValueChange={(v: number) => onChange(Math.round(v / step) * step)}
        minimumTrackTintColor={colors.accent}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.accent}
        style={{ height: 36 }}
      />
    </View>
  );
}

export function Presets({ items, value, onPick, color = colors.hyper }: { items: { label: string; v: number }[]; value: number; onPick: (v: number) => void; color?: string }) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {items.map((p) => {
        const on = Math.abs(value - p.v) < 1e-6;
        return (
          <Text
            key={p.label}
            accessibilityRole="button"
            onPress={() => onPick(p.v)}
            style={{
              flex: 1,
              textAlign: 'center',
              paddingVertical: 11,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: on ? color : colors.border,
              backgroundColor: on ? color : 'transparent',
              color: on ? colors.onAccent : color,
              fontFamily: fonts.monoBold,
              fontSize: 12,
              overflow: 'hidden',
            }}
          >
            {p.label}
          </Text>
        );
      })}
    </View>
  );
}

/** Chart card with graph-paper grid. Children are SVG elements in a W × h space. */
export function Plot({ h = 200, children, title, status, statusColor, legend, label }: {
  h?: number;
  children: React.ReactNode;
  title: string;
  status?: string;
  statusColor?: string;
  legend?: { color: string; text: string; dashed?: boolean }[];
  label: string;
}) {
  const grid: React.ReactNode[] = [];
  for (let x = 0; x <= W; x += 22) grid.push(<Line key={'x' + x} x1={x} x2={x} y1={0} y2={h} stroke={colors.gridLine} strokeWidth={1} />);
  for (let y = 0; y <= h; y += 22) grid.push(<Line key={'y' + y} x1={0} x2={W} y1={y} y2={y} stroke={colors.gridLine} strokeWidth={1} />);
  return (
    <Card style={{ paddingHorizontal: 10 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6 }}>
        <Label>{title}</Label>
        {status ? <Mono style={{ fontSize: 11, color: statusColor ?? colors.muted, letterSpacing: 1 }}>{status}</Mono> : null}
      </View>
      <View accessible accessibilityRole="image" accessibilityLabel={label} style={{ width: '100%', aspectRatio: W / h }}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${W} ${h}`}>
          <Rect x={0} y={0} width={W} height={h} fill={colors.surface} />
          {grid}
          {children}
        </Svg>
      </View>
      {legend ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, paddingHorizontal: 6 }}>
          {legend.map((l) => (
            <Mono key={l.text} style={{ fontSize: 11, color: colors.muted }}>
              <Text style={{ color: l.color }}>{l.dashed ? '- - ' : '■ '}</Text>
              {l.text}
            </Mono>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

export function AxisLabel({ x, y, text, anchor = 'middle' }: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <SvgText x={x} y={y} fontSize={10} fill={colors.muted} fontFamily={fonts.mono} textAnchor={anchor}>
      {text}
    </SvgText>
  );
}

export function Insight({ text, footer }: { text: string; footer?: string }) {
  return (
    <Card tone={colors.accent} style={{ backgroundColor: colors.bg }}>
      <Mono style={{ fontSize: 12, color: colors.accent, letterSpacing: 1.2 }}>WHAT YOU'RE SEEING</Mono>
      <Body style={{ fontSize: 14 }}>{text}</Body>
      {footer ? <Mono style={{ fontSize: 12, color: colors.muted }}>{footer}</Mono> : null}
    </Card>
  );
}

export function Controls({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <Label>// change the numbers</Label>
      <View style={{ gap: 10 }}>{children}</View>
    </Card>
  );
}

/** Builds an SVG path from points. */
export function pathOf(points: [number, number][]): string {
  return points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
}

export function scale(d0: number, d1: number, r0: number, r1: number) {
  return (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
}

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

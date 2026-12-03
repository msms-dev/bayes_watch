import React, { useState } from 'react';
import { View } from 'react-native';
import { Circle, Defs, Line, Marker, Path, Polygon } from 'react-native-svg';
import type { Concept } from '../engine/types.ts';
import { colors } from '../theme/tokens.ts';
import { Mono } from '../components/ui.tsx';
import { Controls, Insight, ParamSlider, Plot, W, fmt, scale } from './kit.tsx';
import { NumLine, SymbolsOrNumbers, tok } from './NumbersFormula.tsx';

function Arrow({ x1, y1, x2, y2, color, id }: { x1: number; y1: number; x2: number; y2: number; color: string; id: string }) {
  return (
    <>
      <Defs>
        <Marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <Path d="M0 0L10 5L0 10z" fill={color} />
        </Marker>
      </Defs>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.5} markerEnd={`url(#${id})`} />
    </>
  );
}

export function DotProduct({ concept }: { concept: Concept }) {
  const [angA, setAngA] = useState(20);
  const [angB, setAngB] = useState(70);
  const [lenB, setLenB] = useState(2);
  const a: [number, number] = [2 * Math.cos((angA * Math.PI) / 180), 2 * Math.sin((angA * Math.PI) / 180)];
  const b: [number, number] = [lenB * Math.cos((angB * Math.PI) / 180), lenB * Math.sin((angB * Math.PI) / 180)];
  const dot = a[0] * b[0] + a[1] * b[1];
  const cos = dot / (2 * lenB);
  const H = 220;
  const X = scale(-3, 3, (W - (H - 20)) / 2, (W + (H - 20)) / 2);
  const Y = scale(-3, 3, H - 10, 10);
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        formula={concept.formula?.parts.some((p) => p.key === 'a') ? concept.formula : undefined}
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok(fmt(dot), 'param'), tok(' = '), tok(`${fmt(a[0], 1)}×${fmt(b[0], 1)}`, 'hyper'), tok(' + ', 'op'), tok(`${fmt(a[1], 1)}×${fmt(b[1], 1)}`, 'gradient')]} />
            <Mono style={{ color: colors.inkSoft }}>cosine similarity {fmt(cos)} · angle {fmt(Math.abs(((angB - angA + 540) % 360) - 180), 0)}°</Mono>
          </View>
        }
      />
      <Plot title="// two arrows" h={H} label={`Two vectors with dot product ${fmt(dot)}`} legend={[{ color: colors.hyper, text: 'a (length 2)' }, { color: colors.gradient, text: 'b' }]}>
        <Line x1={X(-3)} x2={X(3)} y1={Y(0)} y2={Y(0)} stroke={colors.borderStrong} />
        <Line x1={X(0)} x2={X(0)} y1={Y(-3)} y2={Y(3)} stroke={colors.borderStrong} />
        <Arrow id="arr-a" x1={X(0)} y1={Y(0)} x2={X(a[0])} y2={Y(a[1])} color={colors.hyper} />
        <Arrow id="arr-b" x1={X(0)} y1={Y(0)} x2={X(b[0])} y2={Y(b[1])} color={colors.gradient} />
      </Plot>
      <Controls>
        <ParamSlider label="direction of a (°)" color={colors.hyper} value={angA} min={0} max={359} step={1} onChange={setAngA} display={`${angA}°`} />
        <ParamSlider label="direction of b (°)" color={colors.gradient} value={angB} min={0} max={359} step={1} onChange={setAngB} display={`${angB}°`} />
        <ParamSlider label="length of b" color={colors.gradient} value={lenB} min={0.5} max={3} step={0.1} onChange={setLenB} display={fmt(lenB, 1)} />
      </Controls>
      <Insight
        text={
          Math.abs(cos) < 0.1
            ? 'At right angles the dot product is zero: the arrows share no direction. In taste terms, unrelated.'
            : cos > 0
              ? 'Pointing broadly the same way: a positive dot product. Lengthening b scales the dot product, but the cosine (pure direction) stays the same.'
              : 'Pointing apart: a negative dot product. In taste terms, opposite preferences.'
        }
      />
    </View>
  );
}

export function MatrixTransform() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(1);
  const [c, setC] = useState(1);
  const [d, setD] = useState(2);
  const T = (x: number, y: number): [number, number] => [a * x + b * y, c * x + d * y];
  const H = 230;
  const X = scale(-4, 4, (W - (H - 20)) / 2, (W + (H - 20)) / 2);
  const Y = scale(-4, 4, H - 10, 10);
  const sq: [number, number][] = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const tsq = sq.map(([x, y]) => T(x, y));
  // eigenvalues of [[a, b], [c, d]]
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  const eig = disc >= 0 ? [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2] : null;
  const eigvec = (l: number): [number, number] => {
    if (Math.abs(b) > 1e-9) return [b, l - a];
    if (Math.abs(c) > 1e-9) return [l - d, c];
    return Math.abs(l - a) < 1e-9 ? [1, 0] : [0, 1];
  };
  const norm = ([x, y]: [number, number]): [number, number] => {
    const n = Math.hypot(x, y) || 1;
    return [(x / n) * 3.5, (y / n) * 3.5];
  };
  return (
    <View style={{ gap: 14 }}>
      <SymbolsOrNumbers
        numbers={
          <View style={{ gap: 6 }}>
            <NumLine tokens={[tok('[['), tok(fmt(a, 1), 'hyper'), tok(', '), tok(fmt(b, 1), 'gradient'), tok('], ['), tok(fmt(c, 1), 'hyper'), tok(', '), tok(fmt(d, 1), 'gradient'), tok(']]')]} />
            <Mono style={{ color: colors.inkSoft }}>
              area scale (determinant) {fmt(det, 1)} · {eig ? `eigenvalues ${fmt(eig[0], 2)} and ${fmt(eig[1], 2)}` : 'no real eigenvectors (it rotates)'}
            </Mono>
          </View>
        }
      />
      <Plot title="// what the matrix does to a square" h={H} label="Unit square transformed by the matrix, with eigenvector directions" legend={[{ color: colors.muted, text: 'before', dashed: true }, { color: colors.param, text: 'after' }, { color: colors.hyper, text: 'eigenvectors' }]}>
        <Line x1={X(-4)} x2={X(4)} y1={Y(0)} y2={Y(0)} stroke={colors.borderStrong} />
        <Line x1={X(0)} x2={X(0)} y1={Y(-4)} y2={Y(4)} stroke={colors.borderStrong} />
        {eig
          ? eig.map((l, i) => {
              const [vx, vy] = norm(eigvec(l));
              return <Line key={i} x1={X(-vx)} y1={Y(-vy)} x2={X(vx)} y2={Y(vy)} stroke={colors.hyper} strokeWidth={1.5} strokeDasharray="5 4" />;
            })
          : null}
        <Polygon points={sq.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')} fill="none" stroke={colors.muted} strokeDasharray="4 3" />
        <Polygon points={tsq.map(([x, y]) => `${X(Math.max(-4, Math.min(4, x)))},${Y(Math.max(-4, Math.min(4, y)))}`).join(' ')} fill={colors.param} fillOpacity={0.2} stroke={colors.param} strokeWidth={2} />
        <Circle cx={X(Math.max(-4, Math.min(4, a)))} cy={Y(Math.max(-4, Math.min(4, c)))} r={4} fill={colors.hyper} />
        <Circle cx={X(Math.max(-4, Math.min(4, b)))} cy={Y(Math.max(-4, Math.min(4, d)))} r={4} fill={colors.gradient} />
      </Plot>
      <Controls>
        <ParamSlider label="a · where (1,0) goes: x" color={colors.hyper} value={a} min={-3} max={3} step={0.5} onChange={setA} display={fmt(a, 1)} />
        <ParamSlider label="c · where (1,0) goes: y" color={colors.hyper} value={c} min={-3} max={3} step={0.5} onChange={setC} display={fmt(c, 1)} />
        <ParamSlider label="b · where (0,1) goes: x" color={colors.gradient} value={b} min={-3} max={3} step={0.5} onChange={setB} display={fmt(b, 1)} />
        <ParamSlider label="d · where (0,1) goes: y" color={colors.gradient} value={d} min={-3} max={3} step={0.5} onChange={setD} display={fmt(d, 1)} />
      </Controls>
      <Insight
        text={
          Math.abs(det) < 1e-9
            ? 'The determinant is zero: the square is flattened onto a line. Information is lost, and the matrix can’t be undone.'
            : eig
              ? 'The dashed lines are the eigenvectors: points on them stay on the same line, just stretched by the eigenvalue. PCA finds these lines for a data cloud.'
              : 'This matrix rotates, so no direction stays put: there are no real eigenvectors.'
        }
        footer="the dots mark where (1, 0) and (0, 1) land: the matrix's columns"
      />
    </View>
  );
}

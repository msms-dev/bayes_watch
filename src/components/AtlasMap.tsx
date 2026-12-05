import React, { useCallback, useMemo, useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Slider from '@react-native-community/slider';
import { GestureDetector, usePanGesture, usePinchGesture, useSimultaneousGestures, useTapGesture } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import Svg, { Circle, G, Path, Rect, Text as SvgText } from 'react-native-svg';
import type { ConceptStatus } from '../engine/state.ts';
import { atlasLayout, boxById, COL_W, hitTest, levelOf, nodeById, type MapLevel } from '../engine/atlasLayout.ts';
import { prereqsOf, unlocksOf } from '../content/index.ts';
import { colors, fonts } from '../theme/tokens.ts';
import { Mono } from './ui.tsx';

const { width: WW, height: WH, boxes, nodes, bandLabels, layerEdges } = atlasLayout;
const MAX_ZOOM = 3;

const statusColor: Record<ConceptStatus, string> = {
  mastered: colors.good,
  learning: colors.accent,
  fading: colors.warn,
  new: colors.muted,
};

function clampT(t: number, s: number, view: number, content: number): number {
  'worklet';
  const size = content * s;
  if (size <= view) return (view - size) / 2;
  const margin = 40;
  return Math.min(margin, Math.max(view - size - margin, t));
}

/** Split text into lines of at most n characters, breaking between words. */
const wrap = (t: string, n: number): string[] => {
  const lines: string[] = [];
  let line = '';
  for (const w of t.split(' ')) {
    if ((line + ' ' + w).trim().length > n && line) {
      lines.push(line);
      line = w;
    } else line = (line + ' ' + w).trim();
  }
  if (line) lines.push(line);
  return lines;
};

/** Keep at most max lines, ending with an ellipsis if text was cut. */
const fitLines = (lines: string[], max: number): string[] =>
  lines.length <= max ? lines : [...lines.slice(0, max - 1), lines[max - 1].replace(/.?$/, '…')];

const trunc = (t: string, n: number) => (t.length <= n ? t : t.slice(0, Math.max(1, n - 1)) + '…');

/** Smooth S-curve between two points, flowing left to right. */
function curve(x1: number, y1: number, x2: number, y2: number): string {
  const dx = Math.max(30, Math.abs(x2 - x1) * 0.5);
  return `M${x1} ${y1} C${x1 + dx} ${y1} ${x2 - dx} ${y2} ${x2} ${y2}`;
}

export function AtlasMap({
  statusOf,
  progressOf,
  visible,
  selected,
  onSelect,
}: {
  statusOf: (id: string) => ConceptStatus;
  progressOf: (layerId: string) => number;
  visible: (id: string) => boolean;
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  const [view, setView] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(0.2);
  const s = useSharedValue(0.2);
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const start = useSharedValue({ s: 1, tx: 0, ty: 0, wx: 0, wy: 0 });
  const vw = useSharedValue(0);
  const vh = useSharedValue(0);
  const minZoom = view.w ? Math.min(view.w / WW, view.h / WH) * 0.96 : 0.15;
  const minZ = useSharedValue(0.15);
  const level: MapLevel = levelOf(zoom);

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (Math.abs(width - view.w) < 1 && Math.abs(height - view.h) < 1) return;
    const first = view.w === 0;
    setView({ w: width, h: height });
    vw.set(width);
    vh.set(height);
    const fitAll = Math.min(width / WW, height / WH) * 0.96;
    minZ.set(fitAll);
    if (first) {
      // Start fitted to the width at the top (sections visible); zoom out to see everything.
      const z = Math.max(fitAll, (width / WW) * 0.98);
      s.set(z);
      tx.set(clampT(0, z, width, WW));
      ty.set(clampT(0, z, height, WH));
      setZoom(z);
    } else {
      // The panel below opened or closed: keep the view, just re-clamp it.
      const z = Math.max(fitAll, s.get());
      s.set(z);
      tx.set(clampT(tx.get(), z, width, WW));
      ty.set(clampT(ty.get(), z, height, WH));
      setZoom(z);
    }
  };

  /** Jump or glide to a zoom level, keeping a given screen point fixed. */
  const zoomTo = useCallback(
    (z: number, cx: number, cy: number, animate: boolean) => {
      const nz = Math.min(MAX_ZOOM, Math.max(minZ.get(), z));
      const wx = (cx - tx.get()) / s.get();
      const wy = (cy - ty.get()) / s.get();
      const ntx = clampT(cx - wx * nz, nz, vw.get(), WW);
      const nty = clampT(cy - wy * nz, nz, vh.get(), WH);
      if (animate) {
        s.set(withTiming(nz, { duration: 380 }));
        tx.set(withTiming(ntx, { duration: 380 }));
        ty.set(withTiming(nty, { duration: 380 }));
      } else {
        s.set(nz);
        tx.set(ntx);
        ty.set(nty);
      }
      setZoom(nz);
    },
    [s, tx, ty, vw, vh, minZ],
  );

  /** Fit a section's box to the screen. */
  const focusLayer = useCallback(
    (id: string) => {
      const b = boxById[id];
      if (!b) return;
      const nz = Math.min(MAX_ZOOM, Math.max(1.05, Math.min((vw.get() * 0.92) / b.w, (vh.get() * 0.92) / b.h)));
      const ntx = clampT(vw.get() / 2 - (b.x + b.w / 2) * nz, nz, vw.get(), WW);
      const nty = clampT(vh.get() / 2 - (b.y + Math.min(b.h, vh.get() / nz) / 2) * nz, nz, vh.get(), WH);
      s.set(withTiming(nz, { duration: 420 }));
      tx.set(withTiming(ntx, { duration: 420 }));
      ty.set(withTiming(nty, { duration: 420 }));
      setZoom(nz);
    },
    [s, tx, ty, vw, vh],
  );

  const pinch = usePinchGesture({
    onActivate: (e) => {
      start.set({ s: s.get(), tx: tx.get(), ty: ty.get(), wx: (e.focalX - tx.get()) / s.get(), wy: (e.focalY - ty.get()) / s.get() });
    },
    onUpdate: (e) => {
      const nz = Math.min(MAX_ZOOM, Math.max(minZ.get(), start.get().s * e.scale));
      s.set(nz);
      tx.set(clampT(e.focalX - start.get().wx * nz, nz, vw.get(), WW));
      ty.set(clampT(e.focalY - start.get().wy * nz, nz, vh.get(), WH));
    },
    onFinalize: () => {
      scheduleOnRN(setZoom, s.get());
    },
  });

  const pan = usePanGesture({
    maxPointers: 1,
    onBegin: () => {
      start.set({ s: s.get(), tx: tx.get(), ty: ty.get(), wx: 0, wy: 0 });
    },
    onUpdate: (e) => {
      tx.set(clampT(start.get().tx + e.translationX, s.get(), vw.get(), WW));
      ty.set(clampT(start.get().ty + e.translationY, s.get(), vh.get(), WH));
    },
  });

  const tap = useTapGesture({
    runOnJS: true,
    onActivate: (e) => {
      const wx = (e.x - tx.get()) / s.get();
      const wy = (e.y - ty.get()) / s.get();
      const hit = hitTest(wx, wy);
      if (!hit) return onSelect(null);
      if (hit.kind === 'concept' && levelOf(s.get()) === 2) return onSelect(hit.id === selected ? null : hit.id);
      // Zoomed out, a tap opens up the section it landed in.
      const lid = hit.kind === 'concept' ? (nodeById[hit.id]?.layer ?? '') : hit.id;
      focusLayer(lid);
    },
  });

  const gestures = useSimultaneousGestures(pinch, pan, tap);

  const stage = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.get() }, { translateY: ty.get() }, { scale: s.get() }],
  }));

  // Sizes are set in screen pixels and divided by the zoom, so text stays readable at every level.
  const px = (n: number) => n / zoom;
  const dotR = Math.min(6.5, Math.max(3.5, 2.2 / zoom));
  const related = useMemo(() => {
    if (!selected) return null;
    return { pre: new Set(prereqsOf(selected)), post: new Set(unlocksOf(selected)) };
  }, [selected]);

  const svg = (
    <Svg width={WW} height={WH}>
      {bandLabels.map((b) => (
        <G key={b.id}>
          <Rect x={b.x - 12} y={b.y} width={b.w + 24} height={b.h} rx={16} fill={colors.surface} opacity={0.45} />
          <SvgText x={b.x} y={b.y + 8 + Math.min(px(15), 50)} fill={colors.ink} fontSize={Math.min(px(level === 0 ? 17 : 14), 54)} fontFamily={fonts.monoBold}>
            {b.title.toUpperCase()}
          </SvgText>
          {level > 0 ? (
            <SvgText x={b.x} y={b.y + 14 + px(15) + px(13)} fill={colors.muted} fontSize={px(11)} fontFamily={fonts.mono}>
              {b.sub}
            </SvgText>
          ) : null}
        </G>
      ))}

      {!selected
        ? layerEdges.map((e) => {
            const a = boxById[e.from];
            const b = boxById[e.to];
            if (!a || !b) return null;
            const below = b.y > a.y + a.h - 1;
            const above = a.y > b.y + b.h - 1;
            const vcurve = (x1: number, y1: number, x2: number, y2: number) => {
              const dy = Math.max(24, Math.abs(y2 - y1) * 0.45);
              return `M${x1} ${y1} C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}`;
            };
            const d = below
              ? vcurve(a.x + a.w / 2, a.y + a.h, b.x + b.w / 2, b.y)
              : above
                ? vcurve(b.x + b.w / 2, b.y + b.h, a.x + a.w / 2, a.y)
                : b.x > a.x
                  ? curve(a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2)
                  : curve(b.x + b.w, b.y + b.h / 2, a.x, a.y + a.h / 2);
            return <Path key={`${e.from}>${e.to}`} d={d} stroke={colors.accent} strokeOpacity={level === 2 ? 0.12 : 0.22} strokeWidth={px(Math.min(4, 0.7 + e.count * 0.35))} fill="none" />;
          })
        : null}

      {boxes.map((b) => {
        const p = progressOf(b.id);
        return (
          <G key={b.id}>
            <Rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={colors.bg} stroke={colors.border} strokeWidth={px(1)} />
            <Rect x={b.x} y={b.y + b.h - px(3)} width={b.w * p} height={px(3)} fill={colors.good} />
            {level === 1
              ? fitLines(wrap(`${b.id} · ${b.title}`, Math.max(6, Math.floor(((COL_W - 44) * zoom) / (12 * 0.6)))), Math.max(1, Math.floor((b.h - px(14)) / px(16)))).map((line, i) => (
                  <SvgText key={i} x={b.x + 30} y={b.y + px(18) + i * px(16)} fill={colors.ink} fontSize={px(12)} fontFamily={fonts.monoBold}>
                    {line}
                  </SvgText>
                ))
              : null}
            {level === 1 && wrap(`${b.id} · ${b.title}`, Math.max(6, Math.floor(((COL_W - 44) * zoom) / (12 * 0.6)))).length * px(16) + px(34) <= b.h ? (
              <SvgText x={b.x + 30} y={b.y + b.h - px(10)} fill={colors.muted} fontSize={px(11)} fontFamily={fonts.mono}>
                {Math.round(p * 100)}% done
              </SvgText>
            ) : null}
            {level === 2 ? (
              <SvgText x={b.x + 10} y={b.y + 9 + px(11)} fill={colors.ink} fontSize={px(12)} fontFamily={fonts.monoBold}>
                {trunc(`${b.id} · ${b.title}`, Math.floor(((COL_W - 20) * zoom) / (12 * 0.62)))}
              </SvgText>
            ) : null}
          </G>
        );
      })}

      {related && selected
        ? [...related.pre, ...related.post].map((id) => {
            const a = nodeById[related.pre.has(id) ? id : selected];
            const b = nodeById[related.pre.has(id) ? selected : id];
            if (!a || !b) return null;
            const k = Math.min(140, 30 + Math.abs(b.y - a.y) * 0.12 + Math.abs(b.x - a.x) * 0.1);
            const d = `M${a.x} ${a.y} C${a.x - k} ${a.y} ${b.x - k} ${b.y} ${b.x} ${b.y}`;
            return <Path key={'r' + id} d={d} stroke={related.pre.has(id) ? colors.hyper : colors.gradient} strokeWidth={px(2)} fill="none" strokeOpacity={0.9} />;
          })
        : null}

      {nodes.map((n) => {
        const st = statusOf(n.id);
        const isSel = n.id === selected;
        const dim = (related && !isSel && !related.pre.has(n.id) && !related.post.has(n.id)) || !visible(n.id);
        const ring = isSel ? colors.ink : related?.pre.has(n.id) ? colors.hyper : related?.post.has(n.id) ? colors.gradient : statusColor[st];
        return (
          <G key={n.id} opacity={dim ? 0.22 : 1}>
            <Circle cx={n.x} cy={n.y} r={isSel ? dotR * 1.4 : dotR} fill={st === 'new' ? colors.bg : statusColor[st]} stroke={ring} strokeWidth={px(isSel ? 2.5 : 1.5)} />
            {level === 2 ? (
              <SvgText x={n.x + 12} y={n.y + px(4)} fill={st === 'new' ? colors.inkSoft : colors.ink} fontSize={px(12)} fontFamily={fonts.sans}>
                {trunc(n.title, Math.floor(((COL_W - 30) * zoom) / 6.6))}
              </SvgText>
            ) : null}
          </G>
        );
      })}
    </Svg>
  );

  const sliderValue = view.w ? Math.log(zoom / minZoom) / Math.log(MAX_ZOOM / minZoom) : 0;

  return (
    <View style={{ flex: 1, gap: 8 }}>
      <View onLayout={onLayout} style={{ flex: 1, overflow: 'hidden', borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg }}>
        <GestureDetector gesture={gestures}>
          <View style={{ flex: 1 }} accessibilityLabel="Map of all concepts. Pinch to zoom, drag to move, tap a concept to see its connections.">
            <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: WW, height: WH, transformOrigin: 'top left' }, stage]}>{svg}</Animated.View>
          </View>
        </GestureDetector>
      </View>
      <View style={{ gap: 2 }}>
        <Slider
          accessibilityLabel="Zoom"
          minimumValue={0}
          maximumValue={1}
          value={sliderValue}
          onValueChange={(v) => zoomTo(minZoom * (MAX_ZOOM / minZoom) ** v, view.w / 2, view.h / 2, false)}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.accent}
        />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 }}>
          {(['AREAS', 'SECTIONS', 'CONCEPTS'] as const).map((t, i) => (
            <Mono key={t} style={{ fontSize: 10, color: level === i ? colors.accent : colors.muted }}>
              {t}
            </Mono>
          ))}
        </View>
      </View>
    </View>
  );
}

import React, { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Animated, Easing, PanResponder, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
import Slider from '@react-native-community/slider';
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

type Cur = { s: number; tx: number; ty: number; vw: number; vh: number; minZ: number; ox: number; oy: number };
type Handlers = { apply: (z: number, x: number, y: number) => void; tap: (x: number, y: number) => void; settle: (z: number) => void };

/** One-finger drag, two-finger pinch around the fingers' midpoint, and tap — with React Native's own responder. */
function makeResponder(curRef: RefObject<Cur>, h: RefObject<Handlers>) {
  let t0 = 0;
  let moved = false;
  let pan = { tx: 0, ty: 0, x: 0, y: 0 };
  let pinch: { d: number; s: number; wx: number; wy: number } | null = null;
  const pts = (e: GestureResponderEvent) => e.nativeEvent.touches.map((t) => ({ x: t.pageX - curRef.current.ox, y: t.pageY - curRef.current.oy }));
  const startPan = (x: number, y: number) => {
    pan = { tx: curRef.current.tx, ty: curRef.current.ty, x, y };
  };
  return PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => {
      t0 = Date.now();
      moved = false;
      pinch = null;
      const p = pts(e)[0] ?? { x: 0, y: 0 };
      startPan(p.x, p.y);
    },
    onPanResponderMove: (e) => {
      const c = curRef.current;
      const p = pts(e);
      if (p.length >= 2) {
        const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1;
        const mx = (p[0].x + p[1].x) / 2;
        const my = (p[0].y + p[1].y) / 2;
        if (!pinch) pinch = { d, s: c.s, wx: (mx - c.tx) / c.s, wy: (my - c.ty) / c.s };
        const nz = Math.min(MAX_ZOOM, Math.max(c.minZ, (pinch.s * d) / pinch.d));
        h.current.apply(nz, clampT(mx - pinch.wx * nz, nz, c.vw, WW), clampT(my - pinch.wy * nz, nz, c.vh, WH));
        moved = true;
        return;
      }
      if (!p.length) return;
      if (pinch) {
        // Two fingers back to one: carry on as a drag from here.
        pinch = null;
        startPan(p[0].x, p[0].y);
        h.current.settle(c.s);
        return;
      }
      const dx = p[0].x - pan.x;
      const dy = p[0].y - pan.y;
      if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (moved) h.current.apply(c.s, clampT(pan.tx + dx, c.s, c.vw, WW), clampT(pan.ty + dy, c.s, c.vh, WH));
    },
    onPanResponderRelease: (_e, g) => {
      if (!moved && Date.now() - t0 < 350) h.current.tap(g.x0 - curRef.current.ox, g.y0 - curRef.current.oy);
      else h.current.settle(curRef.current.s);
      pinch = null;
    },
    onPanResponderTerminate: () => {
      pinch = null;
      h.current.settle(curRef.current.s);
    },
  });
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
  // Live transform: Animated values drive the view, `cur` mirrors them for gesture maths.
  const [anim] = useState(() => ({ s: new Animated.Value(0.2), tx: new Animated.Value(0), ty: new Animated.Value(0) }));
  const cur = useRef<Cur>({ s: 0.2, tx: 0, ty: 0, vw: 0, vh: 0, minZ: 0.15, ox: 0, oy: 0 });
  const box = useRef<React.ComponentRef<typeof View>>(null);
  const minZoom = view.w ? Math.min(view.w / WW, view.h / WH) * 0.96 : 0.15;
  const level: MapLevel = levelOf(zoom);

  const apply = useCallback(
    (z: number, x: number, y: number, ms = 0) => {
      const c = cur.current;
      c.s = z;
      c.tx = x;
      c.ty = y;
      if (ms) {
        const t = (v: Animated.Value, to: number) => Animated.timing(v, { toValue: to, duration: ms, easing: Easing.out(Easing.cubic), useNativeDriver: true });
        Animated.parallel([t(anim.s, z), t(anim.tx, x), t(anim.ty, y)]).start();
      } else {
        anim.s.setValue(z);
        anim.tx.setValue(x);
        anim.ty.setValue(y);
      }
    },
    [anim],
  );

  const measure = () => box.current?.measureInWindow((x: number, y: number) => {
    cur.current.ox = x;
    cur.current.oy = y;
  });

  const onLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    measure();
    if (Math.abs(width - view.w) < 1 && Math.abs(height - view.h) < 1) return;
    const first = view.w === 0;
    setView({ w: width, h: height });
    const c = cur.current;
    c.vw = width;
    c.vh = height;
    const fitAll = Math.min(width / WW, height / WH) * 0.96;
    c.minZ = fitAll;
    // First time: fit the width at the top. Later (panel opened/closed): keep the view, re-clamp.
    const z = first ? Math.max(fitAll, (width / WW) * 0.98) : Math.max(fitAll, c.s);
    apply(z, clampT(first ? 0 : c.tx, z, width, WW), clampT(first ? 0 : c.ty, z, height, WH));
    setZoom(z);
  };

  /** Jump or glide to a zoom level, keeping a given screen point fixed. */
  const zoomTo = useCallback(
    (z: number, cx: number, cy: number, animate: boolean) => {
      const c = cur.current;
      const nz = Math.min(MAX_ZOOM, Math.max(c.minZ, z));
      const wx = (cx - c.tx) / c.s;
      const wy = (cy - c.ty) / c.s;
      apply(nz, clampT(cx - wx * nz, nz, c.vw, WW), clampT(cy - wy * nz, nz, c.vh, WH), animate ? 380 : 0);
      setZoom(nz);
    },
    [apply],
  );

  /** Fit a section's box to the screen. */
  const focusLayer = useCallback(
    (id: string) => {
      const b = boxById[id];
      if (!b) return;
      const c = cur.current;
      const nz = Math.min(MAX_ZOOM, Math.max(1.05, Math.min((c.vw * 0.92) / b.w, (c.vh * 0.92) / b.h)));
      const ntx = clampT(c.vw / 2 - (b.x + b.w / 2) * nz, nz, c.vw, WW);
      const nty = clampT(c.vh / 2 - (b.y + Math.min(b.h, c.vh / nz) / 2) * nz, nz, c.vh, WH);
      apply(nz, ntx, nty, 420);
      setZoom(nz);
    },
    [apply],
  );

  // The responder is created once; it reaches the latest handlers through this ref.
  const handlers = useRef<Handlers>({ apply, tap: () => {}, settle: () => {} });
  useEffect(() => {
    handlers.current = {
      apply,
      settle: (z: number) => setZoom(z),
      tap: (x: number, y: number) => {
        const c = cur.current;
        const hit = hitTest((x - c.tx) / c.s, (y - c.ty) / c.s);
        if (!hit) return onSelect(null);
        if (hit.kind === 'concept' && levelOf(c.s) === 2) return onSelect(hit.id === selected ? null : hit.id);
        // Zoomed out, a tap opens up the section it landed in.
        focusLayer(hit.kind === 'concept' ? (nodeById[hit.id]?.layer ?? '') : hit.id);
      },
    };
  });
  // The refs are only read inside touch handlers, never while rendering.
  // eslint-disable-next-line react-hooks/refs
  const [responder] = useState(() => makeResponder(cur, handlers));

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
        <View ref={box} style={{ flex: 1 }} {...responder.panHandlers} accessibilityLabel="Map of all concepts. Pinch to zoom, drag to move, tap a concept to see its connections.">
          <Animated.View
            pointerEvents="none"
            style={{ position: 'absolute', left: 0, top: 0, width: WW, height: WH, transformOrigin: 'top left', transform: [{ translateX: anim.tx }, { translateY: anim.ty }, { scale: anim.s }] }}
          >
            {svg}
          </Animated.View>
        </View>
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

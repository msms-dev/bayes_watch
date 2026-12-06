import React, { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Animated, Easing, PanResponder, Pressable, View, type GestureResponderEvent, type LayoutChangeEvent } from 'react-native';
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

/**
 * Fit a section title into a box: shrink the font (down to 9 px on screen) until the longest word fits,
 * wrap between words, cut any word that still won't fit, and keep only the lines the box has room for.
 * Mono glyphs are about 0.62 em wide; the extra margin covers small differences between platforms.
 */
function fitTitle(title: string, availPx: number, heightPx: number): { lines: string[]; fs: number } {
  const CH = 0.64;
  const longest = Math.max(...title.split(' ').map((w) => w.length));
  let fs = 12;
  if (longest * fs * CH > availPx) fs = Math.max(9, availPx / (longest * CH));
  const n = Math.max(3, Math.floor(availPx / (fs * CH)));
  const lines = wrap(title, n).map((l) => trunc(l, n));
  return { lines: fitLines(lines, Math.max(1, Math.floor(heightPx / (fs * 1.34)))), fs };
}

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
        <Rect key={b.id} x={b.x - 12} y={b.y} width={b.w + 24} height={b.h} rx={16} fill={colors.surface} opacity={0.45} />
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

      {bandLabels.map((b) => (
        <G key={b.id}>
          {(() => {
            const fs = Math.min(px(level === 0 ? 17 : 14), 54);
            const w = Math.max(b.title.length * fs * 0.64, level > 0 ? b.sub.length * px(11) * 0.64 : 0) + px(12);
            const h = 8 + Math.min(px(15), 50) + (level > 0 ? px(13) + px(8) : px(8));
            return <Rect x={b.x - px(6)} y={b.y + 4} width={w} height={h} rx={px(6)} fill={colors.bg} opacity={0.92} />;
          })()}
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

      {boxes.map((b) => {
        const p = progressOf(b.id);
        return (
          <G key={b.id}>
            <Rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={colors.surface} stroke={colors.borderStrong} strokeWidth={px(1.5)} />
            <Rect x={b.x} y={b.y + b.h - px(3)} width={b.w * p} height={px(3)} fill={colors.good} />
            {level === 1
              ? (() => {
                  const avail = (b.w - 30 - 10) * zoom;
                  // Use the whole box for the title when it's short; "x% done" only shows if there's room left.
                  const { lines, fs } = fitTitle(`${b.id} · ${b.title}`, avail, Math.max(b.h * zoom - 14, 16));
                  const lh = fs * 1.34;
                  const fitsDone = lines.length * lh + 14 + 22 <= b.h * zoom;
                  return (
                    <>
                      {lines.map((line, i) => (
                        <SvgText key={i} x={b.x + 30} y={b.y + px(8 + fs) + i * px(lh)} fill={colors.ink} fontSize={px(fs)} fontFamily={fonts.monoBold}>
                          {line}
                        </SvgText>
                      ))}
                      {fitsDone ? (
                        <SvgText x={b.x + 30} y={b.y + b.h - px(10)} fill={colors.muted} fontSize={px(11)} fontFamily={fonts.mono}>
                          {Math.round(p * 100)}% done
                        </SvgText>
                      ) : null}
                    </>
                  );
                })()
              : null}
            {level === 2 ? (
              <SvgText x={b.x + 10} y={b.y + 9 + px(11)} fill={colors.ink} fontSize={px(12)} fontFamily={fonts.monoBold}>
                {trunc(`${b.id} · ${b.title}`, Math.floor(((b.w - 20) * zoom) / (12 * 0.64)))}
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
                {trunc(n.title, Math.floor(((COL_W - 36) * zoom) / 7.0))}
              </SvgText>
            ) : null}
          </G>
        );
      })}
    </Svg>
  );

  // Zoom controls: tap a level (or − / +) and the map glides there. Only the picture moves during the glide;
  // the labels are redrawn once, when it lands, which is what keeps it smooth (same as a pinch).
  const LEVEL_ZOOM = [0, 0.6, 1.2];
  const glide = useRef<ReturnType<typeof setTimeout> | null>(null);
  const goLevel = (l: number) => {
    const c = cur.current;
    const target = Math.min(MAX_ZOOM, Math.max(c.minZ, l === 0 ? minZoom : LEVEL_ZOOM[l]));
    const wx = (view.w / 2 - c.tx) / c.s;
    const wy = (view.h / 2 - c.ty) / c.s;
    const ms = 380;
    apply(target, clampT(view.w / 2 - wx * target, target, c.vw, WW), clampT(view.h / 2 - wy * target, target, c.vh, WH), ms);
    if (glide.current) clearTimeout(glide.current);
    glide.current = setTimeout(() => setZoom(target), ms + 20);
  };
  useEffect(() => () => { if (glide.current) clearTimeout(glide.current); }, []);
  const zoomBtn = (label: string, to: number, a11y: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={a11y}
      disabled={to < 0 || to > 2}
      onPress={() => goLevel(to)}
      style={({ pressed }) => ({ width: 40, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? colors.surfaceInset : colors.surface, borderWidth: 1, borderColor: colors.border, opacity: to < 0 || to > 2 ? 0.35 : 1 })}
    >
      <Mono style={{ fontSize: 18, color: colors.accent }}>{label}</Mono>
    </Pressable>
  );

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
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {zoomBtn('−', level - 1, 'Zoom out')}
        <View style={{ flex: 1, flexDirection: 'row', backgroundColor: colors.surface, borderRadius: 10, borderWidth: 1, borderColor: colors.border, padding: 3 }}>
          {(['Areas', 'Sections', 'Concepts'] as const).map((name, i) => (
            <Pressable
              key={name}
              accessibilityRole="button"
              accessibilityState={{ selected: level === i }}
              onPress={() => goLevel(i)}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 7, borderRadius: 8, backgroundColor: level === i ? colors.accent : 'transparent' }}
            >
              <Mono style={{ fontSize: 11, letterSpacing: 0.6, color: level === i ? colors.surface : colors.muted }}>{name.toUpperCase()}</Mono>
            </Pressable>
          ))}
        </View>
        {zoomBtn('+', level + 1, 'Zoom in')}
      </View>
    </View>
  );
}

// Fixed positions for the Atlas map, in "world" units. Reads top to bottom from
// foundations to building, which suits a phone held upright; each area is a row
// with its sections side by side (up to three columns).
import { bands, conceptsInLayer, concepts, layers, prereqsOf } from '../content/index.ts';
import type { BandId } from './types.ts';

export const COL_W = 210;
export const GAP_X = 34;
export const PAD = 28;
export const BAND_H = 84; // space for the area title above its columns
export const HEADER_H = 30; // layer box title row
export const ROW_H = 16; // one concept per row
export const BOX_PAD = 8;
export const GAP_Y = 18;

export const COLS = 3;

export interface LayerBox {
  id: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface ConceptNode {
  id: string;
  layer: string;
  title: string;
  x: number; // dot centre
  y: number;
  row: { x: number; y: number; w: number; h: number }; // tappable row
}
export interface BandLabel {
  id: BandId;
  title: string;
  sub: string;
  x: number;
  w: number;
  y: number;
  h: number;
}
export interface LayerEdge {
  from: string;
  to: string;
  count: number;
}

function build() {
  const boxes: LayerBox[] = [];
  const nodes: ConceptNode[] = [];
  const bandLabels: BandLabel[] = [];
  let y = PAD;
  for (const band of bands) {
    const ls = layers.filter((l) => l.band === band.id);
    const ncol = Math.min(COLS, ls.length);
    const colH = new Array(ncol).fill(0);
    const colItems: string[][] = Array.from({ length: ncol }, () => []);
    // Keep sections in order, filling whichever column is currently shortest.
    for (const l of ls) {
      const h = HEADER_H + conceptsInLayer(l.id).length * ROW_H + BOX_PAD;
      const c = colH.indexOf(Math.min(...colH));
      colItems[c].push(l.id);
      colH[c] += h + GAP_Y;
    }
    const top = y + BAND_H;
    colItems.forEach((ids, ci) => {
      const x = PAD + ci * (COL_W + GAP_X);
      let cy = top;
      for (const lid of ids) {
        const layer = layers.find((l) => l.id === lid)!;
        const items = conceptsInLayer(lid);
        const h = HEADER_H + items.length * ROW_H + BOX_PAD;
        boxes.push({ id: lid, title: layer.title, x, y: cy, w: COL_W, h });
        items.forEach((c, i) => {
          const ry = cy + HEADER_H + i * ROW_H;
          nodes.push({ id: c.id, layer: lid, title: c.title, x: x + 12, y: ry + ROW_H / 2, row: { x, y: ry, w: COL_W, h: ROW_H } });
        });
        cy += h + GAP_Y;
      }
    });
    bandLabels.push({ id: band.id, title: band.title, sub: band.sub, x: PAD, w: COLS * COL_W + (COLS - 1) * GAP_X, y, h: BAND_H + Math.max(...colH) - GAP_Y });
    y = top + Math.max(...colH) + 20;
  }
  const layerOf = Object.fromEntries(concepts.map((c) => [c.id, c.layer]));
  const counts = new Map<string, number>();
  for (const c of concepts)
    for (const p of prereqsOf(c.id)) {
      const a = layerOf[p];
      const b = c.layer;
      if (a && a !== b) counts.set(`${a}>${b}`, (counts.get(`${a}>${b}`) ?? 0) + 1);
    }
  const layerEdges: LayerEdge[] = [...counts.entries()].map(([k, count]) => {
    const [from, to] = k.split('>');
    return { from, to, count };
  });
  const width = PAD * 2 + COLS * COL_W + (COLS - 1) * GAP_X;
  return { boxes, nodes, bandLabels, layerEdges, width, height: y + PAD };
}

export const atlasLayout = build();
export const nodeById: Record<string, ConceptNode> = Object.fromEntries(atlasLayout.nodes.map((n) => [n.id, n]));
export const boxById: Record<string, LayerBox> = Object.fromEntries(atlasLayout.boxes.map((b) => [b.id, b]));

/** What to draw at each zoom level. */
export type MapLevel = 0 | 1 | 2;
export const levelOf = (zoom: number): MapLevel => (zoom < 0.36 ? 0 : zoom < 0.95 ? 1 : 2);

/** Find what a tap in world coordinates landed on. */
export function hitTest(wx: number, wy: number): { kind: 'concept'; id: string } | { kind: 'layer'; id: string } | null {
  for (const b of atlasLayout.boxes) {
    if (wx < b.x || wx > b.x + b.w || wy < b.y || wy > b.y + b.h) continue;
    const n = atlasLayout.nodes.find((m) => m.layer === b.id && wy >= m.row.y && wy < m.row.y + m.row.h);
    return n ? { kind: 'concept', id: n.id } : { kind: 'layer', id: b.id };
  }
  return null;
}

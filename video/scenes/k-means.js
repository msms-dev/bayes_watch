// k-means: Monty helps a florist find customer groups. Pastel Lab style.
// Script: video/scripts/k-means.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, montyAt, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    groups: at('groups', 2.9), monty: at("monty's"), who: at('who', 8),
    b2: beat(2), plots: at('plots'), often: at('often'), spend: at('spend'), labels: at('labels'), cloud: at('cloud'),
    b3: beat(3), drops: at('drops'), joins: at('joins'),
    b4: beat(4), moves: at('moves'), switch1: at('switch.'), move2: at('move', 36), switch2: at('switch', 38), nothing: at('nothing'), changes: at('changes'),
    b5: beat(5), regulars: at('regulars'), big: at('big'), once: at('once'), valentines: at("valentine's"),
    b6: beat(6), kmeans: at('k-means', 54), k: at('k', 56), means: at('means', 57.8), send: at('send'), fits: at('fits'),
  };
  const COLS = [[C.teal, C.tealDeep], [C.peach, C.peachDeep], [C.lavender, C.lavDeep]];
  let seed = 13; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const g = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const pts = [];
  for (let i = 0; i < 24; i++) pts.push({ x: 38 + g() * 13, y: 26 + g() * 15, d: rnd() });
  for (let i = 0; i < 13; i++) pts.push({ x: 11 + g() * 8, y: 90 + g() * 20, d: rnd() });
  for (let i = 0; i < 15; i++) pts.push({ x: 2 + Math.abs(g()) * 5, y: 40 + g() * 15, d: rnd() });
  // Lloyd's algorithm, from deliberately poor starting centres. Distances use scaled axes.
  const sx = (p) => p.x / 52, sy = (p) => p.y / 120;
  const assign = (cs) => pts.map((p) => cs.reduce((best, c, j) => (Math.hypot(sx(p) - sx(c), sy(p) - sy(c)) < Math.hypot(sx(p) - sx(cs[best]), sy(p) - sy(cs[best])) ? j : best), 0));
  const centres = [[{ x: 22, y: 30 }, { x: 30, y: 62 }, { x: 46, y: 50 }]];
  const labels = [];
  for (let r = 0; r < 8; r++) {
    const a = assign(centres[r]); labels.push(a);
    centres.push(centres[r].map((c, j) => { const m = pts.filter((_, i) => a[i] === j); return m.length ? { x: m.reduce((s, p) => s + p.x, 0) / m.length, y: m.reduce((s, p) => s + p.y, 0) / m.length } : c; }));
  }
  // Times: assignments and moves.
  const moveT = [T.moves, T.move2, T.switch2 + 0.6, T.switch2 + 1.2, T.nothing - 0.2, T.nothing + 0.2];
  const assignT = [T.joins, T.switch1 - 0.3, T.switch2 - 0.2, T.switch2 + 0.9, T.switch2 + 1.5, T.nothing, T.nothing + 0.4];
  const centreAt = (t, j) => {
    let c = centres[0][j];
    moveT.forEach((mt, r) => { const k = ease(prog(t, mt - 0.1, r < 2 ? 1.0 : 0.4)); if (k > 0) c = { x: lerp(c.x, centres[r + 1][j].x, k), y: lerp(c.y, centres[r + 1][j].y, k) }; });
    return c;
  };
  const labelAt = (t, i) => { let l = -1; assignT.forEach((at_, r) => { if (t > at_ + pts[i].d * 0.4) l = labels[Math.min(r, labels.length - 1)][i]; }); return l; };
  const roundAt = (t) => moveT.filter((mt) => t > mt).length;
  // Which final group is which.
  const fin = labels[labels.length - 1], finC = centres[centres.length - 1];
  const idxOf = (pred) => finC.findIndex(pred);
  const REG = idxOf((c) => c.x > 25), BIG = idxOf((c) => c.x < 25 && c.y > 60), ONCE = [0, 1, 2].find((j) => j !== REG && j !== BIG);

  function star(ctx, x, y, r, fill, deep, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const q = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(q) * rr, y + Math.sin(q) * rr); }
    ctx.closePath(); ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 10; ctx.fillStyle = C.surface; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = deep; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'k-means', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const clumps = [[330, 720, 0], [760, 820, 1], [430, 990, 2]];
    clumps.forEach(([cx, cy, j]) => { for (let i = 0; i < 12; i++) { const q = i * 2.4, r = 30 + (i % 4) * 22; const col = t > T.groups - 0.2 + j * 0.15 ? COLS[j][1] : '#B3AEA4'; E.dot(ctx, cx + Math.cos(q) * r, cy + Math.sin(q) * r * 0.8, 14 * pop(t, 0.2 + i * 0.03 + j * 0.1, 0.4), col, a); } });
  }

  function chart(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), shrink = ease(prog(t, T.b6, 0.8));
    const b = { x: 70, y: 420, w: 940, h: lerp(760, 530, shrink) };
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The florist', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.who, T.changes, T.fits] });
    if (k < 0.9) return;
    const wa = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (wa > 0) tile(ctx, 'who are they, really?', CX, 780, { fill: C.lavender, color: C.ink, size: 44, alpha: wa, scale: pop(t, T.who - 0.1, 0.5) });
    if (t < T.b2 - 0.2) return;
    const P = { l: b.x + 110, r: b.x + b.w - 60, t: b.y + 160, b: b.y + b.h - 70 };
    const X = (v) => P.l + (v / 52) * (P.r - P.l), Y = (v) => P.b - (v / 120) * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.plots - 0.2, 0.8), C.muted, 3, a);
    text(ctx, 'visits per year →', (P.l + P.r) / 2, P.b + 40, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.often - 0.2, 0.4) });
    text(ctx, '↑ spend per visit', P.l + 10, P.t - 28, { font: F.semi(28), color: C.muted, align: 'left', alpha: a * prog(t, T.spend - 0.2, 0.4) });
    // Group hulls (beat 5 onwards).
    const hk = prog(t, T.b5 - 0.2, 0.6);
    if (hk > 0) [REG, BIG, ONCE].forEach((j) => {
      const m = pts.filter((_, i) => fin[i] === j), cx = X(finC[j].x), cy = Y(finC[j].y);
      const rx = Math.max(...m.map((p) => Math.abs(X(p.x) - cx))) + 36, ry = Math.max(...m.map((p) => Math.abs(Y(p.y) - cy))) + 36;
      ctx.save(); ctx.globalAlpha = a * hk * 0.35; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.28); ctx.fillStyle = COLS[j][0]; ctx.fill(); ctx.restore();
    });
    // Lines to centres while assigning.
    const la = Math.max(win(t, T.joins - 0.1, T.joins + 1.6, 0.3), win(t, T.switch1 - 0.4, T.switch1 + 1.0, 0.3), win(t, T.switch2 - 0.3, T.switch2 + 0.8, 0.3));
    // Customers.
    pts.forEach((p, i) => {
      const kk = back(prog(t, T.plots + 0.3 + p.d * 1.3, 0.5, clamp));
      if (kk <= 0) return;
      const l = labelAt(t, i), [fill, deep] = l < 0 ? ['#D6D1C7', '#B3AEA4'] : COLS[l];
      if (l >= 0 && la > 0) { const c = centreAt(t, l); strokeOn(ctx, [[X(p.x), Y(p.y)], [X(c.x), Y(c.y)]], 1, deep, 2, a * la * 0.5); }
      // Switchers pulse when they change.
      const prev = labelAt(t - 0.5, i), sw = prev >= 0 && prev !== l ? 1 : 0;
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(X(p.x), Y(p.y) - (1 - clamp(kk)) * 60, 12 * Math.min(1.15, kk) * (1 + 0.4 * sw), 0, 6.28); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = deep; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    });
    tile(ctx, 'no labels', X(26), Y(70), { fill: C.surface, color: C.muted, size: 32, alpha: a * fadeOut(t, T.b3 - 0.2, 0.3), scale: pop(t, T.labels - 0.1, 0.5) });
    // Centres.
    if (t > T.drops - 0.4) [0, 1, 2].forEach((j) => {
      const kd = back(prog(t, T.drops - 0.2 + j * 0.25, 0.6, clamp)), c = centreAt(t, j);
      star(ctx, X(c.x), Y(c.y) - (1 - clamp(kd)) * 200, 38 * Math.max(0.01, kd), COLS[j][0], COLS[j][1], a * clamp(kd * 3) * fadeOut(t, T.b5 + 0.5, 0.5) + a * 0 );
    });
    // Round counter.
    const rk = prog(t, T.moves - 0.4, 0.4) * fadeOut(t, T.b5 - 0.2, 0.4);
    if (rk > 0) {
      const done = t > T.changes - 0.2;
      tile(ctx, done ? 'no change ✓' : `round ${Math.max(1, roundAt(t))}`, P.r - 110, b.y + 55, { fill: done ? C.greenFill : C.surface, color: done ? C.greenDeep : C.ink, size: 30, alpha: a * rk });
    }
    // Beat 5 labels.
    const g5 = a * prog(t, T.b5, 0.4);
    if (g5 > 0) {
      const lab = (j, s, sub, t0, dx, dy) => { const kx = pop(t, t0 - 0.1, 0.5); tile(ctx, s, X(finC[j].x) + dx, Y(finC[j].y) + dy, { fill: COLS[j][0], color: C.ink, size: 32, alpha: g5, scale: kx }); text(ctx, sub, X(finC[j].x) + dx, Y(finC[j].y) + dy + 40, { font: F.sans(24), color: COLS[j][1], alpha: g5 * prog(t, t0 + 0.4, 0.4) * (1 - shrink) }); };
      lab(REG, 'regulars', 'often · small bunches', T.regulars, 0, -120);
      lab(BIG, 'big occasions', 'rare · big spend', T.big, 210, 0);
      lab(ONCE, 'once a year', '', T.once, 190, 40);
      const kh = pop(t, T.valentines - 0.1, 0.6);
      if (kh > 0.01) { const hx = X(finC[ONCE].x) + 340, hy = Y(finC[ONCE].y) + 40; ctx.save(); ctx.globalAlpha = g5; ctx.translate(hx, hy); ctx.scale(kh * (1 + 0.1 * Math.sin(t * 8)), kh * (1 + 0.1 * Math.sin(t * 8))); ctx.fillStyle = C.salmon; ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-30, -6, -16, -30, 0, -14); ctx.bezierCurveTo(16, -30, 30, -6, 0, 14); ctx.fill(); ctx.restore(); }
      // Offers fly to each group.
      [REG, BIG, ONCE].forEach((j, n) => {
        const kf = ease(prog(t, T.send - 0.2 + n * 0.2, 0.8));
        if (kf <= 0) return;
        const x = lerp(CX, X(finC[j].x), kf), y = lerp(1150, Y(finC[j].y), kf);
        ctx.save(); ctx.globalAlpha = a * (1 - 0.3 * kf); ctx.translate(x, y); ctx.fillStyle = C.surface; roundRect(ctx, -26, -18, 52, 36, 5); ctx.fill(); ctx.strokeStyle = COLS[j][1]; ctx.lineWidth = 3; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-24, -16); ctx.lineTo(0, 4); ctx.lineTo(24, -16); ctx.stroke(); ctx.restore();
      });
    }
  }

  function lower(ctx, t) {
    const a = Math.min(prog(t, T.b6 + 0.3, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'k-means', CX, 1010, { font: F.semi(64), color: C.lavDeep, alpha: a * prog(t, T.kmeans - 0.1, 0.4) });
    tile(ctx, 'k = how many groups', 300, 1110, { fill: C.lavender, color: C.ink, size: 32, alpha: a, scale: pop(t, T.k - 0.1, 0.5) });
    tile(ctx, 'means = the middle of each', 740, 1110, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: a, scale: pop(t, T.means - 0.1, 0.5) });
  }

  window.SCENE = {
    title: 'k-means',
    takeaway: 'k-means finds groups by moving centres to the middle, over and over, until nothing changes.',
    section(t) {
      if (t < T.b2) return 'k-means';
      if (t < T.b3) return 'The customers';
      if (t < T.b4) return 'Drop the centres';
      if (t < T.b5) return 'Move and repeat';
      if (t < T.b6) return 'Three groups';
      return 'k-means';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { groups: C.lavDeep, centres: C.tealDeep, centre: C.tealDeep, middle: C.tealDeep, switch: C.peachDeep, regulars: C.tealDeep, occasions: C.peachDeep, kmeans: C.lavDeep, k: C.lavDeep, means: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); chart(ctx, t); lower(ctx, t); },
  };
})();

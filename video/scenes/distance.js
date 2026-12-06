// Distance: Monty helps a courier firm work out how far apart two drops are. Pastel Lab style.
// Script: video/scripts/distance.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    really: at('really?'), monty: at("monty's", 2), drops0: at('drops.', 4),
    b2: beat(2), van: at('van', 5.9), next: at('next'), east: at('east'), north: at('north.'),
    b3: beat(3), crow: at('crow'), square: at('square', 12.5), add: at('add', 13.5), root: at('root.'), n9: at('9', 15.9), n16: at('16'), n25: at('25,'), n5: at('5', 17.9),
    b4: beat(4), fly: at('fly.'), streets: at('streets,'), p3: at('3', 22.8), p4: at('4,', 23.3), n7: at('7', 24), same: at('same'), fair: at('fair'),
    b5: beat(5), euclid: at('euclidean'), manhattan: at('manhattan'), squaring: at('squaring'), more: at('more.', 35),
    b6: beat(6), features: at('features,'), age: at('age'), spend: at('spend,'), similar: at('similar'), mse: at('mse'), mae: at('mae.'),
  };
  const g = 90, X = (i) => 230 + i * g, Y = (j) => 960 - j * g;
  const A = [X(0), Y(0)], B = [X(3), Y(4)];

  function streets(ctx, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = C.tile; ctx.lineWidth = 10; ctx.lineCap = 'round';
    for (let i = -1; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(X(i), Y(-1)); ctx.lineTo(X(i), Y(5)); ctx.stroke(); }
    for (let j = -1; j <= 5; j++) { ctx.beginPath(); ctx.moveTo(X(-1), Y(j)); ctx.lineTo(X(5), Y(j)); ctx.stroke(); }
    ctx.restore();
  }
  function pin(ctx, x, y, color, alpha, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, -34, 20, Math.PI, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(0, -34, 8, 0, 6.283); ctx.fill(); ctx.restore();
  }
  function van(ctx, x, y, alpha, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = C.tealDeep; roundRect(ctx, -30, -22, 60, 34, 8); ctx.fill();
    ctx.fillStyle = C.teal; roundRect(ctx, 10, -16, 16, 14, 3); ctx.fill();
    ctx.fillStyle = C.ink; for (const dx of [-16, 16]) { ctx.beginPath(); ctx.arc(dx, 14, 7, 0, 6.283); ctx.fill(); }
    ctx.restore();
  }
  // Position along the street route A → east 3 → north 4.
  const route = (f) => {
    const d = f * 7;
    return d <= 3 ? [X(d), Y(0)] : [X(3), Y(d - 3)];
  };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'How far apart?', CX, 440, { font: F.semi(84), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    ctx.save(); ctx.translate(90, 40); streets(ctx, a * prog(t, 0.2, 0.5)); pin(ctx, A[0], A[1], C.tealDeep, a, pop(t, 0.6, 0.5)); pin(ctx, B[0], B[1], C.salmonDeep, a, pop(t, 0.9, 0.5));
    text(ctx, '?', (A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 20, { font: F.semi(90), color: C.lavDeep, alpha: a * prog(t, T.really - 0.3, 0.4) }); ctx.restore();
  }

  function courier(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The courier firm', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.drops0, T.n5, T.n7, T.mae] });
    if (k < 0.9) return;
    const map = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    const R = 820; // the right-hand column for working
    if (map > 0) {
      streets(ctx, map);
      pin(ctx, B[0], B[1], C.salmonDeep, map, pop(t, T.next - 0.2, 0.5));
      // Beat 2: the gaps.
      if (t < T.b3 + 0.4) {
        const g2 = map * fadeOut(t, T.b3, 0.4);
        arrow(ctx, A[0], A[1] + 50, B[0], A[1] + 50, C.peachDeep, { k: prog(t, T.east - 0.3, 0.6), width: 5, head: 18, alpha: g2 });
        text(ctx, '3 east', (A[0] + B[0]) / 2, A[1] + 90, { font: F.semi(32), color: C.peachDeep, alpha: g2 * prog(t, T.east, 0.3) });
        arrow(ctx, B[0] + 50, A[1], B[0] + 50, B[1], C.blueDeep, { k: prog(t, T.north - 0.4, 0.6), width: 5, head: 18, alpha: g2 });
        text(ctx, '4 north', B[0] + 130, (A[1] + B[1]) / 2, { font: F.semi(32), color: C.blueDeep, alpha: g2 * prog(t, T.north, 0.3) });
      }
      // Straight line (beats 3, 5).
      const crowA = map * (t < T.b4 ? 1 : t < T.b5 ? 0.25 : 1);
      strokeOn(ctx, [A, B], prog(t, T.crow - 0.2, 0.8), C.lavDeep, 7, crowA, [16, 12]);
      // Street route (beats 4, 5).
      if (t > T.b4) {
        const f = ease(prog(t, T.streets - 0.3, 2.2));
        const pts = Array.from({ length: 29 }, (_, i) => route((i / 28) * f));
        strokeOn(ctx, pts, 1, C.peachDeep, 7, map);
      }
      const vf = t < T.b4 ? 0 : ease(prog(t, T.streets - 0.3, 2.2));
      const vp = route(vf);
      van(ctx, vp[0], vp[1] - 4, map, pop(t, T.van - 0.2, 0.5));
    }
    // Beat 3: crow-flies working.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      text(ctx, 'as the crow flies', R, 560, { font: F.semi(30), color: C.lavDeep, alpha: b3 * prog(t, T.crow - 0.2, 0.4) });
      [['3² = 9', T.n9, 680, C.peachDeep], ['4² = 16', T.n16, 760, C.blueDeep], ['sum = 25', T.n25, 840, C.ink], ['√25 = 5', T.n5, 960, C.lavDeep]].forEach(([s, t0, y, col]) => {
        text(ctx, s, R, y, { font: F.monoBold(y === 960 ? 52 : 40), color: col, alpha: b3 * pop(t, t0 - 0.3, 0.5) });
      });
      text(ctx, 'square, add, square root', CX, 1120, { font: F.semi(30), color: C.muted, alpha: b3 * prog(t, T.square - 0.2, 0.5) });
    }
    // Beat 4: along the streets.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'along the streets', R, 560, { font: F.semi(30), color: C.peachDeep, alpha: b4 * prog(t, T.streets - 0.3, 0.4) });
      text(ctx, '3 + 4', R, 720, { font: F.monoBold(48), color: C.peachDeep, alpha: b4 * pop(t, T.p3 - 0.2, 0.5) });
      text(ctx, '= 7', R, 800, { font: F.monoBold(56), color: C.peachDeep, alpha: b4 * pop(t, T.n7 - 0.3, 0.5) });
      text(ctx, 'crow: 5', R, 900, { font: F.monoBold(36), color: C.lavDeep, alpha: b4 * prog(t, T.same - 0.3, 0.4) });
      tile(ctx, 'same two points, two fair answers', CX, 1120, { fill: C.surface, color: C.ink, size: 30, alpha: b4, scale: pop(t, T.same - 0.1, 0.5) });
    }
    // Beat 5: the names.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, 'Euclidean', R, 620, { fill: C.lavender, color: C.ink, size: 36, alpha: b5, scale: pop(t, T.euclid - 0.2, 0.5) });
      text(ctx, 'straight line', R, 680, { font: F.semi(26), color: C.lavDeep, alpha: b5 * prog(t, T.euclid, 0.4) });
      tile(ctx, 'Manhattan', R, 790, { fill: C.peach, color: C.ink, size: 36, alpha: b5, scale: pop(t, T.manhattan - 0.2, 0.5) });
      text(ctx, 'along streets', R, 850, { font: F.semi(26), color: C.peachDeep, alpha: b5 * prog(t, T.manhattan, 0.4) });
      const sq = b5 * prog(t, T.squaring - 0.2, 0.4);
      text(ctx, 'gap 1 → 1', R, 960, { font: F.mono(32), color: C.ink, alpha: sq });
      text(ctx, 'gap 4 → 16', R, 1010, { font: F.monoBold(36), color: C.salmonDeep, alpha: b5 * prog(t, T.more - 0.6, 0.4) });
      text(ctx, 'squaring makes big gaps count more', CX, 1120, { font: F.semi(30), color: C.muted, alpha: sq });
    }
    // Beat 6: distance as similarity.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const P = { l: 200, r: 880, t: 560, b: 1010 };
      strokeOn(ctx, [[P.l, P.t], [P.l, P.b], [P.r, P.b]], prog(t, T.features - 0.3, 0.6), C.ink, 4, b6);
      text(ctx, 'age', P.r, P.b + 40, { font: F.semi(32), color: C.peachDeep, align: 'right', alpha: b6 * prog(t, T.age - 0.1, 0.4) });
      text(ctx, 'spend', P.l + 20, P.t - 10, { font: F.semi(32), color: C.blueDeep, align: 'left', alpha: b6 * prog(t, T.spend - 0.1, 0.4) });
      const pts = [[0.1, 0.25], [0.36, 0.64], [0.68, 0.62], [0.62, 0.32], [0.9, 0.85], [0.92, 0.15], [0.15, 0.88], [0.3, 0.1], [0.08, 0.6], [0.95, 0.5]];
      const me = [0.5, 0.5];
      const S = ([u, v]) => [lerp(P.l + 30, P.r - 30, u), lerp(P.b - 30, P.t + 30, v)];
      const near = pts.map((p, i) => [Math.hypot(p[0] - me[0], p[1] - me[1]), i]).sort((x, y) => x[0] - y[0]).slice(0, 3).map((x) => x[1]);
      near.forEach((i, n) => strokeOn(ctx, [S(me), S(pts[i])], prog(t, T.similar - 0.2 + n * 0.15, 0.4), C.tealDeep, 4, b6));
      pts.forEach((p, i) => { const [x, y] = S(p); dot(ctx, x, y, 15, near.includes(i) && t > T.similar ? C.tealDeep : C.blue, b6 * pop(t, T.features + i * 0.06, 0.4)); });
      const [mx, my] = S(me); dot(ctx, mx, my, 20, C.salmonDeep, b6 * pop(t, T.age, 0.4));
      text(ctx, 'nearest = most similar', CX, 1080, { font: F.semi(30), color: C.tealDeep, alpha: b6 * prog(t, T.similar, 0.4) * fadeOut(t, T.mse - 0.6, 0.3) });
      tile(ctx, 'MAE: add the gaps', 330, 1100, { fill: C.peach, color: C.ink, size: 28, alpha: b6, scale: pop(t, T.mse - 0.3, 0.5) });
      tile(ctx, 'MSE: square them', 750, 1100, { fill: C.lavender, color: C.ink, size: 28, alpha: b6, scale: pop(t, T.mse, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Distance',
    takeaway: 'Distance says how far apart two things are, and how you add the gaps matters.',
    section(t) {
      if (t < T.b2) return 'Distance';
      if (t < T.b3) return 'Two drops';
      if (t < T.b4) return 'As the crow flies';
      if (t < T.b5) return 'Along the streets';
      if (t < T.b6) return 'The names';
      return 'Similarity';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { crow: C.lavDeep, square: C.lavDeep, root: C.lavDeep, euclidean: C.lavDeep, manhattan: C.peachDeep, streets: C.peachDeep, squaring: C.salmonDeep, similar: C.tealDeep, '5': C.lavDeep, '7': C.peachDeep },
    draw(ctx, t) { hook(ctx, t); courier(ctx, t); },
  };
})();

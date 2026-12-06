// Linear regression: Monty helps a window cleaning firm price jobs. Pastel Lab style.
// Script: video/scripts/linear-regression.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's"), quote: at('quote'), windows: at('windows', 9), n40: at('40'),
    b2: beat(2), first: at('first', 15), measure: at('measure'), errors: at('errors'), above: at('above'), below: at('below'),
    b3: beat(3), square: at('square', 28.5), total: at('total', 36), smaller: at('smaller'),
    b4: beat(4), tilt: at('tilt'), shrink: at('shrink'), grow: at('grow'), shrink2: at('shrink', 46), small: at('small', 50.5), best: at('best', 53),
    b5: beat(5), linear: at('linear'), two: at('two', 58), starting: at('starting'), p20: at('20', 60.5), slope: at('slope'), p3: at('3', 64), window_: at('window', 65.5),
    b6: beat(6), house: at('house', 67.5), p30: at('30', 68), plus: at('plus'), p110: at('110'), monty2: at('monty', 73.5),
  };

  // ---------- 40 past jobs: price ≈ £20 + £3 per window ----------
  let seed = 9; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const jobs = Array.from({ length: 40 }, (_, i) => { const x = 6 + (i / 39) * 38 + (rnd() - 0.5) * 3; return [x, 20 + 3 * x + (rnd() + rnd() - 1) * 16]; });
  const sse = (m, c) => jobs.reduce((s, [x, y]) => s + (y - (c + m * x)) ** 2, 0);
  const SSE0 = sse(4, 2);

  // Line over time: too steep → tilt and slide → best fit.
  const keys = [[0, 4, 2], [T.tilt - 0.2, 4, 2], [T.shrink + 0.4, 3.1, 18], [T.grow + 0.3, 1.4, 48], [T.shrink2 - 0.1, 1.5, 46], [T.shrink2 + 1.3, 3, 20]];
  function lineAt(t) {
    for (let i = 1; i < keys.length; i++) if (t < keys[i][0]) { const [t0, m0, c0] = keys[i - 1], [t1, m1, c1] = keys[i]; const k = ease(clamp((t - t0) / (t1 - t0))); return [lerp(m0, m1, k), lerp(c0, c1, k)]; }
    return [3, 20];
  }

  const FULL = { x: 70, y: 420, w: 940, h: 760 }, TOP = { x: 70, y: 420, w: 940, h: 500 };
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  // ---------- beat 1 ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Linear regression', CX, 450, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const pts = [[0, 0.9], [1, 1.6], [2, 1.5], [3, 2.6], [4, 2.4], [5, 3.4], [6, 3.3], [7, 4.4], [8, 4.2], [9, 5.1]];
    const X = (v) => 190 + v * 78, Y = (v) => 1060 - v * 85;
    pts.forEach(([x, y], i) => E.dot(ctx, X(x), Y(y), 14 * pop(t, 0.2 + i * 0.05, 0.4), C.blueDeep, a));
    const s = Math.max(0, t - 0.8), m = 0.47 + 0.5 * Math.exp(-1.2 * s) * Math.cos(3.2 * s);
    strokeOn(ctx, [[X(-0.5), Y(0.9 + m * -0.5)], [X(9.5), Y(0.9 + m * 9.5)]], prog(t, 0.6, 0.5), C.tealDeep, 8, a);
  }

  // ---------- the chart ----------
  function chart(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    const b = boxLerp(FULL, TOP, ease(prog(t, T.b5 - 0.1, 0.8)));
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The window cleaners', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.quote, T.monty2] });
    if (k < 0.9) return;
    const meterOn = t > T.b3 - 0.5 && t < T.b5;
    const P = { l: b.x + 110, r: b.x + b.w - 130, t: b.y + 150, b: b.y + b.h - 70 };
    const X = (v) => P.l + (v / 50) * (P.r - P.l), Y = (v) => P.b - (v / 180) * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 20], [P.l, P.b], [P.r + 20, P.b]], prog(t, T.quote, 0.8), C.muted, 3, a);
    text(ctx, 'windows →', (P.l + P.r) / 2, P.b + 50, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.windows - 0.2, 0.4) });
    text(ctx, '↑ price £', P.l + 10, P.t - 34, { font: F.semi(28), color: C.muted, align: 'left', alpha: a * prog(t, T.windows, 0.4) });
    [10, 20, 30, 40].forEach((v) => text(ctx, String(v), X(v), P.b + 14, { font: F.mono(20), color: C.muted, alpha: a * 0.8 * prog(t, T.windows, 0.4), base: 'top' }));
    // The line.
    const [m, c] = lineAt(t), showLine = prog(t, T.first - 0.1, 0.6), bestK = prog(t, T.best - 0.2, 0.5);
    const xe = Math.min(50, (180 - c) / m);
    // Errors as gaps, then squares (clipped to the plot).
    ctx.save(); ctx.beginPath(); ctx.rect(P.l, b.y + 90, P.r - P.l + 40, P.b - b.y - 90); ctx.clip();
    const sqK = ease(prog(t, T.square - 0.2, 0.9)), sqA = fadeOut(t, T.b5 - 0.2, 0.5);
    jobs.forEach(([x, y], i) => {
      const yl = c + m * x, gap = Y(y) - Y(yl), above = y > yl;
      const kg = prog(t, T.measure + i * 0.03, 0.3) * sqA;
      if (kg <= 0) return;
      const side = Math.abs(gap), w = lerp(5, side, sqK);
      ctx.save(); ctx.globalAlpha = a * kg;
      ctx.fillStyle = sqK > 0.05 ? 'rgba(234,162,150,0.24)' : (above ? C.peach : C.blue);
      const x0 = X(x) - (above ? 0 : w), top = Math.min(Y(y), Y(yl));
      if (sqK > 0.05) { ctx.fillRect(x0, top, w, side); ctx.strokeStyle = 'rgba(201,105,91,0.45)'; ctx.lineWidth = 1.5; ctx.strokeRect(x0, top, w, side); }
      else { ctx.fillStyle = above ? C.peachDeep : C.blueDeep; ctx.fillRect(X(x) - 2.5, top, 5, side * kg); }
      ctx.restore();
    });
    ctx.restore();
    if (showLine > 0) strokeOn(ctx, [[X(0), Y(c)], [X(xe), Y(c + m * xe)]], showLine, bestK > 0.5 ? C.tealDeep : C.lavDeep, 7, a);
    // Jobs.
    jobs.forEach(([x, y], i) => { const kd = back(prog(t, T.n40 - 0.3 + i * 0.035, 0.45, clamp)); if (kd > 0) E.dot(ctx, X(x), Y(y) - (1 - clamp(kd)) * 60, 10 * Math.min(1.1, kd), C.blueDeep, a); });
    // Beat 2 tiles.
    const b2a = a * fadeOut(t, T.b3 - 0.2, 0.4);
    tile(ctx, 'too steep', 380, 640, { fill: C.lavender, color: C.ink, size: 30, alpha: b2a, scale: pop(t, T.first + 1.4, 0.5) });
    tile(ctx, 'errors', 760, 1000, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b2a, scale: pop(t, T.errors - 0.1, 0.5) });
    tile(ctx, 'above', 600, 760, { fill: C.peach, color: C.ink, size: 28, alpha: b2a, scale: pop(t, T.above, 0.4) });
    tile(ctx, 'below', 640, 1050, { fill: C.blue, color: C.ink, size: 28, alpha: b2a, scale: pop(t, T.below, 0.4) });
    // Total-area meter.
    if (meterOn) {
      const ma = a * Math.min(prog(t, T.b3 - 0.3, 0.5), fadeOut(t, T.b5 - 0.4, 0.4));
      const v = clamp(sse(m, c) / SSE0) * sqK, mx = 950, mh = 460;
      text(ctx, 'total', mx, P.t - 34, { font: F.semi(26), color: C.salmonDeep, alpha: ma });
      ctx.save(); ctx.globalAlpha = ma; ctx.fillStyle = C.tile; roundRect(ctx, mx - 22, P.b - mh, 44, mh, 12); ctx.fill();
      ctx.fillStyle = bestK > 0.5 ? C.teal : C.salmon; roundRect(ctx, mx - 22, P.b - Math.max(16, mh * v), 44, Math.max(16, mh * v), 12); ctx.fill(); ctx.restore();
      tile(ctx, 'smaller = better', 380, 640, { fill: C.surface, color: C.ink, size: 30, alpha: ma * fadeOut(t, T.b4 + 0.2, 0.3), scale: pop(t, T.smaller - 0.1, 0.5) });
      tile(ctx, 'smallest', mx - 50, P.b - mh * 0.08 - 50, { fill: C.tealTint, color: C.tealDeep, size: 26, alpha: ma, scale: pop(t, T.small - 0.1, 0.5) });
    }
    tile(ctx, 'line of best fit', 400, 640, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: a * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.best, 0.5) });
    // Beat 5: the two numbers on the chart.
    const b5a = a * Math.min(prog(t, T.b5 + 0.4, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5a > 0) {
      const ki = pop(t, T.starting - 0.1, 0.5);
      if (ki > 0.01) { E.dot(ctx, X(0), Y(20), 14 * ki, C.peachDeep, b5a); tile(ctx, '£20 to turn up', X(0) + 140, Y(20) - 40, { fill: C.peach, color: C.ink, size: 28, alpha: b5a, scale: pop(t, T.p20, 0.5) }); }
      const ks = prog(t, T.slope - 0.1, 0.8);
      strokeOn(ctx, [[X(20), Y(80)], [X(30), Y(80)], [X(30), Y(110)]], ks, C.lavDeep, 5, b5a);
      tile(ctx, '+£3 per window', X(30) + 150, Y(95), { fill: C.lavender, color: C.ink, size: 28, alpha: b5a, scale: pop(t, T.p3, 0.5) });
    }
    // Beat 6: quote a 30-window house.
    if (t > T.house) {
      const kq = prog(t, T.p30 - 0.2, 0.7), b6a = a;
      strokeOn(ctx, [[X(30), Y(0)], [X(30), Y(110)], [X(0), Y(110)]], kq, C.peachDeep, 5, b6a, [12, 10]);
      tile(ctx, '30', X(30), P.b - 20, { fill: C.peach, color: C.ink, size: 26, alpha: b6a, scale: pop(t, T.p30, 0.4) });
      tile(ctx, '£110', X(0) + 70, Y(110) - 40, { fill: C.peach, color: C.ink, size: 34, alpha: b6a, scale: pop(t, T.p110 - 0.1, 0.5) });
    }
  }

  // ---------- beat 5: the equation; beat 6: the house ----------
  function lower(ctx, t) {
    const a5 = Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (a5 > 0) {
      ctx.save(); ctx.globalAlpha = a5;
      text(ctx, 'Linear regression', CX, 990, { font: F.semi(56), color: C.lavDeep, alpha: prog(t, T.linear - 0.1, 0.4) });
      if (t > T.two - 0.3) equation(ctx, [{ s: 'price', color: C.ink, t: T.two - 0.2 }, { s: '=', color: C.muted, t: T.two }, { s: '£20', color: C.peachDeep, t: T.p20 }, { s: '+', color: C.muted, t: T.slope - 0.2 }, { s: '£3', color: C.lavDeep, t: T.p3 }, { s: '× windows', color: C.ink, t: T.window_ - 0.1 }], t, 1100, { size: 52 });
      ctx.restore();
    }
    const a6 = Math.min(prog(t, T.house - 0.3, 0.5), fadeOut(t, E.duration + 0.3, 0.5));
    if (a6 > 0) {
      const k = pop(t, T.house - 0.3, 0.6);
      ctx.save(); ctx.translate(CX, 1060); ctx.scale(k, k); ctx.translate(-CX, -1060);
      card(ctx, 70, 960, 940, 210, { alpha: a6 });
      // A little house.
      ctx.save(); ctx.globalAlpha = a6; ctx.fillStyle = C.peach; ctx.beginPath(); ctx.moveTo(110, 1040); ctx.lineTo(180, 985); ctx.lineTo(250, 1040); ctx.closePath(); ctx.fill();
      ctx.fillStyle = C.tealTint; ctx.fillRect(122, 1040, 116, 100); ctx.fillStyle = C.blue; for (let i = 0; i < 6; i++) ctx.fillRect(134 + (i % 3) * 34, 1054 + Math.floor(i / 3) * 40, 24, 28); ctx.restore();
      text(ctx, '30 windows', 290, 1010, { font: F.semi(40), color: C.ink, align: 'left', alpha: a6 * prog(t, T.p30 - 0.1, 0.4) });
      const s = '£20 + 30 × £3 = £110', n = Math.round(s.length * prog(t, T.plus - 0.6, T.p110 - T.plus + 1.2, clamp));
      text(ctx, s.slice(0, n), 290, 1095, { font: F.monoBold(44), color: C.peachDeep, align: 'left', alpha: a6 });
      ctx.restore();
    }
  }

  window.SCENE = {
    title: 'Linear regression',
    takeaway: 'The best line is the one with the smallest total squared error.',
    section(t) {
      if (t < T.b2) return 'Linear regression';
      if (t < T.b3) return 'A first try';
      if (t < T.b4) return 'Squared errors';
      if (t < T.b5) return 'The best line';
      if (t < T.b6) return 'Two numbers';
      return 'Quote any house';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { line: C.tealDeep, errors: C.salmonDeep, error: C.salmonDeep, square: C.salmonDeep, squares: C.salmonDeep, total: C.salmonDeep, slope: C.lavDeep, linear: C.lavDeep, regression: C.lavDeep, windows: C.blueDeep, steep: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); chart(ctx, t); lower(ctx, t); },
  };
})();

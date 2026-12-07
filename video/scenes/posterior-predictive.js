// Posterior predictive: Monty helps a pet food brand forecast next month's subscribers, doubt included. Pastel Lab style.
// Script: video/scripts/posterior-predictive.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    month0: at('month?'), monty: at("monty's", 2), forecast: at('forecast', 3.4),
    b2: beat(2), hundred: at('100', 5.5), bag: at('bag', 7), thirty: at('30', 8.9), expect: at('expect'), about30: at('30', 11),
    b3: beat(3), catch: at('catch'), sure: at('sure', 14.4), twenty: at('20', 17.8), forty: at('40', 18.3),
    b4: beat(4), each: at('each', 20.5), weighted: at('weighted'), pool: at('pool', 24), together: at('together'),
    b5: beat(5), plugging: at('plugging'), n21: at('21'), n39: at('39'), pooling: at('pooling'), n16: at('16'), n44: at('44'), centred: at('centred'), wider: at('wider', 34),
    b6: beat(6), post: at('posterior', 35.5), doubt: at('doubt', 38.5), stock: at('stock', 41),
  };
  const L = 200, R = 880;
  const X = (n) => lerp(L, R, n / 60);
  const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s;

  function bag(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.peach; roundRect(ctx, -140, -170, 280, 340, 26); ctx.fill();
    ctx.fillStyle = C.peachDeep; roundRect(ctx, -140, -170, 280, 50, 20); ctx.fill();
    ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(0, 20, 70, 0, 6.283); ctx.fill();
    ctx.fillStyle = C.peachDeep; for (const [dx, dy, r] of [[0, 40, 26], [-34, -6, 13], [-12, -24, 13], [14, -24, 13], [36, -6, 13]]) { ctx.beginPath(); ctx.arc(dx, 20 + dy - 20, r, 0, 6.283); ctx.fill(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    bag(ctx, CX, 800, 1, a * pop(t, 0.1, 0.5));
    text(ctx, 'next month?', CX, 540, { font: F.semi(64), color: C.ink, alpha: a * prog(t, 0.5, 0.4) });
  }

  function axis(ctx, alpha, y, label = 'subscribers') {
    strokeOn(ctx, [[L, y], [R, y]], 1, C.ink, 4, alpha);
    for (const n of [0, 30, 60]) text(ctx, `${n}`, X(n), y + 34, { font: F.mono(24), color: C.muted, alpha });
    text(ctx, label, R, y + 70, { font: F.semi(26), color: C.muted, align: 'right', alpha });
  }

  function curvePts(f, y, h) { return Array.from({ length: 121 }, (_, i) => { const n = i / 2; return [X(n), y - f(n) * h]; }); }
  function fillCurve(ctx, pts, y, col, alpha) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], y); pts.forEach(([x, yy]) => ctx.lineTo(x, yy)); ctx.lineTo(pts[pts.length - 1][0], y); ctx.closePath(); ctx.fill(); ctx.restore(); }

  function brand(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The pet food brand', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.forecast, T.about30, T.n44, T.stock] });
    if (k < 0.9) return;
    // Beat 2: 100 free bags, 30 subscribe.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      text(ctx, '100 free bags', CX, 560, { font: F.semi(38), color: C.ink, alpha: b2 * prog(t, T.hundred - 0.2, 0.4) });
      for (let i = 0; i < 100; i++) {
        const r = Math.floor(i / 10), c = i % 10, sub = i < 30 && t > T.thirty - 0.2 + i * 0.01;
        dot(ctx, 315 + c * 50, 630 + r * 42, 15, sub ? C.tealDeep : C.blue, b2 * pop(t, T.hundred + i * 0.012, 0.3));
      }
      text(ctx, '30% subscribe  →  about 30', CX, 1100, { font: F.monoBold(42), color: C.tealDeep, alpha: b2 * prog(t, T.expect - 0.2, 0.4) });
    }
    // Beat 3: the rate itself is uncertain.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      const RX = (p) => lerp(L, R, p / 60), y = 900;
      strokeOn(ctx, [[L, y], [R, y]], 1, C.ink, 4, b3);
      for (const p of [0, 30, 60]) text(ctx, `${p}%`, RX(p), y + 34, { font: F.mono(24), color: C.muted, alpha: b3 });
      text(ctx, 'subscribe rate', R, y + 70, { font: F.semi(26), color: C.muted, align: 'right', alpha: b3 });
      const band = b3 * prog(t, T.twenty - 0.3, 0.5);
      ctx.save(); ctx.globalAlpha = band * 0.5; ctx.fillStyle = C.lavender; roundRect(ctx, RX(20), y - 140, RX(40) - RX(20), 140, 10); ctx.fill(); ctx.restore();
      text(ctx, '20%', RX(20), y - 170, { font: F.monoBold(32), color: C.lavDeep, alpha: band });
      text(ctx, '40%', RX(40), y - 170, { font: F.monoBold(32), color: C.lavDeep, alpha: b3 * prog(t, T.forty - 0.2, 0.4) });
      const wob = t > T.sure - 0.3 ? 10 * Math.sin((t - T.sure) * 3.2) * prog(t, T.sure - 0.3, 0.6) : 0;
      ctx.save(); ctx.globalAlpha = b3; ctx.fillStyle = C.ink; const px = RX(30 + wob); ctx.beginPath(); ctx.moveTo(px, y - 4); ctx.lineTo(px - 20, y - 44); ctx.lineTo(px + 20, y - 44); ctx.fill(); ctx.restore();
      tile(ctx, 'is it really 30%?', CX, 620, { fill: C.peach, color: C.ink, size: 40, alpha: b3, scale: pop(t, T.catch - 0.2, 0.5) });
    }
    // Beat 4: try each rate, weight it, pool.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      const y = 1040, merge = ease(prog(t, T.pool - 0.2, 1.4));
      const rates = [[20, 0.25, C.blue, C.blueDeep], [30, 0.5, C.teal, C.tealDeep], [40, 0.25, C.lavender, C.lavDeep]];
      rates.forEach(([r, w, fill, deep], i) => {
        const ia = b4 * prog(t, T.each + i * 0.4, 0.4) * (1 - merge);
        const hh = lerp(1, w * 2, prog(t, T.weighted - 0.2, 0.6));
        const sd = Math.sqrt(100 * (r / 100) * (1 - r / 100));
        const pts = curvePts((n) => pdf(n, r, sd), y, 1400 * hh);
        fillCurve(ctx, pts, y, fill, ia * 0.5);
        strokeOn(ctx, pts, 1, deep, 4, ia);
        tile(ctx, `${r}%`, X(r), y - (1400 * hh) / sd - 36, { fill: C.surface, color: deep, size: 30, alpha: ia });
      });
      const mix = (n) => 0.25 * pdf(n, 20, 4) + 0.5 * pdf(n, 30, 4.58) + 0.25 * pdf(n, 40, 4.9);
      const mp = curvePts(mix, y, 1400 * 1.6);
      fillCurve(ctx, mp, y, C.teal, b4 * merge * 0.45);
      strokeOn(ctx, mp, merge, C.tealDeep, 5, b4 * merge);
      text(ctx, 'pooled forecast', CX, 640, { font: F.semi(36), color: C.tealDeep, alpha: b4 * prog(t, T.together - 0.2, 0.4) });
      axis(ctx, b4, y);
    }
    // Beat 5: plug-in range against the pooled range.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const y = 1040;
      axis(ctx, b5, y);
      const bar = (lo, hi, yy, fill, deep, label, t0, t1) => {
        const k1 = ease(prog(t, t0 - 0.3, 0.6)), w = (X(hi) - X(lo)) * k1;
        ctx.save(); ctx.globalAlpha = b5 * prog(t, t0 - 0.3, 0.3); ctx.fillStyle = fill; roundRect(ctx, X(30) - w / 2, yy - 34, w, 68, 14); ctx.fill(); ctx.restore();
        text(ctx, `${lo}`, X(lo) - 14, yy, { font: F.monoBold(36), color: deep, align: 'right', alpha: b5 * prog(t, t0, 0.3) });
        text(ctx, `${hi}`, X(hi) + 14, yy, { font: F.monoBold(36), color: deep, align: 'left', alpha: b5 * prog(t, t1, 0.3) });
        text(ctx, label, X(30), yy - 62, { font: F.semi(30), color: deep, alpha: b5 * prog(t, t0 - 0.3, 0.4) });
      };
      bar(21, 39, 680, C.blue, C.blueDeep, 'one guess plugged in', T.n21, T.n39);
      bar(16, 44, 860, C.teal, C.tealDeep, 'pooled, doubt included', T.n16, T.n44);
      for (const yy of [680, 860]) dot(ctx, X(30), yy, 9, C.ink, b5 * prog(t, T.centred - 0.3, 0.4));
      text(ctx, 'honestly wider', CX, 960, { font: F.semi(34), color: C.tealDeep, alpha: b5 * prog(t, T.wider - 0.4, 0.4) });
    }
    // Beat 6: name it.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'posterior predictive', CX, 640, { fill: C.lavender, color: C.ink, size: 54, alpha: b6, scale: pop(t, T.post - 0.2, 0.5) });
      text(ctx, 'forecasts new data', CX, 780, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.post + 1.2, 0.4) });
      text(ctx, 'with your doubt included', CX, 840, { font: F.semi(40), color: C.tealDeep, alpha: b6 * prog(t, T.doubt - 0.4, 0.4) });
      tile(ctx, 'stock for a busy month', CX, 1000, { fill: C.peach, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.stock - 0.4, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Posterior predictive',
    takeaway: 'The posterior predictive forecasts new data with your doubt included.',
    section(t) {
      if (t < T.b2) return 'Posterior predictive';
      if (t < T.b3) return 'Best guess';
      if (t < T.b4) return 'The catch';
      if (t < T.b5) return 'Try them all';
      if (t < T.b6) return 'Wider';
      return 'Name it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { posterior: C.lavDeep, predictive: C.lavDeep, pool: C.tealDeep, pooling: C.tealDeep, doubt: C.tealDeep, '16': C.tealDeep, '44': C.tealDeep, '21': C.blueDeep, '39': C.blueDeep },
    draw(ctx, t) { hook(ctx, t); brand(ctx, t); },
  };
})();

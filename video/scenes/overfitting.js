// Overfitting: Monty helps a bakery predict croissant sales. Pastel Lab style.
// Script: video/scripts/overfitting.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, dot, pop, fadeOut, strokeOn, circlePts, tick, cross, montyAt } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    perfect: at('perfect'), fail: at('fail'), monty: at("monty's"), predict: at('predict'), n30: at('30', 9),
    b2: beat(2), gentle: at('gentle'), misses: at('misses'), little: at('little', 17), bends: at('bends'), zero: at('zero'), perfect2: at('perfect', 22),
    b3: beat(3), arrives: at('arrives'), fine: at('fine'), wiggly: at('wiggly'), p80: at('80'), p40: at('40', 34),
    b4: beat(4), luck: at('luck', 40), rainy: at('rainy'), school: at('school'), road: at('road'), wiggly2: at('wiggly', 45), memorised: at('memorised'), pattern2: at('pattern', 49.8),
    b5: beat(5), simple: at('simple', 53), under: at('underfitting'), flexible: at('flexible'), sweet: at('sweet'),
    b6: beat(6), hide: at('hide'), test: at('test', 67.5), brilliant: at('brilliant'), poor: at('poor'), over3: at('overfitting', 72.5),
  };

  // ---------- data ----------
  const p = (x) => 18 + 0.62 * x - 0.0012 * x * x; // the real pattern
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const train = Array.from({ length: 30 }, (_, i) => { const x = 4 + i * 3.1 + rnd() * 1.6; return [x, p(x) + (rnd() - 0.5) * 22]; });
  train[15] = [50.5, 84]; train[16] = [53.2, 79]; // a school-trip day and a busy neighbour: pure luck
  train[7] = [26, p(26) - 16]; train[23] = [76, p(76) + 17];
  train.sort((a, b) => a[0] - b[0]);
  const testDays = [[14, p(14) + 3], [29, p(29) - 4], [40, p(40) + 4], [51.8, 42], [63, p(63) - 3], [77, p(77) + 2], [89, p(89) - 4]];
  // A smooth curve through every training point (Catmull–Rom), so it bends through them all.
  function wiggle(pts) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < 10; s++) {
        const u = s / 10, u2 = u * u, u3 = u2 * u;
        const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
        out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    out.push(pts.at(-1)); return out;
  }
  const WIG = wiggle(train);
  const wigAt = (x) => { for (let i = 1; i < WIG.length; i++) if (WIG[i][0] >= x) { const [a, b] = [WIG[i - 1], WIG[i]]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); } return WIG.at(-1)[1]; };

  /** Chart frame for a box. */
  const frame = (b) => {
    const P = { l: b.x + 0.1 * b.w, r: b.x + b.w - 0.05 * b.w, t: b.y + 0.2 * b.h, b: b.y + b.h - 0.12 * b.h };
    return { P, X: (v) => P.l + (v / 100) * (P.r - P.l), Y: (v) => P.b - (v / 100) * (P.b - P.t) };
  };
  const curve = (f, X, Y, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const x = 2 + i * (96 / n); return [X(x), Y(f(x))]; });
  const dots = (ctx, pts, X, Y, r, fill, stroke, a, k = () => 1) => pts.forEach(([x, y], i) => { const kk = k(i); if (kk <= 0) return; ctx.save(); ctx.globalAlpha = a * clamp(kk * 2); ctx.beginPath(); ctx.arc(X(x), Y(y) - (1 - clamp(kk)) * 80, r * Math.min(1.15, kk), 0, 6.28); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); });

  // ---------- beat 1 hook ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Overfitting', CX, 450, { font: F.semi(104), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const mini = [[0, 30], [1, 62], [2, 38], [3, 70], [4, 45], [5, 80], [6, 52], [7, 76]];
    const X = (i) => 200 + i * 97, Y = (v) => 1050 - v * 4;
    strokeOn(ctx, wiggle(mini.map(([i, v]) => [X(i), Y(v)])), prog(t, 0.4, 1.4), C.lavDeep, 7, a);
    mini.forEach(([i, v], j) => dot(ctx, X(i), Y(v), 15 * pop(t, 0.1 + j * 0.06, 0.4), C.blueDeep, a));
    tick(ctx, 880, 650, prog(t, T.perfect, 0.5) * fadeOut(t, T.fail - 0.2, 0.2), 2, a, C.tealDeep);
    cross(ctx, 880, 650, prog(t, T.fail, 0.5), 2, a);
    tile(ctx, 'new data', 880, 760, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: a, scale: pop(t, T.fail + 0.3, 0.5) });
  }

  // ---------- beats 1–4: the bakery chart ----------
  const FULL = { x: 70, y: 420, w: 940, h: 760 };
  function bakery(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b5 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, FULL.x, FULL.y, FULL.w, FULL.h, { alpha: a });
    text(ctx, 'The bakery', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    text(ctx, 'croissants sold each morning', 970, 477, { font: F.mono(24), color: C.muted, align: 'right', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 470, 100, T.monty, { alpha: a, hops: [T.monty + 0.7] });
    if (k < 0.9) return;
    const { P, X, Y } = frame({ x: 80, y: 430, w: 920, h: 740 });
    strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.predict, 0.8), C.muted, 3, a);
    text(ctx, 'customers in by 8am →', (P.l + P.r) / 2, P.b + 40, { font: F.mono(24), color: C.muted, alpha: a * prog(t, T.predict + 0.4, 0.5) });
    text(ctx, 'croissants', P.l + 10, P.t - 20, { font: F.mono(24), color: C.muted, align: 'left', alpha: a * prog(t, T.predict + 0.4, 0.5) });
    const trainA = lerp(1, 0.3, prog(t, T.b3 + 0.3, 0.5) * fadeOut(t, T.b4, 0.5));
    // Beat 2: the simple curve with small misses; the wiggly line with none.
    const simpleK = prog(t, T.gentle - 0.2, 0.9);
    const gapA = Math.min(prog(t, T.misses, 0.4), fadeOut(t, T.bends - 0.6, 0.4));
    if (gapA > 0) train.forEach(([x, y], i) => strokeOn(ctx, [[X(x), Y(p(x))], [X(x), Y(y)]], prog(t, T.misses + i * 0.02, 0.3), C.salmon, 5, a * gapA));
    // Beat 4: pattern + luck nudges.
    const luckA = Math.min(prog(t, T.luck - 0.3, 0.5), fadeOut(t, T.b5 - 0.5, 0.4));
    if (luckA > 0) train.forEach(([x, y], i) => strokeOn(ctx, [[X(x), Y(p(x))], [X(x), Y(y)]], prog(t, T.luck - 0.2 + i * 0.03, 0.3), C.salmonDeep, 6, a * luckA));
    strokeOn(ctx, curve(p, X, Y), simpleK, C.tealDeep, 8, a * (1 + 0.0 * win(t, T.pattern2 - 0.2, T.pattern2 + 1, 0.3)));
    const wigK = prog(t, T.bends - 0.1, 1.5), wigGlow = Math.max(win(t, T.wiggly - 0.2, T.wiggly + 1.6, 0.3), win(t, T.wiggly2 - 0.2, T.wiggly2 + 2, 0.3));
    if (wigK > 0) { ctx.save(); ctx.shadowColor = C.lavDeep; ctx.shadowBlur = 20 * wigGlow; strokeOn(ctx, WIG.map(([x, y]) => [X(x), Y(y)]), wigK, C.lavDeep, 6, a * lerp(1, 0.4, win(t, T.luck - 0.2, T.wiggly2 - 0.3, 0.3))); ctx.restore(); }
    dots(ctx, train, X, Y, 13, C.blue, C.blueDeep, a * trainA, (i) => prog(t, T.n30 - 0.3 + i * 0.04, 0.4, (v) => E.back(v)));
    // Legend tiles.
    tile(ctx, 'simple', 330, 640, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a * fadeOut(t, T.b3 + 2, 0.4), scale: pop(t, T.gentle, 0.5) });
    tile(ctx, 'wiggly', 500, 640, { fill: C.lavender, color: C.ink, size: 30, alpha: a * fadeOut(t, T.b3 + 2, 0.4), scale: pop(t, T.bends, 0.5) });
    const b2a = a * fadeOut(t, T.b3 - 0.3, 0.4);
    tile(ctx, 'misses: a little', 780, 1000, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: b2a, scale: pop(t, T.little, 0.5) * fadeOut(t, T.zero - 0.4, 0.3) });
    tile(ctx, 'misses: 0', 780, 1000, { fill: C.lavender, color: C.ink, size: 32, alpha: b2a, scale: pop(t, T.zero, 0.5) });
    tile(ctx, 'perfect?', 780, 920, { fill: C.surface, color: C.ink, size: 32, alpha: b2a, scale: pop(t, T.perfect2 - 0.1, 0.5) });
    // Beat 3: next week.
    const b3a = a * Math.min(prog(t, T.b3, 0.4), fadeOut(t, T.b4 - 0.2, 0.5));
    if (b3a > 0) {
      dots(ctx, testDays, X, Y, 15, C.peach, C.peachDeep, b3a, (i) => prog(t, T.arrives - 0.2 + i * 0.12, 0.45, (v) => E.back(v)));
      tile(ctx, 'next week', 330, 640, { fill: C.peach, color: C.ink, size: 30, alpha: b3a * fadeOut(t, T.p80 - 0.5, 0.3), scale: pop(t, T.arrives - 0.2, 0.5) });
      tile(ctx, 'simple ✓', 720, 1010, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b3a, scale: pop(t, T.fine, 0.5) });
      const tx = X(testDays[3][0]);
      strokeOn(ctx, [[tx, Y(0)], [tx, Y(wigAt(testDays[3][0]))]], prog(t, T.p80 - 0.4, 0.5), C.lavDeep, 4, b3a, [10, 10]);
      tile(ctx, 'predicts 80', tx - 170, Y(82), { fill: C.lavender, color: C.ink, size: 30, alpha: b3a, scale: pop(t, T.p80, 0.5) });
      if (t > T.p40 - 0.2) {
        strokeOn(ctx, circlePts(tx, Y(42), 26), prog(t, T.p40 - 0.2, 0.5), C.peachDeep, 5, b3a);
        strokeOn(ctx, [[tx + 2, Y(wigAt(testDays[3][0]))], [tx + 2, Y(42) - 26]], prog(t, T.p40 + 0.2, 0.5), C.salmonDeep, 10, b3a);
        tile(ctx, 'sold 40', tx + 140, Y(42) + 20, { fill: C.peach, color: C.ink, size: 30, alpha: b3a, scale: pop(t, T.p40, 0.5) });
      }
    }
    // Beat 4 labels.
    const b4a = a * Math.min(prog(t, T.b4, 0.4), fadeOut(t, T.b5 - 0.4, 0.4));
    if (b4a > 0) {
      tile(ctx, 'pattern', 720, 1010, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b4a, scale: pop(t, at('pattern', 39.8), 0.5) * (1 + 0.15 * win(t, T.pattern2, T.pattern2 + 1, 0.3)) });
      tile(ctx, '+ luck', 880, 1010, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: b4a, scale: pop(t, T.luck, 0.5) });
      const [sx] = train.find((d) => d[1] > 80);
      tile(ctx, 'school trip', X(sx) - 150, Y(84), { fill: C.peach, color: C.ink, size: 28, alpha: b4a, scale: pop(t, T.school, 0.5) });
      tile(ctx, 'rainy morning', X(train[7][0]) + 60, Y(train[7][1]) + 70, { fill: C.blue, color: C.ink, size: 28, alpha: b4a, scale: pop(t, T.rainy, 0.5) });
      tile(ctx, 'road closure', X(train[23][0]) + 60, Y(train[23][1]) + 110, { fill: C.peach, color: C.ink, size: 28, alpha: b4a, scale: pop(t, T.road, 0.5) });
      tile(ctx, 'memorised the luck ✗', 760, 930, { fill: C.lavender, color: C.ink, size: 30, alpha: b4a, scale: pop(t, T.memorised, 0.5) });
    }
  }

  // ---------- beat 5: three fits ----------
  function threeFits(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'Overfitting', CX, 430, { font: F.semi(80), color: C.salmonDeep, alpha: a * prog(t, T.b5 + 0.2, 0.5) });
    const fits = [
      { x: 60, t0: T.simple - 0.2, f: () => 45, color: C.blueDeep, label: 'too simple', name: 'underfitting', tn: T.under, fill: C.blue },
      { x: 390, t0: T.sweet - 0.3, f: p, color: C.tealDeep, label: 'just right', name: 'sweet spot', tn: T.sweet, fill: C.tealTint },
      { x: 720, t0: T.flexible - 0.2, f: null, color: C.lavDeep, label: 'too flexible', name: 'overfitting', tn: T.flexible + 0.6, fill: C.salmonTint },
    ];
    fits.forEach((m, i) => {
      const k = pop(t, m.t0, 0.6);
      if (k <= 0.01) return;
      const glow = i === 1 ? win(t, T.sweet, T.b6, 0.3) : 0;
      ctx.save(); ctx.translate(m.x + 150, 740); ctx.scale(k, k); ctx.translate(-m.x - 150, -740);
      if (glow) { ctx.save(); ctx.shadowColor = C.teal; ctx.shadowBlur = 40 * glow; card(ctx, m.x, 510, 300, 460, { alpha: a, stroke: C.teal }); ctx.restore(); } else card(ctx, m.x, 510, 300, 460, { alpha: a });
      tile(ctx, m.label, m.x + 150, 555, { fill: m.fill, color: C.ink, size: 28, alpha: a });
      const { X, Y } = frame({ x: m.x + 5, y: 570, w: 290, h: 400 });
      const line = m.f ? curve(m.f, X, Y, 20) : WIG.map(([x, y]) => [X(x), Y(y)]);
      strokeOn(ctx, line, prog(t, m.t0 + 0.3, 0.8), m.color, 5, a);
      train.forEach(([x, y]) => { ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(X(x), Y(y), 5.5, 0, 6.28); ctx.fillStyle = C.blueDeep; ctx.fill(); ctx.restore(); });
      ctx.restore();
      tile(ctx, m.name, m.x + 150, 1030, { fill: i === 1 ? C.teal : C.surface, color: i === 1 ? C.ink : m.color, size: 32, alpha: a, scale: pop(t, m.tn, 0.5) });
    });
  }

  // ---------- beat 6: hide some days ----------
  const hidden = [3, 8, 13, 19, 24, 28];
  function catchIt(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const kc = pop(t, T.b6, 0.6);
    card(ctx, 70, 430, 560, 330, { alpha: a * Math.min(1, kc) });
    text(ctx, 'the model learns from', 350, 475, { font: F.semi(30), color: C.blueDeep, alpha: a * kc });
    const kt = pop(t, T.hide + 0.3, 0.6);
    if (kt > 0.01) { card(ctx, 670, 430, 340, 330, { alpha: a * Math.min(1, kt), stroke: C.peach }); text(ctx, 'hidden: the test', 840, 475, { font: F.semi(30), color: C.peachDeep, alpha: a * kt }); }
    let ti = 0, hi = 0;
    for (let i = 0; i < 30; i++) {
      const isH = hidden.includes(i), home = [130 + (i % 8) * 62, 530 + Math.floor(i / 8) * 58];
      const dest = isH ? [740 + (hi % 3) * 100, 560 + Math.floor(hi / 3) * 90] : [130 + (ti % 8) * 62, 530 + Math.floor(ti / 8) * 58];
      if (isH) hi++; else ti++;
      const m = ease(prog(t, T.hide + 0.1 + (isH ? hidden.indexOf(i) * 0.08 : 0), 0.8));
      const [x, y] = isH ? E.quad(home, [lerp(home[0], dest[0], 0.5), 400], dest, m) : [lerp(home[0], dest[0], m), lerp(home[1], dest[1], m)];
      tile(ctx, '', x, y, { fill: isH && m > 0.1 ? C.peach : C.blue, w: isH ? lerp(46, 70, m) : 46, h: isH ? lerp(40, 60, m) : 40, alpha: a, scale: pop(t, T.b6 + i * 0.02, 0.4) });
    }
    // Scores.
    const ks = prog(t, T.test - 0.3, 0.5);
    if (ks > 0) {
      card(ctx, 70, 800, 940, 290, { alpha: a * ks });
      [['days it saw', 1.0, C.teal, C.tealDeep, T.brilliant, 880], ['days it didn\'t', 0.4, C.salmon, C.salmonDeep, T.poor, 990]].forEach(([label, v, fill, deep, t0, y]) => {
        text(ctx, label, 110, y - 40, { font: F.semi(32), color: deep, align: 'left', alpha: a * ks });
        ctx.save(); ctx.globalAlpha = a * ks; ctx.fillStyle = C.tile; roundRect(ctx, 110, y - 10, 620, 30, 15); ctx.fill();
        const f = prog(t, t0 - 0.2, 0.9); ctx.fillStyle = fill; roundRect(ctx, 110, y - 10, Math.max(30, 620 * v * f), 30, 15); ctx.fill(); ctx.restore();
        text(ctx, `${Math.round(100 * v * f)}%`, 770, y + 5, { font: F.monoBold(34), color: deep, align: 'left', alpha: a * prog(t, t0 - 0.2, 0.3) });
      });
      montyAt(ctx, t, 930, 935, 120, T.test, { alpha: a, hops: [T.over3 - 0.1] });
    }
    const st = E.back(prog(t, T.over3 - 0.2, 0.45, clamp));
    if (st > 0.01) { ctx.save(); ctx.globalAlpha = a; ctx.translate(CX, 1130); ctx.rotate(-0.05); ctx.scale(lerp(1.5, 1, clamp(st)), lerp(1.5, 1, clamp(st))); ctx.lineWidth = 5; ctx.strokeStyle = C.salmonDeep; roundRect(ctx, -190, -34, 380, 68, 12); ctx.stroke(); text(ctx, 'OVERFITTING', 0, 2, { font: F.monoBold(40), color: C.salmonDeep, spacing: '5px' }); ctx.restore(); }
  }

  window.SCENE = {
    title: 'Overfitting',
    takeaway: "Learn the pattern, not the noise. Always test on data the model hasn't seen.",
    section(t) {
      if (t < T.b2) return 'Overfitting';
      if (t < T.b3) return 'Two models';
      if (t < T.b4) return 'Next week';
      if (t < T.b5) return 'Pattern + luck';
      if (t < T.b6) return 'Overfitting';
      return 'Catch it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { overfitting: C.salmonDeep, underfitting: C.blueDeep, pattern: C.tealDeep, luck: C.salmonDeep, noise: C.salmonDeep, wiggly: C.lavDeep, simple: C.tealDeep, perfect: C.lavDeep, croissants: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); bakery(ctx, t); threeFits(ctx, t); catchIt(ctx, t); },
  };
})();

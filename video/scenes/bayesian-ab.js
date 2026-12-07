// Bayesian A/B testing: Monty helps a pharmacy find the chance one reminder text really beats another. Pastel Lab style.
// Script: video/scripts/bayesian-ab.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's", 3), two: at('two', 5),
    b2: beat(2), a2: at('a', 7.3), n200a: at('200', 8), n120: at('120'), b2b: at('b', 12.2), n200b: at('200', 13), n134: at('134'),
    b3: beat(3), curve3: at('curve', 17), n60: at('60', 19.5), n67: at('67', 21), overlap: at('overlap', 22.5),
    b4: beat(4), draw: at('draw', 24.5), thousands: at('thousands', 26), count: at('count', 27.3), wins4: at('wins', 28.3),
    b5: beat(5), n93: at('93', 30.5), chance: at('chance', 34.2), better: at('better', 35.4), n7: at('7', 36.6),
    b6: beat(6), bayesian: at('bayesian', 39), question: at('question', 41.5), pvalue: at('p-value', 44), same: at('same', 48),
  };
  const L = 180, R = 900, B = 1060;
  const X = (p) => lerp(L, R, (p - 45) / 35);
  const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s;
  const A = [60, 3.46], Bv = [67, 3.32];
  // Deterministic normal samples.
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const gauss = (i) => Math.sqrt(-2 * Math.log(Math.max(1e-6, rnd(i)))) * Math.cos(6.283 * rnd(i + 999));

  function phone(ctx, x, y, label, fill, deep, alpha, s = 1) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.ink; roundRect(ctx, -110, -190, 220, 380, 30); ctx.fill();
    ctx.fillStyle = C.surface; roundRect(ctx, -95, -160, 190, 320, 16); ctx.fill();
    ctx.fillStyle = fill; roundRect(ctx, -80, -100, 160, 110, 18); ctx.fill(); ctx.restore();
    text(ctx, label, x, y - 45 * s, { font: F.monoBold(56 * s), color: deep, alpha });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    phone(ctx, 330, 800, 'A', C.blue, C.blueDeep, a * pop(t, 0.2, 0.5));
    phone(ctx, 750, 800, 'B', C.teal, C.tealDeep, a * pop(t, 0.6, 0.5));
    text(ctx, 'which text works?', CX, 1080, { font: F.semi(54), color: C.ink, alpha: a * prog(t, 1.0, 0.4) });
  }

  function curves(ctx, t, alpha) {
    strokeOn(ctx, [[L, B], [R, B]], 1, C.ink, 4, alpha);
    for (const p of [50, 60, 70, 80]) text(ctx, `${p}%`, X(p), B + 34, { font: F.mono(24), color: C.muted, alpha });
    [[A, C.blue, C.blueDeep, T.n60, 'A'], [Bv, C.teal, C.tealDeep, T.n67, 'B']].forEach(([[m, s], fill, deep, t0, lab]) => {
      const pts = Array.from({ length: 141 }, (_, i) => { const p = 45 + i * 35 / 140; return [X(p), B - pdf(p, m, s) * 900]; });
      const ca = alpha * prog(t, t0 - 0.5, 0.5);
      ctx.save(); ctx.globalAlpha = ca * 0.45; ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(L, B); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(R, B); ctx.closePath(); ctx.fill(); ctx.restore();
      strokeOn(ctx, pts, prog(t, t0 - 0.5, 0.8), deep, 5, ca);
      text(ctx, lab, X(m), B - 900 / s - 34, { font: F.monoBold(40), color: deep, alpha: ca });
    });
  }

  function pharmacy(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The pharmacy', 190, 475, { font: F.semi(40), color: C.ink, alpha: a, align: 'left' });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.two, T.n134, T.n93, T.same] });
    if (k < 0.9) return;
    // Beat 2: the test.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      [['A', C.blue, C.blueDeep, 320, T.a2, T.n120, '120 of 200', '60%'], ['B', C.teal, C.tealDeep, 760, T.b2b, T.n134, '134 of 200', '67%']].forEach(([l, fill, deep, x, t0, t1, frac, pct]) => {
        phone(ctx, x, 720, l, fill, deep, b2 * pop(t, t0 - 0.3, 0.5), 0.75);
        text(ctx, frac, x, 930, { font: F.monoBold(40), color: deep, alpha: b2 * prog(t, t1 - 0.2, 0.4) });
        text(ctx, 'collected on time', x, 980, { font: F.semi(28), color: C.muted, alpha: b2 * prog(t, t1, 0.4) });
        text(ctx, pct, x, 1060, { font: F.monoBold(56), color: deep, alpha: b2 * prog(t, t1 + 0.6, 0.4) });
      });
    }
    // Beats 3–4: curves, then the race.
    const c = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (c > 0) {
      curves(ctx, t, c);
      text(ctx, 'they overlap a little', CX, 580, { font: F.semi(34), color: C.ink, alpha: c * prog(t, T.overlap - 0.2, 0.4) * fadeOut(t, T.b4, 0.3) });
      if (t > T.b4) {
        const n = Math.floor(Math.max(0, t - T.draw) * (t < T.thousands ? 3 : 14));
        let wins = 0;
        for (let i = 0; i < n; i++) if (A[0] + A[1] * gauss(i) < Bv[0] + Bv[1] * gauss(i + 5000)) wins++;
        const shown = Math.max(0, n - 6);
        for (let i = shown; i < n; i++) {
          const ra = A[0] + A[1] * gauss(i), rb = Bv[0] + Bv[1] * gauss(i + 5000), fa = c * (1 - (n - 1 - i) / 6);
          dot(ctx, X(ra), B - 20, 14, C.blueDeep, fa);
          dot(ctx, X(rb), B - 50, 14, C.tealDeep, fa);
        }
        if (n > 0) {
          const i = n - 1, ra = A[0] + A[1] * gauss(i), rb = Bv[0] + Bv[1] * gauss(i + 5000);
          text(ctx, rb > ra ? 'B wins' : 'A wins', CX, 640, { font: F.semi(38), color: rb > ra ? C.tealDeep : C.blueDeep, alpha: c * (t < T.thousands ? 1 : 0.4) });
        }
        text(ctx, `B wins ${wins} of ${n}`, CX, 580, { font: F.monoBold(40), color: C.ink, alpha: c * prog(t, T.count - 0.3, 0.4) });
      }
    }
    // Beat 5: the answer.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const k5 = pop(t, T.n93 - 0.2, 0.6);
      ctx.save(); ctx.translate(CX, 720); ctx.scale(k5, k5); ctx.translate(-CX, -720);
      text(ctx, '93%', CX, 720, { font: F.monoBold(160), color: C.tealDeep, alpha: b5 });
      ctx.restore();
      text(ctx, 'chance B is really better', CX, 860, { font: F.semi(44), color: C.ink, alpha: b5 * prog(t, T.chance - 0.2, 0.4) });
      tile(ctx, 'probably by about 7 points', CX, 1000, { fill: C.peach, color: C.ink, size: 40, alpha: b5, scale: pop(t, T.n7 - 0.6, 0.5) });
    }
    // Beat 6: why it helps.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'Bayesian A/B test', CX, 600, { fill: C.lavender, color: C.ink, size: 52, alpha: b6, scale: pop(t, T.bayesian - 0.2, 0.5) });
      tile(ctx, '“What’s the chance B beats A?”', CX, 760, { fill: C.teal, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.question - 0.4, 0.5) });
      tile(ctx, 'p-value', CX, 910, { fill: C.surface, color: C.muted, size: 38, alpha: b6, scale: pop(t, T.pvalue - 0.2, 0.5) });
      text(ctx, '“How surprising, if A and B were the same?”', CX, 1000, { font: F.semi(32), color: C.muted, alpha: b6 * prog(t, T.pvalue + 1.2, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Bayesian A/B testing',
    takeaway: 'A Bayesian A/B test tells you the chance that B really beats A.',
    section(t) {
      if (t < T.b2) return 'Bayesian A/B';
      if (t < T.b3) return 'The test';
      if (t < T.b4) return 'Two curves';
      if (t < T.b5) return 'Race them';
      if (t < T.b6) return 'The answer';
      return 'Why it helps';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { bayesian: C.lavDeep, '93': C.tealDeep, '134': C.tealDeep, '120': C.blueDeep, '60': C.blueDeep, '67': C.tealDeep, 'p-value': C.muted },
    draw(ctx, t) { hook(ctx, t); pharmacy(ctx, t); },
  };
})();

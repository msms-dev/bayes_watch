// Beta-binomial: Monty helps a brewery keep score on a new beer's reorder rate. Pastel Lab style.
// Script: video/scripts/beta-binomial.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, tick, cross } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    orders0: at('orders?'), monty: at("monty's", 2.5), score: at('score.'),
    b2: beat(2), gentle: at('gentle'), hadnt: at("hadn't."), beta2: at('beta', 10.5), half: at('half.'),
    b3: beat(3), ten: at('10', 16.3), eight: at('8', 17.8), two: at('2', 18.8),
    b4: beat(4), add: at('add', 21.2), plus8: at('8', 23.6), plus2: at('2', 25), now: at('now'), four: at('4', 28.2),
    b5: beat(5), moves: at('moves'), narrower: at('narrower.'), best: at('best'), p71: at('71'),
    b6: beat(6), betabin: at('beta-binomial.'), honest: at('honest'), ab: at('a/b'), recs: at('recommendations.'),
  };
  const lgamma = (z) => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp); let ser = 1.000000000190015; for (const c of g) ser += c / ++y; return -tmp + Math.log((2.5066282746310005 * ser) / x); };
  const beta = (a, b, x) => Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (lgamma(a) + lgamma(b) - lgamma(a + b)));
  const L = 200, R = 880, B = 1060, H = 260, REF = 3.4;
  const X = (p) => lerp(L, R, p);
  const curve = (a, b) => Array.from({ length: 101 }, (_, i) => { const p = Math.min(0.995, Math.max(0.005, i / 100)); return [X(p), B - (beta(a, b, p) / REF) * H]; });

  function bottle(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.peachDeep;
    roundRect(ctx, -60, -60, 120, 240, 30); ctx.fill(); roundRect(ctx, -22, -170, 44, 130, 12); ctx.fill();
    ctx.fillStyle = C.surface; roundRect(ctx, -50, 10, 100, 80, 10); ctx.fill(); ctx.restore();
  }

  function counters(ctx, t, alpha) {
    const s = t > T.plus8 - 0.2 ? 10 : 2, f = t > T.plus2 - 0.2 ? 4 : 2;
    [['reordered', s, C.teal, C.tealDeep, 330, T.plus8], ["didn't", f, C.salmonTint, C.salmonDeep, 750, T.plus2]].forEach(([l, v, fill, deep, x, t0]) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, x - 150, 550, 300, 110, 18); ctx.fill(); ctx.restore();
      text(ctx, l, x, 580, { font: F.semi(28), color: C.ink, alpha });
      text(ctx, `${v}`, x, 628, { font: F.monoBold(48), color: deep, alpha: alpha * (t > t0 - 0.2 && t < t0 + 0.6 ? 0.6 + 0.4 * Math.sin((t - t0) * 20) : 1) });
    });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    bottle(ctx, CX, 800, 1.1, a * pop(t, 0.1, 0.5));
    text(ctx, 'reorder rate?', CX, 540, { font: F.semi(64), color: C.ink, alpha: a * prog(t, 0.4, 0.4) });
  }

  function brewery(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The brewery', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.score, T.four, T.p71] });
    if (k < 0.9) return;
    const m = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (m > 0) {
      counters(ctx, t, m * prog(t, T.gentle, 0.4));
      // Curve (hidden in beat 3 while the pubs report in).
      const ca = m * (t > T.b3 && t < T.b4 ? 0.2 : 1);
      strokeOn(ctx, [[L, B], [R, B]], prog(t, T.beta2 - 0.3, 0.5), C.ink, 4, ca);
      for (const p of [0, 0.5, 1]) text(ctx, `${p * 100}%`, X(p), B + 34, { font: F.mono(24), color: C.muted, alpha: ca * prog(t, T.beta2, 0.4) });
      const mm = ease(prog(t, T.moves - 0.3, 1.3));
      const aa = lerp(2, 10, mm), bb = lerp(2, 4, mm);
      const pts = curve(aa, bb);
      ctx.save(); ctx.globalAlpha = ca * 0.35 * prog(t, T.beta2, 0.6); ctx.fillStyle = mm > 0.5 ? C.teal : C.lavender; ctx.beginPath(); ctx.moveTo(L, B); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(R, B); ctx.closePath(); ctx.fill(); ctx.restore();
      strokeOn(ctx, pts, prog(t, T.beta2 - 0.2, 1.0), mm > 0.5 ? C.tealDeep : C.lavDeep, 5, ca);
      if (t < T.b3 || t > T.b4) text(ctx, 'beta curve', 230, 760, { font: F.semi(28), color: C.lavDeep, align: 'left', alpha: ca * prog(t, T.beta2, 0.4) * fadeOut(t, T.moves, 0.3) });
      if (t > T.b5) {
        const mean = 10 / 14;
        ctx.save(); ctx.setLineDash([10, 8]); strokeOn(ctx, [[X(mean), B], [X(mean), 780]], prog(t, T.best - 0.2, 0.4), C.tealDeep, 4, m); ctx.restore();
        text(ctx, '10 / 14 ≈ 71%', X(mean) - 20, 760, { font: F.monoBold(36), color: C.tealDeep, align: 'right', alpha: m * prog(t, T.p71 - 0.6, 0.4) });
      }
      if (t > T.b4 && t < T.b5) {
        text(ctx, '2 + 8 = 10', 330, 700, { font: F.monoBold(34), color: C.tealDeep, alpha: m * prog(t, T.plus8 - 0.3, 0.4) });
        text(ctx, '2 + 2 = 4', 750, 700, { font: F.monoBold(34), color: C.salmonDeep, alpha: m * prog(t, T.plus2 - 0.3, 0.4) });
      }
    }
    // Beat 3: ten pubs report.
    if (t > T.b3 - 0.2 && t < T.b4 + 0.3) {
      const pa = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4, 0.3));
      for (let i = 0; i < 10; i++) {
        const x = 200 + i * 75, kk = pop(t, T.ten + i * 0.1, 0.4);
        ctx.save(); ctx.globalAlpha = pa * kk; ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, x - 32, 770, 64, 80, 10); ctx.fill(); ctx.stroke(); ctx.restore();
        if (i < 8) tick(ctx, x, 810, prog(t, T.eight - 0.2 + i * 0.05, 0.3), 0.55, pa); else cross(ctx, x, 810, prog(t, T.two - 0.2, 0.3), 0.55, pa);
      }
      text(ctx, '8 reorder · 2 don’t', CX, 920, { font: F.semi(36), color: C.ink, alpha: pa * prog(t, T.two, 0.4) });
    }
    // Beat 6: why it's used.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'count wins and losses into a curve', CX, 600, { font: F.semi(38), color: C.ink, alpha: b6 * prog(t, T.b6 + 0.2, 0.4) });
      tile(ctx, 'beta-binomial', CX, 700, { fill: C.lavender, color: C.ink, size: 48, alpha: b6, scale: pop(t, T.betabin - 0.6, 0.5) });
      text(ctx, 'simple · honest about doubt', CX, 810, { font: F.semi(34), color: C.tealDeep, alpha: b6 * prog(t, T.honest - 0.4, 0.4) });
      tile(ctx, 'A/B tests', 380, 940, { fill: C.blue, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.ab - 0.2, 0.5) });
      tile(ctx, 'recommendations', 700, 940, { fill: C.peach, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.recs - 0.6, 0.5) });
    }
  }

  window.SCENE = {
    title: 'The beta-binomial',
    takeaway: 'Beta-binomial updating means adding successes and failures to your starting counts.',
    section(t) {
      if (t < T.b2) return 'Beta-binomial';
      if (t < T.b3) return 'A gentle start';
      if (t < T.b4) return 'The orders';
      if (t < T.b5) return 'Just add';
      if (t < T.b6) return 'Read the curve';
      return "Why it's used";
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { beta: C.lavDeep, 'beta-binomial': C.lavDeep, reorder: C.tealDeep, reorders: C.tealDeep, reordered: C.tealDeep, "didn't": C.salmonDeep, add: C.ink, '71': C.tealDeep },
    draw(ctx, t) { hook(ctx, t); brewery(ctx, t); },
  };
})();

// Bayes with odds: Monty helps a pizza takeaway work out why an order is late. Pastel Lab style.
// Script: video/scripts/bayes-odds.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    problem0: at('problem?'), monty: at("monty's", 4), out: at('out.', 5.8),
    b2: beat(2), one: at('1', 7.7), four: at('4', 10.5), kitchen: at('kitchen.', 11.5), odds2: at('odds', 12.6), to4: at('4.', 13.6),
    b3: beat(3), clue: at('clue.', 15.7), oven: at('oven'), three: at('3', 18.6), ratio: at('ratio.', 23.2),
    b4: beat(4), multiply: at('multiply', 25.5), a1: at('1', 27.9), times: at('times', 28.8), gives: at('gives', 29.8), r34: at('3', 30.2),
    b5: beat(5), map: at('map'), four5: at('4', 36.2), x4: at('4,', 40.3), gives5: at('gives', 40.7), r31: at('1.', 41.3), p75: at('75'),
    b6: beat(6), start: at('start', 49.2), each: at('each', 51.1), spam: at('spam'),
  };

  function pizza(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.peach; roundRect(ctx, -150, -150, 300, 300, 18); ctx.fill();
    ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 6.283); ctx.fill();
    ctx.fillStyle = C.salmonTint; ctx.beginPath(); ctx.arc(0, 0, 95, 0, 6.283); ctx.fill();
    ctx.fillStyle = C.salmonDeep; for (const [a, r] of [[0.4, 50], [2, 60], [3.6, 45], [5, 55]]) { ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 14, 0, 6.283); ctx.fill(); }
    ctx.restore();
  }

  // Tokens for the odds: driver (salmon) against kitchen (blue).
  function tokens(ctx, d, k, alpha, y = 840) {
    const draw = (n, col, yy, label) => {
      text(ctx, label, 250, yy, { font: F.semi(30), color: col, align: 'right', alpha });
      for (let i = 0; i < n; i++) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; roundRect(ctx, 280 + i * 48, yy - 18, 38, 36, 8); ctx.fill(); ctx.restore(); }
    };
    draw(d, C.salmonDeep, y, 'driver');
    draw(k, C.blueDeep, y + 70, 'kitchen');
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    pizza(ctx, CX, 760, 1.1, a * pop(t, 0.1, 0.5));
    tile(ctx, 'LATE', CX, 560, { fill: C.salmonTint, color: C.salmonDeep, size: 56, alpha: a, scale: pop(t, 0.6, 0.5) });
    text(ctx, 'driver problem?', CX, 1010, { font: F.semi(54), color: C.ink, alpha: a * prog(t, T.problem0 - 0.6, 0.4) });
  }

  function takeaway(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The pizza takeaway', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.r34, T.p75, T.spam] });
    if (k < 0.9) return;
    // Beat 2: starting odds.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      text(ctx, 'every 5 late orders', CX, 580, { font: F.semi(32), color: C.muted, alpha: b2 });
      for (let i = 0; i < 5; i++) {
        const isD = i === 0;
        const t0 = isD ? T.one : T.four + (i - 1) * 0.12;
        ctx.save(); ctx.globalAlpha = b2 * pop(t, t0 - 0.2, 0.4); ctx.fillStyle = isD ? C.salmonTint : C.blue; roundRect(ctx, 220 + i * 135, 640, 110, 110, 16); ctx.fill(); ctx.restore();
        text(ctx, isD ? 'driver' : 'kitchen', 275 + i * 135, 695, { font: F.semi(24), color: isD ? C.salmonDeep : C.blueDeep, alpha: b2 * pop(t, t0 - 0.2, 0.4) });
      }
      text(ctx, 'odds  1 : 4', CX, 900, { font: F.monoBold(72), color: C.ink, alpha: b2 * pop(t, T.to4 - 0.6, 0.5) });
      text(ctx, 'driver : kitchen', CX, 975, { font: F.semi(30), color: C.muted, alpha: b2 * prog(t, T.to4 - 0.3, 0.4) });
    }
    // Beats 3–5: clues and tokens.
    const cl = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (cl > 0) {
      const d = t < T.r34 - 0.2 ? 1 : t < T.r31 - 0.6 ? 3 : 12;
      tokens(ctx, d, 4, cl);
      if (t < T.b5) {
        tile(ctx, 'clue: left the oven on time', CX, 590, { fill: C.surface, color: C.ink, size: 38, alpha: cl, scale: pop(t, T.oven - 0.6, 0.5) });
        tile(ctx, '3× more likely if it’s the driver', CX, 690, { fill: C.peach, color: C.ink, size: 34, alpha: cl, scale: pop(t, T.three - 0.2, 0.5) });
        text(ctx, 'likelihood ratio', 760, 760, { font: F.semi(28), color: C.peachDeep, alpha: cl * prog(t, T.ratio - 0.6, 0.4) * fadeOut(t, T.b4, 0.3) });
        if (t > T.b4) { ctx.save(); ctx.globalAlpha = cl; equation(ctx, [{ s: '1 : 4', color: C.ink, t: T.a1 - 0.1 }, { s: '× 3', color: C.peachDeep, t: T.times }, { s: '=', color: C.muted, t: T.gives }, { s: '3 : 4', color: C.salmonDeep, t: T.r34 }], t, 1080, { size: 64 }); ctx.restore(); }
      } else {
        tile(ctx, 'clue: driver’s map stopped moving', CX, 590, { fill: C.surface, color: C.ink, size: 36, alpha: cl, scale: pop(t, T.map - 0.4, 0.5) });
        tile(ctx, '4× more likely if it’s the driver', CX, 690, { fill: C.peach, color: C.ink, size: 34, alpha: cl, scale: pop(t, T.four5 - 0.2, 0.5) });
        if (t > T.x4 - 1.4) { ctx.save(); ctx.globalAlpha = cl; equation(ctx, [{ s: '3 : 4', color: C.ink, t: T.x4 - 1.2 }, { s: '× 4', color: C.peachDeep, t: T.x4 - 0.3 }, { s: '=', color: C.muted, t: T.gives5 }, { s: '3 : 1', color: C.salmonDeep, t: T.r31 - 0.2 }], t, 1050, { size: 60 }); ctx.restore(); }
        text(ctx, '≈ 75% a driver problem', CX, 1120, { font: F.semi(36), color: C.salmonDeep, alpha: cl * prog(t, T.p75 - 0.4, 0.4) });
      }
    }
    // Beat 6: the chain.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'odds make Bayes simple', CX, 600, { font: F.semi(44), color: C.ink, alpha: b6 * prog(t, T.b6 + 0.3, 0.4) });
      [['start odds', C.lavender], ['× clue', C.peach], ['× clue', C.peach], ['× …', C.peach]].forEach(([s, fill], i) => tile(ctx, s, 230 + i * 205, 760, { fill, color: C.ink, size: 36, alpha: b6, scale: pop(t, T.start - 0.2 + i * 0.35, 0.5) }));
      text(ctx, '= new odds', CX, 880, { font: F.monoBold(48), color: C.salmonDeep, alpha: b6 * prog(t, T.each, 0.4) });
      tile(ctx, 'spam filters weigh words this way', CX, 1020, { fill: C.blue, color: C.ink, size: 34, alpha: b6, scale: pop(t, T.spam - 0.2, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Bayes with odds',
    takeaway: 'New odds = old odds × each clue’s likelihood ratio.',
    section(t) {
      if (t < T.b2) return 'Bayes with odds';
      if (t < T.b3) return 'Starting odds';
      if (t < T.b4) return 'A clue';
      if (t < T.b5) return 'Multiply';
      if (t < T.b6) return 'Another clue';
      return 'Why odds';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { driver: C.salmonDeep, kitchen: C.blueDeep, odds: C.lavDeep, likelihood: C.peachDeep, ratio: C.peachDeep, multiply: C.peachDeep, '75': C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); takeaway(ctx, t); },
  };
})();

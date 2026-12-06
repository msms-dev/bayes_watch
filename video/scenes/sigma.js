// Sums and sigma: Monty helps a market stall add up a week of takings. Pastel Lab style.
// Script: video/scripts/sigma.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    mean0: at('mean?'), monty: at("monty's", 3), week0: at('week.', 5),
    b2: beat(2), d: [at('40', 7), at('55', 8.4), at('30', 10), at('70', 11.5), at('85', 13)],
    b3: beat(3), add3: at('add', 15.8), total: at('280', 17.5), writing: at('writing'), long: at('long.'),
    b4: beat(4), sigma: at('sigma.', 23), addup: at('add', 26), below: at('below'), i1: at('1.', 28.5), top: at('5.', 30.5), x: at('x', 32.5), takings: at('takings'),
    b5: beat(5), divide: at('divide'), five: at('5', 37.9), avg: at('56', 39.5), mean: at('mean.', 42.5),
    b6: beat(6), averages: at('averages,'), spreads: at('spreads'), error: at('error', 46), read: at('read'), sentences: at('sentences.'),
  };
  const days = [['Mon', 40], ['Tue', 55], ['Wed', 30], ['Thu', 70], ['Fri', 85]];
  const dayX = (i) => 175 + i * 182.5;

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const k = pop(t, 0.1, 0.9);
    ctx.save(); ctx.translate(CX, 700); ctx.rotate((1 - k) * -1.2); ctx.scale(k, k);
    text(ctx, 'Σ', 0, 0, { font: F.semi(380), color: C.lavDeep, alpha: a });
    ctx.restore();
    text(ctx, 'what does it mean?', CX, 1020, { font: F.semi(48), color: C.ink, alpha: a * prog(t, T.mean0 - 0.5, 0.4) });
  }

  function dayCards(ctx, t, alpha, y, scale) {
    days.forEach(([d, v], i) => {
      const k = pop(t, T.d[i] - 0.3, 0.5);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(dayX(i), y); ctx.scale(k * scale, k * scale);
      card(ctx, -78, -95, 156, 190, { alpha, fill: C.peach, stroke: C.peachDeep });
      text(ctx, d, 0, -45, { font: F.semi(32), color: C.ink, alpha });
      text(ctx, `£${v}`, 0, 25, { font: F.monoBold(52), color: C.peachDeep, alpha });
      ctx.restore();
    });
  }

  function stall(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The market stall', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.week0, T.total, T.sentences] });
    if (k < 0.9) return;
    // Beats 2–3: the week, then add it up.
    const b23 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b23 > 0) {
      const lift = ease(prog(t, T.b3, 0.6));
      dayCards(ctx, t, b23, lerp(780, 640, lift), lerp(1, 0.8, lift));
      if (t > T.b3) {
        // Coins fly from each day into the total.
        days.forEach((_, i) => {
          const f = ease(prog(t, T.add3 + i * 0.25, 0.7));
          if (f > 0 && f < 1) dot(ctx, lerp(dayX(i), CX, f), lerp(700, 860, f) - Math.sin(f * Math.PI) * 80, 16, C.peachDeep, b23);
        });
        const run = days.reduce((s, [, v], i) => s + v * (t > T.add3 + i * 0.25 + 0.7 ? 1 : 0), 0);
        const shown = t > T.total - 0.1 ? 280 : run;
        text(ctx, `£${shown}`, CX, 880, { font: F.monoBold(110), color: C.peachDeep, alpha: b23 * prog(t, T.add3, 0.3) });
        text(ctx, '40 + 55 + 30 + 70 + 85', CX, 1020, { font: F.mono(40), color: C.ink, alpha: b23 * prog(t, T.writing - 0.2, 0.4) });
        tile(ctx, 'long to write every time', CX, 1110, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b23, scale: pop(t, T.long - 0.4, 0.5) });
      }
    }
    // Beat 4: the symbol, part by part.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      const sx = 430, sy = 800;
      ctx.save(); ctx.globalAlpha = b4; ctx.translate(sx, sy); const ks = pop(t, T.sigma - 0.4, 0.6); ctx.scale(ks, ks);
      text(ctx, 'Σ', 0, 0, { font: F.semi(230), color: C.lavDeep }); ctx.restore();
      tile(ctx, 'means: add up', 740, 640, { fill: C.lavender, color: C.ink, size: 32, alpha: b4, scale: pop(t, T.addup - 0.2, 0.5) });
      text(ctx, 'i = 1', sx, 990, { font: F.monoBold(48), color: C.peachDeep, alpha: b4 * pop(t, T.i1 - 0.5, 0.5) });
      text(ctx, '5', sx, 620, { font: F.monoBold(56), color: C.peachDeep, alpha: b4 * pop(t, T.top - 0.5, 0.5) });
      text(ctx, 'xᵢ', 640, 810, { font: F.monoBold(110), color: C.tealDeep, alpha: b4 * pop(t, T.x - 0.2, 0.5) });
      text(ctx, 'start at day 1', sx, 1060, { font: F.semi(32), color: C.peachDeep, align: 'center', alpha: b4 * prog(t, T.i1, 0.4) });
      text(ctx, 'stop at day 5', sx, 555, { font: F.semi(32), color: C.peachDeep, align: 'center', alpha: b4 * prog(t, T.top, 0.4) });
      text(ctx, 'the takings on day i', 700, 920, { font: F.semi(32), color: C.tealDeep, align: 'center', alpha: b4 * prog(t, T.takings - 0.2, 0.4) });
    }
    // Beat 5: the average.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      if (t > T.b5) { ctx.save(); ctx.globalAlpha = b5; equation(ctx, [{ s: 'Σ xᵢ', color: C.lavDeep, t: T.b5 + 0.1 }, { s: '÷', color: C.muted, t: T.divide }, { s: '5', color: C.peachDeep, t: T.five }, { s: '=', color: C.muted, t: T.avg - 0.3 }, { s: '£56', color: C.tealDeep, t: T.avg }], t, 720, { size: 90 }); ctx.restore(); }
      text(ctx, '£280 ÷ 5 days', CX, 860, { font: F.mono(36), color: C.muted, alpha: b5 * prog(t, T.five, 0.4) });
      tile(ctx, 'the mean', CX, 1000, { fill: C.teal, color: C.ink, size: 44, alpha: b5, scale: pop(t, T.mean - 0.5, 0.5) });
    }
    // Beat 6: everywhere.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['averages', T.averages, 600, C.teal], ['spread', T.spreads, 740, C.blue], ['error scores', T.error, 880, C.salmonTint]].forEach(([s, t0, y, fill]) => {
        tile(ctx, `Σ … ${s}`, CX, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, t0 - 0.1, 0.5) });
      });
      text(ctx, 'Σ = "add these up"', CX, 1060, { font: F.semi(48), color: C.lavDeep, alpha: b6 * prog(t, T.read, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Sums and sigma',
    takeaway: 'Σ just means "add these up".',
    section(t) {
      if (t < T.b2) return 'Sigma';
      if (t < T.b3) return 'The week';
      if (t < T.b4) return 'Add them up';
      if (t < T.b5) return 'The symbol';
      if (t < T.b6) return 'The average';
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { sigma: C.lavDeep, add: C.lavDeep, '280': C.peachDeep, '56': C.tealDeep, average: C.tealDeep, mean: C.tealDeep, i: C.peachDeep, x: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); stall(ctx, t); },
  };
})();

// Visualising data: Monty helps a hotel see what two identical averages were hiding. Pastel Lab style.
// Script: video/scripts/visualising-data.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, tick } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    different: at('different?'), monty: at("monty's", 3.5), out: at('out.', 5),
    b2: beat(2), average: at('average', 8.5), eight: at('8', 9.9), twins: at('twins.'),
    b3: beat(3), plots: at('plots'), aScores: at('snugly'), fives: at('fives,'), ones: at('ones.', 21),
    b4: beat(4), weekend: at('weekend,'), boiler: at('boiler'), disaster: at('disaster.'),
    b5: beat(5), anscombe: at("anscombe's"), four: at('four', 30.9), line: at('best-fit'), plotted: at('plotted,'), shapes: at('shapes.'),
    b6: beat(6), charts: at('charts.'), cheapest: at('cheapest'), science: at('science.'),
  };
  const A = [3, 4, 4, 4, 4, 4, 4, 5], B = [5, 5, 5, 5, 5, 5, 1, 1];
  const X = (s) => lerp(240, 860, (s - 1) / 4);
  const YA = 800, YB = 1050;
  // Anscombe's quartet.
  const qx = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
  const Q = [
    [qx, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]],
    [qx, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]],
    [qx, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]],
    [[8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]],
  ];
  const qNames = ['a line', 'a curve', 'one outlier', 'a stack'];

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Same numbers…', CX, 520, { font: F.semi(70), color: C.ink, alpha: a * prog(t, 0, 0.4) });
    [[310, C.teal], [770, C.blue]].forEach(([x, fill], i) => tile(ctx, '★ 4.0', x, 760, { fill, color: C.ink, size: 80, alpha: a, scale: pop(t, 0.3 + i * 0.25, 0.5) }));
    text(ctx, '…same hotel?', CX, 1000, { font: F.semi(60), color: C.salmonDeep, alpha: a * prog(t, T.different - 0.4, 0.4) });
  }

  function strip(ctx, t, vals, y, col, alpha, t0, glow) {
    strokeOn(ctx, [[X(1) - 30, y], [X(5) + 30, y]], 1, C.ink, 3, alpha);
    for (let s = 1; s <= 5; s++) text(ctx, `${s}★`, X(s), y + 36, { font: F.mono(26), color: C.muted, alpha });
    const seen = {};
    vals.forEach((v, i) => {
      seen[v] = (seen[v] || 0) + 1;
      const g = glow && v === 1;
      dot(ctx, X(v), y - 22 - (seen[v] - 1) * 30, 14, g ? C.salmonDeep : col, alpha * pop(t, t0 + i * 0.1, 0.4));
    });
  }

  function hotel(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The hotel', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.disaster, T.science] });
    if (k < 0.9) return;
    // Beat 2: twins on paper.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      [['Branch A', 310, C.teal], ['Branch B', 770, C.blue]].forEach(([s, x, fill], i) => {
        const kk = pop(t, T.b2 + 0.2 + i * 0.25, 0.5);
        ctx.save(); ctx.translate(x, 780); ctx.scale(kk, kk);
        card(ctx, -190, -170, 380, 340, { alpha: b2, fill });
        text(ctx, s, 0, -100, { font: F.semi(42), color: C.ink, alpha: b2 });
        text(ctx, '★ 4.0', 0, 0, { font: F.monoBold(72), color: C.ink, alpha: b2 * prog(t, T.average - 0.3, 0.4) });
        text(ctx, '8 reviews', 0, 90, { font: F.semi(32), color: C.ink, alpha: b2 * prog(t, T.eight - 0.3, 0.4) });
        ctx.restore();
      });
      text(ctx, '=', CX, 790, { font: F.semi(90), color: C.ink, alpha: b2 * prog(t, T.twins - 0.4, 0.4) });
    }
    // Beats 3–4: every review plotted.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b3 > 0) {
      text(ctx, 'A', 150, YA - 20, { font: F.semi(48), color: C.tealDeep, alpha: b3 });
      text(ctx, 'B', 150, YB - 20, { font: F.semi(48), color: C.blueDeep, alpha: b3 });
      strip(ctx, t, A, YA, C.tealDeep, b3, T.aScores - 0.6, false);
      strip(ctx, t, B, YB, C.blueDeep, b3, T.fives - 0.6, t > T.weekend - 0.3);
      text(ctx, 'both average 4.0', CX, 570, { font: F.semi(32), color: C.muted, alpha: b3 * prog(t, T.plots, 0.4) * fadeOut(t, T.b4, 0.3) });
      if (t > T.b4) {
        tile(ctx, 'same weekend · boiler broke', 470, 905, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b3, scale: pop(t, T.boiler - 0.4, 0.5) });
        text(ctx, 'the average hid a disaster', CX, 580, { font: F.semi(40), color: C.salmonDeep, alpha: b3 * prog(t, T.disaster - 0.8, 0.4) });
      }
    }
    // Beat 5: Anscombe's quartet.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      text(ctx, "Anscombe's quartet", CX, 570, { font: F.semi(44), color: C.lavDeep, alpha: b5 * prog(t, T.anscombe - 0.3, 0.4) });
      Q.forEach(([xs, ys], i) => {
        const ox = i % 2 ? 580 : 140, oy = i < 2 ? 640 : 900, w = 360, h = 200;
        const px = (x) => ox + ((x - 3) / 17) * w, py = (y) => oy + h - ((y - 2) / 12) * h;
        const kk = pop(t, T.four + i * 0.2, 0.5);
        ctx.save(); ctx.globalAlpha = b5 * kk; ctx.fillStyle = C.bg; roundRect(ctx, ox - 10, oy - 10, w + 20, h + 20, 12); ctx.fill(); ctx.restore();
        xs.forEach((x, j) => dot(ctx, px(x), py(ys[j]), 8, C.blueDeep, b5 * kk));
        strokeOn(ctx, [[px(3), py(3 + 0.5 * 3)], [px(20), py(3 + 0.5 * 20)]], prog(t, T.line - 0.2 + i * 0.1, 0.5), C.peachDeep, 4, b5);
        text(ctx, qNames[i], ox + w / 2, oy + h + 36, { font: F.semi(30), color: C.ink, alpha: b5 * prog(t, T.plotted + i * 0.25, 0.4) });
      });
    }
    // Beat 6: plot first.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'plot before you model', CX, 600, { font: F.semi(48), color: C.ink, alpha: b6 * prog(t, T.b6, 0.4) });
      [['histogram', C.blue], ['scatter plot', C.lavender], ['box plot', C.peach]].forEach(([s, fill], i) => {
        const y = 740 + i * 120;
        tile(ctx, s, 470, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.charts - 0.8 + i * 0.25, 0.5) });
        tick(ctx, 700, y, prog(t, T.charts - 0.4 + i * 0.25, 0.4), 1, b6);
      });
      text(ctx, 'the cheapest check there is', CX, 1110, { font: F.semi(34), color: C.tealDeep, alpha: b6 * prog(t, T.cheapest - 0.3, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Visualising data',
    takeaway: 'Always plot your data. Summary numbers can hide completely different stories.',
    section(t) {
      if (t < T.b2) return 'Plot it';
      if (t < T.b3) return 'Twins on paper';
      if (t < T.b4) return 'Plot every review';
      if (t < T.b5) return 'The hidden story';
      if (t < T.b6) return "Anscombe's quartet";
      return 'Plot first';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { plots: C.tealDeep, ones: C.salmonDeep, disaster: C.salmonDeep, "anscombe's": C.lavDeep, quartet: C.lavDeep, charts: C.tealDeep, twins: C.blueDeep },
    draw(ctx, t) { hook(ctx, t); hotel(ctx, t); },
  };
})();

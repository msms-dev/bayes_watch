// Joint, marginal and conditional: Monty helps a bookshop read one table three ways. Pastel Lab style.
// Script: video/scripts/joint-marginal.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    books0: at('books?'), monty: at("monty's", 2), sales: at('sales.'),
    b2: beat(2), n200: at('200'), crime: at('crime', 8.5), fantasy: at('fantasy', 9), under: at('under', 11.2), over: at('over', 11.8), side: at('side.'),
    b3: beat(3), n60: at('60', 14.5), joint: at('joint'), frac: at('60', 18.6), p30: at('30', 20.1),
    b4: beat(4), row: at('row'), column: at('column'), margins: at('margins.'), n80: at('80'), p40: at('40', 29.9), marginal: at('marginal'),
    b5: beat(5), divide: at('divide'), cond: at('conditional.'), n70: at('70'), p78: at('78'),
    b6: beat(6), discount: at('discount'), table6: at('table', 47.5), look: at('look.'),
  };
  const cx = [430, 640, 860], ry = [720, 850, 980];
  const cell = [[20, 70], [60, 50]]; // rows: under 30, over 30; cols: crime, fantasy

  function box(ctx, x, y, w, h, fill, stroke, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 5; roundRect(ctx, x - w / 2, y - h / 2, w, h, 14); ctx.stroke(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const cols = [C.peach, C.lavender, C.blue, C.teal, C.salmonTint, C.greenFill];
    for (let i = 0; i < 6; i++) {
      const kk = pop(t, 0.1 + i * 0.12, 0.4);
      ctx.save(); ctx.globalAlpha = a * kk; ctx.fillStyle = cols[i]; roundRect(ctx, 290 + i * 85, 640 + (i % 2) * 20, 70, 300 - (i % 3) * 30, 8); ctx.fill(); ctx.restore();
    }
    text(ctx, 'Who buys what?', CX, 520, { font: F.semi(70), color: C.ink, alpha: a * prog(t, 0, 0.4) });
  }

  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The bookshop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.sales, T.p30, T.p78, T.look] });
    if (k < 0.9) return;
    const tb = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (tb > 0) {
      text(ctx, '200 books sold', CX, 560, { font: F.semi(32), color: C.muted, alpha: tb * prog(t, T.n200 - 0.2, 0.4) * fadeOut(t, T.b3, 0.3) });
      text(ctx, 'crime', cx[0], 620, { font: F.semi(34), color: C.salmonDeep, alpha: tb * prog(t, T.crime - 0.2, 0.4) });
      text(ctx, 'fantasy', cx[1], 620, { font: F.semi(34), color: C.lavDeep, alpha: tb * prog(t, T.fantasy - 0.2, 0.4) });
      text(ctx, 'under 30', 220, ry[0], { font: F.semi(32), color: C.tealDeep, alpha: tb * prog(t, T.under - 0.2, 0.4) });
      text(ctx, 'over 30', 220, ry[1], { font: F.semi(32), color: C.peachDeep, alpha: tb * prog(t, T.over - 0.2, 0.4) });
      const margins = t > T.row - 0.4;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
        const hiJ = t > T.n60 - 0.3 && t < T.b4 && r === 1 && c === 0;
        const hiC = t > T.b5 && r === 0;
        const kk = pop(t, T.side - 0.3 + (r * 2 + c) * 0.12, 0.4);
        box(ctx, cx[c], ry[r], 180, 100, hiJ ? C.peach : hiC ? (c === 1 ? C.lavender : C.bg) : C.bg, hiJ ? C.peachDeep : hiC && c === 1 ? C.lavDeep : null, tb * kk);
        text(ctx, `${cell[r][c]}`, cx[c], ry[r], { font: F.monoBold(48), color: C.ink, alpha: tb * kk });
      }
      if (margins) {
        const colT = [80, 120], rowT = [90, 110];
        colT.forEach((v, c) => {
          const hi = t > T.n80 - 0.3 && t < T.b5 && c === 0;
          box(ctx, cx[c], ry[2], 180, 90, hi ? C.salmonTint : C.surface, hi ? C.salmonDeep : C.border, tb * pop(t, T.column - 0.2 + c * 0.15, 0.4));
          text(ctx, `${v}`, cx[c], ry[2], { font: F.monoBold(42), color: C.muted, alpha: tb * pop(t, T.column - 0.2 + c * 0.15, 0.4) });
        });
        rowT.forEach((v, r) => {
          const hi = t > T.b5 && r === 0;
          box(ctx, cx[2], ry[r], 150, 100, hi ? C.teal : C.surface, hi ? C.tealDeep : C.border, tb * pop(t, T.row - 0.2 + r * 0.15, 0.4));
          text(ctx, `${v}`, cx[2], ry[r], { font: F.monoBold(42), color: C.muted, alpha: tb * pop(t, T.row - 0.2 + r * 0.15, 0.4) });
        });
        box(ctx, cx[2], ry[2], 150, 90, C.surface, C.border, tb * pop(t, T.margins - 0.3, 0.4));
        text(ctx, '200', cx[2], ry[2], { font: F.monoBold(40), color: C.ink, alpha: tb * pop(t, T.margins - 0.3, 0.4) });
        text(ctx, 'total', cx[2], 620, { font: F.semi(30), color: C.muted, alpha: tb * prog(t, T.row, 0.4) });
        text(ctx, 'total', 220, ry[2], { font: F.semi(30), color: C.muted, alpha: tb * prog(t, T.column, 0.4) });
      }
      // The answer line for each beat.
      const line = (s, col, t0, t1) => text(ctx, s, CX, 1110, { font: F.monoBold(40), color: col, alpha: tb * prog(t, t0, 0.4) * fadeOut(t, t1 - 0.3, 0.3) });
      line('joint: 60 / 200 = 30%', C.peachDeep, T.frac - 0.3, T.b4);
      line('marginal: 80 / 200 = 40%', C.salmonDeep, T.p40 - 0.4, T.b5);
      line('conditional: 70 / 90 ≈ 78%', C.lavDeep, T.n70 - 0.3, T.b6);
    }
    // Beat 6: one table, three readings.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'fantasy → by the student discount sign', CX, 600, { fill: C.lavender, color: C.ink, size: 32, alpha: b6, scale: pop(t, T.discount - 0.4, 0.5) });
      [['a cell', 'joint chance', C.peach], ['a margin', 'marginal chance', C.salmonTint], ['cell ÷ margin', 'conditional chance', C.lavender]].forEach(([a1, b1, fill], i) => {
        const y = 760 + i * 120;
        tile(ctx, a1, 340, y, { fill, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.table6 + i * 0.35, 0.5) });
        text(ctx, `→ ${b1}`, 500, y, { font: F.semi(36), color: C.ink, align: 'left', alpha: b6 * prog(t, T.table6 + 0.2 + i * 0.35, 0.4) });
      });
    }
  }

  window.SCENE = {
    title: 'Joint, marginal and conditional',
    takeaway: 'Cells are joint chances, the margins are totals, and dividing gives conditionals.',
    section(t) {
      if (t < T.b2) return 'Joint and marginal';
      if (t < T.b3) return 'The table';
      if (t < T.b4) return 'Joint';
      if (t < T.b5) return 'Marginal';
      if (t < T.b6) return 'Conditional';
      return 'Use it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { joint: C.peachDeep, marginal: C.salmonDeep, conditional: C.lavDeep, crime: C.salmonDeep, fantasy: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); },
  };
})();

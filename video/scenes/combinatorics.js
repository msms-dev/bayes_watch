// Permutations and combinations: Monty helps a wedding planner count seatings and speech-givers. Pastel Lab style.
// Script: video/scripts/combinatorics.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    table: at('table?'), monty: at("monty's", 2), count0: at('count.', 3.5),
    b2: beat(2), seats: at('seats,'), ten: at('ten', 7), nine: at('nine'), eight: at('eight'), n720: at('720', 12), seatings: at('seatings.'),
    b3: beat(3), matters: at('matters', 15.5), order3: at('order', 16.8), perms: at('permutations.'),
    b4: beat(4), picks: at('picks'), anyOrder: at('order.', 23.6), counted: at('counted'), six: at('6', 25.8), every: at('every', 27), divided: at('divided'), n120: at('120', 30),
    b5: beat(5), matter5: at('matter,', 33.4), combos: at('combinations.'), choose: at('choose'), n120b: at('120.', 37),
    b6: beat(6), ways: at('ways', 42.2), all: at('all', 43.8), can: at('can.', 45),
  };
  const guestCols = [C.teal, C.blue, C.peach, C.lavender, C.greenFill, C.salmonTint, C.teal, C.blue, C.peach, C.lavender];
  const guestDeep = [C.tealDeep, C.blueDeep, C.peachDeep, C.lavDeep, C.greenDeep, C.salmonDeep, C.tealDeep, C.blueDeep, C.peachDeep, C.lavDeep];
  const letters = 'ABCDEFGHIJ';
  const guest = (ctx, x, y, i, r, alpha) => { dot(ctx, x, y, r, guestCols[i], alpha); text(ctx, letters[i], x, y + 1, { font: F.monoBold(r * 0.95), color: guestDeep[i], alpha }); };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a * prog(t, 0, 0.4); ctx.fillStyle = C.peach; roundRect(ctx, 290, 640, 500, 60, 14); ctx.fill(); ctx.restore();
    for (let s = 0; s < 3; s++) { ctx.save(); ctx.globalAlpha = a * pop(t, 0.2 + s * 0.12, 0.4); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); roundRect(ctx, 370 + s * 120, 560, 100, 70, 12); ctx.stroke(); ctx.restore(); }
    for (let i = 0; i < 10; i++) guest(ctx, 200 + i * 75, 860, i, 28, a * pop(t, 0.5 + i * 0.06, 0.4));
    text(ctx, 'how many seatings?', CX, 1020, { font: F.semi(56), color: C.ink, alpha: a * prog(t, T.table - 0.6, 0.4) });
  }

  function planner(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The wedding planner', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.count0, T.n720, T.n120, T.can] });
    if (k < 0.9) return;
    // Beat 2: seat by seat.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      const sx = [300, 540, 780], tt = [T.ten, T.nine, T.eight], n = [10, 9, 8];
      sx.forEach((x, s) => {
        ctx.save(); ctx.globalAlpha = b2 * pop(t, T.seats - 0.2 + s * 0.1, 0.4); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; roundRect(ctx, x - 70, 590, 140, 110, 14); ctx.stroke(); ctx.restore();
        text(ctx, `seat ${s + 1}`, x, 570, { font: F.semi(26), color: C.muted, alpha: b2 });
        const g = ease(prog(t, tt[s] + 0.2, 0.6));
        if (g > 0) guest(ctx, x, lerp(900, 645, g), s, 34, b2);
        text(ctx, `${n[s]} choices`, x, 760, { font: F.monoBold(36), color: C.peachDeep, alpha: b2 * pop(t, tt[s] - 0.2, 0.5) });
      });
      for (let i = 3; i < 10; i++) guest(ctx, 230 + (i - 3) * 100, 880, i, 26, b2 * 0.7);
      if (t > T.ten) { ctx.save(); ctx.globalAlpha = b2; equation(ctx, [{ s: '10', color: C.peachDeep, t: T.ten }, { s: '×', color: C.muted, t: T.nine - 0.2 }, { s: '9', color: C.peachDeep, t: T.nine }, { s: '×', color: C.muted, t: T.eight - 0.2 }, { s: '8', color: C.peachDeep, t: T.eight }, { s: '=', color: C.muted, t: T.n720 - 0.2 }, { s: '720', color: C.ink, t: T.n720 }], t, 1060, { size: 72 }); ctx.restore(); }
    }
    // Beat 3: order matters.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      [[0, 1, 2], [2, 0, 1]].forEach((ord, r) => {
        const y = 640 + r * 150, ra = b3 * pop(t, T.b3 + 0.2 + r * 0.4, 0.5);
        ord.forEach((g, s) => guest(ctx, 380 + s * 110, y, g, 40, ra));
        text(ctx, '✓ counted', 760, y, { font: F.semi(32), color: C.greenDeep, alpha: b3 * prog(t, T.order3 - 0.3 + r * 0.3, 0.4) });
      });
      tile(ctx, 'order matters', CX, 940, { fill: C.peach, color: C.ink, size: 36, alpha: b3, scale: pop(t, T.order3 - 0.3, 0.5) });
      text(ctx, 'permutations', CX, 1070, { font: F.semi(64), color: C.peachDeep, alpha: b3 * pop(t, T.perms - 0.4, 0.5) });
    }
    // Beat 4: one trio, six orders, one group.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
      const col = ease(prog(t, T.every, 0.9));
      orders.forEach((o, r) => {
        const y = 575 + r * 74, ra = b4 * pop(t, T.counted - 0.6 + r * 0.12, 0.4);
        o.forEach((g, s) => {
          const x0 = 210 + s * 82, y0 = y;
          const x1 = 700 + (s - 1) * 80, y1 = 760;
          guest(ctx, lerp(x0, x1, col), lerp(y0, y1, col), g, 31, ra * (r === 0 || col < 1 ? 1 : 0));
        });
      });
      text(ctx, '6 orders', 292, 1020, { font: F.semi(32), color: C.peachDeep, alpha: b4 * prog(t, T.six - 0.3, 0.4) * (1 - col) });
      if (col > 0.95) { ctx.save(); ctx.globalAlpha = b4; ctx.strokeStyle = C.lavDeep; ctx.lineWidth = 5; roundRect(ctx, 580, 700, 240, 120, 60); ctx.stroke(); ctx.restore(); text(ctx, '1 group', 700, 860, { font: F.semi(32), color: C.lavDeep, alpha: b4 }); }
      if (t > T.divided - 0.4) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: '720', color: C.ink, t: T.divided - 0.3 }, { s: '÷', color: C.muted, t: T.divided }, { s: '6', color: C.peachDeep, t: T.divided + 0.4 }, { s: '=', color: C.muted, t: T.n120 - 0.2 }, { s: '120', color: C.lavDeep, t: T.n120 }], t, 1080, { size: 70 }); ctx.restore(); }
    }
    // Beat 5: combinations.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, "order doesn't matter", CX, 600, { fill: C.lavender, color: C.ink, size: 36, alpha: b5, scale: pop(t, T.matter5 - 0.4, 0.5) });
      text(ctx, 'combinations', CX, 730, { font: F.semi(64), color: C.lavDeep, alpha: b5 * pop(t, T.combos - 0.4, 0.5) });
      if (t > T.choose - 0.6) { ctx.save(); ctx.globalAlpha = b5; equation(ctx, [{ s: '10 choose 3', color: C.lavDeep, t: T.choose - 0.5 }, { s: '=', color: C.muted, t: T.n120b - 0.3 }, { s: '120', color: C.ink, t: T.n120b }], t, 880, { size: 72 }); ctx.restore(); }
      text(ctx, '= 10 × 9 × 8 ÷ (3 × 2 × 1)', CX, 1000, { font: F.mono(36), color: C.muted, alpha: b5 * prog(t, T.n120b, 0.4) });
    }
    // Beat 6: counting under probability.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'probability =', CX, 600, { font: F.semi(48), color: C.ink, alpha: b6 * prog(t, T.b6 + 0.4, 0.4) });
      tile(ctx, 'ways it can happen', CX, 740, { fill: C.teal, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.ways - 0.2, 0.5) });
      strokeOn(ctx, [[220, 830], [860, 830]], prog(t, T.ways + 0.6, 0.4), C.ink, 6, b6);
      tile(ctx, 'all the ways anything can', CX, 920, { fill: C.blue, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.all - 0.2, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Permutations and combinations',
    takeaway: "Order matters, use permutations. Order doesn't, use combinations.",
    section(t) {
      if (t < T.b2) return 'Counting';
      if (t < T.b3) return 'Seat by seat';
      if (t < T.b4) return 'Permutations';
      if (t < T.b5) return 'Just pick three';
      if (t < T.b6) return 'Combinations';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { permutations: C.peachDeep, combinations: C.lavDeep, '720': C.ink, '120': C.lavDeep, order: C.peachDeep, choose: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); planner(ctx, t); },
  };
})();

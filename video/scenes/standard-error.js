// Standard error: Monty helps a smoothie bar see how much an average order value would jump. Pastel Lab style.
// Script: video/scripts/standard-error.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    average0: at('average?'), monty: at("monty's", 2), out: at('out', 3.5),
    b2: beat(2), n25: at('25', 5.8), avg: at('average', 7.3), six: at('6', 7.9), vary: at('vary'), two: at('2', 10.2), way: at('way', 11),
    b3: beat(3), another: at('another', 13), p640: at('40', 15.8), p570: at('70', 17), jumps: at('jumps', 18.3),
    b4: beat(4), standard: at('standard', 21.2), spread: at('spread', 22.8), divided: at('divided', 23.8), square: at('square', 24.5), orders4: at('orders', 25.7), e2: at('2', 26.8), e5: at('5', 27.5), p40: at('40p'),
    b5: beat(5), n400: at('400', 30), f2: at('2', 31), f20: at('20', 31.7), p10: at('10p', 32), n16: at('16', 33.6), n4: at('4', 35.4),
    b6: beat(6), trust: at('trust'), six6: at('6', 41), p10b: at('10p', 42.3), solid: at('solid'),
  };
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const gauss = (i) => Math.sqrt(-2 * Math.log(Math.max(1e-6, rnd(i)))) * Math.cos(6.283 * rnd(i + 999));
  const L = 180, R = 900;
  const XA = (v) => lerp(L, R, (v - 2) / 8); // orders: £2–£10
  const XB = (v) => lerp(L, R, (v - 5) / 2); // averages: £5–£7

  function cup(ctx, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.salmonTint; ctx.beginPath(); ctx.moveTo(400, 620); ctx.lineTo(680, 620); ctx.lineTo(640, 1000); ctx.lineTo(440, 1000); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.salmonDeep; roundRect(ctx, 380, 590, 320, 40, 14); ctx.fill(); ctx.strokeStyle = C.greenDeep; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(580, 600); ctx.lineTo(640, 470); ctx.stroke(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    cup(ctx, a * pop(t, 0.1, 0.5));
    text(ctx, 'average order?', CX, 1090, { font: F.semi(58), color: C.ink, alpha: a * prog(t, T.average0 - 0.6, 0.4) });
  }

  function bar(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The smoothie bar', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.jumps, T.p10, T.solid] });
    if (k < 0.9) return;
    // Beats 2–3: 25 orders, and new batches of 25.
    const o = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (o > 0) {
      const y = 960;
      strokeOn(ctx, [[L, y], [R, y]], 1, C.ink, 4, o);
      for (const v of [2, 6, 10]) text(ctx, `£${v}`, XA(v), y + 34, { font: F.mono(24), color: C.muted, alpha: o });
      const batch = t < T.p640 - 0.6 ? 0 : t < T.p570 - 0.6 ? 1 : 2, shift = [0, 0.4, -0.3][batch];
      for (let i = 0; i < 25; i++) {
        const v = 6 + shift + 2 * gauss(i + batch * 100);
        dot(ctx, XA(Math.max(2.2, Math.min(9.8, v))), 640 + (i % 5) * 60 + rnd(i + batch * 7) * 20, 14, C.peachDeep, o * pop(t, (batch ? (batch === 1 ? T.another : T.p640 + 0.3) : T.n25) + i * 0.02, 0.3));
      }
      const mean = 6 + shift;
      strokeOn(ctx, [[XA(mean), 600], [XA(mean), y]], prog(t, T.avg - 0.2, 0.4), C.tealDeep, 5, o);
      text(ctx, batch ? `£${mean.toFixed(2)}` : 'average £6', XA(mean), 572, { font: F.monoBold(34), color: C.tealDeep, alpha: o * prog(t, T.six - 0.2, 0.4) });
      if (t < T.b3) {
        const sa = o * prog(t, T.two - 0.3, 0.4);
        strokeOn(ctx, [[XA(4), 1060], [XA(8), 1060]], sa, C.peachDeep, 4, sa);
        text(ctx, 'single orders ± £2', CX, 1100, { font: F.semi(30), color: C.peachDeep, alpha: sa });
      } else {
        // Past averages stay as marks.
        [[6, T.b3], [6.4, T.p640], [5.7, T.p570]].forEach(([v, t0]) => { if (t > t0 - 0.4) dot(ctx, XA(v), 1060, 12, C.tealDeep, o * pop(t, t0 - 0.4, 0.4)); });
        text(ctx, 'the average jumps around', CX, 1110, { font: F.semi(30), color: C.tealDeep, alpha: o * prog(t, T.jumps - 0.3, 0.4) });
      }
    }
    // Beats 4–5: the formula and the spread of averages.
    const f = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (f > 0) {
      ctx.save(); ctx.globalAlpha = f;
      equation(ctx, [{ s: 'standard error', color: C.lavDeep, t: T.standard - 0.2 }, { s: '=', color: C.muted, t: T.spread - 0.4 }, { s: 'spread', color: C.peachDeep, t: T.spread }, { s: '÷', color: C.muted, t: T.divided }, { s: '√n', color: C.blueDeep, t: T.square }], t, 580, { size: 46 });
      const big = t > T.b5;
      equation(ctx, big
        ? [{ s: '2 ÷ √400', color: C.ink, t: T.f2 - 0.3 }, { s: '= 2 ÷ 20', color: C.ink, t: T.f20 - 0.2 }, { s: '= 10p', color: C.tealDeep, t: T.p10 - 0.2 }]
        : [{ s: '2 ÷ √25', color: C.ink, t: T.e2 - 0.3 }, { s: '= 2 ÷ 5', color: C.ink, t: T.e5 - 0.2 }, { s: '= 40p', color: C.tealDeep, t: T.p40 - 0.2 }], t, 670, { size: 46 });
      ctx.restore();
      const y = 1040, sd = big ? lerp(0.4, 0.1, ease(prog(t, T.p10 - 0.3, 1.0))) : 0.4;
      const ca = f * prog(t, T.e2 - 0.3, 0.5);
      strokeOn(ctx, [[L, y], [R, y]], 1, C.ink, 4, ca);
      for (const v of [5, 6, 7]) text(ctx, `£${v}`, XB(v), y + 34, { font: F.mono(24), color: C.muted, alpha: ca });
      text(ctx, 'averages of many batches', R, y + 70, { font: F.semi(24), color: C.muted, align: 'right', alpha: ca });
      const H = 240;
      const pts = Array.from({ length: 121 }, (_, i) => { const v = 5 + i * 2 / 120; return [XB(v), y - Math.exp(-0.5 * ((v - 6) / sd) ** 2) * H]; });
      ctx.save(); ctx.globalAlpha = ca * 0.45; ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(L, y); pts.forEach(([x, yy]) => ctx.lineTo(x, yy)); ctx.lineTo(R, y); ctx.closePath(); ctx.fill(); ctx.restore();
      strokeOn(ctx, pts, 1, C.tealDeep, 5, ca);
      text(ctx, big ? '± 10p' : '± 40p', XB(6 + sd) + 30, y - H * 0.6, { font: F.monoBold(32), color: C.tealDeep, align: 'left', alpha: ca });
      if (big) text(ctx, '16× the data  →  4× as sure', CX, 745, { font: F.semi(36), color: C.ink, alpha: f * prog(t, T.n4 - 0.6, 0.4) });
    }
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'how much to trust an average', CX, 620, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.trust - 0.4, 0.4) });
      const k6 = pop(t, T.six6 - 0.2, 0.6);
      ctx.save(); ctx.translate(CX, 830); ctx.scale(k6, k6); ctx.translate(-CX, -830);
      text(ctx, '£6 ± 10p', CX, 830, { font: F.monoBold(120), color: C.tealDeep, alpha: b6 });
      ctx.restore();
      tile(ctx, 'standard error', CX, 1020, { fill: C.lavender, color: C.ink, size: 44, alpha: b6, scale: pop(t, T.b6 + 0.4, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Standard error',
    takeaway: 'The standard error is how much an average would jump if you collected the data again.',
    section(t) {
      if (t < T.b2) return 'Standard error';
      if (t < T.b3) return '25 orders';
      if (t < T.b4) return 'Again';
      if (t < T.b5) return 'Standard error';
      if (t < T.b6) return '400 orders';
      return 'Why it helps';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { standard: C.lavDeep, error: C.lavDeep, spread: C.peachDeep, square: C.blueDeep, root: C.blueDeep, '40p': C.tealDeep, '10p': C.tealDeep },
    draw(ctx, t) { hook(ctx, t); bar(ctx, t); },
  };
})();

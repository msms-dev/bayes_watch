// Counting and sets: Monty helps a burrito bar count its burritos and its customers. Pastel Lab style.
// Script: video/scripts/counting-sets.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation, dot, cross, circlePts } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    make: at('make?'), monty: at("monty's", 3), out: at('out.', 5),
    b2: beat(2), f3: at('3', 7.5), r2: at('2', 8.7), s4: at('4', 9.8),
    b3: beat(3), filling: at('filling,'), rices: at('rices.', 13), salsas: at('salsas.', 14.8), e3: at('3', 16), e2: at('2', 16.7), e4: at('4', 17), e24: at('24', 17.5), list: at('list'),
    b4: beat(4), five: at('5', 21.7), off: at('off.'), power: at('power'), p32: at('32', 26.7), m24: at('24', 28.4), m32: at('32', 29.2), r768: at('768'),
    b5: beat(5), g60: at('60'), c50: at('50'), both: at('both.'), s110: at('110'), s90: at('90,'), twice: at('twice.'),
    b6: beat(6), counting: at('counting.'), ways: at('ways', 48), divided: at('divided'), everything: at('everything'), happen: at('happen.', 51),
  };

  function burrito(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(-0.25);
    ctx.fillStyle = C.peach; roundRect(ctx, -40 * s, -18 * s, 80 * s, 36 * s, 18 * s); ctx.fill();
    ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 3 * s;
    for (const dx of [-14, 2, 18]) { ctx.beginPath(); ctx.moveTo(dx * s, -16 * s); ctx.lineTo((dx - 8) * s, 16 * s); ctx.stroke(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'How many burritos?', CX, 450, { font: F.semi(76), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const n = Math.floor(clamp(t / 2.6) * 40);
    for (let i = 0; i < n; i++) burrito(ctx, 230 + (i % 8) * 88, 600 + Math.floor(i / 8) * 70, 0.9, a * pop(t, (i / 40) * 2.6, 0.3));
    text(ctx, t > T.make ? '?' : `${n}`, CX, 1060, { font: F.monoBold(90), color: C.peachDeep, alpha: a });
  }

  const menu = [
    ['fillings', ['chicken', 'beans', 'veg'], C.blue, C.blueDeep, 260, () => T.f3],
    ['rice', ['white', 'brown'], C.greenFill, C.greenDeep, 540, () => T.r2],
    ['salsa', ['mild', 'medium', 'hot', 'verde'], C.salmonTint, C.salmonDeep, 820, () => T.s4],
  ];

  function bar(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The burrito bar', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.e24, T.r768, T.happen] });
    if (k < 0.9) return;
    // Beat 2: the menu.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      menu.forEach(([h, items, fill, deep, x, t0f]) => {
        const t0 = t0f();
        text(ctx, `${items.length} ${h}`, x, 590, { font: F.semi(40), color: deep, alpha: b2 * prog(t, t0 - 0.4, 0.4) });
        items.forEach((s, i) => tile(ctx, s, x, 690 + i * 100, { fill, color: C.ink, size: 34, alpha: b2, scale: pop(t, t0 - 0.2 + i * 0.12, 0.5) }));
      });
    }
    // Beat 3: a branching tree, then the multiplication.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      const root = [160, 810];
      const fy = (i) => 620 + i * 190, ry = (i, j) => fy(i) - 45 + j * 90, sy = (n) => 585 + n * 19.5;
      dot(ctx, root[0], root[1], 14, C.ink, b3);
      for (let i = 0; i < 3; i++) {
        const k1 = prog(t, T.filling - 0.3 + i * 0.12, 0.4);
        strokeOn(ctx, [root, [360, fy(i)]], k1, C.blueDeep, 4, b3);
        if (k1 >= 1) dot(ctx, 360, fy(i), 14, C.blueDeep, b3);
        for (let j = 0; j < 2; j++) {
          const k2 = prog(t, T.rices - 0.4 + (i * 2 + j) * 0.06, 0.4);
          strokeOn(ctx, [[360, fy(i)], [560, ry(i, j)]], k2, C.greenDeep, 4, b3);
          if (k2 >= 1) dot(ctx, 560, ry(i, j), 12, C.greenDeep, b3);
          for (let s = 0; s < 4; s++) {
            const n = (i * 2 + j) * 4 + s;
            const k3 = prog(t, T.salsas - 0.8 + n * 0.03, 0.4);
            strokeOn(ctx, [[560, ry(i, j)], [760, sy(n)]], k3, C.salmonDeep, 3, b3);
            if (k3 >= 1) dot(ctx, 760, sy(n), 8, C.salmonDeep, b3);
          }
        }
      }
      text(ctx, '24 burritos', 760, 545, { font: F.semi(34), color: C.ink, alpha: b3 * prog(t, T.e24, 0.4) });
      if (t > T.e3 - 0.3) { ctx.save(); ctx.globalAlpha = b3; equation(ctx, [{ s: '3', color: C.blueDeep, t: T.e3 }, { s: '×', color: C.muted, t: T.e3 + 0.2 }, { s: '2', color: C.greenDeep, t: T.e2 }, { s: '×', color: C.muted, t: T.e2 + 0.1 }, { s: '4', color: C.salmonDeep, t: T.e4 }, { s: '=', color: C.muted, t: T.e24 - 0.2 }, { s: '24', color: C.peachDeep, t: T.e24 }], t, 1110, { size: 64 }); ctx.restore(); }
    }
    // Beat 4: toppings on or off.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      const names = ['guac', 'cheese', 'beans', 'corn', 'jalapeño'];
      names.forEach((s, i) => {
        const x = 200 + i * 170, kk = pop(t, T.five - 0.1 + i * 0.15, 0.5);
        if (kk <= 0.01) return;
        const on = t > T.off - 0.3 && Math.floor((t - T.off) * 2.2 + i * 1.7) % 2 === 0;
        ctx.save(); ctx.globalAlpha = b4; ctx.translate(x, 640); ctx.scale(kk, kk);
        ctx.fillStyle = on ? C.teal : C.tile; roundRect(ctx, -50, -28, 100, 56, 28); ctx.fill();
        ctx.fillStyle = C.surface; ctx.beginPath(); ctx.arc(on ? 22 : -22, 0, 22, 0, 6.283); ctx.fill();
        ctx.restore();
        text(ctx, s, x, 715, { font: F.semi(28), color: C.ink, alpha: b4 * kk });
      });
      if (t > T.power - 0.6) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: '2⁵', color: C.tealDeep, t: T.power - 0.4 }, { s: '=', color: C.muted, t: T.p32 - 0.2 }, { s: '32', color: C.tealDeep, t: T.p32 }], t, 860, { size: 80 }); ctx.restore(); }
      text(ctx, 'on or off, five times', CX, 950, { font: F.semi(30), color: C.muted, alpha: b4 * prog(t, T.p32, 0.4) });
      if (t > T.m24 - 0.3) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: '24', color: C.peachDeep, t: T.m24 }, { s: '×', color: C.muted, t: T.m24 + 0.3 }, { s: '32', color: C.tealDeep, t: T.m32 }, { s: '=', color: C.muted, t: T.r768 - 0.2 }, { s: '768', color: C.lavDeep, t: T.r768 }], t, 1070, { size: 76 }); ctx.restore(); }
    }
    // Beat 5: overlapping sets.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const draw = (x, fill, deep, t0) => {
        const kk = prog(t, t0 - 0.3, 0.6);
        if (kk <= 0) return;
        ctx.save(); ctx.globalAlpha = b5 * 0.5 * kk; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, 790, 190, 0, 6.283); ctx.fill(); ctx.restore();
        strokeOn(ctx, circlePts(x, 790, 190, 64), kk, deep, 5, b5);
      };
      draw(430, C.blue, C.blueDeep, T.g60);
      draw(650, C.peach, C.peachDeep, T.c50);
      text(ctx, 'guac 60', 330, 560, { font: F.semi(36), color: C.blueDeep, alpha: b5 * prog(t, T.g60, 0.4) });
      text(ctx, 'cheese 50', 750, 560, { font: F.semi(36), color: C.peachDeep, alpha: b5 * prog(t, T.c50, 0.4) });
      text(ctx, '20', 540, 780, { font: F.monoBold(64), color: C.ink, alpha: b5 * pop(t, T.both - 0.6, 0.5) });
      text(ctx, 'both', 540, 840, { font: F.semi(28), color: C.ink, alpha: b5 * prog(t, T.both - 0.4, 0.4) });
      const wrong = b5 * prog(t, T.s110 - 0.3, 0.4) * fadeOut(t, T.s90 - 0.3, 0.4);
      text(ctx, '60 + 50 = 110', CX, 1080, { font: F.monoBold(56), color: C.salmonDeep, alpha: wrong });
      strokeOn(ctx, [[330, 1080], [750, 1080]], prog(t, T.s110 + 0.3, 0.4), C.salmonDeep, 7, wrong);
      text(ctx, '60 + 50 − 20 = 90', CX, 1080, { font: F.monoBold(56), color: C.greenDeep, alpha: b5 * prog(t, T.s90 - 0.3, 0.4) });
      tile(ctx, 'counted twice!', 540, 920, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: b5, scale: pop(t, T.twice - 0.3, 0.5) });
    }
    // Beat 6: probability is counting.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'probability =', CX, 600, { font: F.semi(48), color: C.ink, alpha: b6 * prog(t, T.counting - 0.6, 0.4) });
      tile(ctx, 'ways it can happen', CX, 740, { fill: C.teal, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.ways - 0.2, 0.5) });
      strokeOn(ctx, [[220, 830], [860, 830]], prog(t, T.divided - 0.2, 0.4), C.ink, 6, b6);
      tile(ctx, 'everything that could happen', CX, 920, { fill: C.blue, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.everything - 0.2, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Counting and sets',
    takeaway: "Multiply the choices, and don't count an overlap twice.",
    section(t) {
      if (t < T.b2) return 'Counting';
      if (t < T.b3) return 'The menu';
      if (t < T.b4) return 'Multiply';
      if (t < T.b5) return 'On or off';
      if (t < T.b6) return 'Overlaps';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { times: C.peachDeep, '24': C.peachDeep, '32': C.tealDeep, '768': C.lavDeep, power: C.tealDeep, both: C.ink, twice: C.salmonDeep, '90': C.greenDeep, '110': C.salmonDeep, counting: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); bar(ctx, t); },
  };
})();

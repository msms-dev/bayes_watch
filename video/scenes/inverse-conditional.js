// Confusing the inverse: Monty helps a recruitment agency see which way round a condition goes. Pastel Lab style.
// Script: video/scripts/inverse-conditional.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    hire0: at('hire?'), monty: at("monty's", 5), check0: at('check.', 7),
    b2: beat(2), p90: at('90', 9.8), signal: at('signal.'),
    b3: beat(3), p80: at('80', 15.8), too: at('too.', 17.8),
    b4: beat(4), n800: at('800'), only90: at('90', 21.6), p11: at('11', 23.6), without: at('without'), n10: at('10', 26.2), p5: at('5', 27.6),
    b5: beat(5), given1: at('given', 30.7), p90b: at('90', 32.1), given2: at('given', 34.9), p11b: at('11', 36.2), swapping: at('swapping'), inverse: at('inverse.'),
    b6: beat(6), crashes: at('crashes'), lottery: at('lottery'), always: at('always'),
  };
  const grad = (i) => i % 5 !== 4; // 800 of 1,000

  function cap(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = C.ink; ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(0, -14); ctx.lineTo(30, 0); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill(); roundRect(ctx, -14, 4, 28, 14, 4); ctx.fill(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    tile(ctx, 'top hires → had degrees', CX, 640, { fill: C.teal, color: C.ink, size: 46, alpha: a, scale: pop(t, 0.2, 0.5) });
    text(ctx, '⇅ ?', CX, 770, { font: F.semi(80), color: C.salmonDeep, alpha: a * prog(t, T.hire0 - 1.6, 0.4) });
    tile(ctx, 'degrees → top hires?', CX, 900, { fill: C.salmonTint, color: C.ink, size: 46, alpha: a, scale: pop(t, T.hire0 - 1.2, 0.5) });
  }

  function agency(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The recruitment agency', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.check0, T.p11, T.inverse] });
    if (k < 0.9) return;
    // Beat 2: the top performers.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      text(ctx, '100 top performers', CX, 570, { font: F.semi(34), color: C.tealDeep, alpha: b2 });
      for (let i = 0; i < 100; i++) {
        const x = 300 + (i % 10) * 54, y = 640 + Math.floor(i / 10) * 42;
        dot(ctx, x, y, 16, C.teal, b2 * pop(t, T.b2 + 0.2 + i * 0.01, 0.3));
        if (i < 90) cap(ctx, x, y - 4, 0.45, b2 * prog(t, T.p90 - 0.3 + i * 0.006, 0.3));
      }
      text(ctx, '90% had a degree', CX, 1100, { font: F.monoBold(44), color: C.ink, alpha: b2 * prog(t, T.p90, 0.4) });
    }
    // Beats 3–4: all 1,000 candidates.
    const b34 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b34 > 0) {
      const split = ease(prog(t, T.b4, 0.9));
      let g = 0, n = 0;
      for (let i = 0; i < 1000; i++) {
        const isG = grad(i);
        const j = isG ? g++ : n++;
        // Before the split: one block of 40×25. After: graduates 40×20 on the left, no degree 10×20 on the right.
        const x0 = 205 + (i % 40) * 17, y0 = 600 + Math.floor(i / 40) * 17;
        const x1 = isG ? 165 + (j % 40) * 15 : 790 + (j % 10) * 15, y1 = 610 + Math.floor(isG ? j / 40 : j / 10) * 15;
        const top = isG ? j < 90 : j < 10;
        const show = t > T.p80 - 0.3;
        const col = !show ? C.tile : isG ? C.blue : C.peach;
        dot(ctx, lerp(x0, x1, split), lerp(y0, y1, split), 5.5, top && t > T.only90 - 0.4 ? C.tealDeep : col, b34);
      }
      if (t < T.b4) text(ctx, '80% of all candidates had a degree', CX, 1100, { font: F.semi(34), color: C.blueDeep, alpha: b34 * prog(t, T.p80, 0.4) });
      else {
        text(ctx, 'degree: 800', 465, 945, { font: F.semi(30), color: C.blueDeep, alpha: b34 * split });
        text(ctx, 'none: 200', 850, 945, { font: F.semi(30), color: C.peachDeep, alpha: b34 * split });
        text(ctx, '90 / 800 ≈ 11%', 465, 1010, { font: F.monoBold(36), color: C.tealDeep, alpha: b34 * prog(t, T.p11 - 0.4, 0.4) });
        text(ctx, '10 / 200 = 5%', 850, 1010, { font: F.monoBold(32), color: C.tealDeep, alpha: b34 * prog(t, T.p5 - 0.4, 0.4) });
      }
    }
    // Beat 5: two different questions.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, 'P(degree | top performer) = 90%', CX, 640, { fill: C.blue, color: C.ink, size: 38, alpha: b5, scale: pop(t, T.given1 - 0.4, 0.5) });
      text(ctx, '⇅ not the same', CX, 770, { font: F.semi(40), color: C.salmonDeep, alpha: b5 * prog(t, T.given2 - 1, 0.4) });
      tile(ctx, 'P(top performer | degree) = 11%', CX, 900, { fill: C.teal, color: C.ink, size: 38, alpha: b5, scale: pop(t, T.given2 - 0.4, 0.5) });
      tile(ctx, 'confusing the inverse', CX, 1060, { fill: C.salmonTint, color: C.salmonDeep, size: 38, alpha: b5, scale: pop(t, T.swapping, 0.5) });
    }
    // Beat 6: everywhere.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'most crashes happen near home', CX, 640, { fill: C.peach, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.crashes - 0.3, 0.5) });
      text(ctx, '…because most driving is near home', CX, 720, { font: F.semi(28), color: C.muted, alpha: b6 * prog(t, T.crashes + 0.8, 0.4) });
      tile(ctx, 'most lottery winners bought a ticket', CX, 840, { fill: C.lavender, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.lottery - 0.3, 0.5) });
      text(ctx, '…but most ticket buyers don’t win', CX, 920, { font: F.semi(28), color: C.muted, alpha: b6 * prog(t, T.lottery + 0.8, 0.4) });
      text(ctx, 'which way round?', CX, 1060, { font: F.semi(48), color: C.salmonDeep, alpha: b6 * prog(t, T.always, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Confusing the inverse',
    takeaway: 'The chance of A given B is not the chance of B given A. Check which way round.',
    section(t) {
      if (t < T.b2) return 'Which way round?';
      if (t < T.b3) return 'The pattern';
      if (t < T.b4) return 'Everyone';
      if (t < T.b5) return 'Count it';
      if (t < T.b6) return 'Two questions';
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { degree: C.blueDeep, graduates: C.blueDeep, top: C.tealDeep, inverse: C.salmonDeep, swapping: C.salmonDeep, given: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); agency(ctx, t); },
  };
})();

// Mean, median and mode: Monty helps an estate agent find a typical house price. Pastel Lab style.
// Script: video/scripts/mean-median-mode.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    street: at('street?'), monty: at("monty's", 2.5), that: at('that.', 4.5),
    b2: beat(2), p: [at('200,'), at('220,'), at('240,'), at('240', 11), at('1100', 12)], mansion: at('mansion.', 15),
    b3: beat(3), divide: at('divide'), mean: at('mean', 18.5), m400: at('400'), four: at('four', 21), less: at('less.'), dragged: at('dragged'),
    b4: beat(4), line: at('line', 26), middle: at('middle', 27), median: at('median', 28), m240: at('240', 29), drag: at('drag', 31.5), anywhere: at('anywhere.'),
    b5: beat(5), mode: at('mode', 34), common: at('common'), again: at('again.'), size: at('size.'),
    b6: beat(6), lopsided: at('lopsided,'), median6: at('median', 43.5), house: at('house', 45.8), salaries: at('salaries'), medians: at('medians.'),
  };
  const prices = [200, 220, 240, 240, 1100];
  const hx = [175, 330, 485, 640, 840];
  const ax = (v) => lerp(170, 910, v / 1200);
  const AY = 1070;

  function house(ctx, x, base, w, h, fill, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill;
    roundRect(ctx, x - w / 2, base - h, w, h, 8); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - w / 2 - 14, base - h + 4); ctx.lineTo(x, base - h - w * 0.45); ctx.lineTo(x + w / 2 + 14, base - h + 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.surface; roundRect(ctx, x - 14, base - 44, 28, 44, 4); ctx.fill();
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    hx.forEach((x, i) => house(ctx, x + 10, 900, i === 4 ? 190 : 110, i === 4 ? 170 : 110, i === 4 ? C.lavender : C.blue, a * pop(t, 0.1 + i * 0.15, 0.5)));
    tile(ctx, 'typical price?', CX, 560, { fill: C.peach, color: C.ink, size: 52, alpha: a, scale: pop(t, 1.0, 0.5) });
  }

  function agent(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The estate agent', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.that, T.m400, T.m240, T.medians] });
    if (k < 0.9) return;
    // Houses: big in beat 2, then a small row on top for beats 3–5.
    const hA = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (hA > 0) {
      const sh = ease(prog(t, T.b3, 0.7));
      const base = lerp(900, 720, sh), sc = lerp(1, 0.62, sh);
      prices.forEach((v, i) => {
        const kk = pop(t, T.p[i] - 0.2, 0.5);
        if (kk <= 0.01) return;
        const big = i === 4;
        const glow = (t > T.median - 0.2 && t < T.b5 && i === 2) || (t > T.mode && t < T.b6 && (i === 2 || i === 3));
        house(ctx, hx[i], base, (big ? 190 : 110) * sc * kk, (big ? 170 : 110) * sc * kk, big ? C.lavender : glow ? C.teal : C.blue, hA);
        text(ctx, `£${v.toLocaleString('en-GB')}k`, hx[i], base + 40 * lerp(1, 0.8, sh), { font: F.monoBold(lerp(32, 26, sh)), color: big ? C.lavDeep : C.ink, alpha: hA * kk });
      });
      text(ctx, 'a mansion', hx[4], lerp(560, 520, sh), { font: F.semi(lerp(34, 26, sh)), color: C.lavDeep, alpha: hA * prog(t, T.mansion - 0.3, 0.4) });
    }
    // Shared price axis for beats 3–5.
    const ax3 = a * Math.min(prog(t, T.b3 + 0.3, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (ax3 > 0) {
      strokeOn(ctx, [[ax(0), AY], [ax(1200), AY]], prog(t, T.b3 + 0.3, 0.6), C.ink, 4, ax3);
      for (const v of [0, 1200]) text(ctx, v ? '£1.2m' : '£0', ax(v), AY + 40, { font: F.mono(26), color: C.muted, alpha: ax3 });
      const far = ease(prog(t, T.drag - 0.2, 0.8)) * (t < T.b5 ? 1 : 1 - ease(prog(t, T.b5, 0.6)));
      prices.forEach((v, i) => {
        const vv = i === 4 ? v + far * 80 : v;
        const lift = i === 3 ? ease(prog(t, T.common - 0.3, 0.5)) * 36 : 0;
        dot(ctx, ax(vv), AY - 24 - lift, 11, i === 4 ? C.lavDeep : C.blueDeep, ax3 * pop(t, T.b3 + 0.5 + i * 0.08, 0.4));
      });
      // Mean (beat 3), drawn faint after.
      const mA = ax3 * prog(t, T.m400 - 0.3, 0.4) * (t > T.b4 ? 0.35 : 1);
      strokeOn(ctx, [[ax(400), AY - 140], [ax(400), AY - 8]], prog(t, T.m400 - 0.3, 0.4), C.peachDeep, 5, mA);
      text(ctx, 'mean £400k', ax(400) + 14, AY - 115, { font: F.semi(32), color: C.peachDeep, align: 'left', alpha: mA });
      if (t > T.b3 && t < T.b4) {
        text(ctx, '£2,000k ÷ 5', CX, 870, { font: F.mono(34), color: C.muted, alpha: ax3 * prog(t, T.divide, 0.4) * fadeOut(t, T.four - 0.3, 0.3) });
        tile(ctx, '4 of 5 sold for less', CX, 870, { fill: C.blue, color: C.ink, size: 28, alpha: ax3, scale: pop(t, T.less - 0.6, 0.5) });
        arrow(ctx, ax(1100) - 20, AY - 60, ax(400) + 40, AY - 60, C.lavDeep, { k: prog(t, T.dragged - 0.3, 0.6), width: 4, head: 16, alpha: ax3 });
        text(ctx, 'pulled up', ax(760), AY - 28, { font: F.semi(28), color: C.lavDeep, alpha: ax3 * prog(t, T.dragged, 0.4) });
      }
      // Median (beat 4 on).
      const dA = ax3 * prog(t, T.median - 0.2, 0.4);
      strokeOn(ctx, [[ax(240), AY - 140], [ax(240), AY - 8]], prog(t, T.median - 0.2, 0.4), C.tealDeep, 5, dA);
      text(ctx, 'median £240k', ax(240) - 14, AY - 115, { font: F.semi(32), color: C.tealDeep, align: 'right', alpha: dA });
      if (t > T.b4 && t < T.b5) text(ctx, "mansion moves, median doesn't", CX, 870, { font: F.semi(30), color: C.ink, alpha: ax3 * prog(t, T.drag, 0.4) });
      // Mode (beat 5).
      if (t > T.b5) {
        tile(ctx, 'mode = most common = £240k', CX, 860, { fill: C.teal, color: C.ink, size: 32, alpha: ax3, scale: pop(t, T.common - 0.2, 0.5) });
        text(ctx, 'e.g. the most popular house size', CX, 805, { font: F.semi(26), color: C.muted, alpha: ax3 * prog(t, T.size - 1, 0.4) });
      }
    }
    // Beat 6: which to use.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const g = prog(t, T.median6 - 0.2, 0.4);
      [['mean', C.peach, 260], ['median', C.teal, 540], ['mode', C.blue, 820]].forEach(([s, fill, x], i) => {
        tile(ctx, s, x, 620, { fill, color: C.ink, size: 44, alpha: b6 * (i === 1 ? 1 : lerp(1, 0.35, g)), scale: pop(t, T.b6 + i * 0.15, 0.5) * (i === 1 ? 1 + 0.15 * g : 1) });
      });
      text(ctx, 'when data is lopsided', CX, 740, { font: F.semi(34), color: C.muted, alpha: b6 * prog(t, T.lopsided - 0.3, 0.4) });
      tile(ctx, 'house prices', 360, 900, { fill: C.surface, color: C.tealDeep, size: 38, alpha: b6, scale: pop(t, T.house - 0.2, 0.5) });
      tile(ctx, 'salaries', 720, 900, { fill: C.surface, color: C.tealDeep, size: 38, alpha: b6, scale: pop(t, T.salaries - 0.2, 0.5) });
      text(ctx, '→ quoted as medians', CX, 1030, { font: F.semi(36), color: C.tealDeep, alpha: b6 * prog(t, T.medians - 0.6, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Mean, median and mode',
    takeaway: 'Mean, median and mode are three kinds of typical, and outliers only drag the mean.',
    section(t) {
      if (t < T.b2) return 'Mean · median · mode';
      if (t < T.b3) return 'The street';
      if (t < T.b4) return 'The mean';
      if (t < T.b5) return 'The median';
      if (t < T.b6) return 'The mode';
      return 'Which to use';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { mean: C.peachDeep, '400': C.peachDeep, median: C.tealDeep, medians: C.tealDeep, mode: C.blueDeep, mansion: C.lavDeep, dragged: C.lavDeep, lopsided: C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); agent(ctx, t); },
  };
})();

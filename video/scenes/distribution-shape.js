// Distribution shape: Monty helps a cinema see balanced, lopsided and two-humped data. Pastel Lab style.
// Script: video/scripts/distribution-shape.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, tick } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    data0: at('data?'), monty: at("monty's", 1.5), out: at('out.', 3),
    b2: beat(2), count: at('count'), stack: at('stack'), shape2: at('shape.', 8.5), histogram: at('histogram.', 10),
    b3: beat(3), balanced: at('balanced.'), near35: at('35,'), evenly: at('evenly'), mean3: at('mean', 18.7), median3: at('median', 19.2), together: at('together.'),
    b4: beat(4), lopsided: at('lopsided.'), dozen: at('dozen,'), blockbuster: at('blockbuster'), tail: at('tail'), drags: at('drags'), median4: at('median.', 30),
    b5: beat(5), humps: at('humps.'), nothing: at('nothing,'), combo: at('combo.'), average5: at('average,', 38), nobody: at('nobody.'),
    b6: beat(6), shape6: at('shape', 42.9), trust: at('trust'), seconds: at('seconds,'), decision: at('decision.'),
  };
  const D = {
    bal: [1, 2, 4, 6, 8, 9, 9, 8, 6, 4, 2, 1],
    skew: [9, 9, 7, 5, 3, 2, 1, 1, 0, 0, 1, 1],
    bim: [9, 6, 2, 1, 0, 0, 1, 3, 6, 8, 5, 2],
  };
  const stats = (c) => {
    const n = c.reduce((s, v) => s + v, 0);
    const mean = c.reduce((s, v, i) => s + v * (i + 0.5), 0) / n;
    let cum = 0, med = 0;
    for (let i = 0; i < c.length; i++) { if (cum + c[i] >= n / 2) { med = i + (n / 2 - cum) / c[i]; break; } cum += c[i]; }
    return { mean, med };
  };
  const L = 200, R = 880, AY = 1040, U = 38;
  const bw = (R - L) / 12;
  const bx = (i) => L + i * bw;

  function hist(ctx, counts, alpha, opts = {}) {
    const { x0 = L, w = R - L, base = AY, u = U, fill = C.blue, divider = true } = opts;
    const b = w / 12;
    counts.forEach((c, i) => {
      if (c <= 0.02) return;
      const h = c * u;
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, x0 + i * b + 3, base - h, b - 6, h, 6); ctx.fill();
      if (divider) { ctx.strokeStyle = C.surface; ctx.lineWidth = 3; for (let k = 1; k < c; k++) { ctx.beginPath(); ctx.moveTo(x0 + i * b + 3, base - k * u); ctx.lineTo(x0 + i * b + b - 3, base - k * u); ctx.stroke(); } }
      ctx.restore();
    });
  }
  const mix = (a, b, f) => a.map((v, i) => lerp(v, b[i], f));

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const keys = ['bal', 'skew', 'bim'];
    const ph = (t / 0.55) % 3, i = Math.floor(ph), f = ease(clamp((ph - i) * 2.5));
    hist(ctx, mix(D[keys[i]], D[keys[(i + 1) % 3]], f), a * prog(t, 0, 0.4), { base: 980, u: 34, fill: C.lavender, divider: false });
    text(ctx, 'What shape?', CX, 520, { font: F.semi(84), color: C.ink, alpha: a * prog(t, 0, 0.4) });
  }

  function cinema(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The cinema', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.together, T.nobody, T.decision] });
    if (k < 0.9) return;
    const h = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (h > 0) {
      strokeOn(ctx, [[L - 10, AY], [R + 10, AY]], prog(t, T.b2, 0.5), C.ink, 4, h);
      // Counts: stubs drop in during beat 2, then the shape morphs each beat.
      let c, fill;
      if (t < T.b4) {
        c = D.bal.map((v, i) => Math.min(v, Math.max(0, (t - T.count) * 9 - i * 0.6)));
        fill = C.blue;
      } else if (t < T.b5) { c = mix(D.bal, D.skew, ease(prog(t, T.b4 + 0.1, 0.9))); fill = C.peach; }
      else { c = mix(D.skew, D.bim, ease(prog(t, T.b5 + 0.1, 0.9))); fill = C.lavender; }
      hist(ctx, c, h, { fill });
      tile(ctx, 'histogram', 770, 600, { fill: C.blue, color: C.ink, size: 34, alpha: h * fadeOut(t, T.b3, 0.3), scale: pop(t, T.histogram - 0.2, 0.5) });
      text(ctx, 'how often', 170, 640, { font: F.semi(26), color: C.muted, align: 'left', alpha: h * prog(t, T.stack, 0.4) * fadeOut(t, T.b3, 0.3) });
      // Axis words for each dataset.
      const axisLabels = t < T.b4 ? ['15', 'audience age', '55'] : t < T.b5 ? ['0', 'tickets per film', '600'] : ['£0', 'snack spend', '£15'];
      const la = h * (t < T.b4 ? prog(t, T.balanced - 0.8, 0.4) : 1) * Math.min(1 - win(t, T.b4 - 0.15, T.b4 + 0.15, 0.15), 1 - win(t, T.b5 - 0.15, T.b5 + 0.15, 0.15));
      text(ctx, axisLabels[0], L, AY + 40, { font: F.mono(26), color: C.muted, alpha: la });
      text(ctx, axisLabels[1], CX, AY + 40, { font: F.semi(30), color: C.ink, alpha: la });
      text(ctx, axisLabels[2], R, AY + 40, { font: F.mono(26), color: C.muted, alpha: la });
      // Mean and median markers.
      const markers = (mean, med, ma, da, merge) => {
        const xm = L + mean * bw, xd = L + med * bw;
        strokeOn(ctx, [[xd, AY], [xd, 640]], 1, C.tealDeep, 5, da);
        strokeOn(ctx, [[xm, AY], [xm, 640]], 1, C.peachDeep, 5, ma);
        if (merge) text(ctx, 'mean = median', xm, 610, { font: F.semi(32), color: C.ink, alpha: Math.min(ma, da) });
        else {
          const left = xd < xm;
          text(ctx, 'median', xd + (left ? -10 : 10), 610, { font: F.semi(32), color: C.tealDeep, align: left ? 'right' : 'left', alpha: da });
          text(ctx, 'mean', xm + (left ? 10 : -10), 610, { font: F.semi(32), color: C.peachDeep, align: left ? 'left' : 'right', alpha: ma });
        }
      };
      if (t > T.b3 && t < T.b4) {
        const s = stats(D.bal);
        markers(s.mean, s.med, h * prog(t, T.mean3 - 0.2, 0.4), h * prog(t, T.median3 - 0.2, 0.4), true);
        text(ctx, 'balanced', 760, 700, { font: F.semi(36), color: C.blueDeep, alpha: h * prog(t, T.balanced - 0.3, 0.4) });
      }
      if (t > T.b4 && t < T.b5) {
        const s = stats(D.skew), f = ease(prog(t, T.drags - 0.3, 1));
        markers(lerp(s.med, s.mean, f), s.med, h * prog(t, T.tail - 0.3, 0.4), h * prog(t, T.tail - 0.3, 0.4), f < 0.2);
        text(ctx, 'long tail →', 760, 840, { font: F.semi(34), color: C.peachDeep, alpha: h * prog(t, T.tail - 0.2, 0.4) });
        text(ctx, 'blockbuster', R - 30, AY - 90, { font: F.semi(26), color: C.peachDeep, align: 'right', alpha: h * prog(t, T.blockbuster - 0.2, 0.4) });
      }
      if (t > T.b5 && t < T.b6) {
        const s = stats(D.bim);
        text(ctx, 'buy nothing', bx(1), 640, { font: F.semi(30), color: C.lavDeep, alpha: h * prog(t, T.nothing - 0.4, 0.4) });
        text(ctx, 'big combo', bx(9.5), 640, { font: F.semi(30), color: C.lavDeep, alpha: h * prog(t, T.combo - 0.4, 0.4) });
        const ma = h * prog(t, T.average5 - 0.3, 0.4), xm = L + s.mean * bw;
        strokeOn(ctx, [[xm, AY], [xm, 760]], prog(t, T.average5 - 0.3, 0.5), C.peachDeep, 5, ma);
        text(ctx, 'average', xm, 730, { font: F.semi(32), color: C.peachDeep, alpha: ma });
        text(ctx, 'almost nobody here', xm, 690, { font: F.semi(28), color: C.salmonDeep, alpha: h * prog(t, T.nobody - 0.6, 0.4) });
      }
    }
    // Beat 6: look at the shape first.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['bal', C.blue, 'balanced'], ['skew', C.peach, 'lopsided'], ['bim', C.lavender, 'two humps']].forEach(([key, fill, name], i) => {
        const x0 = 120 + i * 300, kk = pop(t, T.b6 + i * 0.2, 0.5);
        hist(ctx, D[key].map((v) => v * kk), b6, { x0, w: 240, base: 880, u: 18, fill, divider: false });
        strokeOn(ctx, [[x0, 880], [x0 + 240, 880]], kk, C.ink, 3, b6);
        text(ctx, name, x0 + 120, 925, { font: F.semi(30), color: C.ink, alpha: b6 * kk });
      });
      text(ctx, 'look at the shape first', CX, 620, { font: F.semi(44), color: C.ink, alpha: b6 * prog(t, T.shape6 - 0.4, 0.4) });
      tick(ctx, CX, 1060, prog(t, T.seconds - 0.3, 0.5), 1.2, b6);
    }
  }

  window.SCENE = {
    title: 'Distribution shape',
    takeaway: 'Check the shape before you trust the average.',
    section(t) {
      if (t < T.b2) return 'Shape';
      if (t < T.b3) return 'Make a shape';
      if (t < T.b4) return 'Balanced';
      if (t < T.b5) return 'Lopsided';
      if (t < T.b6) return 'Two humps';
      return 'Look first';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { histogram: C.blueDeep, balanced: C.blueDeep, lopsided: C.peachDeep, tail: C.peachDeep, mean: C.peachDeep, median: C.tealDeep, humps: C.lavDeep, average: C.peachDeep, nobody: C.salmonDeep, shape: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); cinema(ctx, t); },
  };
})();

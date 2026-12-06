// Area under a curve: Monty helps a solar panel installer. Pastel Lab style.
// Script: video/scripts/area-under-curve.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's"), make: at('make.'),
    b2: beat(2), rises: at('rises'), sunrise: at('sunrise,'), midday: at('midday,'), sunset: at('sunset.'), power2: at('power:'), moment: at('moment.'),
    b3: beat(3), total: at('total'), steady: at('steady,'), times: at('times'), rectangle: at('rectangle.'), slices: at('slices'), thin: at('thin'),
    b4: beat(4), add: at('add'), thinner: at('thinner'), true_: at('true'), about: at('about'), kwh: at('kilowatt'),
    b5: beat(5), integration: at('integration.'), rate: at('rate'), speed: at('speed'), spending: at('spending'),
    b6: beat(6), probability: at('probability', 56.5), auc: at('auc,'), normal: at('normal'),
  };
  const PEAK = 2.25, p = (h) => (h < 6 || h > 20 ? 0 : PEAK * Math.sin((Math.PI * (h - 6)) / 14));
  const TOTAL = (PEAK * 28) / Math.PI;
  const riemann = (n) => { let s = 0; const w = 14 / n; for (let i = 0; i < n; i++) s += p(6 + (i + 0.5) * w) * w; return s; };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Area under', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'a curve', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    const X = (h) => 160 + ((h - 5) / 16) * 760, Y = (v) => 1080 - v * 160;
    const pts = Array.from({ length: 57 }, (_, i) => { const h = 6 + i * 0.25; return [X(h), Y(p(h))]; });
    const kf = prog(t, 1.2, 1.2);
    if (kf > 0) { ctx.save(); ctx.globalAlpha = a * 0.45 * kf; ctx.beginPath(); ctx.moveTo(X(6), Y(0)); pts.forEach((q) => ctx.lineTo(...q)); ctx.lineTo(X(20), Y(0)); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); }
    strokeOn(ctx, pts, prog(t, 0.3, 1.0), C.tealDeep, 8, a);
    strokeOn(ctx, [[120, Y(0)], [960, Y(0)]], 1, C.muted, 3, a);
  }

  function solar(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b6 - 0.3, 0.4));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), shrink = ease(prog(t, T.b5 - 0.1, 0.8));
    const b = { x: 70, y: 420, w: 940, h: lerp(760, 470, shrink) };
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The solar installer', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.make, T.kwh] });
    if (k < 0.9) return;
    const ca = a * fadeOut(t, T.b6 - 0.3, 0.4);
    if (ca <= 0) return;
    const P = { l: 170, r: 960, t: b.y + 150, b: b.y + b.h - 80 };
    const X = (h) => P.l + ((h - 5) / 16) * (P.r - P.l), Y = (v) => P.b - (v / 2.6) * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.monty + 1, 0.6), C.muted, 3, ca);
    [6, 9, 12, 15, 18, 21].forEach((h) => text(ctx, `${h}:00`, X(h), P.b + 28, { font: F.mono(20), color: C.muted, alpha: ca * prog(t, T.monty + 1.2, 0.4) }));
    text(ctx, 'kW', P.l - 10, P.t - 26, { font: F.semi(26), color: C.muted, align: 'left', alpha: ca * prog(t, T.monty + 1.2, 0.4) });
    // Sun arcing across.
    const sa = fadeOut(t, T.b3, 0.4) * prog(t, T.b2 - 0.2, 0.4);
    if (sa > 0) { const hs = lerp(6, 20, clamp((t - T.rises + 0.3) / (T.sunset - T.rises + 0.6))); const sx = X(hs), sy = P.t + 10 + 60 * (1 - Math.sin((Math.PI * (hs - 6)) / 14)) - 40; E.dot(ctx, sx, sy, 26, C.peach, ca * sa); }
    // Rectangles.
    const nBars = t < T.thinner - 0.2 ? 14 : t < T.thinner + 0.8 ? 28 : t < T.true_ - 0.3 ? 56 : 112;
    const barK = prog(t, T.slices - 0.2, 0.8) * fadeOut(t, T.true_ + 0.4, 0.6);
    const w = 14 / nBars;
    if (barK > 0) for (let i = 0; i < nBars; i++) {
      const h0 = 6 + i * w, v = p(h0 + w / 2), ki = clamp(barK * 1.5 - i / nBars * 0.5);
      if (ki <= 0) continue;
      ctx.save(); ctx.globalAlpha = ca * ki; ctx.fillStyle = i % 2 ? C.peach : '#F4C9A6'; ctx.fillRect(X(h0) + 0.5, Y(v), X(h0 + w) - X(h0) - (nBars > 60 ? 0 : 1.5), Y(0) - Y(v)); ctx.restore();
    }
    // Steady-power rectangle (beat 3).
    const sk = win(t, T.steady - 0.2, T.slices - 0.2, 0.3);
    if (sk > 0) { ctx.save(); ctx.globalAlpha = ca * sk * 0.5; ctx.fillStyle = C.lavender; ctx.fillRect(X(6), Y(1.4), X(20) - X(6), Y(0) - Y(1.4)); ctx.restore(); strokeOn(ctx, [[X(6), Y(1.4)], [X(20), Y(1.4)]], 1, C.lavDeep, 5, ca * sk, [10, 8]); tile(ctx, 'power × time', X(13), Y(0.7), { fill: C.lavender, color: C.ink, size: 32, alpha: ca * sk, scale: pop(t, T.times - 0.1, 0.5) }); }
    // Area fill.
    const fk = prog(t, T.true_ - 0.2, 0.8);
    const pts = Array.from({ length: 57 }, (_, i) => { const h = 6 + i * 0.25; return [X(h), Y(p(h))]; });
    if (fk > 0) { ctx.save(); ctx.globalAlpha = ca * 0.5 * fk; ctx.beginPath(); ctx.moveTo(X(6), Y(0)); pts.forEach((q) => ctx.lineTo(...q)); ctx.lineTo(X(20), Y(0)); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); }
    strokeOn(ctx, pts, prog(t, T.rises - 0.3, T.sunset - T.rises + 0.6), C.tealDeep, 6, ca);
    // Labels.
    const l2 = ca * fadeOut(t, T.b3 - 0.2, 0.3);
    tile(ctx, 'sunrise', X(6), P.b - 40, { fill: C.peach, color: C.ink, size: 24, alpha: l2, scale: pop(t, T.sunrise - 0.1, 0.4) });
    tile(ctx, 'midday peak', X(13), Y(PEAK) - 40, { fill: C.peach, color: C.ink, size: 24, alpha: l2, scale: pop(t, T.midday - 0.1, 0.4) });
    tile(ctx, 'sunset', X(20), P.b - 40, { fill: C.peach, color: C.ink, size: 24, alpha: l2, scale: pop(t, T.sunset - 0.1, 0.4) });
    tile(ctx, 'power: how fast energy is made', CX, Y(0.6), { fill: C.surface, color: C.ink, size: 28, alpha: l2, scale: pop(t, T.power2 - 0.2, 0.5) });
    tile(ctx, 'total energy?', 820, P.t + 10, { fill: C.lavender, color: C.ink, size: 28, alpha: ca * fadeOut(t, T.b4, 0.3), scale: pop(t, T.total - 0.1, 0.5) });
    // Running total.
    const tk = prog(t, T.add - 0.2, 0.4) * fadeOut(t, T.b5 + 0.4, 0.4);
    if (tk > 0) {
      const val = t < T.add + 1 ? riemann(14) * ease(prog(t, T.add - 0.2, 1.0)) : riemann(nBars);
      const label = t > T.about - 0.2 ? 'total ≈ 20 kWh' : `total ≈ ${val.toFixed(1)} kWh`;
      tile(ctx, label, 790, P.t + 10, { fill: t > T.about - 0.2 ? C.teal : C.surface, color: C.ink, size: 32, alpha: ca * tk });
      text(ctx, `${nBars} slices`, 250, P.t + 10, { font: F.mono(24), color: C.peachDeep, align: 'left', alpha: ca * tk });
    }
  }

  function lower(ctx, t) {
    const a5 = Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.3, 0.4));
    if (a5 > 0) {
      text(ctx, '∫', 210, 1000, { font: F.semi(170), color: C.tealDeep, alpha: a5 * prog(t, T.integration - 0.3, 0.4) });
      text(ctx, 'integration', 300, 960, { font: F.semi(56), color: C.tealDeep, align: 'left', alpha: a5 * prog(t, T.integration - 0.2, 0.4) });
      text(ctx, 'area under a rate = a total', 300, 1030, { font: F.semi(32), color: C.ink, align: 'left', alpha: a5 * prog(t, T.rate - 0.3, 0.4) });
      tile(ctx, 'speed → distance', 320, 1120, { fill: C.blue, color: C.ink, size: 30, alpha: a5, scale: pop(t, T.speed - 0.1, 0.5) });
      tile(ctx, 'daily spend → monthly bill', 740, 1120, { fill: C.peach, color: C.ink, size: 30, alpha: a5, scale: pop(t, T.spending - 0.1, 0.5) });
    }
    const a6 = Math.min(prog(t, T.b6, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a6 > 0) {
      card(ctx, 70, 430, 940, 740, { alpha: a6 });
      text(ctx, 'a probability curve', 110, 485, { font: F.semi(32), color: C.ink, align: 'left', alpha: a6 });
      const X = (z) => CX + z * 130, Y = (v) => 1000 - v * 900;
      const g = (z) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
      const sk = prog(t, T.probability - 0.6, 0.8);
      if (sk > 0) { ctx.save(); ctx.globalAlpha = a6 * 0.55 * sk; ctx.beginPath(); ctx.moveTo(X(0.5), Y(0)); for (let z = 0.5; z <= 1.5; z += 0.05) ctx.lineTo(X(z), Y(g(z))); ctx.lineTo(X(1.5), Y(0)); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); }
      strokeOn(ctx, Array.from({ length: 81 }, (_, i) => { const z = -3.2 + i * 0.08; return [X(z), Y(g(z))]; }), prog(t, T.b6 + 0.2, 0.9), C.lavDeep, 6, a6);
      strokeOn(ctx, [[110, Y(0)], [970, Y(0)]], 1, C.muted, 3, a6);
      tile(ctx, 'area = probability', X(1.0) + 120, Y(0.3), { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a6, scale: pop(t, T.probability, 0.5) });
      tile(ctx, 'AUC', 330, 1100, { fill: C.lavender, color: C.ink, size: 34, alpha: a6, scale: pop(t, T.auc - 0.1, 0.5) });
      tile(ctx, 'the normal distribution', 680, 1100, { fill: C.lavender, color: C.ink, size: 34, alpha: a6, scale: pop(t, T.normal - 0.1, 0.5) });
      montyAt(ctx, t, 920, 490, 90, T.b6 + 0.4, { alpha: a6, hops: [T.normal] });
    }
  }

  window.SCENE = {
    title: 'Area under a curve',
    takeaway: 'The area under a rate curve adds up to a total.',
    section(t) {
      if (t < T.b2) return 'Area under a curve';
      if (t < T.b3) return 'Power';
      if (t < T.b4) return 'Rectangles';
      if (t < T.b5) return 'Add them up';
      if (t < T.b6) return 'Integration';
      return 'In data science';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { area: C.tealDeep, curve: C.tealDeep, power: C.peachDeep, energy: C.tealDeep, rectangle: C.lavDeep, rectangles: C.lavDeep, total: C.tealDeep, integration: C.tealDeep, probability: C.lavDeep, auc: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); solar(ctx, t); lower(ctx, t); },
  };
})();

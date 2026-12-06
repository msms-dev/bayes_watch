// Straight lines: Monty helps a plumber price call-outs. Pastel Lab style.
// Script: video/scripts/straight-lines.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's"), callouts: at('call-outs.'),
    b2: beat(2), fixed: at('fixed'), plus: at('plus', 10), work: at('work.'),
    b3: beat(3), plot: at('plot'), zero: at('zero'), starts: at('starts,'), intercept: at('intercept.'), each: at('each', 19.5), climbs: at('climbs'), slope: at('slope.'),
    b4: beat(4), y: at('y', 25), eq: at('equals', 25.5), m: at('m', 25.9), x: at('x', 26.2), plus4: at('plus', 26.4), c: at('c.', 26.7), mIs: at('m', 27.7), cIs: at('c', 29.6), two: at('two', 31.8),
    b5: beat(5), fee: at('fee,'), up: at('up.', 36.8), rate: at('rate,'), steeper: at('steeper.'),
    b6: beat(6), three: at('three', 41), p130: at('130'), same: at('same'), linear: at('linear'),
  };
  const FULL = { x: 70, y: 420, w: 940, h: 760 }, TOP = { x: 70, y: 420, w: 940, h: 470 };
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Straight lines', CX, 450, { font: F.semi(104), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    strokeOn(ctx, [[180, 1080], [180, 640], [180, 1080], [920, 1080]], prog(t, 0.2, 0.6), C.muted, 4, a);
    strokeOn(ctx, [[180, 960], [920, 660]], prog(t, 0.8, 1.0), C.tealDeep, 10, a);
    [0, 1, 2, 3].forEach((i) => E.dot(ctx, 180 + i * 240, 960 - i * 100, 16 * pop(t, 1.0 + i * 0.2, 0.4), C.peachDeep, a));
  }

  function plumber(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    const b = boxLerp(FULL, TOP, ease(prog(t, T.b4 - 0.1, 0.8)));
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The plumber', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.callouts, T.p130] });
    if (k < 0.9) return;
    // Beat 2: the receipt.
    const ra = a * fadeOut(t, T.b3 - 0.2, 0.4);
    if (ra > 0) {
      const kr = pop(t, T.b2, 0.6);
      ctx.save(); ctx.translate(CX, 800); ctx.scale(kr * 1.3, kr * 1.3);
      card(ctx, -280, -220, 560, 440, { alpha: ra });
      text(ctx, 'JOB RECEIPT', 0, -170, { font: F.monoBold(28), color: C.muted, alpha: ra, spacing: '4px' });
      text(ctx, 'call-out', -220, -70, { font: F.semi(40), color: C.ink, align: 'left', alpha: ra * prog(t, T.fixed - 0.3, 0.3) });
      text(ctx, '£40', 220, -70, { font: F.monoBold(44), color: C.peachDeep, align: 'right', alpha: ra * prog(t, T.fixed, 0.3) });
      text(ctx, 'per hour', -220, 30, { font: F.semi(40), color: C.ink, align: 'left', alpha: ra * prog(t, T.plus, 0.3) });
      text(ctx, '+ £30', 220, 30, { font: F.monoBold(44), color: C.lavDeep, align: 'right', alpha: ra * prog(t, T.plus + 0.3, 0.3) });
      strokeOn(ctx, [[-220, 100], [220, 100]], prog(t, T.work - 0.2, 0.4), C.border, 3, ra);
      text(ctx, 'fixed + rate × hours', 0, 160, { font: F.mono(28), color: C.muted, alpha: ra * prog(t, T.work, 0.4) });
      ctx.restore();
    }
    if (t < T.b3 - 0.2) return;
    // The chart.
    const P = { l: b.x + 120, r: b.x + b.w - 70, t: b.y + 140, b: b.y + b.h - 80 };
    const X = (v) => P.l + (v / 5) * (P.r - P.l), Y = (v) => P.b - (v / 200) * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.plot - 0.2, 0.6), C.muted, 3, a);
    text(ctx, 'hours →', (P.l + P.r) / 2, P.b + 56, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.plot, 0.4) });
    text(ctx, '£', P.l - 30, P.t, { font: F.semi(30), color: C.muted, alpha: a * prog(t, T.plot, 0.4) });
    [1, 2, 3, 4, 5].forEach((h) => text(ctx, String(h), X(h), P.b + 16, { font: F.mono(22), color: C.muted, alpha: a * prog(t, T.plot, 0.4), base: 'top' }));
    // Line parameters over time.
    let c = 40, m = 30;
    c = lerp(c, 70, ease(prog(t, T.fee - 0.2, 0.8))); m = lerp(m, 45, ease(prog(t, T.rate - 0.2, 0.8)));
    const reset = ease(prog(t, T.b6 - 0.2, 0.6)); c = lerp(c, 40, reset); m = lerp(m, 30, reset);
    const ghost = win(t, T.fee - 0.3, T.b6, 0.3);
    if (ghost > 0) strokeOn(ctx, [[X(0), Y(40)], [X(5), Y(190)]], 1, C.muted, 3, a * ghost * 0.7, [10, 8]);
    const xe = Math.min(5, (200 - c) / m);
    strokeOn(ctx, [[X(0), Y(c)], [X(xe), Y(c + xe * m)]], prog(t, T.climbs + 0.6, 1.0), C.tealDeep, 7, a);
    // Intercept and slope steps.
    const ki = pop(t, T.zero - 0.2, 0.5);
    if (ki > 0.01) E.dot(ctx, X(0), Y(c), 16 * ki, C.peachDeep, a);
    tile(ctx, 'intercept: £40', X(0) + 140, Y(40) + 50, { fill: C.peach, color: C.ink, size: 28, alpha: a * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.intercept - 0.3, 0.5) });
    const stepA = a * fadeOut(t, T.b5 - 0.3, 0.4);
    for (let h = 0; h < 5; h++) {
      const ks = prog(t, T.each + h * 0.35, 0.4);
      if (ks <= 0) continue;
      strokeOn(ctx, [[X(h), Y(40 + 30 * h)], [X(h + 1), Y(40 + 30 * h)], [X(h + 1), Y(40 + 30 * (h + 1))]], ks, C.lavDeep, 4, stepA);
    }
    tile(ctx, 'slope: +£30 per hour', X(3.2), Y(60), { fill: C.lavender, color: C.ink, size: 28, alpha: stepA, scale: pop(t, T.slope - 0.2, 0.5) });
    // Beat 5 labels.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.3));
    tile(ctx, 'bigger fee → shifts up', X(1.4), Y(180), { fill: C.peach, color: C.ink, size: 26, alpha: b5, scale: pop(t, T.up - 0.3, 0.5) });
    tile(ctx, 'bigger rate → steeper', X(3.7), Y(80), { fill: C.lavender, color: C.ink, size: 26, alpha: b5, scale: pop(t, T.steeper - 0.4, 0.5) });
    // Beat 6: quote a 3-hour job.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      strokeOn(ctx, [[X(3), Y(0)], [X(3), Y(130)], [X(0), Y(130)]], prog(t, T.three - 0.1, 0.8), C.peachDeep, 5, b6, [12, 10]);
      if (t > T.p130 - 0.3) E.dot(ctx, X(3), Y(130), 14, C.peachDeep, b6);
      tile(ctx, '£130', X(0) + 80, Y(130) - 40, { fill: C.peach, color: C.ink, size: 34, alpha: b6, scale: pop(t, T.p130 - 0.1, 0.5) });
    }
  }

  function lower(ctx, t) {
    const a = Math.min(prog(t, T.b4, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const ea = a * fadeOut(t, T.b6 - 0.2, 0.4);
    if (ea > 0 && t > T.y - 0.3) {
      ctx.save(); ctx.globalAlpha = ea;
      equation(ctx, [{ s: 'y', color: C.ink, t: T.y }, { s: '=', color: C.muted, t: T.eq }, { s: 'm', color: C.lavDeep, t: T.m }, { s: 'x', color: C.ink, t: T.x }, { s: '+', color: C.muted, t: T.plus4 }, { s: 'c', color: C.peachDeep, t: T.c }], t, 990, { size: 96 });
      ctx.restore();
      tile(ctx, 'm = slope = 30', 330, 1110, { fill: C.lavender, color: C.ink, size: 30, alpha: ea, scale: pop(t, T.mIs, 0.5) });
      tile(ctx, 'c = intercept = 40', 760, 1110, { fill: C.peach, color: C.ink, size: 30, alpha: ea, scale: pop(t, T.cIs, 0.5) });
    }
    const qa = a * prog(t, T.b6, 0.4);
    if (qa > 0) {
      const s = '£40 + 3 × £30 = £130', n = Math.round(s.length * prog(t, T.three, T.p130 - T.three + 0.6, clamp));
      text(ctx, s.slice(0, n), CX, 990, { font: F.monoBold(56), color: C.peachDeep, alpha: qa });
      tile(ctx, 'y = mx + c → linear regression', CX, 1100, { fill: C.tealTint, color: C.tealDeep, size: 38, alpha: qa, scale: pop(t, T.same - 0.1, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Straight lines',
    takeaway: 'Two numbers describe any straight line: where it starts, and how steeply it climbs.',
    section(t) {
      if (t < T.b2) return 'Straight lines';
      if (t < T.b3) return 'Two parts';
      if (t < T.b4) return 'Build the line';
      if (t < T.b5) return 'y = mx + c';
      if (t < T.b6) return 'Change them';
      return 'Use it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { intercept: C.peachDeep, slope: C.lavDeep, m: C.lavDeep, c: C.peachDeep, '40': C.peachDeep, '30': C.lavDeep, line: C.tealDeep, steeper: C.lavDeep, fee: C.peachDeep, linear: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); plumber(ctx, t); lower(ctx, t); },
  };
})();

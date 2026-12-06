// Logistic regression: Monty helps a yoga studio predict sign-ups. Pastel Lab style.
// Script: video/scripts/logistic-regression.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, cross, montyAt, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    yes: at('yes'), signup: at('sign', 2.5), monty: at("monty's"), free: at('free'), sign2: at('sign', 8.5), who: at('who?'),
    b2: beat(2), n60: at('60'), classes: at('classes', 17), signed: at('signed'), didnt: at("didn't"), messy: at('messy'),
    b3: beat(3), straight: at('straight', 29), above: at('above'), below: at('below'), chance: at('chance', 34.5),
    b4: beat(4), bends: at('bends'), flat: at('flat'), rises: at('rises'), levels: at('levels'), curve: at('curve'),
    b5: beat(5), x2: at('2', 51.5), p10: at('10%'), x6: at('6', 55.8), p50: at('50-50'), x10: at('10', 58.3), p90: at('90%'),
    b6: beat(6), logistic: at('logistic'), probability: at('probability'), cutoff: at('cutoff'), offer: at('offer'), guessing: at('guessing'),
  };
  const sig = (x) => 1 / (1 + Math.exp(-(x - 6) * 0.55));
  let seed = 17; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const people = Array.from({ length: 60 }, (_, i) => { const x = clamp((i / 59) * 12 + (rnd() - 0.5) * 1.2, 0.2, 11.8); return { x, y: rnd() < sig(x) ? 1 : 0, j: (rnd() - 0.5) * 26, d: rnd() }; });
  // Least-squares straight line through the 0/1 labels.
  const mx = people.reduce((a, p) => a + p.x, 0) / 60, my = people.reduce((a, p) => a + p.y, 0) / 60;
  const sl = people.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / people.reduce((a, p) => a + (p.x - mx) ** 2, 0), ic = my - sl * mx;
  const nOffer = people.filter((p) => sig(p.x) > 0.5).length;

  const FULL = { x: 70, y: 420, w: 940, h: 760 }, TOP = { x: 70, y: 420, w: 940, h: 470 };
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Logistic regression', CX, 450, { font: F.semi(92), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    tile(ctx, 'yes', 300, 780, { fill: C.greenFill, color: C.greenDeep, size: 70, alpha: a, scale: pop(t, T.yes - 0.1, 0.5) });
    tile(ctx, 'no', 780, 780, { fill: C.tile, color: C.muted, size: 70, alpha: a, scale: pop(t, T.yes + 0.3, 0.5) });
    text(ctx, '?', CX, 780, { font: F.semi(120), color: C.lavDeep, alpha: a * prog(t, T.signup, 0.4) });
  }

  function chart(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), b = boxLerp(FULL, TOP, ease(prog(t, T.b6, 0.8)));
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The yoga studio', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.who - 0.2, T.guessing - 0.4] });
    if (k < 0.9) return;
    // Free trial intro.
    const fa = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (fa > 0) {
      tile(ctx, 'free trial', 330, 780, { fill: C.lavender, color: C.ink, size: 44, alpha: fa, scale: pop(t, T.free - 0.1, 0.5) });
      E.arrow(ctx, 480, 780, 620, 780, C.muted, { k: prog(t, T.sign2 - 0.3, 0.5), width: 7, head: 22, alpha: fa });
      tile(ctx, 'sign up?', 760, 780, { fill: C.greenFill, color: C.greenDeep, size: 44, alpha: fa, scale: pop(t, T.sign2, 0.5) });
    }
    if (t < T.b2 - 0.2) return;
    const P = { l: b.x + 140, r: b.x + b.w - 70, t: b.y + 150, b: b.y + b.h - 110 };
    const X = (v) => P.l + (v / 12) * (P.r - P.l), Y = (v) => P.b - v * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 30], [P.l, P.b + 30], [P.r + 10, P.b + 30]], prog(t, T.n60 - 0.3, 0.8), C.muted, 3, a);
    [[1, '100%'], [0, '0%']].forEach(([v, s]) => { strokeOn(ctx, [[P.l, Y(v)], [P.r, Y(v)]], prog(t, T.n60, 0.8), C.border, 2, a, [8, 8]); text(ctx, s, P.l - 16, Y(v), { font: F.mono(24), color: C.muted, align: 'right', alpha: a * prog(t, T.n60, 0.5) }); });
    text(ctx, 'classes attended →', (P.l + P.r) / 2, P.b + 70, { font: F.semi(28), color: C.muted, alpha: a * prog(t, T.classes - 0.2, 0.4) });
    [0, 2, 4, 6, 8, 10, 12].forEach((v) => text(ctx, String(v), X(v), P.b + 40, { font: F.mono(20), color: C.muted, alpha: a * 0.8 * prog(t, T.classes, 0.4) }));
    // People.
    const offerK = prog(t, T.offer - 0.3, 0.8);
    people.forEach((p) => {
      const kk = ease(prog(t, T.n60 + p.d * 1.4, 0.7));
      if (kk <= 0) return;
      const y = lerp(Y(0.5), Y(p.y) + p.j, kk);
      E.dot(ctx, X(p.x), y, 11, p.y ? C.greenDeep : '#B9B4AA', a * clamp(kk * 2));
      if (offerK > 0 && sig(p.x) > 0.5) { const ko = back(clamp(offerK * 2 - p.d)); if (ko > 0) { ctx.save(); ctx.globalAlpha = a; ctx.translate(X(p.x), y - 26); ctx.scale(ko, ko); ctx.fillStyle = C.peach; roundRect(ctx, -11, -8, 22, 16, 3); ctx.fill(); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, -7); ctx.lineTo(0, 1); ctx.lineTo(10, -7); ctx.stroke(); ctx.restore(); } }
    });
    const b2a = a * fadeOut(t, T.b3 - 0.2, 0.4);
    tile(ctx, 'signed up', X(10.5), Y(1) - 50, { fill: C.greenFill, color: C.greenDeep, size: 28, alpha: b2a, scale: pop(t, T.signed, 0.5) });
    tile(ctx, "didn't", X(1.5), Y(0) - 55, { fill: C.tile, color: C.muted, size: 28, alpha: b2a, scale: pop(t, T.didnt - 0.1, 0.5) });
    const km = prog(t, T.messy - 0.3, 0.6) * b2a;
    if (km > 0) { ctx.save(); ctx.globalAlpha = km * 0.5; ctx.fillStyle = C.salmonTint; roundRect(ctx, X(3.6), Y(1) - 40, X(8.4) - X(3.6), Y(0) - Y(1) + 80, 20); ctx.fill(); ctx.restore(); tile(ctx, 'messy middle', X(6), Y(0.5), { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: km }); }
    // Straight line → S-curve.
    const ks = prog(t, T.straight - 0.1, 0.8), bend = ease(prog(t, T.bends - 0.1, 1.3));
    if (ks > 0) {
      const x0 = lerp(-2.2, -0.4, bend), x1 = lerp(14, 12.4, bend); const pts = Array.from({ length: 61 }, (_, i) => { const x = x0 + i * ((x1 - x0) / 60); return [X(x), Y(lerp(ic + sl * x, sig(x), bend))]; });
      strokeOn(ctx, pts, ks, bend > 0.5 ? C.tealDeep : C.lavDeep, 8, a);
      const b3a = a * fadeOut(t, T.bends - 0.2, 0.3);
      cross(ctx, X(13.6), Y(ic + sl * 13.6), prog(t, T.above + 0.2, 0.5), 1, b3a);
      cross(ctx, X(-1.8), Y(ic + sl * -1.8), prog(t, T.below + 0.2, 0.5), 1, b3a);
      tile(ctx, 'a chance must stay 0–100%', CX, Y(0.5), { fill: C.surface, color: C.ink, size: 30, alpha: b3a, scale: pop(t, T.chance - 0.1, 0.5) });
    }
    const b4a = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    tile(ctx, 'flat near 0', X(2), Y(0.22), { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b4a, scale: pop(t, T.flat, 0.5) });
    tile(ctx, 'rises', X(7.3), Y(0.42), { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b4a, scale: pop(t, T.rises, 0.5) });
    tile(ctx, 'levels off near 1', X(9.6), Y(0.78), { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: b4a, scale: pop(t, T.levels, 0.5) });
    // Beat 5: read it.
    const b5a = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5a > 0) [[2, T.x2, T.p10, '10%'], [6, T.x6, T.p50, '50%'], [10, T.x10, T.p90, '90%']].forEach(([x, t0, t1, s]) => {
      strokeOn(ctx, [[X(x), Y(0) + 30], [X(x), Y(sig(x))], [P.l, Y(sig(x))]], prog(t, t0 - 0.1, 0.8), C.peachDeep, 4, b5a, [10, 8]);
      if (t > t0 + 0.2) E.dot(ctx, X(x), Y(sig(x)), 12, C.peachDeep, b5a);
      tile(ctx, s, X(x) + 70, Y(sig(x)) - 36, { fill: C.peach, color: C.ink, size: 32, alpha: b5a, scale: pop(t, t1 - 0.1, 0.5) });
    });
    // Beat 6: the cutoff.
    const kc = prog(t, T.cutoff - 0.2, 0.7);
    if (kc > 0) { strokeOn(ctx, [[P.l, Y(0.5)], [P.r, Y(0.5)]], kc, C.peachDeep, 5, a, [14, 10]); tile(ctx, 'cutoff 50%', P.r - 90, Y(0.5) - 34, { fill: C.peach, color: C.ink, size: 26, alpha: a, scale: pop(t, T.cutoff, 0.5) }); }
  }

  function lower(ctx, t) {
    const a = Math.min(prog(t, T.b6 + 0.2, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'Logistic regression', CX, 960, { font: F.semi(64), color: C.lavDeep, alpha: a * prog(t, T.logistic - 0.1, 0.4) });
    tile(ctx, 'a probability', 330, 1070, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: a, scale: pop(t, T.probability - 0.1, 0.5) });
    text(ctx, 'not just yes / no', 720, 1072, { font: F.semi(34), color: C.muted, alpha: a * prog(t, T.probability + 0.8, 0.4) * fadeOut(t, T.offer - 0.3, 0.3) });
    tile(ctx, `${nOffer} offers sent`, 740, 1070, { fill: C.peach, color: C.ink, size: 34, alpha: a, scale: pop(t, T.offer + 0.3, 0.5) });
  }

  window.SCENE = {
    title: 'Logistic regression',
    takeaway: 'Logistic regression bends a line into an S, so every answer is a chance between 0 and 100%.',
    section(t) {
      if (t < T.b2) return 'Logistic regression';
      if (t < T.b3) return 'The trials';
      if (t < T.b4) return 'A straight line?';
      if (t < T.b5) return 'Bend it';
      if (t < T.b6) return 'Read it';
      return 'Choose a cutoff';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { yes: C.greenDeep, signed: C.greenDeep, chance: C.tealDeep, s: C.tealDeep, curve: C.tealDeep, logistic: C.lavDeep, regression: C.lavDeep, probability: C.tealDeep, cutoff: C.peachDeep, messy: C.salmonDeep, classes: C.blueDeep },
    draw(ctx, t) { hook(ctx, t); chart(ctx, t); lower(ctx, t); },
  };
})();

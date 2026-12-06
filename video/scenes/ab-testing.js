// A/B testing: Monty helps a sock subscription site pick a checkout button. Pastel Lab style.
// Script: video/scripts/ab-testing.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, quad, back } = E;
  const CX = Z.cx, win = E.window;
  const ORANGE = '#F0A26A', ORANGE_D = '#C97A3C', BLUE = '#8DB8DE', BLUE_D = '#4F86B8';
  const T = {
    button: at('button'), test: at('test'), monty: at("monty's"), two: at('two', 7), buttons: at('buttons.'),
    b2: beat(2), randomly: at('randomly'), vA: at('a,', 11.4), vB: at('b,'), random: at('random', 16), alike: at('alike'),
    b3: beat(3), n200: at('200'), p4: at('4%.'), n250: at('250'), p5: at('5%.'),
    b4: beat(4), gap: at('gap', 33.8), luck: at('luck'), p2: at('2%'), likely: at('likely'),
    b5: beat(5), checking: at('checking'), stop: at('stop'), good: at('good.'), bounce: at('bounce'), fool: at('fool'), decide: at('decide', 53), wait: at('wait.'),
    b6: beat(6), ships: at('ships'), quarter: at('quarter'), experiment: at('experiment.'), ab: at('a/b', 63.5),
  };
  function phone(ctx, x, y, s, btn, btnD, label, a, { stamp = 0 } = {}) {
    if (s <= 0.01 || a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(60,50,30,0.14)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 6;
    roundRect(ctx, -110, -190, 220, 380, 28); ctx.fillStyle = C.surface; ctx.fill(); ctx.shadowColor = 'transparent';
    ctx.strokeStyle = C.borderStrong ?? '#CFC8BA'; ctx.lineWidth = 4; ctx.stroke();
    // Sock picture.
    ctx.fillStyle = C.lavender; roundRect(ctx, -28, -140, 40, 80, 10); ctx.fill(); roundRect(ctx, -28, -80, 76, 34, 16); ctx.fill();
    ctx.fillStyle = C.tile; roundRect(ctx, -80, -20, 160, 14, 7); ctx.fill(); roundRect(ctx, -80, 6, 110, 14, 7); ctx.fill();
    ctx.fillStyle = btn; roundRect(ctx, -80, 70, 160, 54, 27); ctx.fill();
    ctx.fillStyle = C.surface; ctx.font = F.semi(24); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Checkout', 0, 98);
    ctx.restore();
    text(ctx, label, x, y - 225 * s, { font: F.monoBold(40 * s), color: btnD, alpha: a });
    if (stamp > 0.01) { const k = back(clamp(stamp)); ctx.save(); ctx.globalAlpha = a; ctx.translate(x + 40 * s, y - 30 * s); ctx.rotate(-0.15); ctx.scale(lerp(1.6, 1, k), lerp(1.6, 1, k)); ctx.strokeStyle = C.greenDeep; ctx.lineWidth = 6; roundRect(ctx, -110, -34, 220, 68, 12); ctx.stroke(); text(ctx, 'SHIPPED', 0, 2, { font: F.monoBold(40), color: C.greenDeep, spacing: '4px' }); ctx.restore(); }
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'A/B testing', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    phone(ctx, 290, 850, 1.05 * pop(t, 0.4, 0.6), BLUE, BLUE_D, 'A', a);
    phone(ctx, 790, 850, 1.05 * pop(t, 0.7, 0.6), ORANGE, ORANGE_D, 'B', a);
    text(ctx, 'vs', CX, 850, { font: F.semi(70), color: C.muted, alpha: a * prog(t, T.button - 0.2, 0.4) });
    tile(ctx, 'test it', CX, 1130, { fill: C.tealTint, color: C.tealDeep, size: 40, alpha: a, scale: pop(t, T.test - 0.1, 0.5) });
  }

  // Visitors for the split.
  let seed = 41; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const kinds = [C.lavDeep, C.peachDeep, C.tealDeep, C.salmonDeep];
  const visitors = Array.from({ length: 120 }, (_, i) => ({ side: rnd() < 0.5 ? 0 : 1, kind: kinds[Math.floor(rnd() * 4)], t0: i * 0.085, slot: 0 }));
  const cnt = [0, 0]; visitors.forEach((v) => (v.slot = cnt[v.side]++));

  function site(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b4 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The sock subscription', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.buttons, T.p5] });
    if (k < 0.9) return;
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    phone(ctx, 300, 810, 0.95 * pop(t, T.two - 0.2, 0.5), BLUE, BLUE_D, 'A', ia);
    phone(ctx, 780, 810, 0.95 * pop(t, T.buttons - 0.3, 0.5), ORANGE, ORANGE_D, 'B', ia);
    if (t < T.b2 - 0.3) return;
    const ga = a * fadeOut(t, T.b3 - 0.2, 0.4);
    if (ga > 0) {
      // Source and switch.
      tile(ctx, 'visitors', CX, 540, { fill: C.surface, color: C.ink, size: 30, alpha: ga, scale: pop(t, T.b2, 0.4) });
      const sw = Math.sin(t * 6) > 0 ? -1 : 1;
      ctx.save(); ctx.globalAlpha = ga; ctx.fillStyle = C.peach; ctx.beginPath(); ctx.arc(CX, 680, 34, 0, 6.28); ctx.fill(); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(CX, 680); ctx.lineTo(CX + sw * 26, 700); ctx.stroke(); ctx.restore();
      tile(ctx, 'random', CX + 150, 680, { fill: C.peach, color: C.ink, size: 30, alpha: ga, scale: pop(t, T.random - 0.1, 0.5) });
      [0, 1].forEach((s) => {
        const x = s ? 780 : 300;
        card(ctx, x - 200, 820, 400, 300, { alpha: ga, stroke: s ? ORANGE : BLUE });
        text(ctx, s ? 'B · orange' : 'A · blue', x, 860, { font: F.monoBold(30), color: s ? ORANGE_D : BLUE_D, alpha: ga * prog(t, s ? T.vB - 0.2 : T.vA - 0.2, 0.4) });
      });
      visitors.forEach((v) => {
        const tt = t - T.randomly + 0.6 - v.t0;
        if (tt < 0) return;
        const dest = [(v.side ? 780 : 300) - 160 + (v.slot % 12) * 29, 910 + Math.floor(v.slot / 12) * 32];
        const k1 = ease(clamp(tt / 0.5)), k2 = ease(clamp((tt - 0.5) / 0.7));
        const [x, y] = k2 > 0 ? quad([CX, 680], [lerp(CX, dest[0], 0.6), 720], dest, k2) : [CX, lerp(560, 680, k1)];
        E.dot(ctx, x, y, 10, t > T.alike - 0.5 ? v.kind : '#B3AEA4', ga);
      });
      tile(ctx, 'alike in every other way', CX, 1150, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: ga, scale: pop(t, T.alike, 0.5) });
    }
    // Beat 3: the results.
    const ra = a * prog(t, T.b3, 0.4);
    if (ra > 0) {
      [[0, 200, 4, T.n200, T.p4], [1, 250, 5, T.n250, T.p5]].forEach(([s, n, p, t1, t2]) => {
        const x = s ? 780 : 300;
        phone(ctx, x, 700, 0.6, s ? ORANGE : BLUE, s ? ORANGE_D : BLUE_D, s ? 'B' : 'A', ra * pop(t, T.b3 + s * 0.2, 0.5));
        const nn = Math.round(n * ease(prog(t, t1 - 0.6, 0.9)));
        text(ctx, `${nn} of 5,000 bought`, x, 850, { font: F.monoBold(32), color: C.ink, alpha: ra * prog(t, t1 - 0.6, 0.3) });
        const f = ease(prog(t, t2 - 0.4, 0.8)), maxH = 150;
        ctx.save(); ctx.globalAlpha = ra; ctx.fillStyle = C.tile; roundRect(ctx, x - 60, 1120 - maxH, 120, maxH, 14); ctx.fill(); ctx.fillStyle = s ? ORANGE : BLUE; roundRect(ctx, x - 60, 1120 - maxH * (p / 5) * f, 120, maxH * (p / 5) * f, 14); ctx.fill(); ctx.restore();
        text(ctx, `${p}%`, x, 1120 - maxH * (p / 5) * f - 40, { font: F.semi(52), color: s ? ORANGE_D : BLUE_D, alpha: ra * prog(t, t2 - 0.2, 0.3) });
      });
    }
  }

  // ---------- beat 4: is it real? ----------
  function real(ctx, t) {
    const a = Math.min(prog(t, T.b4 - 0.1, 0.4), fadeOut(t, T.b5 - 0.3, 0.5));
    if (a <= 0) return;
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'gaps you\'d see by luck alone', 110, 475, { font: F.semi(34), color: C.ink, align: 'left', alpha: a });
    const X = (g) => CX + g * 290, B = 1000, sd = 0.41;
    strokeOn(ctx, [[110, B], [970, B]], prog(t, T.b4, 0.5), C.muted, 3, a);
    [-1, 0, 1].forEach((g) => text(ctx, `${g > 0 ? '+' : ''}${g} pt`, X(g), B + 34, { font: F.mono(24), color: C.muted, alpha: a }));
    const pts = Array.from({ length: 81 }, (_, i) => { const g = -1.45 + i * (2.9 / 80); return [X(g), B - 380 * Math.exp(-0.5 * (g / sd) ** 2)]; });
    const kb = prog(t, T.luck - 1.4, 1.0);
    if (kb > 0) { ctx.save(); ctx.globalAlpha = a * 0.3 * kb; ctx.beginPath(); ctx.moveTo(X(-1.45), B); pts.forEach((p) => ctx.lineTo(...p)); ctx.lineTo(X(1.45), B); ctx.fillStyle = C.lavender; ctx.fill(); ctx.restore(); }
    strokeOn(ctx, pts, kb, C.lavDeep, 6, a);
    const kg = prog(t, T.gap - 0.2, 0.6);
    strokeOn(ctx, [[X(1), B], [X(1), 620]], kg, ORANGE_D, 6, a, [12, 10]);
    tile(ctx, 'our gap: +1 pt', X(1), 590, { fill: C.peach, color: C.ink, size: 30, alpha: a, scale: pop(t, T.gap, 0.5) });
    tile(ctx, 'by luck: less than 2%', X(-0.6), 600, { fill: C.lavender, color: C.ink, size: 30, alpha: a, scale: pop(t, T.p2 - 0.2, 0.5) });
    tick(ctx, CX, 1110, prog(t, T.likely - 0.1, 0.5), 1.4, a);
    text(ctx, 'very likely real', CX + 50, 1112, { font: F.semi(34), color: C.greenDeep, align: 'left', alpha: a * prog(t, T.likely, 0.4) });
  }

  // ---------- beat 5: don't peek ----------
  function peek(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'B minus A, as visitors arrive', 110, 460, { font: F.semi(34), color: C.ink, align: 'left', alpha: a });
    const L = 140, R = 960, Y0 = 820, X = (u) => L + u * (R - L), Y = (v) => Y0 - v * 110;
    strokeOn(ctx, [[L, Y(0)], [R, Y(0)]], prog(t, T.b5, 0.5), C.muted, 3, a, [8, 8]);
    text(ctx, '0', L - 20, Y(0), { font: F.mono(24), color: C.muted, align: 'right', alpha: a });
    const val = (u) => 1 + 2.2 * Math.exp(-5 * u) * Math.sin(u * 38) * 1 + 0.15 * Math.sin(u * 90) * Math.exp(-3 * u);
    const kl = prog(t, T.checking - 0.6, T.decide - T.checking + 0.4, clamp);
    strokeOn(ctx, Array.from({ length: 201 }, (_, i) => { const u = i / 200; return [X(u), Y(val(u))]; }), kl, ORANGE_D, 5, a);
    // Stop early at the first big peak.
    const uPeak = 0.04;
    if (t > T.stop - 0.3) {
      E.dot(ctx, X(uPeak), Y(val(uPeak)), 12, C.salmonDeep, a);
      tile(ctx, 'B looks great! stop?', X(uPeak) + 210, Y(val(uPeak)) + 40, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: a, scale: pop(t, T.stop - 0.1, 0.5) });
      cross(ctx, X(uPeak) + 400, Y(val(uPeak)) + 40, prog(t, T.fool - 0.2, 0.5), 1, a);
    }
    tile(ctx, 'early numbers bounce', X(0.3), Y(-2.4), { fill: C.surface, color: C.ink, size: 28, alpha: a, scale: pop(t, T.bounce - 0.1, 0.5) });
    const kf = prog(t, T.decide - 0.1, 0.5);
    if (kf > 0) {
      strokeOn(ctx, [[X(0.95), Y(-2.8)], [X(0.95), Y(3)]], kf, C.tealDeep, 5, a);
      ctx.save(); ctx.globalAlpha = a * kf; ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(X(0.95), Y(3)); ctx.lineTo(X(0.95) - 70, Y(3) + 20); ctx.lineTo(X(0.95), Y(3) + 40); ctx.fill(); ctx.restore();
      tile(ctx, 'planned size', X(0.8), Y(3) + 20, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: a, scale: pop(t, T.decide + 0.3, 0.5) });
      tile(ctx, 'then wait', X(0.8), 1110, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: a, scale: pop(t, T.wait - 0.2, 0.5) });
    }
  }

  // ---------- beat 6: ship it ----------
  function ship(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    phone(ctx, 360, 720, 1.15 * pop(t, T.b6, 0.6), ORANGE, ORANGE_D, 'B', a, { stamp: prog(t, T.ships - 0.1, 0.4) });
    tile(ctx, '+25% sales', 800, 640, { fill: C.greenFill, color: C.greenDeep, size: 48, alpha: a, scale: pop(t, T.quarter - 0.1, 0.5) });
    text(ctx, 'one small, fair experiment', 800, 760, { font: F.semi(30), color: C.muted, alpha: a * prog(t, T.experiment - 1, 0.4) });
    text(ctx, 'A/B testing', CX, 1050, { font: F.semi(80), color: C.lavDeep, alpha: a * prog(t, T.ab - 0.2, 0.4) });
    montyAt(ctx, t, 800, 900, 110, T.quarter, { alpha: a, hops: [T.ab] });
  }

  window.SCENE = {
    title: 'A/B testing',
    takeaway: 'Split visitors at random, decide the sample size first, then compare.',
    section(t) {
      if (t < T.b2) return 'A/B testing';
      if (t < T.b3) return 'A fair split';
      if (t < T.b4) return 'The results';
      if (t < T.b5) return 'Is it real?';
      if (t < T.b6) return "Don't peek";
      return 'Ship it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { random: C.peachDeep, randomly: C.peachDeep, blue: BLUE_D, orange: ORANGE_D, luck: C.lavDeep, real: C.greenDeep, stop: C.salmonDeep, wait: C.tealDeep, ab: C.lavDeep, testing: C.lavDeep, '4': BLUE_D, '5': ORANGE_D },
    draw(ctx, t) { hook(ctx, t); site(ctx, t); real(ctx, t); peek(ctx, t); ship(ctx, t); },
  };
})();

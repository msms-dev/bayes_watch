// Conjugate pairs: Monty helps a ski school see why updating is just adding counts. Pastel Lab style.
// Script: video/scripts/conjugate-pairs.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's", 3), out: at('out', 5),
    b2: beat(2), gentle: at('gentle'), r3: at('3', 10.5), d3: at('3', 11.6), beta2: at('beta', 14),
    b3: beat(3), p6: at('6', 17), p2: at('2', 18.2), add3: at('add', 19.8), n9: at('9', 21.3), moved: at('moved', 23),
    b4: beat(4), p5: at('5', 27), p3: at('3', 27.9), add4: at('add', 28.7), n14: at('14', 29.4), narrower: at('narrower', 32),
    b5: beat(5), starting: at('starting', 34), updated: at('updated', 34.8), conj: at('conjugate', 37), yes: at('yes', 40),
    b6: beat(6), counts: at('counts', 44.8), gamma: at('gamma', 47), pick: at('pick', 48), adding: at('adding', 50),
  };
  const lgamma = (z) => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp); let ser = 1.000000000190015; for (const c of g) ser += c / ++y; return -tmp + Math.log((2.5066282746310005 * ser) / x); };
  const beta = (a, b, x) => Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (lgamma(a) + lgamma(b) - lgamma(a + b)));
  const L = 200, R = 880, B = 1090, H = 300, REF = 4.2;
  const X = (p) => lerp(L, R, p);
  const curve = (a, b) => Array.from({ length: 101 }, (_, i) => { const p = Math.min(0.995, Math.max(0.005, i / 100)); return [X(p), B - (beta(a, b, p) / REF) * H]; });

  function ski(ctx, x, y, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(-0.5);
    ctx.fillStyle = C.blueDeep; roundRect(ctx, -40, -260, 80, 520, 40); ctx.fill();
    ctx.fillStyle = C.peach; roundRect(ctx, -50, -30, 100, 70, 12); ctx.fill(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    ski(ctx, CX, 800, a * pop(t, 0.1, 0.5));
    for (let i = 0; i < 3; i++) tile(ctx, '+', 260 + i * 280, 470, { fill: C.teal, color: C.ink, size: 64, alpha: a, scale: pop(t, 0.6 + i * 0.3, 0.5) });
    text(ctx, 'just adding?', CX, 1080, { font: F.semi(60), color: C.ink, alpha: a * prog(t, 1.4, 0.4) });
  }

  function school(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The ski school', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.n9, T.n14, T.adding] });
    if (k < 0.9) return;
    // Beats 2–4: counters and the beta curve.
    const m = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (m > 0) {
      const s = t > T.n14 - 0.3 ? 14 : t > T.n9 - 0.3 ? 9 : 3;
      const f = t > T.n14 - 0.1 ? 8 : t > T.n9 - 0.1 ? 5 : 3;
      [['rebooked', s, C.teal, C.tealDeep, 330, t < T.b4 ? T.p6 : T.p5, t < T.b4 ? '+6' : '+5'], ["didn't", f, C.salmonTint, C.salmonDeep, 750, t < T.b4 ? T.p2 : T.p3, t < T.b4 ? '+2' : '+3']].forEach(([l, v, fill, deep, x, tp, plus], i) => {
        const ca = m * prog(t, i ? T.d3 - 0.3 : T.r3 - 0.3, 0.4);
        ctx.save(); ctx.globalAlpha = ca; ctx.fillStyle = fill; roundRect(ctx, x - 150, 540, 300, 120, 18); ctx.fill(); ctx.restore();
        text(ctx, l, x, 572, { font: F.semi(28), color: C.ink, alpha: ca });
        text(ctx, `${v}`, x, 622, { font: F.monoBold(52), color: deep, alpha: ca });
        if (t > T.b3) {
          const addT = t < T.b4 ? T.add3 : T.add4, endT = t < T.b4 ? T.n9 : T.n14;
          const fly = ease(prog(t, addT, Math.max(0.4, endT - addT - 0.3)));
          const ba = m * pop(t, tp - 0.2, 0.5) * (1 - prog(t, endT - 0.3, 0.3));
          tile(ctx, plus, x + 110, lerp(720, 600, fly), { fill: C.surface, color: deep, size: 40, alpha: ba });
        }
      });
      // Curve.
      const mm1 = ease(prog(t, T.n9 - 0.2, 1.2)), mm2 = ease(prog(t, T.n14 - 0.2, 1.2));
      const aa = lerp(lerp(3, 9, mm1), 14, mm2), bb = lerp(lerp(3, 5, mm1), 8, mm2);
      const pts = curve(aa, bb), ca = m * prog(t, T.beta2 - 0.8, 0.5);
      strokeOn(ctx, [[L, B], [R, B]], prog(t, T.beta2 - 0.8, 0.5), C.ink, 4, ca);
      for (const p of [0, 0.5, 1]) text(ctx, `${p * 100}%`, X(p), B + 34, { font: F.mono(24), color: C.muted, alpha: ca });
      ctx.save(); ctx.globalAlpha = ca * 0.35; ctx.fillStyle = C.lavender; ctx.beginPath(); ctx.moveTo(L, B); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(R, B); ctx.closePath(); ctx.fill(); ctx.restore();
      strokeOn(ctx, pts, prog(t, T.beta2 - 0.6, 1.0), C.lavDeep, 5, ca);
      text(ctx, 'beta', 240, 760, { font: F.semi(34), color: C.lavDeep, align: 'left', alpha: ca * prog(t, T.beta2 - 0.3, 0.4) });
      if (t > T.moved - 0.5 && t < T.b4) text(ctx, 'still a beta', 240, 810, { font: F.semi(30), color: C.lavDeep, align: 'left', alpha: m * prog(t, T.moved, 0.4) });
      if (t > T.narrower - 0.6) text(ctx, 'same shape, narrower', 240, 810, { font: F.semi(30), color: C.lavDeep, align: 'left', alpha: m * prog(t, T.narrower - 0.4, 0.4) });
    }
    // Beat 5: name it.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const mini = (x, ab, label, t0, col) => {
        const pts = Array.from({ length: 61 }, (_, i) => { const p = Math.min(0.99, Math.max(0.01, i / 60)); return [x - 150 + p * 300, 860 - (beta(ab[0], ab[1], p) / REF) * 180]; });
        strokeOn(ctx, [[x - 150, 860], [x + 150, 860]], prog(t, t0 - 0.3, 0.4), C.ink, 3, b5);
        strokeOn(ctx, pts, prog(t, t0 - 0.2, 0.8), col, 5, b5);
        text(ctx, label, x, 910, { font: F.semi(30), color: C.ink, alpha: b5 * prog(t, t0, 0.4) });
      };
      mini(300, [3, 3], 'starting curve', T.starting, C.lavDeep);
      text(ctx, '→', CX, 790, { font: F.semi(60), color: C.muted, alpha: b5 * prog(t, T.updated - 0.3, 0.4) });
      mini(780, [14, 8], 'updated curve', T.updated, C.lavDeep);
      text(ctx, 'same shape', CX, 600, { font: F.semi(40), color: C.ink, alpha: b5 * prog(t, T.updated + 0.6, 0.4) });
      tile(ctx, 'conjugate pair', CX, 1010, { fill: C.lavender, color: C.ink, size: 52, alpha: b5, scale: pop(t, T.conj - 0.2, 0.5) });
      text(ctx, 'beta  +  yes / no data', CX, 1110, { font: F.mono(34), color: C.lavDeep, alpha: b5 * prog(t, T.yes - 0.6, 0.4) });
    }
    // Beat 6: other pairs.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'every kind of data has a partner', CX, 590, { font: F.semi(38), color: C.ink, alpha: b6 * prog(t, T.b6 + 0.2, 0.4) });
      [['yes / no', 'beta', C.lavender, T.b6 + 0.8, 720], ['counts per hour', 'gamma', C.peach, T.gamma - 0.4, 860]].forEach(([d, p, fill, t0, y]) => {
        tile(ctx, d, 330, y, { fill: C.blue, color: C.ink, size: 36, alpha: b6, scale: pop(t, d === 'yes / no' ? t0 : T.counts - 0.2, 0.5) });
        text(ctx, '→', 560, y, { font: F.semi(48), color: C.muted, alpha: b6 * prog(t, t0, 0.3) });
        tile(ctx, p, 740, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, t0, 0.5) });
      });
      text(ctx, 'updating = adding', CX, 1030, { font: F.monoBold(56), color: C.tealDeep, alpha: b6 * prog(t, T.pick, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Conjugate pairs',
    takeaway: 'With a conjugate pair, updating your belief is just adding counts.',
    section(t) {
      if (t < T.b2) return 'Conjugate pairs';
      if (t < T.b3) return 'The start';
      if (t < T.b4) return 'Week one';
      if (t < T.b5) return 'Week two';
      if (t < T.b6) return 'Name it';
      return 'Other pairs';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { beta: C.lavDeep, conjugate: C.lavDeep, gamma: C.peachDeep, rebook: C.tealDeep, rebooked: C.tealDeep, "didn't": C.salmonDeep, "don't": C.salmonDeep, add: C.tealDeep, adding: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); school(ctx, t); },
  };
})();

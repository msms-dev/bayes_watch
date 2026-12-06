// Spread: Monty helps a bike repair shop see why two mechanics with the same average feel so different. Pastel Lab style.
// Script: video/scripts/spread.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    experience: at('experience?'), monty: at("monty's", 3), why: at('why.', 4.8),
    b2: beat(2), days2: at('days', 8.7), complain: at('complain'), them: at('them.', 12),
    b3: beat(3), a: [at('2,', 14.7), at('3,', 15.1), at('3,', 15.5), at('3', 15.9), at('4', 16.3)], b: [at('1,', 18.3), at('1,', 18.7), at('3,', 19), at('5', 19.3), at('5.', 19.7)], promises: at('promises.'), same: at('same', 21),
    b4: beat(4), wander: at('wander'), avg4: at('average.', 26.4), a06: at('0.6'), b18: at('1.8.'), sd: at('standard', 33),
    b5: beat(5), range: at('range,'), minus: at('minus'), r2: at('2', 39.4), r4: at('4', 40.4),
    b6: beat(6), risk: at('risk.'), quote: at('quote'), spread6: at('spread', 45), expect: at('expect.'),
  };
  const X = (d) => lerp(230, 870, d / 6);
  const A = [[2, 0], [3, 0], [3, 1], [3, 2], [4, 0]];
  const B = [[1, 0], [1, 1], [3, 0], [5, 0], [5, 1]];
  const YA = 720, YB = 960;

  function face(ctx, x, y, happy, alpha, k) {
    if (k <= 0.01) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = happy ? C.teal : C.salmonTint; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 6.283); ctx.fill();
    ctx.fillStyle = C.ink; for (const dx of [-24, 24]) { ctx.beginPath(); ctx.arc(dx, -14, 8, 0, 6.283); ctx.fill(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath();
    if (happy) ctx.arc(0, 10, 26, 0.2, Math.PI - 0.2); else ctx.arc(0, 44, 24, Math.PI + 0.3, -0.3);
    ctx.stroke(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    [[310, true], [770, false]].forEach(([x, h], i) => {
      tile(ctx, 'avg 3 days', x, 560, { fill: C.peach, color: C.ink, size: 48, alpha: a, scale: pop(t, 0.1 + i * 0.2, 0.5) });
      face(ctx, x, 800, h, a, pop(t, T.experience - 0.4 + i * 0.3, 0.5));
    });
  }

  function strip(ctx, t, alpha, pts, y, times, col, deep) {
    strokeOn(ctx, [[X(0), y], [X(6), y]], 1, C.ink, 3, alpha);
    for (let d = 0; d <= 6; d++) text(ctx, `${d}`, X(d), y + 36, { font: F.mono(24), color: C.muted, alpha });
    pts.forEach(([d, s], i) => dot(ctx, X(d), y - 26 - s * 36, 16, deep, alpha * pop(t, times[i] - 0.2, 0.4)));
  }

  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The bike repair shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.why, T.promises, T.r4, T.expect] });
    if (k < 0.9) return;
    // Beat 2: two mechanics.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      [['Mechanic A', 310, C.teal], ['Mechanic B', 770, C.blue]].forEach(([s, x, fill], i) => {
        const kk = pop(t, T.b2 + 0.1 + i * 0.25, 0.5);
        ctx.save(); ctx.translate(x, 760); ctx.scale(kk, kk);
        card(ctx, -180, -150, 360, 300, { alpha: b2, fill });
        text(ctx, s, 0, -80, { font: F.semi(40), color: C.ink, alpha: b2 });
        text(ctx, 'average', 0, 0, { font: F.semi(30), color: C.ink, alpha: b2 * prog(t, T.days2 - 0.5, 0.4) });
        text(ctx, '3 days', 0, 60, { font: F.monoBold(56), color: C.ink, alpha: b2 * prog(t, T.days2 - 0.5, 0.4) });
        ctx.restore();
      });
      [[640, 570], [905, 600], [700, 960], [880, 940]].forEach(([x, y], i) => tile(ctx, '!', x, y, { fill: C.salmonTint, color: C.salmonDeep, size: 40, alpha: b2, scale: pop(t, T.complain + i * 0.25, 0.5) }));
    }
    // Beats 3–5: the dot strips.
    const st = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (st > 0) {
      text(ctx, 'A', 140, YA - 30, { font: F.semi(48), color: C.tealDeep, alpha: st });
      text(ctx, 'B', 140, YB - 30, { font: F.semi(48), color: C.blueDeep, alpha: st });
      text(ctx, 'days', X(6) + 10, YB + 70 + (t > T.b5 ? 999 : 0), { font: F.mono(24), color: C.muted, align: 'right', alpha: st });
      // Average line.
      const mA = st * prog(t, T.same - 0.3, 0.4) * (t > T.b5 ? 0.4 : 1);
      ctx.save(); ctx.setLineDash([12, 10]); strokeOn(ctx, [[X(3), 580], [X(3), YB + 10]], prog(t, T.same - 0.3, 0.6), C.peachDeep, 4, mA); ctx.restore();
      text(ctx, 'average 3', X(3), 560, { font: F.semi(30), color: C.peachDeep, alpha: mA * fadeOut(t, T.b5, 0.3) });
      // Gaps (beat 4).
      if (t > T.b4) {
        const ga = st * (t > T.b5 ? 0.3 : 1);
        [[A, YA, C.tealDeep], [B, YB, C.blueDeep]].forEach(([pts, y, col], r) => pts.forEach(([d, s], i) => {
          if (d === 3) return;
          strokeOn(ctx, [[X(d), y - 26 - s * 36], [X(3), y - 26 - s * 36]], prog(t, T.wander - 0.2 + (r * 5 + i) * 0.08, 0.4), col, 5, ga);
        }));
        const la = t > T.b5 ? 0 : 1;
        text(ctx, '≈ 0.6 days', X(6), YA - 100, { font: F.monoBold(36), color: C.tealDeep, align: 'right', alpha: st * la * pop(t, T.a06 - 0.2, 0.4) });
        text(ctx, '≈ 1.8 days', X(6), YB - 100, { font: F.monoBold(36), color: C.blueDeep, align: 'right', alpha: st * la * pop(t, T.b18 - 0.2, 0.4) });
        tile(ctx, 'standard deviation', CX, 1110, { fill: C.lavender, color: C.ink, size: 34, alpha: st * la, scale: pop(t, T.sd - 0.2, 0.5) });
      }
      strip(ctx, t, st, A, YA, T.a, C.teal, C.tealDeep);
      strip(ctx, t, st, B, YB, T.b, C.blue, C.blueDeep);
      // Range brackets (beat 5).
      if (t > T.b5) {
        [[2, 4, YA, C.tealDeep, '4 − 2 = 2', T.r2], [1, 5, YB, C.blueDeep, '5 − 1 = 4', T.r4]].forEach(([lo, hi, y, col, s, t0]) => {
          const yy = y + 66;
          strokeOn(ctx, [[X(lo), yy - 18], [X(lo), yy], [X(hi), yy], [X(hi), yy - 18]], prog(t, T.range - 0.2, 0.6), col, 5, st);
          text(ctx, s, (X(lo) + X(hi)) / 2, yy + 40, { font: F.monoBold(34), color: col, alpha: st * pop(t, t0 - 0.4, 0.4) });
        });
        tile(ctx, 'range = biggest − smallest', CX, 548, { fill: C.peach, color: C.ink, size: 32, alpha: st, scale: pop(t, T.minus - 0.3, 0.5) });
      }
    }
    // Beat 6: quote both.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'an average alone hides the risk', CX, 600, { font: F.semi(36), color: C.salmonDeep, alpha: b6 * prog(t, T.risk - 0.6, 0.4) });
      [['A: 3 days, give or take 1', C.teal, 760], ['B: 3 days, give or take 2', C.blue, 900]].forEach(([s, fill, y], i) => tile(ctx, s, CX, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, T.quote + i * 0.3, 0.5) }));
      text(ctx, 'average + spread', CX, 1060, { font: F.semi(44), color: C.lavDeep, alpha: b6 * prog(t, T.spread6, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Spread',
    takeaway: 'An average needs its spread beside it.',
    section(t) {
      if (t < T.b2) return 'Spread';
      if (t < T.b3) return 'Two mechanics';
      if (t < T.b4) return 'The times';
      if (t < T.b5) return 'Standard deviation';
      if (t < T.b6) return 'The range';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { spread: C.lavDeep, standard: C.lavDeep, deviation: C.lavDeep, range: C.peachDeep, average: C.peachDeep, complain: C.salmonDeep, risk: C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); },
  };
})();

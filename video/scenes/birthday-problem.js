// The birthday problem: Monty helps a coworking space see why shared birthdays are so common. Pastel Lab style.
// Script: video/scripts/birthday-problem.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    birthday0: at('birthday?'), monty: at("monty's", 2.5), cakes: at('cakes.'),
    b2: beat(2), n23: at('23', 7), guess: at('guess'), n180: at('180'), likely: at('likely.', 11.8),
    b3: beat(3), any: at('any', 14.4), notYou: at('you.', 16), make: at('make', 18.2), pairs: at('pairs,'), match: at('match.'),
    b4: beat(4), notRule: at('not', 24.2), nobody: at('nobody', 25), first: at('365', 26), times: at('times', 28.6), n364: at('364'), soOn: at('so', 31.9), all23: at('23.', 32.6), p049: at('049'),
    b5: beat(5), p051: at('051'), even: at('even,'), people23: at('people.', 44), n50: at('50', 45.5), n97: at('97'),
    b6: beat(6), ourselves: at('ourselves.'), count6: at('count', 52.6), everywhere: at('everywhere,'), duplicate: at('duplicate'), suspicious: at('suspicious'),
  };
  const N = 23;
  const pos = (i) => { const a = -Math.PI / 2 + (i / N) * 2 * Math.PI; return [CX + Math.cos(a) * 220, 850 + Math.sin(a) * 220]; };
  const noShare = (k) => { let p = 1; for (let i = 0; i < k; i++) p *= (365 - i) / 365; return p; };
  const pairs = []; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pairs.push([i, j]);

  function cake(ctx, x, y, s, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.peach; roundRect(ctx, -90, -20, 180, 90, 14); ctx.fill();
    ctx.fillStyle = C.lavender; roundRect(ctx, -90, -20, 180, 28, 14); ctx.fill();
    ctx.fillStyle = C.blue; for (const dx of [-45, 0, 45]) { roundRect(ctx, dx - 7, -80, 14, 60, 6); ctx.fill(); }
    ctx.fillStyle = C.peachDeep; for (const dx of [-45, 0, 45]) { ctx.beginPath(); ctx.ellipse(dx, -94, 9, 15, 0, 0, 6.283); ctx.fill(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    cake(ctx, CX, 760, 1.4, a * pop(t, 0.1, 0.6));
    text(ctx, 'How many people', CX, 500, { font: F.semi(66), color: C.ink, alpha: a * prog(t, 0, 0.4) });
    text(ctx, 'before two share a birthday?', CX, 1020, { font: F.semi(48), color: C.lavDeep, alpha: a * prog(t, T.birthday0 - 0.8, 0.4) });
  }

  function space(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The coworking space', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.cakes, T.match, T.p051, T.everywhere] });
    if (k < 0.9) return;
    // Beats 2–3: 23 members and all their pairs.
    const b23 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b23 > 0) {
      if (t > T.b3) {
        const shown = Math.floor(ease(prog(t, T.make, 2.0)) * pairs.length);
        ctx.save(); ctx.globalAlpha = b23 * 0.28; ctx.strokeStyle = C.lavDeep; ctx.lineWidth = 2;
        for (let p = 0; p < shown; p++) { const [i, j] = pairs[p]; const [x1, y1] = pos(i), [x2, y2] = pos(j); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        ctx.restore();
        text(ctx, `${t > T.pairs - 0.2 ? 253 : shown} pairs`, CX, 1120, { font: F.monoBold(52), color: C.lavDeep, alpha: b23 * prog(t, T.make - 0.2, 0.3) });
        text(ctx, 'any two people, not just you', CX, 550, { font: F.semi(36), color: C.ink, alpha: b23 * prog(t, T.any - 0.3, 0.4) });
      }
      for (let i = 0; i < N; i++) { const [x, y] = pos(i); dot(ctx, x, y, 17, i === 0 && t < T.b3 + 0.2 ? C.peachDeep : C.tealDeep, b23 * pop(t, T.n23 - 0.3 + i * 0.03, 0.4)); }
      if (t < T.b3) {
        text(ctx, '23 members', CX, 850, { font: F.semi(40), color: C.tealDeep, alpha: b23 * prog(t, T.n23, 0.4) });
        tile(ctx, 'guess: about 180 people?', CX, 548, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: b23, scale: pop(t, T.n180 - 0.6, 0.5) });
      }
    }
    // Beat 4: the not rule, person by person.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'chance nobody shares', CX, 580, { font: F.semi(38), color: C.tealDeep, alpha: b4 * prog(t, T.nobody - 0.3, 0.4) });
      const parts = [['365/365', T.first], ['× 364/365', T.n364], ['× 363/365 × …', T.soOn], ['× 343/365', T.all23]];
      let x = 150;
      parts.forEach(([s, t0], i) => {
        const w = s.length * 18.5;
        text(ctx, s, x, 680, { font: F.mono(31), color: i === 3 ? C.tealDeep : C.ink, align: 'left', alpha: b4 * prog(t, t0 - 0.3, 0.4) });
        x += w + 8;
      });
      const kk = Math.max(1, Math.min(N, Math.round(lerp(1, N, prog(t, T.first, T.all23 - T.first + 0.4)))));
      const p = noShare(kk);
      const L = 200, R = 880;
      ctx.save(); ctx.globalAlpha = b4; ctx.fillStyle = C.bg; roundRect(ctx, L, 780, R - L, 90, 14); ctx.fill();
      ctx.fillStyle = C.teal; roundRect(ctx, L, 780, (R - L) * p, 90, 14); ctx.fill(); ctx.restore();
      text(ctx, `${kk} ${kk === 1 ? 'person' : 'people'}`, L, 750, { font: F.semi(30), color: C.ink, align: 'left', alpha: b4 * prog(t, T.first - 0.3, 0.4) });
      text(ctx, p.toFixed(2), R, 750, { font: F.monoBold(34), color: C.tealDeep, align: 'right', alpha: b4 * prog(t, T.first - 0.3, 0.4) });
      text(ctx, '≈ 0.49', CX, 1000, { font: F.monoBold(90), color: C.tealDeep, alpha: b4 * pop(t, T.p049 - 0.4, 0.5) });
    }
    // Beat 5: the curve.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const L = 200, R = 880, B = 1040, Tp = 640;
      const X = (n) => lerp(L, R, n / 60), Y = (q) => lerp(B, Tp, q);
      strokeOn(ctx, [[L, Tp - 20], [L, B], [R + 10, B]], prog(t, T.b5, 0.5), C.ink, 4, b5);
      for (const n of [0, 20, 40, 60]) text(ctx, `${n}`, X(n), B + 32, { font: F.mono(24), color: C.muted, alpha: b5 });
      text(ctx, 'people', R, B + 64, { font: F.mono(24), color: C.muted, align: 'right', alpha: b5 });
      text(ctx, '0.5', L - 14, Y(0.5), { font: F.mono(24), color: C.muted, align: 'right', alpha: b5 });
      ctx.save(); ctx.setLineDash([10, 8]); strokeOn(ctx, [[L, Y(0.5)], [R, Y(0.5)]], 1, C.muted, 3, b5 * 0.7); ctx.restore();
      const pts = Array.from({ length: 61 }, (_, n) => [X(n), Y(1 - noShare(n))]);
      strokeOn(ctx, pts, prog(t, T.b5 + 0.2, 1.4), C.lavDeep, 6, b5);
      const m23 = pop(t, T.p051 - 0.4, 0.5), m50 = pop(t, T.n97 - 0.4, 0.5);
      dot(ctx, X(23), Y(0.507), 16, C.salmonDeep, b5 * m23);
      text(ctx, '23 people → 0.51', X(23) + 26, Y(0.507) + 46, { font: F.semi(32), color: C.salmonDeep, align: 'left', alpha: b5 * m23 });
      dot(ctx, X(50), Y(0.97), 16, C.lavDeep, b5 * m50);
      text(ctx, '50 → 0.97', R, Y(0.97) + 90, { font: F.semi(32), color: C.lavDeep, align: 'right', alpha: b5 * m50 });
      text(ctx, 'chance of a shared birthday', CX, 590, { font: F.semi(32), color: C.ink, alpha: b5 * prog(t, T.b5 + 0.3, 0.4) });
    }
    // Beat 6: coincidences everywhere.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, "we think about ourselves", CX, 600, { font: F.semi(40), color: C.muted, alpha: b6 * prog(t, T.b6 + 0.3, 0.4) });
      text(ctx, 'count the pairs instead', CX, 680, { font: F.semi(44), color: C.lavDeep, alpha: b6 * prog(t, T.count6 - 0.2, 0.4) });
      [['duplicate IDs', C.blue, T.duplicate], ['hash clashes', C.peach, T.duplicate + 0.4], ['suspicious matches in data', C.salmonTint, T.suspicious]].forEach(([s, fill, t0], i) => tile(ctx, s, CX, 820 + i * 110, { fill, color: C.ink, size: 38, alpha: b6, scale: pop(t, t0 - 0.2, 0.5) }));
    }
  }

  window.SCENE = {
    title: 'The birthday problem',
    takeaway: 'With lots of pairs, coincidences become likely.',
    section(t) {
      if (t < T.b2) return 'Birthdays';
      if (t < T.b3) return 'The guess';
      if (t < T.b4) return 'Count the pairs';
      if (t < T.b5) return 'Use not';
      if (t < T.b6) return 'Better than even';
      return 'Coincidences';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { pairs: C.lavDeep, '253': C.lavDeep, not: C.tealDeep, nobody: C.tealDeep, '049': C.tealDeep, '051': C.salmonDeep, '97': C.lavDeep, coincidences: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); space(ctx, t); },
  };
})();

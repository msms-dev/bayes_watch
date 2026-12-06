// Z-scores: Monty helps a running club compare a 5k and a 10k run. Pastel Lab style.
// Script: video/scripts/z-scores.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    run0: at('run?'), monty: at("monty's", 2.5), members: at('members.'),
    b2: beat(2), k5: at('5k', 6.5), m24: at('24'), k10: at('10k', 9), m50: at('50.'), different: at('different', 10.8), directly: at('directly.'),
    b3: beat(3), own: at('own'), c5: at('5k', 17.5), avg28: at('28'), pm2: at('2.', 20.5), c10: at('10k', 21.5), avg56: at('56,'), pm4: at('4.', 24),
    b4: beat(4), zs: at('z-score', 25.8), far: at('far', 26.6), avg4: at('average', 27.2), deviations: at('deviations.', 28.5), r5: at('5k', 30), four: at('4', 31), faster5: at('faster,', 31.5), two: at('2', 32.3), r10: at('10k', 34), six: at('6'), faster10: at('faster,', 35.5), z15: at('1.5.'),
    b5: beat(5), unusual: at('unusual'), out: at('out,'), in100: at('100', 43), better: at('better.', 44),
    b6: beat(6), scales: at('scales'), models: at('models'), footing: at('footing.'),
  };
  const L = 200, R = 880;
  const curves = [
    { name: '5k', lo: 20, hi: 36, mean: 28, sd: 2, base: 840, runner: 24, col: C.tealDeep, fill: C.teal },
    { name: '10k', lo: 40, hi: 72, mean: 56, sd: 4, base: 1110, runner: 50, col: C.lavDeep, fill: C.lavender },
  ];
  const X = (c, v) => lerp(L, R, (v - c.lo) / (c.hi - c.lo));
  const Hc = 160;
  const curvePts = (c) => Array.from({ length: 81 }, (_, i) => { const v = c.lo + (i / 80) * (c.hi - c.lo); return [X(c, v), c.base - Hc * Math.exp(-0.5 * ((v - c.mean) / c.sd) ** 2)]; });

  function raceCard(ctx, x, y, race, time, col, fill, alpha, k) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    card(ctx, -170, -130, 340, 260, { alpha, fill });
    text(ctx, race, 0, -55, { font: F.semi(48), color: C.ink, alpha });
    text(ctx, time, 0, 40, { font: F.monoBold(64), color: col, alpha });
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    raceCard(ctx, 300, 760, '5k', '24 min', C.tealDeep, C.teal, a, pop(t, 0.1, 0.5));
    raceCard(ctx, 780, 760, '10k', '50 min', C.lavDeep, C.lavender, a, pop(t, 0.35, 0.5));
    text(ctx, '?', CX, 770, { font: F.semi(110), color: C.peachDeep, alpha: a * prog(t, T.run0 - 0.4, 0.4) });
    text(ctx, 'more impressive?', CX, 520, { font: F.semi(60), color: C.ink, alpha: a * prog(t, 0, 0.4) });
  }

  function club(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The running club', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.members, T.two, T.better, T.footing] });
    if (k < 0.9) return;
    // Beat 2: different races.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      raceCard(ctx, 300, 760, '5k', '24 min', C.tealDeep, C.teal, b2, pop(t, T.k5 - 0.2, 0.5));
      raceCard(ctx, 780, 760, '10k', '50 min', C.lavDeep, C.lavender, b2, pop(t, T.k10 - 0.2, 0.5));
      text(ctx, '≠', CX, 775, { font: F.semi(110), color: C.salmonDeep, alpha: b2 * pop(t, T.different - 0.2, 0.5) });
      text(ctx, "can't compare directly", CX, 1020, { font: F.semi(38), color: C.salmonDeep, alpha: b2 * prog(t, T.directly - 0.8, 0.4) });
    }
    // Beats 3–5: each runner against their own race.
    const cv = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (cv > 0) {
      curves.forEach((c, i) => {
        const t0 = i ? T.c10 : T.c5;
        const ca = cv * (t > T.b5 && i === 1 ? 0.3 : 1);
        const pts = curvePts(c), kk = prog(t, t0 - 0.3, 0.9);
        strokeOn(ctx, [[L, c.base], [R, c.base]], kk, C.ink, 3, ca);
        if (kk > 0.98) { ctx.save(); ctx.globalAlpha = ca * 0.35; ctx.fillStyle = c.fill; ctx.beginPath(); ctx.moveTo(L, c.base); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(R, c.base); ctx.closePath(); ctx.fill(); ctx.restore(); }
        strokeOn(ctx, pts, kk, c.col, 5, ca);
        text(ctx, c.name, 130, c.base - 60, { font: F.semi(40), color: c.col, alpha: ca * kk });
        for (let s = -2; s <= 2; s++) text(ctx, `${c.mean + s * c.sd}`, X(c, c.mean + s * c.sd), c.base + 34, { font: F.mono(24), color: C.muted, alpha: ca * kk });
        const ma = ca * prog(t, (i ? T.avg56 : T.avg28) - 0.3, 0.4);
        strokeOn(ctx, [[X(c, c.mean), c.base], [X(c, c.mean), c.base - Hc]], 1, c.col, 3, ma);
        text(ctx, `avg ${c.mean}`, X(c, c.mean), c.base - Hc - 22, { font: F.semi(28), color: c.col, alpha: ma });
        const sa = ca * prog(t, (i ? T.pm4 : T.pm2) - 0.3, 0.4) * (t > T.b4 ? 0 : 1);
        strokeOn(ctx, [[X(c, c.mean), c.base - 60], [X(c, c.mean + c.sd), c.base - 60]], 1, C.peachDeep, 5, sa);
        text(ctx, `± ${c.sd}`, X(c, c.mean + c.sd) + 14, c.base - 60, { font: F.monoBold(30), color: C.peachDeep, align: 'left', alpha: sa });
        // Runner, gap arrow and z (beat 4).
        if (t > T.b4) {
          const r0 = i ? T.r10 : T.r5;
          const rx = X(c, c.runner);
          const ra = ca * pop(t, r0 - 0.2, 0.5);
          dot(ctx, rx, c.base - 12, 16, C.salmonDeep, ra);
          text(ctx, `${c.runner} min`, rx, c.base + 70, { font: F.monoBold(28), color: C.salmonDeep, alpha: ra });
          arrow(ctx, X(c, c.mean), c.base - 40, rx + 8, c.base - 40, C.salmonDeep, { k: prog(t, (i ? T.six : T.four) - 0.3, 0.5), width: 4, head: 14, alpha: ca });
          text(ctx, i ? '−6 min' : '−4 min', rx - 28, c.base - 22, { font: F.monoBold(28), color: C.salmonDeep, align: 'right', alpha: ca * prog(t, (i ? T.faster10 : T.faster5) - 0.3, 0.4) });
          text(ctx, i ? 'z = −1.5' : 'z = −2', 830, c.base - 110, { font: F.monoBold(44), color: c.col, alpha: ca * pop(t, (i ? T.z15 : T.two) - 0.3, 0.5) });
        }
      });
      // Formula (beat 4).
      if (t > T.b4 && t < T.b5) {
        ctx.save(); ctx.globalAlpha = cv * fadeOut(t, T.b5 - 0.3, 0.3);
        equation(ctx, [{ s: 'z =', color: C.ink, t: T.zs - 0.1 }, { s: '(time − avg)', color: C.salmonDeep, t: T.far }, { s: '÷ spread', color: C.peachDeep, t: T.deviations - 0.3 }], t, 565, { size: 46 });
        ctx.restore();
      }
      // Beat 5: the 5k run is further out.
      if (t > T.b5) {
        const c = curves[0], rx = X(c, c.runner);
        const sh = prog(t, T.unusual - 0.3, 0.6);
        ctx.save(); ctx.globalAlpha = cv * 0.6 * sh; ctx.fillStyle = C.salmonTint; ctx.beginPath(); ctx.moveTo(L, c.base);
        curvePts(c).filter(([x]) => x <= rx).forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(rx, c.base); ctx.closePath(); ctx.fill(); ctx.restore();
        const mk = pop(t, T.unusual, 0.6);
        if (mk > 0.01) { ctx.save(); ctx.globalAlpha = cv; ctx.translate(rx, c.base - 120); ctx.scale(mk, mk); ctx.fillStyle = C.peach; ctx.beginPath(); ctx.arc(0, 0, 34, 0, 6.283); ctx.fill(); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 5; ctx.stroke(); text(ctx, '1', 0, 2, { font: F.monoBold(36), color: C.peachDeep }); ctx.restore(); }
        text(ctx, 'only about 2 in 100 do better', CX, 565, { font: F.semi(40), color: C.salmonDeep, alpha: cv * prog(t, T.in100 - 0.6, 0.4) });
      }
    }
    // Beat 6: one footing.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const rows = [['age', '18', '80', 0.35, -0.5, C.blueDeep], ['income', '£0', '£100k', 0.75, 1.2, C.peachDeep], ['visits', '0', '50', 0.5, 0.3, C.lavDeep]];
      const m = ease(prog(t, T.models - 0.2, 1.0));
      rows.forEach(([n, lo, hi, u, z, col], i) => {
        const y = 620 + i * 130;
        const ra = b6 * pop(t, T.b6 + i * 0.25, 0.5);
        const la = ra * (1 - m);
        strokeOn(ctx, [[300, y], [880, y]], 1, col, 4, la);
        text(ctx, n, 280, y, { font: F.semi(32), color: col, align: 'right', alpha: la });
        text(ctx, lo, 300, y + 34, { font: F.mono(24), color: C.muted, alpha: la });
        text(ctx, hi, 880, y + 34, { font: F.mono(24), color: C.muted, alpha: la });
        const x0 = lerp(300, 880, u), x1 = lerp(220, 860, (z + 3) / 6);
        dot(ctx, lerp(x0, x1, m), lerp(y, 1010, m), 16, col, ra);
        text(ctx, n, x1, 960 - i * 0, { font: F.semi(26), color: col, alpha: b6 * prog(t, T.footing - 0.6, 0.4) });
      });
      const za = b6 * m;
      strokeOn(ctx, [[220, 1010], [860, 1010]], m, C.ink, 4, za);
      for (let z = -3; z <= 3; z++) text(ctx, `${z}`, lerp(220, 860, (z + 3) / 6), 1050, { font: F.mono(26), color: C.muted, alpha: za });
      text(ctx, 'z: standard deviations from average', CX, 1110, { font: F.semi(30), color: C.ink, alpha: za });
    }
  }

  window.SCENE = {
    title: 'Z-scores',
    takeaway: 'A z-score says how unusual a value is, in standard deviations.',
    section(t) {
      if (t < T.b2) return 'Z-scores';
      if (t < T.b3) return 'Different races';
      if (t < T.b4) return 'Their own crowd';
      if (t < T.b5) return 'The z-score';
      if (t < T.b6) return 'The winner';
      return 'Same footing';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { 'z-score': C.lavDeep, 'z-scores': C.lavDeep, standard: C.peachDeep, deviations: C.peachDeep, average: C.ink, unusual: C.salmonDeep, faster: C.salmonDeep, '5k': C.tealDeep, '10k': C.lavDeep },
    draw(ctx, t) { hook(ctx, t); club(ctx, t); },
  };
})();

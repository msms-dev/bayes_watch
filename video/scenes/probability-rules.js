// Probability rules: Monty helps an insurance broker with not, and, or, and "at least one". Pastel Lab style.
// Script: video/scripts/probability-rules.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    claim0: at('claim?'), monty: at("monty's", 2.5), out: at('out.', 4.5),
    b2: beat(2), p01: at('01', 6.9), claiming: at('claiming'), dont: at("don't", 9.5), minus: at('minus', 11), p09: at('09', 12.5),
    b3: beat(3), affect: at('affect'), both: at('both', 17.7), times: at('times', 19.2), p001: at('001', 20.8), multiply: at('multiply.'),
    b4: beat(4), atleast: at('least', 26.6), adding: at('adding'), twice: at('twice.'), overlap: at('overlap,'), p019: at('019'),
    b5: beat(5), use: at('use', 37.5), ten: at('10', 39), nobody: at('nobody', 40), power: at('power'), p035: at('035'), soAt: at('least', 45.9), p065: at('065'),
    b6: beat(6), not6: at('not,', 49.6), and6: at('and,', 50.2), or6: at('or.', 50.7), rules: at('rules', 52),
  };
  const SX = 340, SY = 600, SS = 400, cellS = SS / 10;

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    for (let i = 0; i < 6; i++) {
      const kk = pop(t, 0.1 + i * 0.1, 0.4);
      ctx.save(); ctx.globalAlpha = a * kk; ctx.translate(CX - 60 + i * 24, 760 - i * 18); ctx.rotate(-0.1 + i * 0.04);
      card(ctx, -150, -100, 300, 200, { alpha: 1, fill: i % 2 ? C.blue : C.surface });
      text(ctx, 'POLICY', 0, -50, { font: F.monoBold(28), color: C.blueDeep });
      ctx.restore();
    }
    text(ctx, 'at least one claim?', CX, 1040, { font: F.semi(60), color: C.salmonDeep, alpha: a * prog(t, T.claim0 - 0.6, 0.4) });
  }

  // 10×10 square: column 0 = customer 1 claims, row 0 = customer 2 claims.
  function square(ctx, t, alpha, mode) {
    ctx.save(); ctx.globalAlpha = alpha;
    ctx.fillStyle = C.bg; roundRect(ctx, SX, SY, SS, SS, 8); ctx.fill();
    const col = mode.col, row = mode.row;
    if (col > 0) { ctx.globalAlpha = alpha * col; ctx.fillStyle = mode.union ? C.lavender : C.salmonTint; ctx.fillRect(SX, SY, cellS, SS); }
    if (row > 0) { ctx.globalAlpha = alpha * row; ctx.fillStyle = mode.union ? C.lavender : C.peach; ctx.fillRect(SX, SY, SS, cellS); }
    if (mode.corner > 0) { ctx.globalAlpha = alpha * mode.corner; ctx.fillStyle = mode.cornerCol ?? C.salmonDeep; ctx.fillRect(SX, SY, cellS, cellS); }
    ctx.globalAlpha = alpha; ctx.strokeStyle = C.border; ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) { ctx.beginPath(); ctx.moveTo(SX + i * cellS, SY); ctx.lineTo(SX + i * cellS, SY + SS); ctx.stroke(); ctx.beginPath(); ctx.moveTo(SX, SY + i * cellS); ctx.lineTo(SX + SS, SY + i * cellS); ctx.stroke(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; roundRect(ctx, SX, SY, SS, SS, 8); ctx.stroke();
    ctx.restore();
    text(ctx, '1st claims', SX - 14, SY + SS / 2, { font: F.semi(26), color: C.salmonDeep, align: 'right', alpha: alpha * col });
    text(ctx, '2nd claims', SX + SS + 14, SY + cellS / 2, { font: F.semi(26), color: C.peachDeep, align: 'left', alpha: alpha * row });
  }

  function person(ctx, x, y, s, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(x, y - s * 0.55, s * 0.32, 0, 6.283); ctx.fill();
    roundRect(ctx, x - s * 0.42, y - s * 0.15, s * 0.84, s * 0.6, s * 0.3); ctx.fill(); ctx.restore();
  }

  function broker(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The insurance broker', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.p019, T.p065, T.rules] });
    if (k < 0.9) return;
    // Beat 2: not.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      const L = 180, R = 900, Y = 680, H = 110;
      const w = ease(prog(t, T.p01 - 0.2, 0.8));
      ctx.save(); ctx.globalAlpha = b2; ctx.fillStyle = C.teal; roundRect(ctx, L, Y, R - L, H, 14); ctx.fill();
      ctx.fillStyle = C.salmonTint; roundRect(ctx, L, Y, (R - L) * 0.1 * w + 1, H, 14); ctx.fill(); ctx.restore();
      text(ctx, 'claim 0.1', L, Y - 30, { font: F.semi(32), color: C.salmonDeep, align: 'left', alpha: b2 * prog(t, T.claiming - 0.2, 0.4) });
      text(ctx, 'no claim 0.9', R, Y - 30, { font: F.semi(32), color: C.tealDeep, align: 'right', alpha: b2 * prog(t, T.dont - 0.2, 0.4) });
      if (t > T.dont - 0.3) { ctx.save(); ctx.globalAlpha = b2; equation(ctx, [{ s: '1', color: C.ink, t: T.dont }, { s: '−', color: C.muted, t: T.minus }, { s: '0.1', color: C.salmonDeep, t: T.minus + 0.3 }, { s: '=', color: C.muted, t: T.p09 - 0.2 }, { s: '0.9', color: C.tealDeep, t: T.p09 }], t, 960, { size: 80 }); ctx.restore(); }
      tile(ctx, 'not → take from 1', CX, 1100, { fill: C.teal, color: C.ink, size: 32, alpha: b2, scale: pop(t, T.p09 + 0.3, 0.5) });
    }
    // Beats 3–4: the square.
    const sq = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (sq > 0) {
      const inOr = t > T.b4;
      const mode = inOr
        ? { col: 1, row: 1, union: prog(t, T.atleast - 0.3, 0.5) > 0.5, corner: (t > T.twice - 0.4 && t < T.overlap) ? 0.5 + 0.5 * Math.sin(t * 12) : 0, cornerCol: C.salmonDeep }
        : { col: prog(t, T.both - 0.2, 0.4), row: prog(t, T.both + 0.2, 0.4), union: false, corner: prog(t, T.p001 - 0.4, 0.4) };
      square(ctx, t, sq, mode);
      if (!inOr) {
        if (t > T.both - 0.2) { ctx.save(); ctx.globalAlpha = sq; equation(ctx, [{ s: '0.1', color: C.salmonDeep, t: T.both }, { s: '×', color: C.muted, t: T.times }, { s: '0.1', color: C.peachDeep, t: T.times + 0.3 }, { s: '=', color: C.muted, t: T.p001 - 0.2 }, { s: '0.01', color: C.ink, t: T.p001 }], t, 1080, { size: 64 }); ctx.restore(); }
        tile(ctx, 'and → multiply', 760, 560, { fill: C.peach, color: C.ink, size: 30, alpha: sq, scale: pop(t, T.multiply - 0.3, 0.5) });
        text(ctx, 'both claim', SX + cellS / 2, SY - 26, { font: F.semi(24), color: C.salmonDeep, alpha: sq * prog(t, T.p001 - 0.2, 0.4) });
      } else {
        text(ctx, 'at least one claims', CX, 560, { font: F.semi(34), color: C.lavDeep, alpha: sq * prog(t, T.atleast - 0.3, 0.4) });
        text(ctx, 'counted twice', SX + cellS + 10, SY + cellS + 24, { font: F.semi(26), color: C.salmonDeep, align: 'left', alpha: sq * prog(t, T.twice - 0.4, 0.3) * fadeOut(t, T.overlap + 0.6, 0.3) });
        if (t > T.adding - 0.3) { ctx.save(); ctx.globalAlpha = sq; equation(ctx, [{ s: '0.1 + 0.1', color: C.lavDeep, t: T.adding }, { s: '−', color: C.muted, t: T.overlap - 0.2 }, { s: '0.01', color: C.salmonDeep, t: T.overlap }, { s: '=', color: C.muted, t: T.p019 - 0.2 }, { s: '0.19', color: C.ink, t: T.p019 }], t, 1080, { size: 60 }); ctx.restore(); }
      }
    }
    // Beat 5: at least one, of ten.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      for (let i = 0; i < 10; i++) {
        const x = 220 + (i % 5) * 160, y = 640 + Math.floor(i / 5) * 140;
        person(ctx, x, y, 80, C.teal, b5 * pop(t, T.ten - 0.3 + i * 0.06, 0.4));
        text(ctx, '0.9', x, y + 52, { font: F.mono(24), color: C.tealDeep, alpha: b5 * prog(t, T.nobody, 0.4) });
      }
      text(ctx, 'no claim each', 880, 560, { font: F.semi(26), color: C.tealDeep, align: 'right', alpha: b5 * prog(t, T.nobody, 0.4) });
      if (t > T.power - 1) { ctx.save(); ctx.globalAlpha = b5; equation(ctx, [{ s: 'nobody: 0.9¹⁰', color: C.tealDeep, t: T.power - 0.6 }, { s: '≈', color: C.muted, t: T.p035 - 0.2 }, { s: '0.35', color: C.tealDeep, t: T.p035 }], t, 960, { size: 46 }); ctx.restore(); }
      if (t > T.soAt - 0.4) { ctx.save(); ctx.globalAlpha = b5; equation(ctx, [{ s: 'at least one: 1 − 0.35', color: C.salmonDeep, t: T.soAt - 0.3 }, { s: '≈', color: C.muted, t: T.p065 - 0.2 }, { s: '0.65', color: C.salmonDeep, t: T.p065 }], t, 1080, { size: 44 }); ctx.restore(); }
    }
    // Beat 6: three rules.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['not', '1 − p', C.teal, T.not6], ['and', 'multiply', C.peach, T.and6], ['or', 'add, minus the overlap', C.lavender, T.or6]].forEach(([s, sub, fill, t0], i) => {
        const y = 640 + i * 160;
        tile(ctx, s, 300, y, { fill, color: C.ink, size: 52, alpha: b6, scale: pop(t, t0 - 0.2, 0.5) });
        text(ctx, sub, 430, y, { font: F.semi(38), color: C.ink, align: 'left', alpha: b6 * prog(t, t0, 0.4) });
      });
    }
  }

  window.SCENE = {
    title: 'Probability rules',
    takeaway: '"Not" takes from 1, "and" multiplies, "or" adds then removes the overlap.',
    section(t) {
      if (t < T.b2) return 'Probability rules';
      if (t < T.b3) return 'Not';
      if (t < T.b4) return 'And';
      if (t < T.b5) return 'Or';
      if (t < T.b6) return 'At least one';
      return 'Three rules';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { not: C.tealDeep, "don't": C.tealDeep, multiply: C.peachDeep, and: C.peachDeep, or: C.lavDeep, overlap: C.salmonDeep, twice: C.salmonDeep, nobody: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); broker(ctx, t); },
  };
})();

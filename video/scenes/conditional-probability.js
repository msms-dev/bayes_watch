// Conditional probability: Monty helps a dog groomer see how the chance changes for long-haired dogs. Pastel Lab style.
// Script: video/scripts/conditional-probability.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    dog0: at('dog.', 3), monty: at("monty's", 4), out: at('out.', 6),
    b2: beat(2), n100: at('100', 8.5), n30: at('30', 9.5), in100: at('100.', 13.2),
    b3: beat(3), longH: at('long-haired,', 16), n24: at('24', 17), given: at('given', 20), n60: at('60', 23.2),
    b4: beat(4), cond: at('conditional', 25.5), shrink: at('shrink'), aGivenB: at('given', 31.4), both: at('both,'), divided: at('divided'), B: at('b.', 34.4),
    b5: beat(5), shortH: at('short-haired'), six: at('6', 38.2), ten: at('10', 40),
    b6: beat(6), slots: at('slots'), every: at('every', 45), knows: at('knows.'),
  };
  const N = 100, cols = 10, X0 = 297, Y0 = 640, S = 54;
  const pos = (i) => [X0 + (i % cols) * S, Y0 + Math.floor(i / cols) * S];
  const isLong = (i) => i < 40;
  const demat = (i) => (isLong(i) ? (i * 7) % 40 < 24 : ((i - 40) * 13) % 60 < 6);

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    // Fluffy dog: a cloud of circles; short-haired dog: a smooth oval.
    const k1 = pop(t, 0.2, 0.5), k2 = pop(t, 0.5, 0.5);
    ctx.save(); ctx.globalAlpha = a * k1; ctx.fillStyle = C.peach;
    for (let j = 0; j < 10; j++) { const an = (j / 10) * 6.283; ctx.beginPath(); ctx.arc(330 + Math.cos(an) * 70, 760 + Math.sin(an) * 55, 46, 0, 6.283); ctx.fill(); }
    ctx.beginPath(); ctx.arc(330, 760, 80, 0, 6.283); ctx.fill(); ctx.restore();
    ctx.save(); ctx.globalAlpha = a * k2; ctx.fillStyle = C.blue; ctx.beginPath(); ctx.ellipse(750, 770, 110, 70, 0, 0, 6.283); ctx.fill(); ctx.restore();
    for (const [x, kk] of [[330, k1], [750, k2]]) { dot(ctx, x - 22, 750, 8, C.ink, a * kk); dot(ctx, x + 22, 750, 8, C.ink, a * kk); }
    text(ctx, 'long-haired', 330, 900, { font: F.semi(34), color: C.peachDeep, alpha: a * k1 });
    text(ctx, 'short-haired', 750, 900, { font: F.semi(34), color: C.blueDeep, alpha: a * k2 });
    text(ctx, 'Needs de-matting?', CX, 520, { font: F.semi(64), color: C.ink, alpha: a * prog(t, 0, 0.4) });
  }

  function grid(ctx, t, alpha, focus) {
    for (let i = 0; i < N; i++) {
      const [x, y] = pos(i);
      const show = pop(t, T.n100 - 0.4 + i * 0.008, 0.3);
      const red = demat(i) && t > T.n30 - 0.3;
      let al = 1;
      if (focus === 'long') al = isLong(i) ? 1 : 0.18;
      if (focus === 'short') al = isLong(i) ? 0.18 : 1;
      dot(ctx, x, y, 17, red ? C.salmonDeep : isLong(i) ? C.peach : C.blue, alpha * show * al);
    }
  }

  function groomer(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The dog groomer', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.n60, T.knows] });
    if (k < 0.9) return;
    const g = a * Math.min(prog(t, T.b2, 0.3), 1 - win(t, T.b4 - 0.2, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (g > 0) {
      const focus = t > T.b5 ? 'short' : t > T.given - 0.3 && t < T.b4 ? 'long' : null;
      grid(ctx, t, g, focus);
      if (t > T.longH - 0.3 && t < T.b4) {
        ctx.save(); ctx.globalAlpha = g * prog(t, T.longH - 0.3, 0.4); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 5; roundRect(ctx, X0 - 34, Y0 - 34, cols * S + 14, 4 * S + 14, 18); ctx.stroke(); ctx.restore();
        text(ctx, 'long-haired: 40', X0 - 30, Y0 + 4 * S + 2, { font: F.semi(30), color: C.peachDeep, align: 'left', alpha: g * prog(t, T.longH, 0.4) });
      }
      if (t < T.b3) text(ctx, '30 / 100 need de-matting', CX, 575, { font: F.monoBold(40), color: C.salmonDeep, alpha: g * prog(t, T.n30 + 0.4, 0.4) });
      if (t > T.b3 && t < T.b4) text(ctx, '24 / 40 = 60%', CX, 575, { font: F.monoBold(44), color: C.salmonDeep, alpha: g * pop(t, T.n24 + 4.2, 0.5) });
      if (t > T.b5) {
        ctx.save(); ctx.globalAlpha = g * prog(t, T.shortH, 0.4); ctx.strokeStyle = C.blueDeep; ctx.lineWidth = 5; roundRect(ctx, X0 - 34, Y0 + 4 * S - 34, cols * S + 14, 6 * S + 14, 18); ctx.stroke(); ctx.restore();
        text(ctx, '6 / 60 = 10%', CX, 575, { font: F.monoBold(44), color: C.blueDeep, alpha: g * pop(t, T.six - 0.2, 0.5) });
      }
    }
    // Beat 4: the formula.
    const b4 = a * Math.min(prog(t, T.b4 + 0.2, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'shrink the world to the condition, then count', CX, 610, { font: F.semi(32), color: C.ink, alpha: b4 * prog(t, T.shrink - 0.2, 0.4) });
      if (t > T.aGivenB - 0.5) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: 'P(A | B)', color: C.salmonDeep, t: T.aGivenB - 0.3 }, { s: '=', color: C.muted, t: T.both - 0.5 }, { s: 'P(A and B)', color: C.lavDeep, t: T.both - 0.2 }, { s: '÷', color: C.muted, t: T.divided }, { s: 'P(B)', color: C.peachDeep, t: T.B - 0.3 }], t, 780, { size: 44 }); ctx.restore(); }
      text(ctx, '0.24 ÷ 0.40 = 0.60', CX, 920, { font: F.mono(44), color: C.ink, alpha: b4 * prog(t, T.B, 0.4) });
      tile(ctx, 'A = needs de-matting   B = long-haired', CX, 1060, { fill: C.surface, color: C.muted, size: 26, alpha: b4 * prog(t, T.aGivenB, 0.4), scale: 1 });
    }
    // Beat 6: booking slots.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      text(ctx, 'booking slots', 200, 600, { font: F.semi(32), color: C.muted, align: 'left', alpha: b6 });
      [['long-haired', 90, C.peach, C.peachDeep, 700], ['short-haired', 45, C.blue, C.blueDeep, 820]].forEach(([s, m, fill, deep, y], i) => {
        const w = (m / 90) * 520 * ease(prog(t, T.slots - 0.5 + i * 0.2, 0.7));
        ctx.save(); ctx.globalAlpha = b6; ctx.fillStyle = fill; roundRect(ctx, 200, y - 34, Math.max(2, w), 68, 14); ctx.fill(); ctx.restore();
        text(ctx, `${s} · ${m} min`, 220, y, { font: F.semi(32), color: C.ink, align: 'left', alpha: b6 * prog(t, T.slots, 0.4) });
      });
      text(ctx, 'P(outcome | what it knows)', CX, 1000, { font: F.monoBold(40), color: C.lavDeep, alpha: b6 * prog(t, T.every + 1.5, 0.5) });
      text(ctx, 'every model prediction', CX, 1060, { font: F.semi(30), color: C.muted, alpha: b6 * prog(t, T.every + 1.5, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Conditional probability',
    takeaway: 'Conditional probability means shrinking to the cases where the condition holds, then counting.',
    section(t) {
      if (t < T.b2) return 'Conditional probability';
      if (t < T.b3) return 'Every dog';
      if (t < T.b4) return 'Given long hair';
      if (t < T.b5) return 'The formula';
      if (t < T.b6) return 'Short hair';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { given: C.salmonDeep, conditional: C.salmonDeep, 'long-haired': C.peachDeep, 'short-haired': C.blueDeep, both: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); groomer(ctx, t); },
  };
})();

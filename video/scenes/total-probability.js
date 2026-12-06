// Law of total probability: Monty helps an escape room find its overall escape rate. Pastel Lab style.
// Script: video/scripts/total-probability.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    escapes: at('escapes?'), monty: at("monty's", 1.8), out: at('out.', 3.5),
    b2: beat(2), easy90: at('90', 7.5), med60: at('60', 10), hard20: at('20', 12),
    b3: beat(3), half: at('half'), b30: at('30', 17.4), b20: at('20', 18.6),
    b4: beat(4), weight: at('weight', 21), r1: at('045'), r2: at('018'), r3: at('004'),
    b5: beat(5), add: at('add', 36.8), p67: at('67'), law: at('law'), splitR: at('split', 43), addR: at('add.', 45.8),
    b6: beat(6), predict: at('predict'), hard6: at('hard', 52),
  };
  const rooms = [['easy', 0.9, C.teal, C.tealDeep], ['medium', 0.6, C.peach, C.peachDeep], ['hard', 0.2, C.salmonTint, C.salmonDeep]];
  const book = [0.5, 0.3, 0.2];

  function door(ctx, x, y, w, h, fill, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, x - w / 2, y - h / 2, w, h, 16); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x + w * 0.3, y, Math.max(5, w * 0.05), 0, 6.283); ctx.fill(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    door(ctx, CX, 780, 260, 380, C.lavender, a * pop(t, 0.1, 0.5));
    const left = Math.max(0, 60 - Math.floor(t * 14));
    text(ctx, `00:${String(left).padStart(2, '0')}`, CX, 520, { font: F.monoBold(90), color: C.salmonDeep, alpha: a * prog(t, 0.2, 0.3) });
    text(ctx, 'escape?', CX, 1060, { font: F.semi(56), color: C.ink, alpha: a * prog(t, T.escapes - 0.5, 0.4) });
  }

  function room(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The escape room', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.p67, T.addR] });
    if (k < 0.9) return;
    // Beats 2–3: doors, then the booking bar.
    const b23 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b23 > 0) {
      const up = ease(prog(t, T.b3, 0.7));
      rooms.forEach(([n, p, fill, deep], i) => {
        const x = 270 + i * 270, y = lerp(780, 650, up), h = lerp(260, 150, up), w = lerp(170, 120, up);
        door(ctx, x, y, w, h, fill, b23 * pop(t, T.b2 + 0.2 + i * 0.2, 0.5));
        text(ctx, n, x, y - h / 2 - 28, { font: F.semi(32), color: deep, alpha: b23 });
        const t0 = [T.easy90, T.med60, T.hard20][i];
        text(ctx, `escape ${Math.round(p * 100)}%`, x, y + h / 2 + 36, { font: F.monoBold(34), color: deep, alpha: b23 * pop(t, t0 - 0.2, 0.5) });
      });
      if (t > T.b3) {
        let x = 160; const W = 760, Y = 900;
        text(ctx, 'bookings', 160, Y - 50, { font: F.semi(30), color: C.muted, align: 'left', alpha: b23 });
        book.forEach((s, i) => {
          const t0 = [T.half, T.b30, T.b20][i];
          const w = W * s * ease(prog(t, t0 - 0.3, 0.6));
          ctx.save(); ctx.globalAlpha = b23; ctx.fillStyle = rooms[i][2]; roundRect(ctx, x, Y - 40, Math.max(1, w - 4), 80, 12); ctx.fill(); ctx.restore();
          text(ctx, `${Math.round(s * 100)}%`, x + (W * s) / 2, Y, { font: F.monoBold(34), color: rooms[i][3], alpha: b23 * prog(t, t0, 0.4) });
          x += W * s;
        });
      }
    }
    // Beat 4: weight each room.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'share of bookings × escape rate', CX, 590, { font: F.semi(32), color: C.muted, alpha: b4 * prog(t, T.weight - 0.2, 0.4) });
      rooms.forEach(([n, p, fill, deep], i) => {
        const t0 = [T.r1, T.r2, T.r3][i], y = 720 + i * 140;
        if (t > t0 - 2.4) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: `${book[i]}`, color: deep, t: t0 - 2.2 }, { s: '×', color: C.muted, t: t0 - 1.4 }, { s: `${p}`, color: deep, t: t0 - 1 }, { s: '=', color: C.muted, t: t0 - 0.3 }, { s: (book[i] * p).toFixed(2), color: C.ink, t: t0 }], t, y, { size: 60 }); ctx.restore(); }
        text(ctx, n, 160, y, { font: F.semi(30), color: deep, align: 'left', alpha: b4 * prog(t, t0 - 2.4, 0.4) });
      });
    }
    // Beat 5: add them up.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const parts = [0.45, 0.18, 0.04];
      let x = 200; const W = 680, Y = 680;
      parts.forEach((v, i) => {
        const w = W * v * ease(prog(t, T.add - 0.2 + i * 0.25, 0.6));
        ctx.save(); ctx.globalAlpha = b5; ctx.fillStyle = rooms[i][2]; roundRect(ctx, x, Y - 40, Math.max(1, w - 3), 80, 10); ctx.fill(); ctx.restore();
        x += W * v;
      });
      ctx.save(); ctx.globalAlpha = b5 * 0.6; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, 200, Y - 40, W, 80, 10); ctx.stroke(); ctx.restore();
      text(ctx, '0.45 + 0.18 + 0.04', CX, 790, { font: F.mono(40), color: C.ink, alpha: b5 * prog(t, T.add, 0.4) });
      text(ctx, '= 67%', CX, 900, { font: F.monoBold(90), color: C.tealDeep, alpha: b5 * pop(t, T.p67 - 0.3, 0.5) });
      tile(ctx, 'law of total probability', CX, 1030, { fill: C.lavender, color: C.ink, size: 36, alpha: b5, scale: pop(t, T.law - 0.2, 0.5) });
      text(ctx, 'split into cases · weight · add', CX, 1110, { font: F.semi(30), color: C.lavDeep, alpha: b5 * prog(t, T.splitR - 0.2, 0.4) });
    }
    // Beat 6: what if more teams book the hard room?
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const m = ease(prog(t, T.hard6 - 0.6, 1.2));
      const share = [lerp(0.5, 0.3, m), lerp(0.3, 0.2, m), lerp(0.2, 0.5, m)];
      const total = share[0] * 0.9 + share[1] * 0.6 + share[2] * 0.2;
      let x = 160; const W = 760, Y = 700;
      text(ctx, 'bookings', 160, Y - 60, { font: F.semi(30), color: C.muted, align: 'left', alpha: b6 });
      share.forEach((s, i) => {
        ctx.save(); ctx.globalAlpha = b6; ctx.fillStyle = rooms[i][2]; roundRect(ctx, x, Y - 40, W * s - 4, 80, 12); ctx.fill(); ctx.restore();
        text(ctx, rooms[i][0], x + (W * s) / 2, Y, { font: F.semi(28), color: rooms[i][3], alpha: b6 });
        x += W * s;
      });
      text(ctx, 'overall escape rate', CX, 860, { font: F.semi(32), color: C.muted, alpha: b6 });
      text(ctx, `${Math.round(total * 100)}%`, CX, 960, { font: F.monoBold(96), color: m > 0.5 ? C.salmonDeep : C.tealDeep, alpha: b6 * prog(t, T.predict - 0.4, 0.4) });
    }
  }

  window.SCENE = {
    title: 'The law of total probability',
    takeaway: 'Split into cases, weight each by how often it happens, then add.',
    section(t) {
      if (t < T.b2) return 'Total probability';
      if (t < T.b3) return 'Three rooms';
      if (t < T.b4) return 'Bookings';
      if (t < T.b5) return 'Weight each room';
      if (t < T.b6) return 'Add them up';
      return 'Use it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { easy: C.tealDeep, medium: C.peachDeep, hard: C.salmonDeep, weight: C.lavDeep, total: C.lavDeep, '67': C.tealDeep },
    draw(ctx, t) { hook(ctx, t); room(ctx, t); },
  };
})();

// Precision and recall: Monty helps a farm shop with a bruise-spotting camera. Pastel Lab style.
// Script: video/scripts/precision-recall.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, circlePts, tick, cross, bigCard, montyAt, quad, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    good: at('good?'), monty: at("monty's"), camera: at('camera'), flags: at('flags', 8.5),
    b2: beat(2), n100: at('100'), n10: at('10', 13.5), n12: at('12', 15.8),
    b3: beat(3), flagged: at('flagged'), eight: at('8', 19.4), four: at('4', 21.2), right: at('right'), eight2: at('8', 24), of12: at('12.', 24.8), p67: at('67%'), precision: at('precision'),
    b4: beat(4), flip: at('flip'), caught: at('caught'), missed: at('missed'), recall: at('recall'), p80: at('80%'),
    b5: beat(5), stricter: at('stricter'), precision2: at('precision', 43), slip: at('slip'), relaxed: at('relaxed'), every: at('every', 48), throws: at('throws'),
    b6: beat(6), apples: at('apples', 54.5), unhappy: at('unhappy'), cancer: at('cancer'), worse: at('worse'), pick: at('pick'), hurts: at('hurts'),
  };
  // 100 apples: 10 bruised, 12 flagged, 8 of them overlap.
  let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const idx = Array.from({ length: 100 }, (_, i) => i).sort(() => rnd() - 0.5);
  const TP = idx.slice(0, 8), FN = idx.slice(8, 10), FP = idx.slice(10, 14);
  const bruised = new Set([...TP, ...FN]), flaggedSet = new Set([...TP, ...FP]);
  const GX = (i) => 250 + (i % 10) * 64, GY = (i) => 600 + Math.floor(i / 10) * 58;
  const rowP = [...TP, ...FP], rowR = [...TP, ...FN];

  function apple(ctx, x, y, r, a, { bruise = false, ring = 0, dashed = false } = {}) {
    if (a <= 0 || r <= 0.5) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fillStyle = '#E39A8E'; ctx.fill();
    ctx.strokeStyle = C.greenDeep; ctx.lineWidth = Math.max(1.5, r * 0.14); ctx.beginPath(); ctx.moveTo(x, y - r * 0.8); ctx.lineTo(x + r * 0.2, y - r * 1.25); ctx.stroke();
    if (bruise) { ctx.beginPath(); ctx.arc(x - r * 0.3, y + r * 0.15, r * 0.36, 0, 6.28); ctx.fillStyle = '#8A5A3C'; ctx.fill(); }
    if (ring > 0) { ctx.globalAlpha = a * ring; ctx.lineWidth = Math.max(3, r * 0.22); ctx.strokeStyle = C.tealDeep; if (dashed) { ctx.setLineDash([6, 6]); ctx.strokeStyle = C.salmonDeep; } ctx.beginPath(); ctx.arc(x, y, r * 1.35, 0, 6.28); ctx.stroke(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Precision', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'and recall', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    belt(ctx, t, a, 920, 0);
  }
  /** A conveyor belt with a camera that flags bruised apples as they pass. */
  function belt(ctx, t, a, y, t0) {
    strokeOn(ctx, [[60, y + 40], [1020, y + 40]], 1, C.muted, 6, a);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.ink; roundRect(ctx, CX - 50, y - 230, 100, 64, 14); ctx.fill(); ctx.beginPath(); ctx.arc(CX, y - 198, 20, 0, 6.28); ctx.fillStyle = C.blue; ctx.fill();
    ctx.globalAlpha = a * 0.16; ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(CX - 20, y - 166); ctx.lineTo(CX - 90, y + 20); ctx.lineTo(CX + 90, y + 20); ctx.lineTo(CX + 20, y - 166); ctx.fill(); ctx.restore();
    for (let i = 0; i < 12; i++) {
      const x = ((t - t0) * 160 + i * 110) % 1320 - 140, br = [2, 5, 9].includes(i);
      apple(ctx, x, y, 30, a, { bruise: br, ring: br && x > CX ? 1 : 0 });
    }
  }

  function farm(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b5 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The farm shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.flags, T.precision, T.recall] });
    if (k < 0.9) return;
    const ba = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ba > 0) belt(ctx, t, ba, 900, T.monty);
    if (t < T.b2 - 0.3) return;
    // Header counters.
    text(ctx, '100 apples', 960, 477, { font: F.mono(28), color: C.muted, align: 'right', alpha: a * prog(t, T.n100, 0.4) * fadeOut(t, T.n10 - 0.2, 0.3) });
    text(ctx, '10 bruised', 960, 477, { font: F.monoBold(28), color: '#8A5A3C', align: 'right', alpha: a * prog(t, T.n10, 0.3) * fadeOut(t, T.n12 - 0.2, 0.3) });
    text(ctx, '12 flagged', 960, 477, { font: F.monoBold(28), color: C.tealDeep, align: 'right', alpha: a * prog(t, T.n12, 0.3) });
    // The grid.
    const dim = lerp(1, 0.2, prog(t, T.b3, 0.5));
    for (let i = 0; i < 100; i++) {
      const kk = back(prog(t, T.n100 - 0.3 + ((i % 10) + Math.floor(i / 10)) * 0.025, 0.4, clamp));
      apple(ctx, GX(i), GY(i), 21 * kk, a * dim, { bruise: bruised.has(i) && t > T.n10 - 0.2, ring: flaggedSet.has(i) ? prog(t, T.n12 - 0.2 + (i % 7) * 0.05, 0.3) : 0 });
    }
    // Beat 3–4: rows lifted out.
    const rowCard = Math.min(prog(t, T.b3, 0.4), 1);
    if (rowCard > 0) {
      card(ctx, 90, 540, 900, 210, { alpha: a * rowCard });
      const isP = t < T.b4 + 0.2, row = isP ? rowP : rowR, n = row.length, sp = isP ? 72 : 80;
      text(ctx, isP ? 'the 12 it flagged' : 'the 10 really bruised', CX, 580, { font: F.semi(30), color: isP ? C.tealDeep : '#8A5A3C', alpha: a * rowCard });
      row.forEach((i, j) => {
        const t0 = (isP ? T.flagged - 0.4 : T.flip) + j * 0.06, kf = ease(prog(t, t0, 0.7));
        const to = [CX - ((n - 1) * sp) / 2 + j * sp, 660];
        const [x, y] = quad([GX(i), GY(i)], [lerp(GX(i), to[0], 0.5), 520], to, kf);
        const caught = flaggedSet.has(i);
        apple(ctx, x, y, lerp(21, 23, kf), a * (kf > 0 ? 1 : 0), { bruise: bruised.has(i), ring: isP ? 1 : caught ? 1 : prog(t, T.missed, 0.3), dashed: !isP && !caught });
        if (isP) { if (bruised.has(i)) tick(ctx, x, 722, prog(t, T.eight - 0.1 + j * 0.05, 0.3), 0.7, a, C.tealDeep); else cross(ctx, x, 722, prog(t, T.four - 0.1 + (j - 8) * 0.08, 0.3), 0.6, a); }
        else if (!caught) text(ctx, 'missed', x, 722, { font: F.semi(20), color: C.salmonDeep, alpha: a * prog(t, T.missed, 0.3) });
      });
      // Fractions panel.
      card(ctx, 90, 790, 900, 360, { alpha: a * rowCard });
      const frac = (num, den, pct, label, numCol, t1, t2, t3, t4, al) => {
        if (al <= 0) return;
        text(ctx, num, 300, 880, { font: F.semi(100), color: numCol, alpha: al * prog(t, t1, 0.3) });
        strokeOn(ctx, [[210, 945], [390, 945]], prog(t, t1, 0.3), C.ink, 6, al);
        text(ctx, den, 300, 1015, { font: F.semi(100), color: C.inkSoft, alpha: al * prog(t, t2, 0.3) });
        text(ctx, pct, 700, 905, { font: F.semi(110), color: C.tealDeep, alpha: al * prog(t, t3, 0.3) });
        tile(ctx, label, 700, 1040, { fill: C.lavender, color: C.ink, size: 40, alpha: al, scale: pop(t, t4 - 0.1, 0.5) });
      };
      frac('8', '12', '≈ 67%', 'precision', C.tealDeep, T.eight2 - 0.2, T.of12 - 0.2, T.p67 - 0.1, T.precision, a * rowCard * fadeOut(t, T.b4, 0.3));
      frac('8', '10', '80%', 'recall', C.tealDeep, T.caught - 0.2, T.caught + 0.2, T.p80 - 0.2, T.recall, a * prog(t, T.b4 + 0.3, 0.3));
      tile(ctx, 'precision 67%', 860, 830, { fill: C.surface, color: C.muted, size: 24, alpha: a * prog(t, T.b4 + 0.5, 0.4) });
    }
  }

  // ---------- beat 5: the trade-off ----------
  function tradeOff(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    card(ctx, 70, 430, 940, 740, { alpha: a });
    let s = 0.5; s = lerp(s, 0.92, ease(prog(t, T.stricter - 0.2, 1.0))); s = lerp(s, 0.08, ease(prog(t, T.relaxed - 0.2, 1.0)));
    const prec = lerp(0.3, 0.97, s), rec = lerp(1, 0.35, s * s), flags = Math.round(lerp(34, 4, s));
    // Dial.
    const cx = 300, cy = 720, R = 150;
    text(ctx, 'strictness', cx, 500, { font: F.semi(34), color: C.ink, alpha: a });
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = C.tile; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.stroke();
    const ang = Math.PI + s * Math.PI; ctx.strokeStyle = C.peach; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, ang); ctx.stroke();
    ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * R * 0.8, cy + Math.sin(ang) * R * 0.8); ctx.stroke(); ctx.restore();
    text(ctx, 'relaxed', cx - R, cy + 40, { font: F.mono(24), color: C.muted, alpha: a });
    text(ctx, 'strict', cx + R, cy + 40, { font: F.mono(24), color: C.muted, alpha: a });
    text(ctx, `${flags} flags`, cx, cy + 100, { font: F.monoBold(36), color: C.tealDeep, alpha: a });
    // Bars.
    [['precision', prec, C.lavender, C.lavDeep, 650], ['recall', rec, C.teal, C.tealDeep, 880]].forEach(([s_, v, fill, deep, x]) => {
      const h = 400;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.tile; roundRect(ctx, x - 50, 1030 - h, 100, h, 16); ctx.fill(); ctx.fillStyle = fill; roundRect(ctx, x - 50, 1030 - h * v, 100, h * v, 16); ctx.fill(); ctx.restore();
      text(ctx, s_, x, 1075, { font: F.semi(32), color: deep, alpha: a });
      text(ctx, `${Math.round(v * 100)}%`, x, 1030 - h * v - 30, { font: F.monoBold(34), color: deep, alpha: a });
    });
    // A row of apples showing what gets flagged.
    tile(ctx, 'bruises slip through', 300, 1000, { fill: C.salmonTint, color: C.salmonDeep, size: 26, alpha: a * fadeOut(t, T.relaxed - 0.3, 0.3), scale: pop(t, T.slip - 0.1, 0.5) });
    tile(ctx, 'good apples thrown away', 300, 1000, { fill: C.salmonTint, color: C.salmonDeep, size: 26, alpha: a, scale: pop(t, T.throws, 0.5) });
    tile(ctx, 'every bruise caught', 300, 1070, { fill: C.tealTint, color: C.tealDeep, size: 26, alpha: a, scale: pop(t, T.every - 0.1, 0.5) });
  }

  // ---------- beat 6: which matters ----------
  function which(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const cards = [[T.apples - 0.2, 'apples', 'a missed bruise', 'an unhappy customer', C.peach, 90], [T.cancer - 0.2, 'cancer screening', 'a missed case', 'far worse than a false alarm', C.salmonTint, 555]];
    cards.forEach(([t0, title, l1, l2, fill, x]) => {
      const k = pop(t, t0, 0.6);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x + 217, 700); ctx.scale(k, k); ctx.translate(-x - 217, -700);
      card(ctx, x, 470, 435, 440, { alpha: a });
      tile(ctx, title, x + 217, 530, { fill, color: C.ink, size: 32, alpha: a });
      text(ctx, l1, x + 217, 650, { font: F.semi(34), color: C.ink, alpha: a * prog(t, t0 + 0.6, 0.4) });
      text(ctx, '↓', x + 217, 720, { font: F.semi(40), color: C.muted, alpha: a * prog(t, t0 + 0.9, 0.4) });
      text(ctx, l2, x + 217, 790, { font: F.semi(30), color: C.salmonDeep, alpha: a * prog(t, t0 + 1.2, 0.4) });
      tile(ctx, 'recall matters', x + 217, 865, { fill: C.tealTint, color: C.tealDeep, size: 26, alpha: a * (x > 300 ? 1 : 0), scale: pop(t, T.worse + 0.4, 0.5) });
      ctx.restore();
    });
    bigCard(ctx, 'Pick the mistake that hurts more', 460, 1060, { alpha: a, size: 38, outline: C.lavender, scale: pop(t, T.pick - 0.3, 0.6), typed: prog(t, T.pick, T.hurts - T.pick + 0.6, clamp) });
    montyAt(ctx, t, 950, 1050, 110, T.pick - 0.3, { alpha: a, hops: [T.hurts] });
  }

  window.SCENE = {
    title: 'Precision and recall',
    takeaway: 'Precision asks how many flags were right. Recall asks how many real cases you caught.',
    section(t) {
      if (t < T.b2) return 'Precision and recall';
      if (t < T.b3) return 'The belt';
      if (t < T.b4) return 'Precision';
      if (t < T.b5) return 'Recall';
      if (t < T.b6) return 'The trade-off';
      return 'Which matters?';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { precision: C.lavDeep, recall: C.tealDeep, bruised: '#8A5A3C', bruise: '#8A5A3C', flags: C.tealDeep, flagged: C.tealDeep, missed: C.salmonDeep, stricter: C.peachDeep, relaxed: C.peachDeep, '67': C.tealDeep, '80': C.tealDeep },
    draw(ctx, t) { hook(ctx, t); farm(ctx, t); tradeOff(ctx, t); which(ctx, t); },
  };
})();

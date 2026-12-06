// Regression to the mean: Monty helps a pizza delivery shop. Pastel Lab style.
// Script: video/scripts/regression-to-mean.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, arrow, bigCard } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    improve: at('improve'), nothing: at('nothing'), monty: at("monty's"), rate: at('rate'),
    b2: beat(2), lowest: at('lowest'), pep: at('pep'), next: at('next', 17), improve2: at('improve', 18), worked: at('worked'), didnt: at("didn't"),
    b3: beat(3), best: at('best'), praise: at('praise'), next2: at('next', 27.8), worse: at('worse', 29),
    b4: beat(4), skill: at('skill'), luck: at('luck', 34.5), cold: at('cold'), wrong: at('wrong'), rainy: at('rainy'), stick: at('stick'), drift: at('drift'), usual: at('usual'),
    b5: beat(5), regression: at('regression'), extreme: at('extreme'), ordinary: at('ordinary'), evened: at('evened'),
    b6: beat(6), fair: at('fair'), half: at('half'), other: at('other', 66.5), compare: at('compare'), separate: at('separate'), bounce: at('bounce'),
  };

  // ---------- 20 drivers, sorted by week 1 ----------
  const week1 = [2.6, 2.8, 2.9, 3.0, 3.1, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.0, 4.0, 4.1, 4.3, 4.4, 4.6, 4.7, 4.9];
  const skill = [3.3, 3.5, 3.2, 3.6, 3.4, 3.6, 3.3, 3.9, 3.5, 3.8, 3.7, 4.1, 3.8, 4.2, 3.9, 4.0, 4.1, 4.2, 4.3, 4.4];
  const week2 = [3.2, 3.6, 3.4, 3.5, 3.6, 3.7, 3.2, 3.8, 3.4, 3.9, 3.6, 4.2, 3.7, 4.3, 3.8, 4.1, 4.2, 4.3, 4.8, 4.2];
  const BX = (i) => 140 + i * 42, BASE = 1060, H = (r) => (r - 2) * 140;
  const weekAt = (t) => {
    let w = 0;
    w = lerp(w, 1, ease(prog(t, T.next, 0.8)));
    w = lerp(w, 0, ease(prog(t, T.b3 + 0.1, 0.6)));
    w = lerp(w, 1, ease(prog(t, T.next2, 0.8)));
    return w;
  };
  // Luck that keeps changing week to week (beat 4), then settles to the usual level.
  const luckAt = (i, t) => {
    const s = (t - T.luck) / 1.1, n = Math.floor(s), f = ease(s - n);
    const l = (k) => Math.sin(i * 12.9898 + k * 78.233) * 0.45;
    return lerp(l(n), l(n + 1), f);
  };

  // ---------- beat 1 ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Regression', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'to the mean', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    for (let i = 0; i < 5; i++) {
      const h = lerp(90, 230, E.back(prog(t, T.improve - 0.2 + i * 0.08, 0.6, clamp)));
      ctx.save(); ctx.globalAlpha = a * pop(t, 0.3 + i * 0.06, 0.4); ctx.fillStyle = C.salmon; roundRect(ctx, 300 + i * 100, 1050 - h, 70, h, 12); ctx.fill(); ctx.restore();
    }
    tile(ctx, 'improved!', CX, 720, { fill: C.greenFill, color: C.greenDeep, size: 40, alpha: a, scale: pop(t, T.improve + 0.4, 0.5) });
    tile(ctx, 'with no help?', CX, 640, { fill: C.surface, color: C.ink, size: 34, alpha: a, scale: pop(t, T.nothing - 0.4, 0.5) });
  }

  // ---------- beats 1–4: the drivers ----------
  function drivers(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b5 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The pizza delivery shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.monty + 0.8] });
    if (k < 0.9) return;
    const w = weekAt(t), splitK = prog(t, T.skill - 0.3, 0.6), settle = ease(prog(t, T.drift - 0.2, 1.2));
    // Week label.
    const wl = prog(t, T.rate - 0.2, 0.4) * fadeOut(t, T.b4 - 0.2, 0.3);
    if (wl > 0) tile(ctx, w > 0.5 ? 'week 2' : 'week 1', 900, 545, { fill: w > 0.5 ? C.peach : C.blue, color: C.ink, size: 30, alpha: a * wl });
    text(ctx, 'each bar is a driver · height = rating', CX, 1110, { font: F.mono(24), color: C.muted, alpha: a * prog(t, T.rate, 0.5) });
    strokeOn(ctx, [[120, BASE], [980, BASE]], prog(t, T.rate - 0.3, 0.6), C.muted, 3, a);
    for (let i = 0; i < 20; i++) {
      const appear = E.back(prog(t, T.rate - 0.2 + i * 0.04, 0.6, clamp));
      if (appear <= 0) continue;
      let r = lerp(week1[i], week2[i], w);
      if (t > T.luck - 0.2) r = lerp(r, skill[i] + luckAt(i, t), prog(t, T.luck - 0.2, 0.6));
      r = lerp(r, skill[i], settle);
      const h = H(r) * appear, x = BX(i);
      const low = i < 5, high = i >= 15;
      let fill = C.blue;
      if (low && t > T.lowest - 0.2 && t < T.b4) fill = C.salmon;
      if (high && t > T.best - 0.2 && t < T.b4) fill = C.teal;
      ctx.save(); ctx.globalAlpha = a;
      if (splitK > 0) {
        // Skill block, with luck on top (or missing from it).
        const hs = H(skill[i]) * appear;
        ctx.fillStyle = C.lavender; roundRect(ctx, x, BASE - Math.min(hs, h), 30, Math.min(hs, h), 6); ctx.fill();
        if (h > hs) { ctx.globalAlpha = a * splitK; ctx.fillStyle = C.peach; roundRect(ctx, x, BASE - h, 30, h - hs, 6); ctx.fill(); }
        else { ctx.globalAlpha = a * splitK; ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); roundRect(ctx, x + 1, BASE - hs, 28, hs - h, 6); ctx.stroke(); }
        ctx.globalAlpha = a;
        if (!splitK || splitK < 1) { ctx.globalAlpha = a * (1 - splitK); ctx.fillStyle = fill; roundRect(ctx, x, BASE - h, 30, h, 6); ctx.fill(); }
      } else { ctx.fillStyle = fill; roundRect(ctx, x, BASE - h, 30, h, 6); ctx.fill(); }
      ctx.restore();
      // Usual level marks.
      if (settle > 0) strokeOn(ctx, [[x - 4, BASE - H(skill[i])], [x + 34, BASE - H(skill[i])]], prog(t, T.usual - 0.4 + i * 0.02, 0.4), C.lavDeep, 4, a);
      // Arrows.
      const wk2 = (t0, i0) => prog(t, t0 + 0.6 + (i - i0) * 0.08, 0.4);
      if (low && t > T.improve2 - 0.2 && t < T.b3) E.arrow(ctx, x + 15, BASE - H(week2[i]) - 20, x + 15, BASE - H(week2[i]) - 70, C.greenDeep, { k: wk2(T.improve2 - 0.8, 0), width: 5, head: 14, alpha: a });
      if (high && t > T.worse - 0.4 && t < T.b4 && week2[i] < week1[i]) E.arrow(ctx, x + 15, BASE - H(week2[i]) - 70, x + 15, BASE - H(week2[i]) - 20, C.salmonDeep, { k: wk2(T.worse - 1, 15), width: 5, head: 14, alpha: a });
    }
    // Beat 2 labels.
    const b2a = a * fadeOut(t, T.b3 - 0.2, 0.3);
    tile(ctx, 'pep talk', BX(2) + 15, 780, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b2a * fadeOut(t, T.next - 0.2, 0.3), scale: pop(t, T.pep - 0.1, 0.5) });
    tile(ctx, 'it worked!', 560, 660, { fill: C.greenFill, color: C.greenDeep, size: 36, alpha: b2a, scale: pop(t, T.worked - 0.1, 0.5) * fadeOut(t, T.didnt + 0.3, 0.3) });
    tile(ctx, "didn't it?", 560, 660, { fill: C.surface, color: C.ink, size: 36, alpha: b2a, scale: pop(t, T.didnt + 0.3, 0.5) });
    // Beat 3 labels.
    const b3a = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.3));
    tile(ctx, 'praised', 700, 620, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: b3a, scale: pop(t, T.praise - 0.1, 0.5) });
    tile(ctx, 'got worse', BX(6), 660, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: b3a, scale: pop(t, T.worse, 0.5) });
    // Beat 4 labels.
    const b4a = a * prog(t, T.b4, 0.3);
    tile(ctx, 'skill', 230, 640, { fill: C.lavender, color: C.ink, size: 32, alpha: b4a, scale: pop(t, T.skill - 0.1, 0.5) });
    tile(ctx, '+ luck', 380, 640, { fill: C.peach, color: C.ink, size: 32, alpha: b4a, scale: pop(t, T.luck - 0.1, 0.5) });
    [['cold pizza', 250, T.cold], ['wrong address', 540, T.wrong], ['rainy night', 830, T.rainy]].forEach(([s, x, t0]) => tile(ctx, s, x, 555, { fill: C.peach, color: C.ink, size: 28, alpha: b4a * fadeOut(t, T.drift - 0.4, 0.3), scale: pop(t, t0 - 0.1, 0.5) }));
    tile(ctx, 'usual level', 830, 555, { fill: C.lavender, color: C.ink, size: 30, alpha: a, scale: pop(t, T.usual - 0.2, 0.5) });
  }

  // ---------- beat 5: name it ----------
  function nameIt(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'Regression to the mean', CX, 440, { font: F.semi(70), color: C.lavDeep, alpha: a * prog(t, T.regression - 0.1, 0.5) });
    const my = 800;
    strokeOn(ctx, [[110, my], [970, my]], prog(t, T.b5 + 0.3, 0.8), C.tealDeep, 6, a);
    text(ctx, 'mean', 990, my + 45, { font: F.semi(30), color: C.tealDeep, align: 'right', alpha: a * prog(t, T.b5 + 0.8, 0.4) });
    const pts = [[160, 560], [260, 1040], [360, 600], [460, 1000], [560, 540], [660, 1060], [760, 580], [860, 1020], [930, 620]];
    pts.forEach(([x, y0], i) => {
      const k = ease(prog(t, T.extreme + i * 0.12, 1.2)), y = lerp(y0, my + (y0 < my ? -40 : 40) * 0.8, k);
      for (let j = 1; j <= 6; j++) { const kj = ease(prog(t, T.extreme + i * 0.12 - j * 0.05, 1.2)); E.dot(ctx, x, lerp(y0, my + (y0 < my ? -32 : 32), kj), 10 - j, y0 < my ? C.teal : C.salmon, a * 0.18); }
      E.dot(ctx, x, y, 15 * pop(t, T.b5 + 0.4 + i * 0.05, 0.4), y0 < my ? C.tealDeep : C.salmonDeep, a);
    });
    tile(ctx, 'extreme', 160, 500, { fill: C.surface, color: C.muted, size: 28, alpha: a * fadeOut(t, T.ordinary, 0.4), scale: pop(t, T.extreme - 0.2, 0.5) });
    tile(ctx, 'the luck evened out', CX, 1110, { fill: C.peach, color: C.ink, size: 36, alpha: a, scale: pop(t, T.evened - 0.2, 0.5) });
  }

  // ---------- beat 6: a fair test ----------
  function fairTest(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'A fair test', CX, 440, { font: F.semi(80), color: C.ink, alpha: a * prog(t, T.fair - 0.2, 0.5) });
    const groups = [[90, 'pep talk', C.salmonTint, C.salmonDeep, T.half, 0.75], [570, 'no pep talk', C.blue, C.blueDeep, T.other, 0.5]];
    const tops = [];
    groups.forEach(([x0, label, fill, deep, t0, gain], gi) => {
      const k = pop(t, t0 - 0.3, 0.6);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x0 + 210, 760); ctx.scale(k, k); ctx.translate(-x0 - 210, -760);
      card(ctx, x0, 530, 420, 460, { alpha: a });
      tile(ctx, label, x0 + 210, 585, { fill, color: deep, size: 32, alpha: a });
      const rise = ease(prog(t, T.compare - 0.2, 1.0));
      let sum = 0;
      for (let i = 0; i < 5; i++) {
        const r = week1[i] + rise * (gain + (i % 2 ? 0.1 : -0.05)), h = H(r) * 0.9; sum += h;
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.salmon; roundRect(ctx, x0 + 60 + i * 64, 950 - h, 44, h, 8); ctx.fill(); ctx.restore();
      }
      ctx.restore();
      tops.push(950 - sum / 5);
      if (gi === 1) text(ctx, 'bounce back', x0 + 210, 650, { font: F.semi(30), color: C.blueDeep, alpha: a * prog(t, T.bounce - 0.1, 0.4) });
    });
    if (tops.length === 2) {
      const ke = prog(t, T.separate - 0.2, 0.6);
      strokeOn(ctx, [[110, tops[0]], [990, tops[0]]], ke, C.salmonDeep, 3, a, [10, 8]);
      strokeOn(ctx, [[110, tops[1]], [990, tops[1]]], ke, C.blueDeep, 3, a, [10, 8]);
      tile(ctx, 'the real effect', CX, 1060, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: a, scale: pop(t, T.separate, 0.5) });
    }
    montyAt(ctx, t, 900, 1060, 110, T.compare - 0.3, { alpha: a, hops: [T.separate + 0.2] });
  }

  window.SCENE = {
    title: 'Regression to the mean',
    takeaway: 'Extreme results drift back to normal. Test before you take the credit.',
    section(t) {
      if (t < T.b2) return 'Regression to the mean';
      if (t < T.b3) return 'The pep talk';
      if (t < T.b4) return 'The best drivers';
      if (t < T.b5) return 'Skill + luck';
      if (t < T.b6) return 'Regression to the mean';
      return 'A fair test';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { skill: C.lavDeep, luck: C.peachDeep, regression: C.lavDeep, mean: C.tealDeep, improve: C.greenDeep, worse: C.salmonDeep, pep: C.salmonDeep, extreme: C.salmonDeep, fair: C.tealDeep, usual: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); drivers(ctx, t); nameIt(ctx, t); fairTest(ctx, t); },
  };
})();

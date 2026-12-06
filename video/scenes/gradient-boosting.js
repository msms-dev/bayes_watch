// Gradient boosting: Monty helps a house cleaning service predict job length. Pastel Lab style.
// Script: video/scripts/gradient-boosting.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    mistakes: at('mistakes'), monty: at("monty's"), predict: at('predict'),
    b2: beat(2), guess: at('guess'), three: at('3'), off: at('off'), big: at('big'), small: at('small'),
    b3: beat(3), mist2: at('mistakes', 20), big2: at('big', 21), small2: at('small', 23.5), tiny: at('tiny'), question: at('question'), bedrooms: at('bedrooms'), adds: at('adds'),
    b4: beat(4), left: at('left'), pets: at('pets'), tiny2: at('tiny', 41), add2: at('add', 42.8), fixes: at('fixes'),
    b5: beat(5), hundred: at('hundred'), errors: at('errors'), creep: at('creep'), truth: at('truth'),
    b6: beat(6), gradient: at('gradient'), lots: at('lots'), together: at('together'), strongest: at('strongest'), pricing: at('pricing'), fraud: at('fraud'), forecasting: at('forecasting'),
  };
  // ---------- 12 jobs ----------
  const jobs = [[1, 0, 1.6], [1, 1, 2.3], [1, 0, 1.9], [2, 0, 2.2], [2, 1, 3.1], [2, 0, 2.5], [3, 1, 4.0], [3, 0, 3.2], [4, 0, 3.8], [4, 1, 4.8], [5, 0, 4.5], [5, 1, 5.4]].map(([bed, pets, h]) => ({ bed, pets, h }));
  const MEAN = jobs.reduce((s, j) => s + j.h, 0) / jobs.length;
  const LR = 0.6;
  const stump = (pred, f) => { const g = [0, 1].map((v) => { const m = jobs.filter((j) => f(j) === v); return m.reduce((s, j, _, arr) => s + (j.h - pred[jobs.indexOf(j)]) / arr.length, 0); }); return jobs.map((j) => g[f(j)]); };
  const p0 = jobs.map(() => MEAN);
  const t1 = stump(p0, (j) => (j.bed >= 3 ? 1 : 0)), p1 = p0.map((p, i) => p + LR * t1[i]);
  const t2 = stump(p1, (j) => j.pets), p2 = p1.map((p, i) => p + LR * t2[i]);
  const leaves1 = [t1[0], t1[jobs.findIndex((j) => j.bed >= 3)]], leaves2 = [t2[jobs.findIndex((j) => !j.pets)], t2[jobs.findIndex((j) => j.pets)]];
  const rmse = (p) => Math.sqrt(jobs.reduce((s, j, i) => s + (j.h - p[i]) ** 2, 0) / jobs.length);
  const predAt = (t) => {
    let p = p0;
    const k1 = ease(prog(t, T.adds, 0.9)); p = p.map((v, i) => lerp(v, p1[i], k1));
    const k2 = ease(prog(t, T.add2, 0.9)); p = p.map((v, i) => lerp(v, p2[i], k2));
    const k3 = prog(t, T.errors - 0.4, T.truth - T.errors + 0.4, clamp); p = p.map((v, i) => lerp(v, jobs[i].h, 1 - Math.pow(0.04, k3)));
    return p;
  };
  const fmt = (v) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}h`;

  function miniTree(ctx, x, y, s, a, col = C.tealDeep) {
    if (s <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(-20, 14); ctx.moveTo(0, -18); ctx.lineTo(20, 14); ctx.stroke();
    [[0, -18, C.teal], [-20, 14, C.peach], [20, 14, C.lavender]].forEach(([dx, dy, f]) => { ctx.beginPath(); ctx.arc(dx, dy, 10, 0, 6.28); ctx.fillStyle = f; ctx.fill(); });
    ctx.restore();
  }
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Gradient boosting', CX, 450, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    for (let i = 0; i < 7; i++) miniTree(ctx, 180 + i * 120, 720, 1.6 * pop(t, 0.6 + i * 0.4, 0.5), a);
    const e = lerp(700, 90, ease(prog(t, 0.6, 3.0)));
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.tile; roundRect(ctx, 190, 900, 700, 40, 20); ctx.fill(); ctx.fillStyle = C.salmon; roundRect(ctx, 190, 900, e, 40, 20); ctx.fill(); ctx.restore();
    text(ctx, 'error', 190, 870, { font: F.semi(30), color: C.salmonDeep, align: 'left', alpha: a });
    tile(ctx, 'learns from its mistakes', CX, 1040, { fill: C.lavender, color: C.ink, size: 36, alpha: a, scale: pop(t, T.mistakes - 0.6, 0.5) });
  }

  function chart(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), shrink = ease(prog(t, T.b6, 0.8));
    const b = { x: 70, y: 420, w: 940, h: lerp(760, 520, shrink) };
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -b.y - b.h / 2);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    text(ctx, 'The cleaning service', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: a, hops: [T.predict, T.strongest] });
    if (k < 0.9) return;
    const base = b.y + b.h - 90, sc = lerp(68, 44, shrink), BX = (i) => 140 + i * 65;
    const pred = predAt(t), showPred = prog(t, T.guess - 0.1, 0.6);
    const gapA = Math.max(win(t, T.off - 0.3, T.b3 + 0.3, 0.3), win(t, T.mist2 - 0.3, T.adds + 0.6, 0.3), win(t, T.left - 0.3, T.add2 + 0.6, 0.3), win(t, T.errors - 0.4, T.truth + 0.5, 0.3));
    jobs.forEach((j, i) => {
      const kb = E.back(prog(t, T.predict - 0.2 + i * 0.06, 0.6, clamp));
      if (kb <= 0) return;
      const h = j.h * sc * kb, x = BX(i);
      const hiPets = j.pets && win(t, T.pets - 0.2, T.add2 + 1, 0.3);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.blue; roundRect(ctx, x - 22, base - h, 44, h, 8); ctx.fill();
      if (hiPets > 0) { ctx.globalAlpha = a * hiPets; ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 5; roundRect(ctx, x - 22, base - h, 44, h, 8); ctx.stroke(); }
      ctx.restore();
      text(ctx, `${j.bed}`, x, base + 26, { font: F.monoBold(24), color: C.muted, alpha: a * prog(t, T.predict + 0.5, 0.4) });
      if (j.pets) E.dot(ctx, x, base + 54, 7, C.peachDeep, a * prog(t, T.predict + 0.5, 0.4));
      if (showPred > 0) {
        const py = base - pred[i] * sc;
        if (gapA > 0) strokeOn(ctx, [[x, py], [x, base - h]], 1, C.salmonDeep, 6, a * gapA);
        strokeOn(ctx, [[x - 30, py], [x + 30, py]], showPred, C.lavDeep, 7, a);
      }
      // Arrows: big houses took longer, small flats less.
      const up = win(t, T.big2 - 0.2, T.tiny - 0.2, 0.3), dn = win(t, T.small2 - 0.2, T.tiny - 0.2, 0.3);
      if (j.bed >= 3 && up > 0) arrow(ctx, x, base - h + 10, x, base - h - 50, C.salmonDeep, { k: up, width: 5, head: 14, alpha: a });
      if (j.bed < 3 && dn > 0) arrow(ctx, x, base - pred[i] * sc - 50, x, base - pred[i] * sc - 6, C.blueDeep, { k: dn, width: 5, head: 14, alpha: a * 0.9 });
    });
    text(ctx, 'bedrooms', 1000, base + 26, { font: F.mono(20), color: C.muted, align: 'right', alpha: a * prog(t, T.predict + 0.5, 0.4) * (1 - shrink) });
    text(ctx, 'pets', 1000, base + 54, { font: F.mono(20), color: C.peachDeep, align: 'right', alpha: a * prog(t, T.pets - 0.3, 0.4) * (1 - shrink) });
    tile(ctx, 'real hours', BX(11) + 10, base - 5.4 * sc - 40, { fill: C.blue, color: C.ink, size: 24, alpha: a * fadeOut(t, T.b2 + 1, 0.3), scale: pop(t, T.predict + 0.6, 0.4) });
    // Beat 2 labels.
    const b2a = a * fadeOut(t, T.b3 - 0.2, 0.3);
    tile(ctx, 'guess: 3 hours', BX(3), base - MEAN * sc - 50, { fill: C.lavender, color: C.ink, size: 28, alpha: b2a, scale: pop(t, T.three - 0.1, 0.5) });
    // Trees (top-right of the card).
    const treeBox = (q, leaves, t0, tAdd, cx) => {
      const kt = pop(t, t0, 0.6) * fadeOut(t, T.b5 - 0.2, 0.4);
      if (kt <= 0.01) return;
      const y = b.y + 150;
      ctx.save(); ctx.translate(cx, y); ctx.scale(kt, kt);
      tile(ctx, q, 0, 0, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: a });
      strokeOn(ctx, [[-20, 22], [-90, 70]], prog(t, t0 + 0.3, 0.3), C.tealDeep, 4, a);
      strokeOn(ctx, [[20, 22], [90, 70]], prog(t, t0 + 0.3, 0.3), C.tealDeep, 4, a);
      tile(ctx, fmt(leaves[0]), -100, 92, { fill: C.blue, color: C.ink, size: 28, alpha: a * prog(t, t0 + 0.6, 0.3) });
      tile(ctx, fmt(leaves[1]), 100, 92, { fill: C.salmonTint, color: C.salmonDeep, size: 28, alpha: a * prog(t, t0 + 0.6, 0.3) });
      ctx.restore();
      tile(ctx, `+ ${LR} ×`, cx - 190, y, { fill: C.surface, color: C.muted, size: 26, alpha: a * kt, scale: pop(t, tAdd - 0.2, 0.4) });
    };
    treeBox('bedrooms ≥ 3?', leaves1, T.tiny - 0.1, T.adds, 380);
    treeBox('pets?', leaves2, T.tiny2 - 0.1, T.add2, 780);
    tile(ctx, 'each tree fixes the last', CX, b.y + 290, { fill: C.lavender, color: C.ink, size: 28, alpha: a * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.fixes - 0.1, 0.5) });
    // Beat 5: many trees, falling error.
    const k5 = prog(t, T.b5 - 0.1, 0.4) * fadeOut(t, T.b6 - 0.2, 0.4);
    if (k5 > 0) {
      const n = Math.floor(lerp(2, 300, Math.pow(prog(t, T.hundred - 0.4, T.truth - T.hundred, clamp), 1.5)));
      for (let i = 0; i < Math.min(12, n); i++) miniTree(ctx, 150 + i * 52, b.y + 140, 0.9 * pop(t, T.b5 + i * 0.12, 0.4), a * k5);
      text(ctx, `× ${n} trees`, 940, b.y + 145, { font: F.monoBold(30), color: C.tealDeep, align: 'right', alpha: a * k5 * prog(t, T.hundred - 0.3, 0.3) });
      const e = rmse(pred) / rmse(p0);
      text(ctx, 'error', 150, b.y + 215, { font: F.semi(26), color: C.salmonDeep, align: 'left', alpha: a * k5 });
      ctx.save(); ctx.globalAlpha = a * k5; ctx.fillStyle = C.tile; roundRect(ctx, 230, b.y + 202, 700, 26, 13); ctx.fill(); ctx.fillStyle = C.salmon; roundRect(ctx, 230, b.y + 202, Math.max(26, 700 * e), 26, 13); ctx.fill(); ctx.restore();
    }
  }

  function lower(ctx, t) {
    const a = Math.min(prog(t, T.b6 + 0.2, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'Gradient boosting', CX, 1000, { font: F.semi(60), color: C.lavDeep, alpha: a * prog(t, T.gradient - 0.1, 0.4) });
    if (t > T.lots - 0.3) {
      const items = [[T.lots, 'small tree'], [T.lots + 0.5, '+'], [T.together - 0.5, 'small tree'], [T.together, '+ …'], [T.strongest - 0.3, '= strong model']];
      let x = 140;
      items.forEach(([t0, s], i) => {
        const fill = i === 4 ? C.teal : i % 2 ? null : C.tealTint;
        if (fill) { tile(ctx, s, x + (i === 4 ? 120 : 90), 1100, { fill, color: C.ink, size: 30, alpha: a * fadeOut(t, T.pricing - 0.3, 0.3), scale: pop(t, t0, 0.4) }); x += i === 4 ? 0 : 190; }
        else { text(ctx, s, x + 20, 1102, { font: F.semi(34), color: C.muted, alpha: a * prog(t, t0, 0.3) * fadeOut(t, T.pricing - 0.3, 0.3) }); x += 60; }
      });
    }
    [['pricing', T.pricing, 270], ['fraud', T.fraud, CX], ['forecasting', T.forecasting, 810]].forEach(([s, t0, x]) => tile(ctx, s, x, 1100, { fill: C.peach, color: C.ink, size: 34, alpha: a, scale: pop(t, t0 - 0.1, 0.5) }));
  }

  window.SCENE = {
    title: 'Gradient boosting',
    takeaway: 'Gradient boosting adds many small trees, each one fixing the mistakes left by the last.',
    section(t) {
      if (t < T.b2) return 'Gradient boosting';
      if (t < T.b3) return 'A first guess';
      if (t < T.b4) return 'Tree one';
      if (t < T.b5) return 'Tree two';
      if (t < T.b6) return 'Hundreds of trees';
      return 'Gradient boosting';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { mistakes: C.salmonDeep, errors: C.salmonDeep, tree: C.tealDeep, trees: C.tealDeep, gradient: C.lavDeep, boosting: C.lavDeep, bedrooms: C.tealDeep, pets: C.peachDeep, guess: C.lavDeep, average: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); chart(ctx, t); lower(ctx, t); },
  };
})();

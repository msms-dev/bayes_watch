// ROC curve and AUC: Monty helps a gym predict cancellations. Pastel Lab style.
// Script: video/scripts/roc-auc.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    scores: at('scores,'), monty: at("monty's"), risk: at('risk'), zero: at('zero'), one: at('one.'),
    b2: beat(2), line: at('line'), cancelled: at('cancelled'), top: at('top.'), stayed: at('stayed'), overlap: at('overlap'),
    b3: beat(3), threshold: at('threshold'), call: at('call.'), high: at('high'), miss: at('miss'), low: at('low'), catch_: at('catch'), loads: at('loads'),
    b4: beat(4), every: at('every', 37), plot: at('plot'), caught: at('caught'), bothered: at('bothered'), join: at('join'), roc: at('roc'),
    b5: beat(5), perfect: at('perfect'), coin: at('coin'), area: at('area'), auc: at('auc'), p85: at('085'),
    b6: beat(6), pick: at('pick'), stayer: at('stayer'), p85b: at('85%'), higher: at('higher'),
  };
  const seq = 'LLLSLLSLSLSSSSLSSSSS'.split('');
  const members = seq.map((c, i) => ({ leave: c === 'L', score: 0.95 - i * (0.9 / 19) }));
  const nL = 8, nS = 12;
  // ROC points as the threshold drops past each member.
  const roc = [[0, 0]]; { let tp = 0, fp = 0; members.forEach((m) => { if (m.leave) tp++; else fp++; roc.push([fp / nS, tp / nL]); }); }
  const MY = (i) => 560 + i * 29;

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'ROC and AUC', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const X = (v) => 260 + v * 560, Y = (v) => 1120 - v * 560;
    strokeOn(ctx, [[X(0), Y(1)], [X(0), Y(0)], [X(1), Y(0)]], prog(t, 0.2, 0.6), C.muted, 4, a);
    const k = prog(t, 0.6, 1.2);
    const pts = roc.map(([x, y]) => [X(x), Y(y)]);
    if (prog(t, 1.8, 0.8) > 0) { ctx.save(); ctx.globalAlpha = a * 0.35 * prog(t, 1.8, 0.8); ctx.beginPath(); ctx.moveTo(X(0), Y(0)); pts.forEach((p) => ctx.lineTo(...p)); ctx.lineTo(X(1), Y(0)); ctx.closePath(); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); }
    strokeOn(ctx, pts, k, C.tealDeep, 8, a);
  }

  function gym(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b6 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The gym', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.overlap, T.roc] });
    if (k < 0.9) return;
    // Intro: members get score tags.
    const ia = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (ia > 0) [0.82, 0.15, 0.47, 0.91, 0.08, 0.33].forEach((s, i) => {
      const x = 190 + i * 140, y = 760, kk = pop(t, T.risk - 0.6 + i * 0.15, 0.4);
      E.dot(ctx, x, y, 34 * kk, C.blue, ia);
      tile(ctx, s.toFixed(2), x, y + 80, { fill: s > 0.5 ? C.salmonTint : C.tealTint, color: s > 0.5 ? C.salmonDeep : C.tealDeep, size: 28, alpha: ia, scale: pop(t, T.risk + i * 0.15, 0.4) });
    });
    if (ia > 0) tile(ctx, 'risk score 0 → 1', CX, 960, { fill: C.peach, color: C.ink, size: 32, alpha: ia, scale: pop(t, T.zero - 0.2, 0.5) });
    if (t < T.b2 - 0.2) return;
    // The column of members by score.
    const colX = 230;
    strokeOn(ctx, [[colX, MY(0) - 30], [colX, MY(19) + 30]], prog(t, T.line - 0.2, 0.6), C.border, 4, a);
    text(ctx, 'score', colX, 535, { font: F.mono(22), color: C.muted, alpha: a * prog(t, T.line, 0.4) });
    text(ctx, 'high', colX - 70, MY(0), { font: F.mono(20), color: C.muted, alpha: a * prog(t, T.line, 0.4) });
    text(ctx, 'low', colX - 70, MY(19), { font: F.mono(20), color: C.muted, alpha: a * prog(t, T.line, 0.4) });
    // Threshold position (index between members).
    let th = -1; // none
    const thK = prog(t, T.threshold - 0.3, 0.4);
    let thIdx = 6.5;
    thIdx = lerp(thIdx, 1.5, ease(prog(t, T.high - 0.2, 0.8)));
    thIdx = lerp(thIdx, 14.5, ease(prog(t, T.low - 0.2, 0.9)));
    // Beat 4: the sweep from top to bottom.
    const sw = prog(t, T.plot - 0.5, T.join - T.plot + 0.4, clamp);
    if (t > T.b4 - 0.3) thIdx = lerp(-0.5, 19.5, sw);
    const showTh = Math.min(thK, fadeOut(t, T.b5 - 0.2, 0.4));
    if (showTh > 0) th = thIdx;
    members.forEach((m, i) => {
      const kk = back(prog(t, T.line + i * 0.06, 0.4, clamp));
      const called = th >= 0 && i < th;
      const col = t > (m.leave ? T.cancelled : T.stayed) - 0.2 ? (m.leave ? C.salmonDeep : C.tealDeep) : '#B3AEA4';
      E.dot(ctx, colX, MY(i), 12 * kk, col, a);
      if (called && showTh > 0) { ctx.save(); ctx.globalAlpha = a * showTh; ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(colX, MY(i), 17, 0, 6.28); ctx.stroke(); ctx.restore(); }
    });
    tile(ctx, 'cancelled', colX + 130, MY(2), { fill: C.salmonTint, color: C.salmonDeep, size: 26, alpha: a * fadeOut(t, T.b3, 0.3), scale: pop(t, T.cancelled, 0.4) });
    tile(ctx, 'stayed', colX + 110, MY(17), { fill: C.tealTint, color: C.tealDeep, size: 26, alpha: a * fadeOut(t, T.b3, 0.3), scale: pop(t, T.stayed, 0.4) });
    tile(ctx, 'overlap', colX + 120, MY(10), { fill: C.surface, color: C.ink, size: 26, alpha: a * fadeOut(t, T.b3, 0.3), scale: pop(t, T.overlap, 0.4) });
    if (showTh > 0) {
      const y = MY(0) + (th - 0.5) * 29 + 14.5;
      strokeOn(ctx, [[colX - 60, y], [colX + (t < T.b4 - 0.2 ? 150 : 60), y]], 1, C.peachDeep, 5, a * showTh, [10, 8]);
      // Counters (beat 3).
      const caught = members.filter((m, i) => m.leave && i < th).length, bothered = members.filter((m, i) => !m.leave && i < th).length;
      const ca = a * Math.min(showTh, fadeOut(t, T.b4 - 0.2, 0.3));
      if (ca > 0) {
        text(ctx, 'above the line gets a call', 640, 600, { font: F.semi(32), color: C.peachDeep, alpha: ca * prog(t, T.call - 0.5, 0.4) });
        text(ctx, `leavers caught: ${caught} of ${nL}`, 640, 720, { font: F.monoBold(36), color: C.salmonDeep, alpha: ca });
        text(ctx, `happy members called: ${bothered} of ${nS}`, 640, 800, { font: F.monoBold(32), color: C.tealDeep, alpha: ca });
        tile(ctx, 'miss lots of leavers', 640, 920, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: ca * fadeOut(t, T.low - 0.3, 0.3), scale: pop(t, T.miss, 0.5) });
        tile(ctx, 'call loads of happy members', 640, 920, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: ca, scale: pop(t, T.loads - 0.1, 0.5) });
      }
    }
    // ROC chart (beats 4–5).
    const ra = a * prog(t, T.b4 - 0.1, 0.5);
    if (ra > 0) {
      const L = 440, B = 1080, S = 520, X = (v) => L + v * S, Y = (v) => B - v * S;
      strokeOn(ctx, [[X(0), Y(1)], [X(0), Y(0)], [X(1), Y(0)]], prog(t, T.b4, 0.6), C.muted, 3, ra);
      text(ctx, 'happy members called →', X(0.5), B + 40, { font: F.semi(24), color: C.tealDeep, alpha: ra * prog(t, T.bothered - 0.4, 0.4) });
      ctx.save(); ctx.translate(L - 30, Y(0.5)); ctx.rotate(-Math.PI / 2); text(ctx, 'leavers caught →', 0, 0, { font: F.semi(24), color: C.salmonDeep, alpha: ra * prog(t, T.caught - 0.4, 0.4) }); ctx.restore();
      const n = t > T.b4 - 0.3 ? Math.max(0, Math.min(20, Math.floor(th))) : 0;
      // Perfect and coin-flip references.
      strokeOn(ctx, [[X(0), Y(0)], [X(0), Y(1)], [X(1), Y(1)]], prog(t, T.perfect - 0.1, 0.8), C.lavDeep, 5, ra, [12, 10]);
      tile(ctx, 'perfect', X(0.2), Y(1) - 30, { fill: C.lavender, color: C.ink, size: 24, alpha: ra, scale: pop(t, T.hugs ?? T.perfect + 0.6, 0.4) });
      strokeOn(ctx, [[X(0), Y(0)], [X(1), Y(1)]], prog(t, T.coin - 0.1, 0.7), C.muted, 4, ra, [10, 10]);
      tile(ctx, 'coin flip', X(0.75), Y(0.62), { fill: C.surface, color: C.muted, size: 24, alpha: ra, scale: pop(t, T.coin + 0.3, 0.4) });
      const fk = prog(t, T.area - 0.2, 0.8);
      const pts = roc.slice(0, (t > T.b5 ? 21 : n + 1)).map(([x, y]) => [X(x), Y(y)]);
      if (fk > 0) { ctx.save(); ctx.globalAlpha = ra * 0.35 * fk; ctx.beginPath(); ctx.moveTo(X(0), Y(0)); roc.forEach(([x, y]) => ctx.lineTo(X(x), Y(y))); ctx.lineTo(X(1), Y(0)); ctx.closePath(); ctx.fillStyle = C.teal; ctx.fill(); ctx.restore(); }
      if (pts.length > 1) strokeOn(ctx, pts, 1, C.tealDeep, 7, ra);
      if (t < T.b5) pts.forEach(([x, y]) => E.dot(ctx, x, y, 7, C.tealDeep, ra));
      tile(ctx, 'ROC curve', X(0.55), Y(0.3), { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: ra * fadeOut(t, T.area - 0.3, 0.3), scale: pop(t, T.roc - 0.1, 0.5) });
      tile(ctx, 'AUC = 0.85', X(0.55), Y(0.3), { fill: C.teal, color: C.ink, size: 40, alpha: ra, scale: pop(t, T.p85 - 0.2, 0.5) * (1 + 0.08 * win(t, T.p85, T.p85 + 1, 0.3)) });
      text(ctx, 'area under the curve', X(0.55), Y(0.15), { font: F.semi(26), color: C.tealDeep, alpha: ra * prog(t, T.area, 0.4) });
    }
  }

  function meaning(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'What AUC means', CX, 450, { font: F.semi(70), color: C.lavDeep, alpha: a });
    const pair = (x, label, score, fill, deep, t0) => {
      const k = pop(t, t0, 0.6);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x, 650); ctx.scale(k, k);
      card(ctx, -180, -110, 360, 220, { alpha: a });
      E.dot(ctx, 0, -40, 30, deep, a);
      text(ctx, label, 0, 20, { font: F.semi(30), color: deep, alpha: a });
      text(ctx, `score ${score}`, 0, 70, { font: F.monoBold(30), color: C.ink, alpha: a });
      ctx.restore();
    };
    pair(300, 'a leaver', '0.71', C.salmonTint, C.salmonDeep, T.pick);
    pair(780, 'a stayer', '0.44', C.tealTint, C.tealDeep, T.stayer - 0.2);
    tick(ctx, 300, 800, prog(t, T.higher - 0.4, 0.5), 1.2, a, C.tealDeep);
    text(ctx, 'higher', 300, 850, { font: F.semi(28), color: C.tealDeep, alpha: a * prog(t, T.higher - 0.4, 0.4) });
    // 100 random pairs.
    const kg = prog(t, T.p85b - 0.6, 1.4);
    if (kg > 0) {
      for (let i = 0; i < 100; i++) { const x = 140 + (i % 20) * 28, y = 940 + Math.floor(i / 20) * 28, on = i / 100 < kg; if (!on) continue; ctx.save(); ctx.globalAlpha = a; roundRect(ctx, x - 10, y - 10, 20, 20, 4); ctx.fillStyle = i < 85 ? C.teal : C.salmon; ctx.fill(); ctx.restore(); }
      text(ctx, '85 of 100 pairs', 840, 1000, { font: F.monoBold(34), color: C.tealDeep, alpha: a * prog(t, T.p85b + 0.5, 0.4) });
    }
    montyAt(ctx, t, 930, 1110, 100, T.p85b, { alpha: a, hops: [T.higher] });
  }

  window.SCENE = {
    title: 'ROC and AUC',
    takeaway: 'AUC is the chance the model scores a real case above a non-case.',
    section(t) {
      if (t < T.b2) return 'ROC and AUC';
      if (t < T.b3) return 'The scores';
      if (t < T.b4) return 'A threshold';
      if (t < T.b5) return 'The ROC curve';
      if (t < T.b6) return 'AUC';
      return 'What it means';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { threshold: C.peachDeep, cancelled: C.salmonDeep, leavers: C.salmonDeep, leaver: C.salmonDeep, stayed: C.tealDeep, stayers: C.tealDeep, stayer: C.tealDeep, roc: C.tealDeep, curve: C.tealDeep, auc: C.tealDeep, area: C.tealDeep, score: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); gym(ctx, t); meaning(ctx, t); },
  };
})();

// Transformers: Monty helps a furniture shop's support desk. Pastel Lab style.
// Script: video/scripts/transformers.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, back, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    around: at('around'), monty: at("monty's"), writes: at('writes:'), torn: at('torn.'),
    b2: beat(2), it: at('it', 12.8), sofa: at('sofa,', 13.5), cushion: at('cushion?'), context: at('context.'), look: at('look', 18.8),
    b3: beat(3), attention: at('attention'), every: at('every', 23), asks: at('asks'), relevant: at('relevant'), scores: at('scores'), hardest: at('hardest'), sofa3: at('sofa.', 31),
    b4: beat(4), blends: at('blends'), carries: at('carries'), cushion4: at('cushion', 37.5), every4: at('every', 39), parallel: at('parallel.'),
    b5: beat(5), stacks: at('stacks'), early: at('early'), later: at('later'), complaint: at('complaint'),
    b6: beat(6), sort: at('sort'), spot: at('spot'), draft: at('draft'), gpt: at('gpt.'), tT: at('t', 60.5),
  };
  const W = ['The', 'sofa', 'arrived', 'with', 'the', 'cushion,', 'but', 'it', 'was', 'torn.'];
  const IT = 7, SOFA = 1, CUSH = 5;
  const score = [0.02, 0.25, 0.04, 0.02, 0.02, 0.55, 0.03, 0.04, 0.01, 0.02];
  const colOf = (i) => (i === CUSH ? C.peach : i === SOFA ? C.lavender : C.tile);
  // Two-line sentence layout (beats 1–2).
  const linePos = (() => { const out = []; let x = 0, row = 0; const widths = W.map((w) => w.length * 26 + 50); widths.forEach((w, i) => { if (i === 5) { row = 1; x = 0; } out.push([x + w / 2, row]); x += w + 14; }); const rowW = [0, 1].map((r) => { const idx = out.map((p, i) => [p, i]).filter(([p]) => p[1] === r).map(([, i]) => i); const last = idx[idx.length - 1]; return out[last][0] + widths[last] / 2; }); return out.map(([x, r]) => [CX - rowW[r] / 2 + x, 760 + r * 120]); })();
  const LX = 300, RX = 760, RY = (i) => 565 + i * 58;

  function chip(ctx, w, x, y, fill, a, size = 36, glow = 0) {
    if (a <= 0) return;
    ctx.save(); if (glow > 0) { ctx.shadowColor = C.teal; ctx.shadowBlur = 26 * glow; }
    tile(ctx, w, x, y, { fill, color: C.ink, size, alpha: a }); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Transformers', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const ws = ['what', 'does', 'this', 'word', 'mean?'], xs = ws.map((_, i) => 180 + i * 180);
    ws.forEach((w, i) => chip(ctx, w, xs[i], 900, i === 3 ? C.teal : C.tile, a * pop(t, 0.3 + i * 0.1, 0.4), 40));
    ws.forEach((_, i) => { if (i === 3) return; const h = 120 + Math.abs(i - 3) * 50; strokeOn(ctx, quad ? Array.from({ length: 21 }, (_, s) => { const u = s / 20; return quad([xs[3], 860], [(xs[3] + xs[i]) / 2, 860 - h], [xs[i], 860], u); }) : [], prog(t, T.around - 0.8 + i * 0.1, 0.6), C.tealDeep, 4, a); });
  }

  function desk(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The furniture shop · support', 190, 475, { font: F.semi(38), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.torn, T.complaint, T.tT] });
    if (k < 0.9) return;
    // Beats 1–2: the message.
    const ma = a * fadeOut(t, T.b3 - 0.2, 0.4);
    if (ma > 0) {
      const nType = Math.round(10 * prog(t, T.writes + 0.5, T.torn - T.writes, clamp));
      ctx.save(); ctx.globalAlpha = ma * prog(t, T.writes - 0.3, 0.3); ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, 120, 650, 840, 330, 30); ctx.fill(); ctx.stroke(); ctx.restore();
      text(ctx, 'customer message', 160, 620, { font: F.mono(24), color: C.muted, align: 'left', alpha: ma * prog(t, T.writes - 0.3, 0.3) });
      W.forEach((w, i) => {
        if (i >= nType) return;
        const [x, y] = linePos[i];
        const g = i === IT ? win(t, T.it - 0.2, T.b3, 0.3) : 0;
        const fill = t > T.b2 && (i === SOFA || i === CUSH) ? colOf(i) : i === IT && g > 0 ? C.teal : C.tile;
        chip(ctx, w, x, y, fill, ma, 40, g);
      });
      // Question arcs from "it".
      [[SOFA, T.sofa], [CUSH, T.cushion]].forEach(([j, t0]) => {
        const [x0, y0] = linePos[IT], [x1, y1] = linePos[j];
        strokeOn(ctx, Array.from({ length: 21 }, (_, s) => quad([x0, y0 - 35], [(x0 + x1) / 2, Math.min(y0, y1) - 200], [x1, y1 - 35], s / 20)), prog(t, t0 - 0.3, 0.6), C.tealDeep, 5, ma);
        tile(ctx, '?', (x0 + x1) / 2, Math.min(y0, y1) - 130, { fill: C.surface, color: C.tealDeep, size: 30, alpha: ma, scale: pop(t, t0, 0.4) });
      });
      tile(ctx, 'context', CX, 1060, { fill: C.lavender, color: C.ink, size: 32, alpha: ma, scale: pop(t, T.context - 0.2, 0.5) });
    }
    // Beats 3–4: two columns.
    const ca = a * Math.min(prog(t, T.b3, 0.4), fadeOut(t, T.b5 - 0.2, 0.4));
    if (ca > 0) {
      const allK = win(t, T.every - 0.2, T.scores - 0.2, 0.4);
      if (allK > 0) W.forEach((_, i) => W.forEach((_, j) => strokeOn(ctx, [[LX + 70, RY(i)], [RX - 80, RY(j)]], 1, C.border, 2, ca * allK)));
      const sk = prog(t, T.scores - 0.3, 0.7);
      if (sk > 0) W.forEach((_, j) => {
        const w = score[j], hot = (j === CUSH ? win(t, T.hardest - 0.2, T.b5, 0.3) : 0) + (j === SOFA ? win(t, T.sofa3 - 0.3, T.b5, 0.3) : 0);
        strokeOn(ctx, [[LX + 70, RY(IT)], [RX - 80, RY(j)]], sk, hot > 0 ? C.tealDeep : C.lavender, 1.5 + w * 28, ca);
        ctx.save(); ctx.globalAlpha = ca * sk; ctx.fillStyle = C.tile; roundRect(ctx, RX + 90, RY(j) - 9, 140, 18, 9); ctx.fill(); ctx.fillStyle = j === CUSH ? C.peachDeep : j === SOFA ? C.lavDeep : C.blueDeep; roundRect(ctx, RX + 90, RY(j) - 9, Math.max(10, 140 * w / 0.55), 18, 9); ctx.fill(); ctx.restore();
      });
      // Flow of meaning into "it" (beat 4).
      const fk = prog(t, T.blends - 0.2, 2.0, clamp);
      if (fk > 0 && fk < 1) [[CUSH, C.peachDeep, 0], [CUSH, C.peachDeep, 0.3], [SOFA, C.lavDeep, 0.15]].forEach(([j, col, off]) => { const u = clamp((fk - off) / 0.7); if (u > 0 && u < 1) E.dot(ctx, lerp(RX - 80, LX + 70, u), lerp(RY(j), RY(IT), u), 11, col, ca); });
      const par = win(t, T.every4 - 0.2, T.b5, 0.3);
      if (par > 0) W.forEach((_, i) => { const u = ((t * 0.8 + i * 0.13) % 1); const j = (i + 3) % 10; E.dot(ctx, lerp(RX - 80, LX + 70, u), lerp(RY(j), RY(i), u), 6, C.teal, ca * par); });
      W.forEach((w, i) => {
        const kL = pop(t, T.b3 + 0.1 + i * 0.03, 0.4), kR = pop(t, T.b3 + 0.3 + i * 0.03, 0.4);
        let fillL = i === IT ? C.teal : C.tile;
        if (i === IT && t > T.carries - 0.5) fillL = C.peach;
        ctx.save(); ctx.globalAlpha = ca; ctx.translate(LX, RY(i)); ctx.scale(kL, kL); chip(ctx, w, 0, 0, fillL, 1, 30, i === IT ? 0.6 : 0); ctx.restore();
        ctx.save(); ctx.globalAlpha = ca; ctx.translate(RX, RY(i)); ctx.scale(kR, kR); chip(ctx, w, 0, 0, colOf(i), 1, 30); ctx.restore();
      });
      text(ctx, 'asks', LX, 540 - 10, { font: F.mono(22), color: C.muted, alpha: ca * prog(t, T.asks - 0.2, 0.3) });
      text(ctx, 'answers', RX, 540 - 10, { font: F.mono(22), color: C.muted, alpha: ca * prog(t, T.asks - 0.2, 0.3) });
      tile(ctx, 'how relevant are you to me?', CX, 1145, { fill: C.lavender, color: C.ink, size: 28, alpha: ca * fadeOut(t, T.b4 - 0.2, 0.3), scale: pop(t, T.relevant - 0.2, 0.5) });
      tile(ctx, '"it" now carries some cushion', CX, 1145, { fill: C.peach, color: C.ink, size: 28, alpha: ca * fadeOut(t, T.every4 - 0.3, 0.3), scale: pop(t, T.carries - 0.1, 0.5) });
      tile(ctx, 'every word, all at once', CX, 1145, { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: ca, scale: pop(t, T.every4, 0.5) });
    }
    // Beat 5: layers.
    const la = a * Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (la > 0) {
      const rows = [1100, 970, 840, 710], xs = W.map((_, i) => 135 + i * 90);
      rows.forEach((y, r) => {
        const kr = prog(t, T.stacks - 0.2 + r * 0.25, 0.5);
        if (kr <= 0) return;
        text(ctx, `layer ${r + 1}`, 110, y - 52, { font: F.mono(20), color: C.muted, align: 'left', alpha: la * kr });
        // Arcs: short in early layers, long in later ones.
        const span = r < 2 ? 1 : 4, ka = r < 2 ? prog(t, T.early - 0.2, 0.6) : prog(t, T.later - 0.2, 0.6);
        for (let i = 0; i + span < W.length; i += r < 2 ? 1 : 2) strokeOn(ctx, Array.from({ length: 13 }, (_, s) => quad([xs[i], y - 22], [(xs[i] + xs[i + span]) / 2, y - 22 - span * 18 - 14], [xs[i + span], y - 22], s / 12)), ka, r < 2 ? C.blueDeep : C.lavDeep, 2.5, la * kr);
        W.forEach((w, i) => { ctx.save(); ctx.globalAlpha = la * kr; roundRect(ctx, xs[i] - 40, y - 14, 80, 28, 8); ctx.fillStyle = colOf(i) === C.tile ? '#EFECE4' : colOf(i); ctx.fill(); ctx.restore(); text(ctx, w.replace(/[,.]/g, ''), xs[i], y + 1, { font: F.mono(17), color: C.ink, alpha: la * kr }); });
      });
      tile(ctx, 'nearby words', 860, 1100 - 62, { fill: C.blue, color: C.ink, size: 24, alpha: la, scale: pop(t, T.early, 0.4) });
      tile(ctx, 'bigger picture', 860, 710 - 62, { fill: C.lavender, color: C.ink, size: 24, alpha: la, scale: pop(t, T.later, 0.4) });
      tile(ctx, 'complaint: damage', CX, 545, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: la, scale: pop(t, T.complaint - 0.2, 0.5) });
    }
    // Beat 6: use it.
    const ua = a * prog(t, T.b6, 0.4);
    if (ua > 0) {
      [['sort messages', T.sort, 600], ['spot complaints', T.spot, 700], ['draft replies', T.draft, 800]].forEach(([s, t0, y]) => tile(ctx, s, CX, y, { fill: C.tealTint, color: C.tealDeep, size: 38, alpha: ua, scale: pop(t, t0 - 0.1, 0.5) }));
      const kg = prog(t, T.gpt - 1.2, 0.5);
      if (kg > 0) { ['G', 'P', 'T'].forEach((c, i) => { const hi = c === 'T' && t > T.tT - 0.3; text(ctx, c, CX - 130 + i * 130, 980, { font: F.monoBold(150), color: hi ? C.tealDeep : C.muted, alpha: ua * kg, glow: hi ? 30 : 0 }); }); text(ctx, 'transformer', CX + 130, 1100, { font: F.semi(32), color: C.tealDeep, alpha: ua * prog(t, T.tT - 0.2, 0.4) }); }
    }
  }

  window.SCENE = {
    title: 'Transformers',
    takeaway: 'Attention lets every word look at every other word, and borrow meaning from the ones that matter.',
    section(t) {
      if (t < T.b2) return 'Transformers';
      if (t < T.b3) return 'Which "it"?';
      if (t < T.b4) return 'Attention';
      if (t < T.b5) return 'Blend';
      if (t < T.b6) return 'Layers';
      return 'Use it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { attention: C.tealDeep, cushion: C.peachDeep, sofa: C.lavDeep, transformer: C.tealDeep, layers: C.lavDeep, relevant: C.tealDeep, complaint: C.salmonDeep, parallel: C.tealDeep, t: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); desk(ctx, t); },
  };
})();

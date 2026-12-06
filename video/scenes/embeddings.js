// Embeddings: Monty helps a meal kit company suggest dishes. Pastel Lab style.
// Script: video/scripts/embeddings.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, circlePts, cross, montyAt, back, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    pasta: at('pasta'), salad: at('salad?'), monty: at("monty's"), dishes: at('dishes'), love: at('love.'),
    b2: beat(2), letters: at('letters.'), lasagne: at('lasagne'), lassi: at('lassi'), similar: at('similar,'), nothing: at('nothing'), better: at('better'),
    b3: beat(3), position: at('position'), two: at('two', 25), spicy: at('spicy,'), hearty: at('hearty.'), curry: at('curry'), saladB: at('salad,', 30), numbers: at('numbers,'), embedding: at('embedding.'),
    b4: beat(4), drift: at('drift'), lasagne2: at('lasagne', 41), pad: at('pad'), nearby: at('nearby'),
    b5: beat(5), hundreds: at('hundreds,'), automatically: at('automatically,'), nobody: at('nobody'), comfort: at('comfort'), summer: at('summer'),
    b6: beat(6), katsu: at('katsu'), nearest: at('nearest'), search: at('search,'), recs: at('recommendations,'), language: at('language'),
  };
  const D = {
    curry: [0.85, 0.75, C.salmon], katsu: [0.68, 0.82, C.salmon], chilli: [0.92, 0.58, C.salmon], tacos: [0.74, 0.42, C.peach],
    pizza: [0.3, 0.78, C.peach], pasta: [0.22, 0.7, C.peach], 'pasta bake': [0.34, 0.88, C.peach], soup: [0.18, 0.48, C.blue],
    salad: [0.12, 0.15, C.greenFill], 'poke bowl': [0.3, 0.08, C.greenFill], lasagne: [0.55, 0.36, C.lavender], 'pad thai': [0.44, 0.24, C.lavender],
  };
  const MOVE = { lasagne: [[0.42, 0.84], () => T.lasagne2 - 0.2], 'pad thai': [[0.76, 0.52], () => T.pad - 0.2] };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Embeddings', CX, 450, { font: F.semi(110), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const m = ease(prog(t, T.pasta - 0.3, 1.0)), s = ease(prog(t, T.salad - 0.2, 1.0));
    tile(ctx, 'pizza', lerp(260, 430, m), 760, { fill: C.peach, color: C.ink, size: 50, alpha: a, scale: pop(t, 0.3, 0.5) });
    tile(ctx, 'pasta', lerp(820, 640, m), 760, { fill: C.peach, color: C.ink, size: 50, alpha: a, scale: pop(t, 0.5, 0.5) });
    tile(ctx, 'salad', CX, lerp(940, 1080, s), { fill: C.greenFill, color: C.greenDeep, size: 50, alpha: a, scale: pop(t, 0.7, 0.5) });
    tile(ctx, 'similar', CX, 660, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a, scale: pop(t, T.pasta + 0.6, 0.5) });
  }

  const P = { l: 170, r: 960, t: 570, b: 1100 };
  const X = (v) => P.l + v * (P.r - P.l), Y = (v) => P.b - v * (P.b - P.t);
  const posAt = (name, t) => { const [x, y] = D[name]; const mv = MOVE[name]; if (!mv) return [x, y]; const k = ease(prog(t, mv[1](), 1.0)); return [lerp(x, mv[0][0], k), lerp(y, mv[0][1], k)]; };

  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The meal kit company', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.love, T.embedding, T.nearest] });
    if (k < 0.9) return;
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ia > 0) ['curry', 'salad', 'lasagne', 'pad thai', 'pizza', 'soup'].forEach((n, i) => tile(ctx, n, 240 + (i % 3) * 300, 700 + Math.floor(i / 3) * 140, { fill: D[n][2], color: C.ink, size: 36, alpha: ia, scale: pop(t, T.dishes - 0.4 + i * 0.1, 0.4) }));
    if (ia > 0) { const kh = pop(t, T.love - 0.2, 0.5); if (kh > 0.01) { ctx.save(); ctx.globalAlpha = ia; ctx.translate(CX, 1040); ctx.scale(kh * 2, kh * 2); ctx.fillStyle = C.salmon; ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-30, -6, -16, -30, 0, -14); ctx.bezierCurveTo(16, -30, 30, -6, 0, 14); ctx.fill(); ctx.restore(); } }
    // Beat 2: just letters.
    const la = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (la > 0) {
      text(ctx, 'to a computer: just letters', CX, 560, { font: F.semi(32), color: C.muted, alpha: la * prog(t, T.letters - 0.6, 0.4) });
      [['lasagne', 720, T.lasagne], ['lassi', 880, T.lassi]].forEach(([w, y, t0]) => {
        const n = Math.round(w.length * prog(t, t0 - 0.2, 0.6, clamp));
        ctx.save(); ctx.font = F.monoBold(96); const cw = ctx.measureText('m').width; ctx.restore();
        const x0 = CX - (7 * cw) / 2;
        for (let i = 0; i < n; i++) { const hi = i < 3 && t > T.similar - 0.3; if (hi) { ctx.save(); ctx.globalAlpha = la; ctx.fillStyle = C.tealTint; roundRect(ctx, x0 + i * cw - 4, y - 60, cw + 8, 118, 10); ctx.fill(); ctx.restore(); } text(ctx, w[i], x0 + i * cw + cw / 2, y, { font: F.monoBold(96), color: hi ? C.tealDeep : C.ink, alpha: la }); }
      });
      cross(ctx, 880, 1010, prog(t, T.nothing - 0.2, 0.5), 1.2, la);
      text(ctx, 'taste nothing alike', 560, 1012, { font: F.semi(36), color: C.salmonDeep, alpha: la * prog(t, T.nothing, 0.4) });
    }
    // The map (beats 3, 4, 6).
    const ma = a * Math.min(prog(t, T.b3, 0.4), Math.max(fadeOut(t, T.b5 - 0.2, 0.4), prog(t, T.b6 - 0.2, 0.5)));
    if (ma > 0) {
      strokeOn(ctx, [[P.l, P.t - 20], [P.l, P.b], [P.r + 10, P.b]], prog(t, T.position - 0.2, 0.8), C.muted, 3, ma);
      text(ctx, 'spicier →', (P.l + P.r) / 2, P.b + 42, { font: F.semi(30), color: C.salmonDeep, alpha: ma * prog(t, T.spicy - 0.2, 0.4) });
      ctx.save(); ctx.translate(P.l - 40, (P.t + P.b) / 2); ctx.rotate(-Math.PI / 2); text(ctx, 'heartier →', 0, 0, { font: F.semi(30), color: C.peachDeep, alpha: ma * prog(t, T.hearty - 0.2, 0.4) }); ctx.restore();
      // Clusters (beat 4).
      const ck = prog(t, T.nearby - 0.3, 0.8);
      if (ck > 0) [[0.3, 0.8, 0.17, 0.12, C.peach], [0.8, 0.65, 0.16, 0.2, C.salmon], [0.24, 0.18, 0.16, 0.09, C.greenFill]].forEach(([x, y, rx, ry, f]) => { ctx.save(); ctx.globalAlpha = ma * ck * 0.3; ctx.beginPath(); ctx.ellipse(X(x), Y(y), rx * (P.r - P.l), ry * (P.b - P.t), 0, 0, 6.28); ctx.fillStyle = f; ctx.fill(); ctx.restore(); });
      Object.keys(D).forEach((n, i) => {
        const t0 = n === 'curry' ? T.curry : n === 'salad' ? T.saladB : T.saladB + 0.8 + i * 0.08;
        const kd = back(prog(t, t0 - 0.2, 0.5, clamp));
        if (kd <= 0) return;
        const [x, y] = posAt(n, t), fill = D[n][2];
        const hl = n === 'katsu' ? win(t, T.katsu - 0.3, E.duration, 0.3) : 0;
        E.dot(ctx, X(x), Y(y), 14 * kd * (1 + 0.4 * hl), fill === C.greenFill ? C.greenDeep : fill === C.salmon ? C.salmonDeep : fill === C.peach ? C.peachDeep : fill === C.blue ? C.blueDeep : C.lavDeep, ma);
        text(ctx, n === 'katsu' ? 'katsu curry' : n, X(x) + 20, Y(y) - 2, { font: F.semi(26), color: C.ink, align: 'left', alpha: ma * clamp(kd) });
      });
      const kc = pop(t, T.numbers - 0.1, 0.5) * fadeOut(t, T.b4, 0.3);
      tile(ctx, 'curry = (0.85, 0.75)', X(0.72), Y(0.16), { fill: C.lavender, color: C.ink, size: 30, alpha: ma, scale: kc });
      tile(ctx, 'an embedding', X(0.72), Y(0.16) + 60, { fill: C.lavDeep, color: C.surface, size: 28, alpha: ma * fadeOut(t, T.b4, 0.3), scale: pop(t, T.embedding - 0.2, 0.5) });
      tile(ctx, 'nearby = similar', X(0.75), Y(0.1), { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: ma * fadeOut(t, T.b5 - 0.2, 0.3), scale: pop(t, T.nearby, 0.5) });
      // Beat 6: nearest neighbours of katsu curry.
      const kn = prog(t, T.nearest - 0.3, 0.8);
      if (kn > 0) { const [x, y] = posAt('katsu', t); ctx.save(); ctx.globalAlpha = ma; ctx.setLineDash([12, 8]); ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X(x), Y(y), 170 * ease(kn), 0, 6.28); ctx.stroke(); ctx.restore(); }
      if (t > T.katsu - 0.3) { const [x, y] = posAt('katsu', t); tile(ctx, 'loved ♥', X(x) - 20, Y(y) - 50, { fill: C.salmonTint, color: C.salmonDeep, size: 26, alpha: ma, scale: pop(t, T.katsu, 0.5) }); }
    }
    // Beat 5: many dimensions.
    const da = a * Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.3, 0.4));
    if (da > 0) {
      const cx = CX, cy = 830;
      for (let i = 0; i < 18; i++) { const q = (i / 18) * 6.283; arrow(ctx, cx, cy, cx + Math.cos(q) * 260, cy + Math.sin(q) * 220, i < 2 ? C.tealDeep : C.lavender, { k: prog(t, T.b5 + 0.4 + i * 0.08, 0.4), width: 4, head: 14, alpha: da }); }
      E.dot(ctx, cx, cy, 16, C.salmonDeep, da);
      const nums = '[0.68, 0.82, 0.12, −0.40, 0.91, 0.05, −0.33, … ]';
      const n = Math.round(nums.length * prog(t, T.hundreds - 0.3, 1.4, clamp));
      text(ctx, 'katsu curry', CX, 540, { font: F.semi(34), color: C.salmonDeep, alpha: da });
      text(ctx, nums.slice(0, n), CX, 590, { font: F.mono(30), color: C.ink, alpha: da });
      tile(ctx, 'hundreds of numbers', CX, 1110, { fill: C.lavender, color: C.ink, size: 30, alpha: da, scale: pop(t, T.automatically - 0.3, 0.5) });
      tile(ctx, 'comfort food?', cx - 280, cy - 150, { fill: C.peach, color: C.ink, size: 28, alpha: da, scale: pop(t, T.comfort - 0.1, 0.5) });
      tile(ctx, 'summer dinner?', cx + 250, cy + 220, { fill: C.greenFill, color: C.greenDeep, size: 28, alpha: da, scale: pop(t, T.summer - 0.1, 0.5) });
    }
    const ua = a * prog(t, T.search - 0.3, 0.4);
    if (ua > 0) { ctx.save(); ctx.globalAlpha = ua * 0.92; ctx.fillStyle = C.surface; roundRect(ctx, 90, 1020, 900, 140, 20); ctx.fill(); ctx.restore(); [['search', T.search, 250], ['recommendations', T.recs, 540], ['language models', T.language, 830]].forEach(([s, t0, x]) => tile(ctx, s, x, 1090, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: ua, scale: pop(t, t0 - 0.1, 0.5) })); }
  }

  window.SCENE = {
    title: 'Embeddings',
    takeaway: 'An embedding turns things into numbers, so nearby means similar.',
    section(t) {
      if (t < T.b2) return 'Embeddings';
      if (t < T.b3) return 'Just letters';
      if (t < T.b4) return 'A flavour map';
      if (t < T.b5) return 'Nearby = similar';
      if (t < T.b6) return 'Many dimensions';
      return 'Use it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { embedding: C.lavDeep, embeddings: C.lavDeep, map: C.tealDeep, nearby: C.tealDeep, similar: C.tealDeep, spicy: C.salmonDeep, hearty: C.peachDeep, numbers: C.lavDeep, neighbours: C.tealDeep, letters: C.muted },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); },
  };
})();

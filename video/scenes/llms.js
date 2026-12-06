// Large language models: Monty helps a travel agency draft replies. Pastel Lab style.
// Script: video/scripts/llms.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, montyAt, back, arrow, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    one: at('one', 3), time: at('time.'), monty: at("monty's"), draft: at('draft'),
    b2: beat(2), asks: at('asks:'), may: at('may?'), reads: at('reads'), predicts: at('predicts'), yes: at('yes.'), adds: at('adds'), lisbon: at('lisbon.', 22), is: at('is.', 24), usually: at('usually.', 26),
    b3: beat(3), possible: at('possible'), after: at('after'), warm: at('warm', 34), sunny: at('sunny'), cold: at('cold'), picks: at('picks'), randomness: at('randomness.'),
    b4: beat(4), trained: at('trained'), huge: at('huge'), guess: at('guess'), billions: at('billions'), grammar: at('grammar,'), facts: at('facts,'), talk: at('talk.'),
    b5: beat(5), sounds: at('sounds'), checked: at('checked.'), confidently: at('confidently'), check: at('check', 66), dates: at('dates.'),
    b6: beat(6), large: at('large', 70), predictor: at('predictor,'), real: at('real', 75.5),
  };
  function bubble(ctx, s, x, y, w, fill, a, align = 'left', size = 36) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; roundRect(ctx, x, y, w, size + 50, 26); ctx.fill(); ctx.restore();
    text(ctx, s, align === 'left' ? x + 30 : x + w - 30, y + (size + 50) / 2 + 2, { font: F.semi(size), color: C.ink, align, alpha: a });
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Large language', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'models', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    const ws = ['One', 'word', 'at', 'a', 'time.'];
    ctx.save(); ctx.font = F.semi(56); const tws = ws.map((w) => ctx.measureText(w).width); ctx.restore();
    let x = CX - (tws.reduce((s, v) => s + v + 76, 0) - 76) / 2;
    ws.forEach((w, i) => { const k = pop(t, T.one - 0.1 + i * 0.18, 0.4); if (k > 0.01) tile(ctx, w, x + tws[i] / 2, 830, { fill: C.tealTint, color: C.tealDeep, size: 56, scale: k, alpha: a }); x += tws[i] + 76; });
    // A blinking cursor before the words arrive.
    if (t < T.one && Math.floor(t * 2.5) % 2 === 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.tealDeep; ctx.fillRect(190, 790, 8, 80); ctx.restore(); }
  }

  function agency(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The travel agency', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.yes, T.check, T.real] });
    if (k < 0.9) return;
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ia > 0) ['Is Lisbon warm in May?', 'Can I bring my dog?', 'Any deals in June?'].forEach((s, i) => bubble(ctx, s, 120, 580 + i * 140, 620, C.peach, ia * pop(t, T.draft - 0.4 + i * 0.2, 0.4), 'left', 32));
    if (ia > 0) tile(ctx, 'draft replies', 830, 1080, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: ia, scale: pop(t, T.draft, 0.5) });
    // Beat 2: next word, again and again.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      const q = 'Is Lisbon warm in May?', nq = Math.round(q.length * prog(t, T.asks + 0.6, T.may - T.asks, clamp));
      bubble(ctx, q.slice(0, Math.max(1, nq)), 110, 540, 560, C.peach, b2 * prog(t, T.asks - 0.2, 0.3), 'left', 36);
      // The model.
      const km = pop(t, T.reads - 0.6, 0.6);
      if (km > 0.01) { ctx.save(); ctx.translate(CX, 790); ctx.scale(km, km); card(ctx, -170, -70, 340, 140, { alpha: b2, fill: C.lavender, stroke: C.lavDeep }); text(ctx, 'language model', 0, 2, { font: F.semi(34), color: C.ink, alpha: b2 }); ctx.restore(); }
      arrow(ctx, 390, 640, 470, 710, C.muted, { k: prog(t, T.reads - 0.2, 0.5), width: 5, head: 18, alpha: b2 });
      // Reply words.
      const reply = [['Yes,', T.yes], ['Lisbon', T.lisbon], ['is', T.is], ['usually', T.usually]];
      let x = 420;
      reply.forEach(([w, t0], i) => {
        ctx.save(); ctx.font = F.semi(38); const tw = ctx.measureText(w).width; ctx.restore();
        const kf = ease(prog(t, t0 - 0.6, 0.6));
        if (kf > 0) { const [px, py] = quad([CX, 860], [lerp(CX, x + tw / 2, 0.5), 900], [x + tw / 2 + 14, 1020], kf); tile(ctx, w, px, py, { fill: C.tealTint, color: C.tealDeep, size: 38, alpha: b2 }); }
        x += tw + 44;
      });
      ctx.save(); ctx.globalAlpha = b2 * prog(t, T.yes - 0.8, 0.3); ctx.strokeStyle = C.teal; ctx.lineWidth = 3; roundRect(ctx, 400, 965, 590, 110, 26); ctx.stroke(); ctx.restore();
      // Feed back in.
      const kb = win(t, T.adds - 0.2, T.b3, 0.3);
      if (kb > 0) strokeOn(ctx, Array.from({ length: 21 }, (_, s) => quad([420, 980], [180, 890], [CX - 180, 800], s / 20)), prog(t, T.adds - 0.2, 0.7), C.tealDeep, 5, b2 * kb, [12, 8]);
      tile(ctx, 'add it, predict again', 230, 1110, { fill: C.surface, color: C.tealDeep, size: 26, alpha: b2 * kb });
    }
    // Beat 3: probabilities.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      text(ctx, 'Lisbon is usually ___', CX, 560, { font: F.semi(44), color: C.ink, alpha: b3 * prog(t, T.after - 0.3, 0.4) });
      const cands = [['warm', 0.6, T.warm, C.teal], ['sunny', 0.25, T.sunny, C.peach], ['mild', 0.09, T.cold - 0.4, C.lavender], ['busy', 0.05, T.cold - 0.3, C.blue], ['cold', 0.01, T.cold, C.salmon]];
      cands.forEach(([w, p, t0, fill], i) => {
        const y = 660 + i * 92, f = lerp(0.04, p, ease(prog(t, t0 - 0.3, 0.7))) * prog(t, T.possible - 0.4, 0.5);
        text(ctx, w, 290, y, { font: F.semi(38), color: C.ink, align: 'right', alpha: b3 * prog(t, T.possible - 0.4, 0.4) });
        ctx.save(); ctx.globalAlpha = b3; ctx.fillStyle = C.tile; roundRect(ctx, 320, y - 22, 560, 44, 22); ctx.fill(); ctx.fillStyle = fill; roundRect(ctx, 320, y - 22, Math.max(22, 560 * f / 0.6), 44, 22); ctx.fill(); ctx.restore();
        text(ctx, `${Math.round(f * 100)}%`, 900, y + 2, { font: F.monoBold(30), color: C.ink, align: 'left', alpha: b3 * prog(t, t0 - 0.2, 0.3) });
        if (i === 0) { const kp = prog(t, T.picks - 0.2, 0.4); if (kp > 0) { ctx.save(); ctx.globalAlpha = b3 * kp; ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 5; roundRect(ctx, 200, y - 36, 790, 72, 36); ctx.stroke(); ctx.restore(); } }
      });
      tile(ctx, 'sometimes: a little randomness', CX, 1130, { fill: C.peach, color: C.ink, size: 28, alpha: b3, scale: pop(t, T.randomness - 0.4, 0.5) });
    }
    // Beat 4: training.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(110, 520, 860, 400); ctx.clip();
      for (let i = 0; i < 14; i++) {
        const y = 540 + ((i * 40 - (t - T.b4) * 60) % 560 + 560) % 560;
        const w1 = 200 + ((i * 97) % 300), w2 = 120 + ((i * 53) % 200), gx = 120 + w1 + 20;
        ctx.save(); ctx.globalAlpha = b4 * prog(t, T.huge - 0.4, 0.5); ctx.fillStyle = C.tile; roundRect(ctx, 120, y, w1, 20, 10); ctx.fill(); roundRect(ctx, gx + 110, y, w2, 20, 10); ctx.fill();
        const g = t > T.guess - 0.3; ctx.strokeStyle = g ? C.tealDeep : C.border; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); roundRect(ctx, gx, y - 4, 90, 28, 8); ctx.stroke(); ctx.restore();
        if (g) (i % 4 ? tick : cross)(ctx, gx + 45, y + 10, prog(t, T.guess + (i % 7) * 0.15, 0.3), 0.45, b4, C.tealDeep);
      }
      ctx.restore();
      text(ctx, 'guess the next word', CX, 960, { font: F.semi(36), color: C.tealDeep, alpha: b4 * prog(t, T.guess - 0.2, 0.4) });
      const n = Math.round(Math.pow(10, 9 * ease(prog(t, T.billions - 0.3, 1.0))));
      tile(ctx, `${n.toLocaleString('en-GB')} times`, CX, 1030, { fill: C.lavender, color: C.ink, size: 32, alpha: b4, scale: pop(t, T.billions - 0.3, 0.5) });
      [['grammar', T.grammar, 280], ['facts', T.facts, 540], ['how people talk', T.talk - 0.4, 800]].forEach(([s, t0, x]) => tile(ctx, s, x, 1120, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b4, scale: pop(t, t0 - 0.1, 0.5) }));
    }
    // Beat 5: limits.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      bubble(ctx, 'Is Lisbon warm in May?', 110, 560, 560, C.peach, b5, 'left', 34);
      const kr = prog(t, T.b5 + 0.2, 0.4);
      ctx.save(); ctx.globalAlpha = b5 * kr; ctx.fillStyle = C.tealTint; roundRect(ctx, 260, 700, 720, 250, 26); ctx.fill(); ctx.restore();
      text(ctx, 'Yes! Flights from £99 return,', 300, 770, { font: F.semi(36), color: C.ink, align: 'left', alpha: b5 * kr });
      text(ctx, 'every Tuesday in May.', 300, 830, { font: F.semi(36), color: C.ink, align: 'left', alpha: b5 * kr });
      const sure = prog(t, T.sounds - 0.2, 0.4), flip = prog(t, T.confidently - 0.2, 0.4);
      if (flip < 0.5) tick(ctx, 920, 900, sure, 1, b5, C.tealDeep); else text(ctx, '?', 920, 905, { font: F.semi(70), color: C.salmonDeep, alpha: b5 });
      const st = back(prog(t, T.check - 0.3, 0.45, clamp));
      ctx.save(); ctx.font = F.semi(36); const mw = (s_) => ctx.measureText(s_).width; const box = [[300 + mw('Yes! Flights from ') + mw('£99') / 2, 770, mw('£99') + 30], [300 + mw('every ') + mw('Tuesday') / 2, 830, mw('Tuesday') + 30]]; ctx.restore();
      box.forEach(([x, y, bw], i) => { const k2 = i ? back(prog(t, T.dates - 0.3, 0.45, clamp)) : st; if (k2 > 0.01) { ctx.save(); ctx.globalAlpha = b5; ctx.strokeStyle = C.salmonDeep; ctx.lineWidth = 4; ctx.translate(x, y); ctx.scale(k2, k2); roundRect(ctx, -bw / 2, -30, bw, 60, 12); ctx.stroke(); ctx.restore(); } });
      tile(ctx, 'check prices and dates', CX, 1060, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: b5, scale: pop(t, T.check - 0.1, 0.5) });
    }
    // Beat 6: name it.
    const b6 = a * prog(t, T.b6, 0.4);
    if (b6 > 0) {
      const cx = CX, cy = 790, R = 230;
      ctx.save(); ctx.globalAlpha = b6 * 0.8; ctx.strokeStyle = C.tealDeep; ctx.lineWidth = 5; ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.28 * prog(t, T.b6 + 0.5, 1.2)); ctx.stroke(); ctx.restore();
      ['next word', 'next word', 'next word'].forEach((s, i) => { const q = -Math.PI / 2 + (i * 2 * Math.PI) / 3; tile(ctx, s, cx + Math.cos(q) * R, cy + Math.sin(q) * R, { fill: C.tealTint, color: C.tealDeep, size: 38, alpha: b6, scale: pop(t, T.b6 + 0.3 + i * 0.2, 0.5) }); });
      text(ctx, 'Large language model', CX, 1110, { font: F.semi(56), color: C.lavDeep, alpha: b6 * prog(t, T.large - 0.2, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Large language models',
    takeaway: 'A large language model predicts the next word, again and again.',
    section(t) {
      if (t < T.b2) return 'Large language models';
      if (t < T.b3) return 'The next word';
      if (t < T.b4) return 'Probabilities';
      if (t < T.b5) return 'Training';
      if (t < T.b6) return 'Limits';
      return 'Large language models';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { word: C.tealDeep, next: C.tealDeep, probability: C.lavDeep, warm: C.tealDeep, sunny: C.peachDeep, cold: C.salmonDeep, randomness: C.peachDeep, guess: C.tealDeep, checked: C.salmonDeep, check: C.salmonDeep, language: C.lavDeep, model: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); agency(ctx, t); },
  };
})();

// Sampling bias: Monty helps a ski hire shop see who its survey missed. Pastel Lab style.
// Script: video/scripts/sampling-bias.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    love: at('love'), true0: at('true?'), monty: at("monty's", 5), check: at('check'),
    b2: beat(2), app: at('app', 10), n200: at('200', 11), n95: at('95', 12.5), happy: at('happy', 13.6),
    b3: beat(3), opens: at('opens'), regulars: at('regulars'), happiest: at('happiest'), unhappy: at('unhappy'), back: at('back', 22.5),
    b4: beat(4), n2000: at('2000'), fix: at('fix', 26), biased: at('biased'), confidently: at('confidently'),
    b5: beat(5), ask: at('ask', 32.5), desk: at('desk'), happyor: at('happy', 35), n78: at('78'), boot: at('boot'),
    b6: beat(6), sampling: at('sampling', 41.8), who: at('who', 43.3), missing: at('missing'),
  };
  const PEOPLE = Array.from({ length: 30 }, (_, i) => ({ x: 200 + (i % 6) * 56, y: 620 + Math.floor(i / 6) * 60, happy: ![3, 8, 11, 16, 20, 25, 28].includes(i) }));
  const PH = [790, 790];

  function phone(ctx, x, y, alpha, s = 1) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = C.ink; roundRect(ctx, -110, -190, 220, 380, 30); ctx.fill();
    ctx.fillStyle = C.surface; roundRect(ctx, -95, -160, 190, 320, 16); ctx.fill();
    ctx.fillStyle = C.teal; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-60 + i * 30, -90, 11, 0, 6.283); ctx.fill(); }
    ctx.fillStyle = C.blue; roundRect(ctx, -70, -50, 140, 18, 9); ctx.fill(); roundRect(ctx, -70, -16, 100, 18, 9); ctx.fill();
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    tile(ctx, '95% love us!', CX, 760, { fill: C.teal, color: C.ink, size: 84, alpha: a, scale: pop(t, 0.2, 0.6) });
    text(ctx, 'too good to be true?', CX, 960, { font: F.semi(52), color: C.ink, alpha: a * prog(t, T.true0 - 0.6, 0.4) });
  }

  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The ski hire shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.check, T.unhappy, T.n78, T.missing] });
    if (k < 0.9) return;
    // Beats 2–4: the app survey.
    const s = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (s > 0) {
      phone(ctx, PH[0], PH[1], s * pop(t, T.app - 0.4, 0.5), 0.85);
      const n = t > T.n2000 - 0.3 ? Math.round(lerp(200, 2000, ease(prog(t, T.n2000 - 0.3, 0.8)))) : 200;
      text(ctx, `${n} replies`, PH[0], 1010, { font: F.monoBold(40), color: C.ink, alpha: s * prog(t, T.n200 - 0.2, 0.4) });
      text(ctx, '95% happy', PH[0], 1070, { font: F.monoBold(44), color: C.tealDeep, alpha: s * prog(t, T.n95 - 0.2, 0.4) });
      if (t < T.b3) text(ctx, 'feedback in the app', 330, 800, { font: F.semi(36), color: C.muted, alpha: s * prog(t, T.app, 0.4) });
    }
    // Beats 3–5: the customers.
    const p = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (p > 0) {
      const toApp = ease(prog(t, T.regulars - 0.3, 1.4)), away = ease(prog(t, T.unhappy, 1.4));
      const toDesk = ease(prog(t, T.ask - 0.2, 1.6));
      PEOPLE.forEach((q, i) => {
        let x = q.x, y = q.y, al = 1;
        if (t < T.b5) {
          if (q.happy && i % 2 === 0) { x = lerp(q.x, PH[0] - 40 + (i % 3) * 30, toApp); y = lerp(q.y, PH[1] - 40 + (i % 4) * 20, toApp); al = 1 - 0.85 * toApp; }
          if (!q.happy) { x = lerp(q.x, q.x - 60, away); y = lerp(q.y, q.y + 260, away); al = 1 - away; }
        } else {
          const dx = 300 + (i % 10) * 54, dy = 760 + Math.floor(i / 10) * 56;
          x = lerp(q.x, dx, toDesk); y = lerp(q.y, dy, toDesk); al = 1;
        }
        dot(ctx, x, y, 17, q.happy ? C.tealDeep : C.salmonDeep, p * al * pop(t, T.b3 + 0.2 + i * 0.02, 0.3));
      });
      if (t < T.b4) {
        text(ctx, 'happy regulars', 300, 580, { font: F.semi(28), color: C.tealDeep, alpha: p * prog(t, T.regulars, 0.4) });
        text(ctx, 'unhappy: never came back', 330, 1110, { font: F.semi(28), color: C.salmonDeep, alpha: p * prog(t, T.unhappy, 0.4) * fadeOut(t, T.b4 - 0.3, 0.3) });
      }
    }
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) tile(ctx, 'same bias, more confident', 330, 1010, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: b4, scale: pop(t, T.biased - 0.3, 0.5) });
    // Beat 5: ask everyone at the return desk.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      tile(ctx, 'return desk: ask everyone', CX, 600, { fill: C.peach, color: C.ink, size: 38, alpha: b5, scale: pop(t, T.desk - 0.4, 0.5) });
      const bw = 680, hk = ease(prog(t, T.n78 - 0.4, 0.8));
      ctx.save(); ctx.globalAlpha = b5 * prog(t, T.n78 - 0.4, 0.3); ctx.fillStyle = C.salmonTint; roundRect(ctx, 200, 960, bw, 60, 14); ctx.fill(); ctx.fillStyle = C.teal; roundRect(ctx, 200, 960, bw * 0.78 * hk, 60, 14); ctx.fill(); ctx.restore();
      text(ctx, '78% happy', 200 + bw * 0.39, 990, { font: F.monoBold(36), color: C.ink, alpha: b5 * prog(t, T.n78, 0.4) });
      tile(ctx, 'complaint: boot fitting', CX, 1100, { fill: C.surface, color: C.salmonDeep, size: 32, alpha: b5, scale: pop(t, T.boot - 0.3, 0.5) });
    }
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'sampling bias', CX, 620, { fill: C.lavender, color: C.ink, size: 58, alpha: b6, scale: pop(t, T.sampling - 0.2, 0.5) });
      text(ctx, 'who ends up in your data', CX, 780, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.who - 0.2, 0.4) });
      text(ctx, 'decides what it can tell you', CX, 840, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.who + 1.0, 0.4) });
      tile(ctx, 'who’s missing?', CX, 1000, { fill: C.peach, color: C.ink, size: 44, alpha: b6, scale: pop(t, T.who + 2.4, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Sampling bias',
    takeaway: 'Who ends up in your data decides what it can tell you.',
    section(t) {
      if (t < T.b2) return 'Sampling bias';
      if (t < T.b3) return 'The survey';
      if (t < T.b4) return 'Who replied';
      if (t < T.b5) return "More won't help";
      if (t < T.b6) return 'Fix it';
      return 'Name it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { happiest: C.tealDeep, happy: C.tealDeep, unhappy: C.salmonDeep, biased: C.salmonDeep, sampling: C.lavDeep, bias: C.lavDeep, '78': C.tealDeep, '95': C.tealDeep, missing: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); },
  };
})();

// Exponentials: Monty helps a nail salon whose video went viral. Pastel Lab style.
// Script: video/scripts/exponentials.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    viral: at('viral'), suddenly: at('suddenly?'), monty: at("monty's"), off: at('off.'),
    b2: beat(2), one: at('one', 8.8), other: at('other'), ten: at('10.', 13.4),
    b3: beat(3), pathetic: at('pathetic.'), w0: at('10,', 17.5), w1: at('20,'), w2: at('40,'), w3: at('80.'), ahead: at('ahead.'), week8: at('8,'), hits: at('2,560.'), week10: at('10,', 25.6), over: at('10,000.'),
    b4: beat(4), exponential: at('exponential'), multiply: at('multiply'), ten4: at('10', 32.3), times: at('times', 32.7), two4: at('2', 33), power: at('power'), weeks: at('weeks.'), faster: at('faster'),
    b5: beat(5), reverse: at('reverse'), half: at('half'), decay: at('decay.'), fast5: at('fast', 44), slower: at('slower', 45.2),
    b6: beat(6), compound: at('compound'), viruses: at('viruses'), learning: at('learning.'), huge: at('huge.'),
  };
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Exponentials', CX, 450, { font: F.semi(108), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const s = clamp(t / 3.0), n = 10 * Math.pow(2, s * 12);
    text(ctx, fmt(n), CX, 700, { font: F.monoBold(110), color: s > 0.6 ? C.peachDeep : C.ink, alpha: a });
    text(ctx, 'followers', CX, 790, { font: F.semi(36), color: C.muted, alpha: a });
    const X = (u) => 180 + u * 720, Y = (v) => 1100 - v * 240;
    strokeOn(ctx, Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [X(u), Y(Math.pow(2, u * 12) / 4096)]; }), s, C.peachDeep, 8, a);
  }

  function salon(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The nail salon', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.off, T.hits, T.huge] });
    if (k < 0.9) return;
    // Beat 2: two ways to grow.
    const b2 = a * fadeOut(t, T.b3 - 0.2, 0.4);
    if (b2 > 0) {
      [['+100', 'followers a week', C.blue, C.blueDeep, 300, T.one], ['× 2', 'every week, from 10', C.peach, C.peachDeep, 780, T.other]].forEach(([big, sub, fill, deep, x, t0]) => {
        const kc = pop(t, t0 - 0.2, 0.6);
        if (kc <= 0.01) return;
        ctx.save(); ctx.translate(x, 800); ctx.scale(kc, kc);
        card(ctx, -200, -200, 400, 400, { alpha: b2, fill, stroke: deep });
        text(ctx, big, 0, -30, { font: F.monoBold(110), color: deep, alpha: b2 });
        text(ctx, sub, 0, 90, { font: F.semi(30), color: C.ink, alpha: b2 });
        ctx.restore();
      });
    }
    // Beat 3: the race.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      const wT = [T.w0, T.w1, T.w2, T.w3, T.week8 - 0.6, T.week8 - 0.4, T.week8 - 0.2, T.week8, T.hits - 0.1, T.week10 - 0.2, T.over - 0.2];
      const shown = wT.filter((tw) => t > tw - 0.2).length;
      const maxV = Math.max(400, ...Array.from({ length: Math.max(shown, 1) }, (_, w) => Math.max(100 * w, 10 * 2 ** w)));
      const target = maxV * 1.1;
      const P = { l: 160, r: 960, t: 620, b: 1080 };
      strokeOn(ctx, [[P.l, P.b], [P.r, P.b]], 1, C.muted, 3, b3);
      for (let w = 0; w < shown; w++) {
        const x = P.l + 20 + w * 72, kk = ease(prog(t, wT[w] - 0.2, 0.4));
        const hl = (100 * w / target) * (P.b - P.t) * kk, hx = (10 * 2 ** w / target) * (P.b - P.t) * kk;
        ctx.save(); ctx.globalAlpha = b3; ctx.fillStyle = C.blue; roundRect(ctx, x, P.b - hl, 28, Math.max(2, hl), 5); ctx.fill(); ctx.fillStyle = C.peach; roundRect(ctx, x + 30, P.b - hx, 28, Math.max(2, hx), 5); ctx.fill(); ctx.restore();
        text(ctx, `w${w}`, x + 29, P.b + 24, { font: F.mono(20), color: C.muted, alpha: b3 });
        if (w < 4 || w === 8 || w === 10) text(ctx, fmt(10 * 2 ** w), x + 44, P.b - hx - 18, { font: F.monoBold(w >= 8 ? 30 : 22), color: C.peachDeep, alpha: b3 });
      }
      text(ctx, '+100 a week', 200, 570, { font: F.semi(30), color: C.blueDeep, align: 'left', alpha: b3 });
      text(ctx, '× 2 a week', 960, 570, { font: F.semi(30), color: C.peachDeep, align: 'right', alpha: b3 });
      tile(ctx, 'pathetic?', 560, 760, { fill: C.surface, color: C.ink, size: 30, alpha: b3 * fadeOut(t, T.week8 - 0.8, 0.3), scale: pop(t, T.pathetic - 0.2, 0.5) });
      tile(ctx, 'adding is ahead', 560, 840, { fill: C.blue, color: C.ink, size: 28, alpha: b3 * fadeOut(t, T.week8 - 0.8, 0.3), scale: pop(t, T.ahead - 0.2, 0.5) });
    }
    // Beat 4: the rule.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'exponential growth', CX, 580, { font: F.semi(60), color: C.peachDeep, alpha: b4 * prog(t, T.exponential - 0.1, 0.4) });
      text(ctx, 'multiply by the same amount each step', CX, 660, { font: F.semi(32), color: C.ink, alpha: b4 * prog(t, T.multiply - 0.1, 0.4) });
      if (t > T.ten4 - 0.3) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: '10', color: C.peachDeep, t: T.ten4 }, { s: '×', color: C.muted, t: T.times }, { s: '2', color: C.lavDeep, t: T.two4 }, { s: '^weeks', color: C.tealDeep, t: T.power }], t, 820, { size: 84 }); ctx.restore(); }
      const X = (u) => 180 + u * 720, Y = (v) => 1100 - v * 180;
      strokeOn(ctx, Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [X(u), Y(2 ** (u * 10) / 1024)]; }), prog(t, T.weeks - 0.3, 0.9), C.peachDeep, 6, b4);
      tile(ctx, 'the more you have, the faster you grow', CX, 1130, { fill: C.peach, color: C.ink, size: 28, alpha: b4, scale: pop(t, T.faster - 0.4, 0.5) });
    }
    // Beat 5: decay.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const P = { l: 180, r: 940, t: 600, b: 1060 };
      for (let w = 0; w < 9; w++) { const kk = ease(prog(t, T.half - 0.4 + w * 0.2, 0.4)); const h = 0.5 ** w * (P.b - P.t) * kk; ctx.save(); ctx.globalAlpha = b5; ctx.fillStyle = C.lavender; roundRect(ctx, P.l + w * 88, P.b - h, 60, Math.max(2, h), 6); ctx.fill(); ctx.restore(); }
      strokeOn(ctx, [[P.l - 10, P.b], [P.r, P.b]], 1, C.muted, 3, b5);
      strokeOn(ctx, Array.from({ length: 41 }, (_, i) => { const u = i / 40 * 8; return [P.l + 30 + u * 88, P.b - 0.5 ** u * (P.b - P.t)]; }), prog(t, T.decay - 0.4, 0.8), C.lavDeep, 5, b5);
      tile(ctx, 'exponential decay', 700, 640, { fill: C.lavender, color: C.ink, size: 34, alpha: b5, scale: pop(t, T.decay - 0.6, 0.5) });
      tile(ctx, 'fast at first…', 420, 760, { fill: C.surface, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.fast5 - 0.1, 0.4) });
      tile(ctx, '…then slower and slower', 720, 960, { fill: C.surface, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.slower - 0.1, 0.4) });
    }
    // Beat 6: everywhere.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['compound interest', T.compound, 600, C.greenFill], ['viruses spreading', T.viruses, 760, C.salmonTint], ['inside machine learning', T.learning - 0.4, 920, C.lavender]].forEach(([s, t0, y, fill]) => {
        tile(ctx, s, CX, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, t0 - 0.1, 0.5) });
      });
      text(ctx, 'small at first, then suddenly huge', CX, 1080, { font: F.semi(36), color: C.peachDeep, alpha: b6 * prog(t, T.huge - 1.4, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Exponentials',
    takeaway: 'Exponential growth multiplies by the same amount each step: slow at first, then sudden.',
    section(t) {
      if (t < T.b2) return 'Exponentials';
      if (t < T.b3) return 'Two ways to grow';
      if (t < T.b4) return 'The race';
      if (t < T.b5) return 'The rule';
      if (t < T.b6) return 'Decay';
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { doubles: C.peachDeep, doubling: C.peachDeep, exponential: C.peachDeep, multiply: C.peachDeep, power: C.tealDeep, decay: C.lavDeep, half: C.lavDeep, viral: C.peachDeep, '2560': C.peachDeep, '10000': C.peachDeep },
    draw(ctx, t) { hook(ctx, t); salon(ctx, t); },
  };
})();

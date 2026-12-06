// Logarithms: Monty helps an indie record label fit tiny and huge stream counts on one chart. Pastel Lab style.
// Script: video/scripts/logarithms.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    chart: at('chart?'), monty: at("monty's", 3), that: at('that.', 6),
    b2: beat(2), newest: at('newest'), biggest: at('biggest'), normal: at('normal'), vanish: at('vanish,'), squashed: at('squashed'),
    b3: beat(3), question: at('question.'), multiply: at('multiply', 21.5), once: at('once.'), thousand: at('1000', 25), three: at('three', 26), million: at('million,', 27.5), seven: at('seven', 28),
    b4: beat(4), logarithm: at('logarithm.'), log: at('log', 32.5), base: at('base', 33), thousand4: at('1000', 34), is4: at('is', 34.5), three4: at('3.', 34.6), undoes: at('undoes'),
    b5: beat(5), counts: at('counts'), fits: at('fits.'), step: at('step', 41.5), compare: at('compare.'),
    b6: beat(6), quake: at('earthquake'), decibels: at('decibels'), loss: at('log-loss'), way: at('way.', 52),
  };
  const fmt = (n) => Math.round(n).toLocaleString('en-GB');
  const bands = [10, 900, 30000, 600000, 10000000];
  const bandCol = [C.blue, C.lavender, C.peach, C.greenFill, C.teal];
  const bandDeep = [C.blueDeep, C.lavDeep, C.peachDeep, C.greenDeep, C.tealDeep];
  const short = (v) => (v >= 1e6 ? `${v / 1e6}M` : v >= 1e3 ? `${v / 1e3}k` : `${v}`);

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Logarithms', CX, 450, { font: F.semi(108), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    const big = t > 1.3;
    text(ctx, big ? '10,000,000' : '10', CX, 720, { font: F.monoBold(big ? 120 : 150), color: big ? C.tealDeep : C.blueDeep, alpha: a * pop(t, big ? 1.3 : 0.4, 0.5) });
    text(ctx, 'streams', CX, 830, { font: F.semi(40), color: C.muted, alpha: a });
    text(ctx, 'on one chart?', CX, 960, { font: F.semi(48), color: C.ink, alpha: a * prog(t, T.chart - 0.3, 0.4) });
  }

  // Bars for the five bands. mix 0 = normal scale, 1 = log scale.
  function bars(ctx, t, alpha, mix, showVals) {
    const P = { l: 190, r: 930, t: 620, b: 1060 };
    strokeOn(ctx, [[P.l - 20, P.b], [P.r, P.b]], 1, C.muted, 3, alpha);
    bands.forEach((v, i) => {
      const lin = v / 1e7, lg = Math.log10(v) / 7;
      const h = Math.max(3, lerp(lin, lg, mix) * (P.b - P.t)) * ease(prog(t, T.b2 + 0.3 + i * 0.25, 0.5));
      const x = P.l + i * 150;
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = bandCol[i]; roundRect(ctx, x, P.b - h, 100, h, 8); ctx.fill(); ctx.restore();
      text(ctx, `band ${i + 1}`, x + 50, P.b + 32, { font: F.mono(24), color: C.muted, alpha });
      if (showVals) text(ctx, short(v), x + 50, P.b - h - 26, { font: F.monoBold(30), color: bandDeep[i], alpha });
    });
    return P;
  }

  function label(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The record label', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.that, T.fits, T.way] });
    if (k < 0.9) return;
    // Beat 2: on a normal chart the small bands vanish.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      bars(ctx, t, b2, 0, true);
      text(ctx, 'normal scale', 190, 570, { font: F.semi(30), color: C.muted, align: 'left', alpha: b2 * prog(t, T.normal - 0.2, 0.4) });
      tile(ctx, 'squashed flat', 500, 900, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: b2, scale: pop(t, T.squashed - 0.2, 0.5) });
    }
    // Beat 3: count the times you multiply by 10.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      text(ctx, 'How many × 10s to get there?', CX, 580, { font: F.semi(40), color: C.ink, alpha: b3 * prog(t, T.multiply - 0.3, 0.4) });
      [['10', 1, T.once - 0.4, 700], ['1,000', 3, T.thousand - 0.2, 850], ['10,000,000', 7, T.million - 0.3, 1000]].forEach(([n, c, t0, y]) => {
        const ra = b3 * prog(t, t0, 0.3);
        if (ra <= 0) return;
        text(ctx, n, 120, y, { font: F.monoBold(38), color: C.ink, align: 'left', alpha: ra });
        for (let j = 0; j < c; j++) tile(ctx, '×10', 440 + j * 72, y, { fill: C.peach, color: C.ink, size: 28, alpha: ra, scale: pop(t, t0 + 0.2 + j * 0.12, 0.4) });
        text(ctx, `${c}`, 960, y, { font: F.monoBold(48), color: C.lavDeep, align: 'right', alpha: ra * prog(t, t0 + 0.3 + c * 0.12, 0.3) });
      });
    }
    // Beat 4: the logarithm.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      text(ctx, 'the logarithm', CX, 600, { font: F.semi(64), color: C.lavDeep, alpha: b4 * prog(t, T.logarithm - 0.3, 0.4) });
      if (t > T.log - 0.3) { ctx.save(); ctx.globalAlpha = b4; equation(ctx, [{ s: 'log₁₀', color: C.lavDeep, t: T.log }, { s: '(1,000)', color: C.peachDeep, t: T.thousand4 }, { s: '=', color: C.muted, t: T.is4 }, { s: '3', color: C.tealDeep, t: T.three4 }], t, 790, { size: 80 }); ctx.restore(); }
      text(ctx, 'because 10 × 10 × 10 = 1,000', CX, 900, { font: F.mono(32), color: C.muted, alpha: b4 * prog(t, T.three4, 0.4) });
      tile(ctx, 'it undoes raising to a power', CX, 1040, { fill: C.lavender, color: C.ink, size: 32, alpha: b4, scale: pop(t, T.undoes - 0.2, 0.5) });
    }
    // Beat 5: the log scale.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const mix = ease(prog(t, T.counts - 0.3, 1.2));
      const P = bars(ctx, t + 100, b5, mix, true);
      for (let k = 1; k <= 7; k++) {
        const y = P.b - (k / 7) * (P.b - P.t);
        text(ctx, `${k}`, 140, y, { font: F.mono(24), color: C.lavDeep, alpha: b5 * mix });
        ctx.save(); ctx.globalAlpha = b5 * mix * 0.5; ctx.strokeStyle = C.border; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(170, y); ctx.lineTo(930, y); ctx.stroke(); ctx.restore();
      }
      text(ctx, 'log scale', 930, 560, { font: F.semi(30), color: C.lavDeep, align: 'right', alpha: b5 * mix });
      tile(ctx, 'each step up = ×10', 400, 570, { fill: C.peach, color: C.ink, size: 28, alpha: b5, scale: pop(t, T.step - 0.2, 0.5) });
    }
    // Beat 6: everywhere.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      [['earthquake scale', T.quake, 620, C.peach], ['decibels', T.decibels, 780, C.blue], ['log-loss in machine learning', T.loss, 940, C.lavender]].forEach(([s, t0, y, fill]) => {
        tile(ctx, s, CX, y, { fill, color: C.ink, size: 40, alpha: b6, scale: pop(t, t0 - 0.1, 0.5) });
      });
      text(ctx, 'all count multiplications', CX, 1090, { font: F.semi(36), color: C.lavDeep, alpha: b6 * prog(t, T.way - 1.2, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Logarithms',
    takeaway: 'A logarithm counts how many times you multiply to reach a number.',
    section(t) {
      if (t < T.b2) return 'Logarithms';
      if (t < T.b3) return 'The problem';
      if (t < T.b4) return 'Count the tens';
      if (t < T.b5) return 'The log';
      if (t < T.b6) return 'Log scale';
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { logarithm: C.lavDeep, log: C.lavDeep, multiply: C.peachDeep, once: C.lavDeep, three: C.lavDeep, seven: C.lavDeep, vanish: C.salmonDeep, squashed: C.salmonDeep, power: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); label(ctx, t); },
  };
})();

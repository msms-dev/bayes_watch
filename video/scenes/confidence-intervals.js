// Confidence intervals: Monty helps a museum put an honest range on average visit length. Pastel Lab style.
// Script: video/scripts/confidence-intervals.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot, equation } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    museum0: at('museum?'), monty: at("monty's", 2.5), report0: at('report', 4),
    b2: beat(2), n100: at('100', 6.8), avg: at('average', 8.5), n90: at('90', 9.3), se: at('standard', 10.3), n5: at('5', 11.2),
    b3: beat(3), conf: at('confidence', 14.5), two: at('2', 16), side: at('side'), minus: at('minus'), plus: at('plus'), n80: at('80', 21.8), n100b: at('100', 22.4),
    b4: beat(4), subtle: at('subtle'), repeated: at('repeated'), p95: at('95', 28.8), ranges: at('ranges'), catch4: at('catch', 31.3),
    b5: beat(5), n20: at('20', 34.2), each: at('each', 35.5), n19: at('19'), misses: at('misses'),
    b6: beat(6), says: at('says', 42.4), r90: at('90', 43.7), r95: at('95', 44.6), r80: at('80', 47), honest: at('honest'),
  };
  const L = 180, R = 900;
  const X = (v) => lerp(L, R, (v - 65) / 50);
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const gauss = (i) => Math.sqrt(-2 * Math.log(Math.max(1e-6, rnd(i)))) * Math.cos(6.283 * rnd(i + 999));
  const TRUE = 91;
  const REPEATS = Array.from({ length: 20 }, (_, i) => (i === 13 ? 103.5 : TRUE + Math.max(-8.5, Math.min(8.5, 4.2 * gauss(i + 40)))));

  function museum(ctx, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.lavender;
    ctx.beginPath(); ctx.moveTo(280, 700); ctx.lineTo(CX, 560); ctx.lineTo(800, 700); ctx.closePath(); ctx.fill();
    for (let i = 0; i < 5; i++) { roundRect(ctx, 300 + i * 105, 720, 60, 260, 8); ctx.fill(); }
    roundRect(ctx, 270, 980, 540, 40, 8); ctx.fill(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    museum(ctx, a * pop(t, 0.1, 0.5));
    text(ctx, 'how long do people stay?', CX, 1100, { font: F.semi(48), color: C.ink, alpha: a * prog(t, 0.6, 0.4) });
  }

  function axis(ctx, alpha, y) {
    strokeOn(ctx, [[L, y], [R, y]], 1, C.ink, 4, alpha);
    for (const v of [70, 90, 110]) text(ctx, `${v}`, X(v), y + 34, { font: F.mono(24), color: C.muted, alpha });
    text(ctx, 'minutes', R, y + 66, { font: F.semi(24), color: C.muted, align: 'right', alpha });
  }

  function rangeBar(ctx, c, y, alpha, fill, deep, k = 1, h = 40) {
    const w = (X(c + 10) - X(c - 10)) * k;
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; roundRect(ctx, X(c) - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.restore();
    dot(ctx, X(c), y, h * 0.28, deep, alpha);
  }

  function visit(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The museum', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.report0, T.n100b, T.n19, T.honest] });
    if (k < 0.9) return;
    // Beat 2: the sample.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      for (let i = 0; i < 100; i++) dot(ctx, 180 + (i % 10) * 34, 600 + Math.floor(i / 10) * 44, 11, C.blueDeep, b2 * pop(t, T.n100 - 0.3 + i * 0.01, 0.3));
      text(ctx, '100 visitors', 330, 1080, { font: F.semi(32), color: C.muted, alpha: b2 * prog(t, T.n100, 0.4) });
      text(ctx, 'average', 740, 660, { font: F.semi(34), color: C.muted, alpha: b2 * prog(t, T.avg - 0.2, 0.4) });
      text(ctx, '90 min', 740, 720, { font: F.monoBold(60), color: C.tealDeep, alpha: b2 * prog(t, T.n90 - 0.2, 0.4) });
      text(ctx, 'standard error', 740, 860, { font: F.semi(34), color: C.muted, alpha: b2 * prog(t, T.se - 0.2, 0.4) });
      text(ctx, '5 min', 740, 920, { font: F.monoBold(60), color: C.lavDeep, alpha: b2 * prog(t, T.n5 - 0.2, 0.4) });
    }
    // Beat 3: the range.
    const b3 = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.4));
    if (b3 > 0) {
      ctx.save(); ctx.globalAlpha = b3;
      equation(ctx, [{ s: '90', color: C.tealDeep, t: T.b3 + 0.2 }, { s: '±', color: C.muted, t: T.two - 0.3 }, { s: '2 × 5', color: C.lavDeep, t: T.two }], t, 620, { size: 60 });
      ctx.restore();
      text(ctx, '95% confidence interval', CX, 720, { font: F.semi(36), color: C.ink, alpha: b3 * prog(t, T.conf - 0.3, 0.4) });
      axis(ctx, b3, 1020);
      const g = ease(prog(t, T.minus - 0.2, 1.4));
      rangeBar(ctx, 90, 920, b3 * prog(t, T.side - 0.4, 0.4), C.teal, C.tealDeep, Math.max(0.02, g), 56);
      text(ctx, '80', X(80), 860, { font: F.monoBold(40), color: C.tealDeep, alpha: b3 * prog(t, T.n80 - 0.2, 0.4) });
      text(ctx, '100', X(100), 860, { font: F.monoBold(40), color: C.tealDeep, alpha: b3 * prog(t, T.n100b - 0.2, 0.4) });
      text(ctx, '− 10', X(80), 980, { font: F.mono(28), color: C.muted, alpha: b3 * prog(t, T.minus, 0.4) * fadeOut(t, T.n80, 0.3) });
      text(ctx, '+ 10', X(100), 980, { font: F.mono(28), color: C.muted, alpha: b3 * prog(t, T.plus, 0.4) * fadeOut(t, T.n80, 0.3) });
    }
    // Beat 4: what it means.
    const b4 = a * Math.min(prog(t, T.b4, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (b4 > 0) {
      tile(ctx, 'the subtle part', CX, 600, { fill: C.peach, color: C.ink, size: 38, alpha: b4, scale: pop(t, T.subtle - 0.3, 0.5) });
      text(ctx, 'repeat the study many times…', CX, 760, { font: F.semi(40), color: C.ink, alpha: b4 * prog(t, T.repeated - 0.3, 0.4) });
      text(ctx, '95% of ranges built this way', CX, 880, { font: F.semi(40), color: C.tealDeep, alpha: b4 * prog(t, T.p95 - 0.2, 0.4) });
      text(ctx, 'catch the true average', CX, 940, { font: F.semi(40), color: C.tealDeep, alpha: b4 * prog(t, T.catch4 - 0.3, 0.4) });
    }
    // Beat 5: twenty repeats.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const top = 560, gap = 23;
      ctx.save(); ctx.setLineDash([10, 8]); strokeOn(ctx, [[X(TRUE), top - 20], [X(TRUE), 1050]], prog(t, T.n20 - 0.2, 0.6), C.ink, 3, b5); ctx.restore();
      text(ctx, 'true average', X(TRUE) + 12, 1080, { font: F.semi(26), color: C.ink, align: 'left', alpha: b5 * prog(t, T.n20, 0.4) });
      REPEATS.forEach((c, i) => {
        const miss = Math.abs(c - TRUE) > 10, judge = prog(t, T.n19 - 0.3, 0.5);
        const fill = judge > 0.5 ? (miss ? C.salmonTint : C.teal) : C.blue, deep = judge > 0.5 ? (miss ? C.salmonDeep : C.tealDeep) : C.blueDeep;
        rangeBar(ctx, c, top + i * gap, b5 * pop(t, T.each - 0.6 + i * 0.07, 0.4), fill, deep, 1, 16);
      });
      text(ctx, '19 catch it · 1 misses the truth', 200, 1120, { font: F.semi(32), color: C.ink, align: 'left', alpha: b5 * prog(t, T.misses - 0.4, 0.4) });
    }
    // Beat 6: the report.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const ra = b6 * pop(t, T.says - 0.4, 0.6);
      ctx.save(); ctx.globalAlpha = ra; ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, 190, 570, 700, 380, 20); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.lavender; roundRect(ctx, 190, 570, 700, 70, 20); ctx.fill(); ctx.restore();
      text(ctx, 'Visitor report', CX, 605, { font: F.semi(34), color: C.ink, alpha: ra });
      text(ctx, 'Average visit', CX, 700, { font: F.semi(34), color: C.muted, alpha: ra * prog(t, T.r90 - 0.8, 0.4) });
      text(ctx, '90 min', CX, 770, { font: F.monoBold(66), color: C.tealDeep, alpha: ra * prog(t, T.r90 - 0.2, 0.4) });
      text(ctx, '95% CI: 80 to 100 min', CX, 880, { font: F.monoBold(38), color: C.ink, alpha: ra * prog(t, T.r80 - 0.4, 0.4) });
      tile(ctx, 'an honest margin of error', CX, 1060, { fill: C.peach, color: C.ink, size: 38, alpha: b6, scale: pop(t, T.honest - 0.4, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Confidence intervals',
    takeaway: 'A confidence interval is an estimate with an honest margin of error.',
    section(t) {
      if (t < T.b2) return 'Confidence intervals';
      if (t < T.b3) return 'The sample';
      if (t < T.b4) return 'The range';
      if (t < T.b5) return 'What it means';
      if (t < T.b6) return 'Twenty repeats';
      return 'The report';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { confidence: C.lavDeep, interval: C.lavDeep, standard: C.lavDeep, '80': C.tealDeep, '100': C.tealDeep, '19': C.tealDeep, misses: C.salmonDeep, honest: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); visit(ctx, t); },
  };
})();

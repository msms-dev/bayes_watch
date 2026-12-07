// Credible intervals: Monty helps a tutoring service put an honest range on its pass rate. Pastel Lab style.
// Script: video/scripts/credible-intervals.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    monty: at("monty's", 2), out: at('out', 3.8),
    b2: beat(2), n62: at('62', 5.9), n80: at('80', 6.5), passed: at('passed', 7.2), website: at('website'), many: at('many', 12.4),
    b3: beat(3), curve3: at('curve', 14.7), n78: at('78'),
    b4: beat(4), shade: at('shade', 20.4), n90: at('90', 21.2), n70: at('70', 23.6), n85: at('85', 24.3),
    b5: beat(5), say: at('say', 27.4), sure: at('sure', 28.8), between: at('between', 30.2), credible: at('credible', 32.8),
    b6: beat(6), means: at('means', 34.6), more: at('more', 38.4), narrower: at('narrower', 40.6), sharper: at('sharper', 42),
  };
  const L = 180, R = 900, B = 1060;
  const X = (p) => lerp(L, R, (p - 50) / 50);
  const pdf = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s;

  function cap(ctx, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(CX, 800);
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(0, -130); ctx.lineTo(260, -40); ctx.lineTo(0, 50); ctx.lineTo(-260, -40); ctx.closePath(); ctx.fill();
    roundRect(ctx, -150, 0, 300, 120, 30); ctx.fill();
    ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(200, -40); ctx.lineTo(200, 110); ctx.stroke();
    ctx.fillStyle = C.peachDeep; ctx.beginPath(); ctx.arc(200, 120, 18, 0, 6.283); ctx.fill(); ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    cap(ctx, a * pop(t, 0.1, 0.5));
    text(ctx, 'pass rate?', CX, 1040, { font: F.semi(64), color: C.ink, alpha: a * prog(t, 0.6, 0.4) });
  }

  function belief(ctx, t, alpha, sd, lo, hi, shadeK, labelsA) {
    strokeOn(ctx, [[L, B], [R, B]], 1, C.ink, 4, alpha);
    for (const p of [50, 75, 100]) text(ctx, `${p}%`, X(p), B + 34, { font: F.mono(24), color: C.muted, alpha });
    const H = 1500 * Math.pow(sd / 4.6, 0.75);
    const pts = Array.from({ length: 161 }, (_, i) => { const p = 50 + i * 50 / 160; return [X(p), B - pdf(p, 77.5, sd) * H]; });
    if (shadeK > 0) {
      const inBand = pts.filter(([x]) => x >= X(lo) && x <= X(lo + (hi - lo) * shadeK));
      if (inBand.length > 1) { ctx.save(); ctx.globalAlpha = alpha * 0.55; ctx.fillStyle = C.teal; ctx.beginPath(); ctx.moveTo(inBand[0][0], B); inBand.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(inBand[inBand.length - 1][0], B); ctx.closePath(); ctx.fill(); ctx.restore(); }
    }
    strokeOn(ctx, pts, 1, C.lavDeep, 5, alpha);
    if (labelsA > 0) {
      text(ctx, `${lo}%`, X(lo), B + 80, { font: F.monoBold(36), color: C.tealDeep, alpha: alpha * labelsA });
      text(ctx, `${hi}%`, X(hi), B + 80, { font: F.monoBold(36), color: C.tealDeep, alpha: alpha * labelsA });
    }
    return pts;
  }

  function tutors(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The tutoring service', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.n78, T.n85, T.credible] });
    if (k < 0.9) return;
    // Beat 2: 62 of 80 passed.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      for (let i = 0; i < 80; i++) {
        const r = Math.floor(i / 10), c = i % 10, pass = i < 62 && t > T.passed - 0.3 + i * 0.008;
        dot(ctx, 315 + c * 50, 570 + r * 46, 16, pass ? C.tealDeep : C.blue, b2 * pop(t, T.n80 - 0.4 + i * 0.01, 0.3));
      }
      text(ctx, '62 of 80 passed', CX, 960, { font: F.monoBold(48), color: C.tealDeep, alpha: b2 * prog(t, T.passed, 0.4) });
      tile(ctx, '80 students isn’t many', CX, 1080, { fill: C.peach, color: C.ink, size: 36, alpha: b2, scale: pop(t, T.many - 1.2, 0.5) });
    }
    // Beats 3–4: the belief curve, then the shaded 90%.
    const c = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b5 - 0.2, 0.4));
    if (c > 0) {
      const ca = c * prog(t, T.curve3 - 0.3, 0.6);
      belief(ctx, t, ca, 4.6, 70, 85, ease(prog(t, T.shade, 1.0)), prog(t, T.n70 - 0.3, 0.4));
      text(ctx, 'belief about the true pass rate', CX, 580, { font: F.semi(34), color: C.lavDeep, alpha: ca });
      if (t < T.b4) { ctx.save(); ctx.setLineDash([10, 8]); strokeOn(ctx, [[X(77.5), B], [X(77.5), 700]], prog(t, T.n78 - 0.4, 0.4), C.ink, 3, c); ctx.restore(); text(ctx, '≈ 78%', X(77.5) + 20, 690, { font: F.monoBold(36), color: C.ink, align: 'left', alpha: c * prog(t, T.n78 - 0.3, 0.4) }); }
      text(ctx, '90%', X(77.5), 980, { font: F.monoBold(48), color: C.ink, alpha: c * prog(t, T.n90 - 0.2, 0.4) });
    }
    // Beat 5: say it plainly.
    const b5 = a * Math.min(prog(t, T.b5, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (b5 > 0) {
      const qa = b5 * pop(t, T.say - 0.4, 0.6);
      ctx.save(); ctx.globalAlpha = qa; ctx.fillStyle = C.blue; roundRect(ctx, 150, 560, 780, 260, 26); ctx.fill(); ctx.restore();
      text(ctx, '“We’re 90% sure our', CX, 630, { font: F.semi(44), color: C.ink, alpha: qa * prog(t, T.say, 0.4) });
      text(ctx, 'true pass rate is', CX, 690, { font: F.semi(44), color: C.ink, alpha: qa * prog(t, T.sure, 0.4) });
      text(ctx, 'between 70% and 85%.”', CX, 750, { font: F.semi(44), color: C.tealDeep, alpha: qa * prog(t, T.between, 0.4) });
      tile(ctx, 'credible interval', CX, 960, { fill: C.lavender, color: C.ink, size: 54, alpha: b5, scale: pop(t, T.credible - 0.3, 0.5) });
    }
    // Beat 6: more data, narrower range.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const n = ease(prog(t, T.more - 0.2, 2.2));
      const sd = lerp(4.6, 2.4, n), lo = Math.round(lerp(70, 74, n)), hi = Math.round(lerp(85, 81, n));
      belief(ctx, t, b6, sd, lo, hi, 1, 0);
      text(ctx, 'means just what it sounds like', CX, 560, { font: F.semi(36), color: C.ink, alpha: b6 * prog(t, T.means - 0.2, 0.4) });
      text(ctx, 'more students → narrower', CX, 615, { font: F.semi(36), color: C.tealDeep, alpha: b6 * prog(t, T.more, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Credible intervals',
    takeaway: 'A 90% credible interval is a range you’re 90% sure holds the true value.',
    section(t) {
      if (t < T.b2) return 'Credible intervals';
      if (t < T.b3) return 'The results';
      if (t < T.b4) return 'The curve';
      if (t < T.b5) return 'Shade it';
      if (t < T.b6) return 'Say it plainly';
      return 'More data';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { credible: C.lavDeep, interval: C.lavDeep, passed: C.tealDeep, '90': C.tealDeep, '70': C.tealDeep, '85': C.tealDeep, narrower: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); tutors(ctx, t); },
  };
})();

// Prior and posterior: Monty helps a sandwich shop update its belief about a new sandwich. Pastel Lab style.
// Script: video/scripts/prior-posterior.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, arrow, tick, cross } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    sandwich0: at('sandwich?'), monty: at("monty's", 3), make: at('make.'),
    b2: beat(2), guesses: at('guesses'), half: at('half'), prior2: at('prior.', 14),
    b3: beat(3), six: at('6', 19.8), days: at('days.'),
    b4: beat(4), blends: at('blends'), shifts: at('shifts'), p65: at('65'), notAll: at('not', 29), little: at('little'), posterior4: at('posterior.', 34.3),
    b5: beat(5), narrower: at('narrower'), less: at('less'),
    b6: beat(6), becomes: at('becomes'), belief6: at('belief,', 44.8), again: at('again.', 48.3), learns: at('learns.'),
  };
  // Beta density, unnormalised shape scaled to a fixed height reference so narrower curves stand taller.
  const lgamma = (z) => { const g = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp); let ser = 1.000000000190015; for (const c of g) ser += c / ++y; return -tmp + Math.log((2.5066282746310005 * ser) / x); };
  const beta = (a, b, x) => Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - (lgamma(a) + lgamma(b) - lgamma(a + b)));
  const L = 200, R = 880, B = 1060, H = 300, REF = 3.4;
  const X = (p) => lerp(L, R, p);
  const curve = (a, b) => Array.from({ length: 101 }, (_, i) => { const p = Math.min(0.995, Math.max(0.005, i / 100)); return [X(p), B - (beta(a, b, p) / REF) * H]; });
  const fillCurve = (ctx, pts, fill, alpha) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(L, B); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(R, B); ctx.closePath(); ctx.fill(); ctx.restore(); };

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const k = pop(t, 0.1, 0.6);
    ctx.save(); ctx.globalAlpha = a * k; ctx.translate(CX, 780); ctx.scale(k, k);
    ctx.fillStyle = C.peach; roundRect(ctx, -220, -40, 440, 70, 30); ctx.fill();
    ctx.fillStyle = C.greenFill; roundRect(ctx, -230, -70, 460, 34, 16); ctx.fill();
    ctx.fillStyle = C.salmonTint; roundRect(ctx, -215, -100, 430, 34, 16); ctx.fill();
    ctx.fillStyle = C.peach; roundRect(ctx, -220, -150, 440, 60, 30); ctx.fill(); ctx.restore();
    tile(ctx, 'sells out?', CX, 560, { fill: C.lavender, color: C.ink, size: 52, alpha: a, scale: pop(t, 0.8, 0.5) });
  }

  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The sandwich shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.make, T.p65, T.learns] });
    if (k < 0.9) return;
    const ch = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (ch > 0) {
      strokeOn(ctx, [[L, B], [R, B]], prog(t, T.b2, 0.5), C.ink, 4, ch);
      for (const p of [0, 0.5, 1]) text(ctx, `${p * 100}%`, X(p), B + 34, { font: F.mono(24), color: C.muted, alpha: ch });
      text(ctx, 'sell-out rate', R, B + 66, { font: F.mono(24), color: C.muted, align: 'right', alpha: ch });
      const prior = curve(5, 5);
      const pa = ch * (t > T.b4 && t < T.b5 ? 0.35 : t > T.b3 && t < T.b4 ? 0.35 : 1);
      fillCurve(ctx, prior, C.lavender, pa * 0.35 * prog(t, T.half, 0.6));
      strokeOn(ctx, prior, prog(t, T.half - 0.3, 1.0), C.lavDeep, 5, pa);
      text(ctx, 'prior', X(0.5), B - (beta(5, 5, 0.5) / REF) * H - 26, { font: F.semi(32), color: C.lavDeep, alpha: pa * prog(t, T.prior2 - 0.3, 0.4) });
      if (t > T.b4) {
        const m = ease(prog(t, T.shifts - 0.3, 1.4));
        const aa = lerp(5, 11, m), bb = lerp(5, 6, m);
        const post = curve(aa, bb);
        fillCurve(ctx, post, C.teal, ch * 0.4);
        strokeOn(ctx, post, 1, C.tealDeep, 6, ch);
        const peak = (aa - 1) / (aa + bb - 2);
        text(ctx, 'posterior ≈ 65%', 880, 690, { font: F.monoBold(36), color: C.tealDeep, align: 'right', alpha: ch * prog(t, T.p65 - 0.3, 0.4) });
        const da = ch * prog(t, T.notAll - 0.2, 0.4);
        ctx.save(); ctx.setLineDash([10, 8]); strokeOn(ctx, [[X(6 / 7), B], [X(6 / 7), B - 280]], 1, C.peachDeep, 4, da); ctx.restore();
        text(ctx, '6 of 7', X(6 / 7), B - 300, { font: F.semi(28), color: C.peachDeep, alpha: da });
      }
      if (t > T.b5) text(ctx, 'taller and narrower: less doubt', CX, 600, { font: F.semi(36), color: C.ink, alpha: ch * prog(t, T.narrower, 0.4) });
    }
    // Beat 3: the week.
    if (t > T.b3 - 0.2 && t < T.b4 + 0.2) {
      const wa = a * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.1, 0.3));
      ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => {
        const x = 240 + i * 100, kk = pop(t, T.six - 0.5 + i * 0.12, 0.4);
        ctx.save(); ctx.globalAlpha = wa * kk; ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 3; roundRect(ctx, x - 40, 560, 80, 110, 12); ctx.fill(); ctx.stroke(); ctx.restore();
        text(ctx, d, x, 590, { font: F.semi(26), color: C.muted, alpha: wa * kk });
        if (i === 3) cross(ctx, x, 635, kk, 0.6, wa); else tick(ctx, x, 635, kk, 0.6, wa);
      });
    }
    // Beat 6: the loop.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const P = [[CX, 620, 'prior', C.lavender], [790, 900, 'evidence', C.peach], [290, 900, 'posterior', C.teal]];
      P.forEach(([x, y, s, fill], i) => tile(ctx, s, x, y, { fill, color: C.ink, size: 44, alpha: b6, scale: pop(t, T.belief6 - 0.4 + i * 0.6, 0.5) }));
      arrow(ctx, 640, 660, 760, 840, C.ink, { k: prog(t, T.belief6 + 0.4, 0.5), width: 4, head: 16, alpha: b6 });
      arrow(ctx, 650, 900, 440, 900, C.ink, { k: prog(t, T.belief6 + 1.2, 0.5), width: 4, head: 16, alpha: b6 });
      arrow(ctx, 320, 840, 440, 660, C.tealDeep, { k: prog(t, T.becomes - 0.2, 0.5), width: 5, head: 18, alpha: b6 });
      text(ctx, 'becomes the next prior', 300, 760, { font: F.semi(26), color: C.tealDeep, align: 'right', alpha: b6 * prog(t, T.becomes, 0.4) });
      text(ctx, 'again and again', CX, 1060, { font: F.semi(40), color: C.lavDeep, alpha: b6 * prog(t, T.again - 0.6, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Prior and posterior',
    takeaway: 'Prior plus evidence gives the posterior, an updated belief.',
    section(t) {
      if (t < T.b2) return 'Prior and posterior';
      if (t < T.b3) return 'The prior';
      if (t < T.b4) return 'The evidence';
      if (t < T.b5) return 'The posterior';
      if (t < T.b6) return 'Narrower';
      return 'Again and again';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { prior: C.lavDeep, posterior: C.tealDeep, evidence: C.peachDeep, '65': C.tealDeep, narrower: C.tealDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); },
  };
})();

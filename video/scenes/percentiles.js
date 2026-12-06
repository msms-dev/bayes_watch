// Percentiles: Monty helps a delivery firm decide whether 40 minutes is slow. Pastel Lab style.
// Script: video/scripts/percentiles.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    slow0: at('slow?'), monty: at("monty's", 2), out: at('out.', 4),
    b2: beat(2), n100: at('100', 6), line: at('line', 8), slowest: at('slowest.'),
    b3: beat(3), p50: at('50th'), m28: at('28'), half: at('half', 15.8), slower: at('slower.'),
    b4: beat(4), p90: at('90th'), m40: at('40', 19.5), n90: at('90', 20.7), quicker: at('quicker'), rare: at('rare.'),
    b5: beat(5), p25: at('25th'), p75: at('75th'), m22: at('22'), m34: at('34'), iqr: at('interquartile'), crazy: at('crazy'), stretch: at('stretch'),
    b6: beat(6), promise: at('promise'), average6: at('average.', 39.5), get: at('get.'),
  };
  // 100 delivery times from a smooth, slightly lopsided spread: quartiles 22 / 28 / 34, 90th 40.
  const knots = [[0, 12], [0.25, 22], [0.5, 28], [0.75, 34], [0.9, 40], [0.98, 52], [1, 58]];
  const q = (p) => { for (let i = 1; i < knots.length; i++) if (p <= knots[i][0]) { const [p0, v0] = knots[i - 1], [p1, v1] = knots[i]; return v0 + ((p - p0) / (p1 - p0)) * (v1 - v0); } return 58; };
  const vals = Array.from({ length: 100 }, (_, r) => q((r + 0.5) / 100));
  const L = 170, R = 910, AY = 1010;
  const X = (v) => lerp(L, R, (v - 10) / 60);
  const bin = (v) => Math.floor((v - 10) / 2);
  const seen = {};
  const home = vals.map((v) => { const b = bin(v); seen[b] = (seen[b] || 0) + 1; return [X(10 + b * 2 + 1), AY - 16 - (seen[b] - 1) * 22]; });
  const rnd = (i) => { const s = Math.sin(i * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const start = vals.map((_, i) => [lerp(220, 860, rnd(i)), lerp(600, 940, rnd(i + 200))]);

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const k = pop(t, 0.1, 0.6);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(CX, 720); ctx.scale(k, k);
    ctx.strokeStyle = C.ink; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 190, 0, 6.283); ctx.stroke();
    ctx.fillStyle = C.ink; roundRect(ctx, -30, -240, 60, 36, 8); ctx.fill();
    const ang = -Math.PI / 2 + clamp(t / 1.2) * (40 / 60) * 6.283;
    ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 150, Math.sin(ang) * 150); ctx.stroke();
    ctx.restore();
    text(ctx, '40 min', CX, 1000, { font: F.monoBold(80), color: C.peachDeep, alpha: a * prog(t, 0.4, 0.4) });
    text(ctx, 'slow?', CX, 1090, { font: F.semi(52), color: C.ink, alpha: a * prog(t, T.slow0 - 0.3, 0.4) });
  }

  function marker(ctx, t, v, label, col, alpha, align = 'center') {
    if (alpha <= 0) return;
    strokeOn(ctx, [[X(v), AY + 8], [X(v), AY - 190]], 1, col, 5, alpha);
    const dx = align === 'right' ? -8 : align === 'left' ? 8 : 0;
    text(ctx, label, X(v) + dx, AY - 215, { font: F.semi(30), color: col, align, alpha });
  }

  function firm(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The delivery firm', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.m28, T.rare, T.get] });
    if (k < 0.9) return;
    const d = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (d > 0) {
      const ax = d * prog(t, T.line - 0.2, 0.4);
      strokeOn(ctx, [[L, AY + 8], [R, AY + 8]], prog(t, T.line - 0.2, 0.6), C.ink, 4, d);
      for (let v = 10; v <= 70; v += 10) text(ctx, `${v}`, X(v), AY + 44, { font: F.mono(24), color: C.muted, alpha: ax });
      text(ctx, 'minutes', R, AY + 80, { font: F.mono(24), color: C.muted, align: 'right', alpha: ax });
      text(ctx, 'fastest', L, AY + 80, { font: F.semi(26), color: C.tealDeep, align: 'left', alpha: ax * fadeOut(t, T.b3, 0.4) });
      // IQR box behind the dots.
      if (t > T.b5) {
        const bx = prog(t, T.m22 - 0.2, 0.6);
        ctx.save(); ctx.globalAlpha = d * 0.35 * bx; ctx.fillStyle = C.lavender; roundRect(ctx, X(22), AY - 170, X(34) - X(22), 175, 10); ctx.fill(); ctx.restore();
        strokeOn(ctx, [[X(22), AY - 170], [X(34), AY - 170]], bx, C.lavDeep, 4, d);
      }
      vals.forEach((v, r) => {
        const f = ease(prog(t, T.line - 0.2 + (r % 20) * 0.03, 0.9));
        let [x, y] = [lerp(start[r][0], home[r][0], f), lerp(start[r][1], home[r][1], f)];
        if (r === 99 && t > T.crazy - 0.3) { const g = ease(prog(t, T.crazy - 0.3, 0.8)); x = lerp(x, X(68), g); y = lerp(y, AY - 16, g) - Math.sin(g * Math.PI) * 90; }
        let col = C.blue;
        if (t > T.half - 0.3 && t < T.b4) col = r < 50 ? C.tealDeep : C.blue;
        if (t > T.n90 - 0.3 && t < T.b5) col = r < 90 ? C.tealDeep : C.salmonDeep;
        if (t > T.m22 && t < T.b6) col = r >= 25 && r < 75 ? C.lavDeep : C.blue;
        if (r === 99 && t > T.crazy - 0.3) col = C.salmonDeep;
        dot(ctx, x, y, 10, col, d * pop(t, T.n100 - 0.3 + r * 0.008, 0.3));
      });
      marker(ctx, t, 28, '50th · 28 min', C.tealDeep, d * prog(t, T.m28 - 0.4, 0.4) * (t > T.b4 ? 0 : 1));
      if (t > T.b3 && t < T.b4) {
        text(ctx, '50 faster', X(19), 640, { font: F.semi(32), color: C.tealDeep, alpha: d * prog(t, T.half - 0.2, 0.4) });
        text(ctx, '50 slower', X(46), 640, { font: F.semi(32), color: C.blueDeep, alpha: d * prog(t, T.slower - 0.3, 0.4) });
      }
      marker(ctx, t, 40, '90th · 40 min', C.salmonDeep, d * prog(t, T.m40 - 0.4, 0.4) * (t > T.b5 ? 0 : 1));
      if (t > T.b4 && t < T.b5) {
        text(ctx, '90 of 100 were quicker', CX, 600, { font: F.semi(36), color: C.tealDeep, alpha: d * prog(t, T.n90 - 0.2, 0.4) });
        tile(ctx, 'slow, but not rare', CX, 680, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: d, scale: pop(t, T.rare - 0.6, 0.5) });
      }
      if (t > T.b5) {
        marker(ctx, t, 22, '25th · 22', C.lavDeep, d * prog(t, T.m22 - 0.4, 0.4), 'right');
        marker(ctx, t, 34, '75th · 34', C.lavDeep, d * prog(t, T.m34 - 0.4, 0.4), 'left');
        tile(ctx, 'interquartile range', CX, 600, { fill: C.lavender, color: C.ink, size: 34, alpha: d, scale: pop(t, T.iqr - 0.2, 0.5) });
        text(ctx, 'the middle half', CX, 665, { font: F.semi(28), color: C.lavDeep, alpha: d * prog(t, T.iqr, 0.4) });
        text(ctx, "box doesn't move", X(60), 900, { font: F.semi(28), color: C.salmonDeep, alpha: d * prog(t, T.stretch - 0.2, 0.4) });
      }
    }
    // Beat 6: promise a percentile.
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      const kk = pop(t, T.promise - 0.2, 0.6);
      ctx.save(); ctx.translate(CX, 760); ctx.scale(kk, kk);
      card(ctx, -380, -150, 760, 300, { alpha: b6, fill: C.teal });
      text(ctx, 'Our promise', 0, -80, { font: F.semi(34), color: C.ink, alpha: b6 });
      text(ctx, '9 in 10 arrive', 0, -5, { font: F.semi(60), color: C.ink, alpha: b6 });
      text(ctx, 'within 40 minutes', 0, 70, { font: F.semi(48), color: C.ink, alpha: b6 });
      ctx.restore();
      text(ctx, 'a percentile, not the average', CX, 1040, { font: F.semi(36), color: C.tealDeep, alpha: b6 * prog(t, T.average6 - 0.6, 0.4) });
    }
  }

  window.SCENE = {
    title: 'Percentiles',
    takeaway: 'A percentile tells you what share of values fall below it.',
    section(t) {
      if (t < T.b2) return 'Percentiles';
      if (t < T.b3) return 'Line them up';
      if (t < T.b4) return 'The median';
      if (t < T.b5) return 'The 90th';
      if (t < T.b6) return 'The middle half';
      return 'Why it matters';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { percentile: C.lavDeep, percentiles: C.lavDeep, median: C.tealDeep, '50th': C.tealDeep, '90th': C.salmonDeep, interquartile: C.lavDeep, crazy: C.salmonDeep, '28': C.tealDeep, '40': C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); firm(ctx, t); },
  };
})();

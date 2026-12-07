// Bayesian networks: Monty helps a festival organiser reason from late arrivals back to their causes. Pastel Lab style.
// Script: video/scripts/bayesian-networks.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, pop, fadeOut, strokeOn, montyAt, dot, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    why: at('why?'), monty: at("monty's", 3), out: at('out', 5.4),
    b2: beat(2), map: at('map', 8), rain: at('rain', 9), traffic: at('traffic', 9.7), roadworks: at('roadworks', 11), traffic2: at('traffic', 12.4), late: at('late', 13.3), table: at('table', 15.6),
    b3: beat(3), late3: at('late', 18.2), traffic3: at('traffic', 21), rain3: at('rain', 21.6), n20: at('20', 22.7), n45: at('45', 23.9),
    b4: beat(4), clue: at('clue', 26.6), roadworks4: at('roadworks', 27.4), explains: at('explains', 29.4), n25: at('25', 31.8),
    b5: beat(5), explaining: at('explaining', 35), naturally: at('naturally'),
    b6: beat(6), bayesian: at('bayesian', 39.5), updates: at('updates', 42.6), skips: at('skips'), staff: at('staff', 47),
  };
  const N = { rain: [290, 640], road: [790, 640], traffic: [540, 830], late: [540, 1040] };

  function gate(ctx, t, a) {
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.lavender; roundRect(ctx, 220, 600, 80, 420, 14); ctx.fill(); roundRect(ctx, 780, 600, 80, 420, 14); ctx.fill();
    ctx.fillStyle = C.peach; roundRect(ctx, 200, 560, 680, 110, 22); ctx.fill(); ctx.restore();
    text(ctx, 'FESTIVAL', CX, 615, { font: F.monoBold(56), color: C.peachDeep, alpha: a });
    for (let i = 0; i < 5; i++) dot(ctx, lerp(700, 340 + i * 90, ease(prog(t, 0.6 + i * 0.25, 1.6))), 960 - (i % 2) * 40, 22, C.blueDeep, a * prog(t, 0.5 + i * 0.25, 0.3));
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    gate(ctx, t, a * pop(t, 0.1, 0.5));
    tile(ctx, 'arriving late', CX, 780, { fill: C.salmonTint, color: C.salmonDeep, size: 44, alpha: a, scale: pop(t, 0.8, 0.5) });
    text(ctx, 'why?', CX, 1100, { font: F.semi(64), color: C.ink, alpha: a * prog(t, T.why - 0.4, 0.4) });
  }

  function node(ctx, key, label, fill, deep, alpha, scale = 1, glow = 0) {
    const [x, y] = N[key];
    if (glow > 0) { ctx.save(); ctx.globalAlpha = alpha * glow * 0.35; ctx.fillStyle = fill; roundRect(ctx, x - 150, y - 56, 300, 112, 30); ctx.fill(); ctx.restore(); }
    tile(ctx, label, x, y, { fill, color: deep, size: 36, alpha, scale, w: 240, h: 76 });
  }

  function link(ctx, from, to, k, alpha, color = C.inkSoft || C.muted) {
    const [x1, y1] = N[from], [x2, y2] = N[to], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    arrow(ctx, x1 + ux * 60, y1 + uy * 50, x2 - ux * 70, y2 - uy * 52, color, { k, width: 6, head: 20, alpha });
  }

  function festival(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The festival', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.out, T.n45, T.n25, T.staff] });
    if (k < 0.9) return;
    const m = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b6 - 0.2, 0.4));
    if (m > 0) {
      // Rain chance: 20% → 45% → 25%.
      const r1 = ease(prog(t, T.n20 + 0.2, 1.2)), r2 = ease(prog(t, T.explains + 0.6, 1.2));
      const rainP = Math.round(lerp(lerp(20, 45, r1), 25, r2));
      const rainShown = t > T.rain3 - 0.3;
      const fadeRain = t > T.b5 ? 1 - 0.55 * prog(t, T.explaining, 0.6) : 1;
      node(ctx, 'rain', rainShown ? `rain ${rainP}%` : 'rain', C.blue, C.blueDeep, m * pop(t, T.rain - 0.3, 0.5) * fadeRain, 1, t > T.b3 && t < T.b4 ? prog(t, T.rain3 - 0.3, 0.4) : 0);
      node(ctx, 'road', t > T.roadworks4 - 0.2 ? 'roadworks ✓' : 'roadworks', C.peach, C.peachDeep, m * pop(t, T.roadworks - 0.3, 0.5), 1, t > T.b4 ? prog(t, T.roadworks4 - 0.3, 0.4) : 0);
      node(ctx, 'traffic', 'traffic', C.lavender, C.lavDeep, m * pop(t, T.traffic - 0.3, 0.5), 1, t > T.b3 && t < T.b4 ? prog(t, T.late3 + 0.8, 0.4) : 0);
      node(ctx, 'late', 'late arrivals', C.salmonTint, C.salmonDeep, m * pop(t, T.late - 0.3, 0.5), 1, t > T.b3 ? prog(t, T.late3, 0.4) : 0);
      link(ctx, 'rain', 'traffic', prog(t, T.traffic - 0.2, 0.6), m * fadeRain);
      link(ctx, 'road', 'traffic', prog(t, T.roadworks + 0.2, 0.6), m);
      link(ctx, 'traffic', 'late', prog(t, T.late - 0.3, 0.6), m);
      // Little tables of chances on each arrow.
      const tabA = m * prog(t, T.table - 0.3, 0.4);
      [[400, 735], [680, 735], [610, 935]].forEach(([x, y]) => {
        ctx.save(); ctx.globalAlpha = tabA; ctx.fillStyle = C.surface; ctx.strokeStyle = C.border; ctx.lineWidth = 2; roundRect(ctx, x - 24, y - 20, 48, 40, 6); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x, y - 20); ctx.lineTo(x, y + 20); ctx.moveTo(x - 24, y); ctx.lineTo(x + 24, y); ctx.stroke(); ctx.restore();
      });
      // Beat 3: evidence flows backwards.
      if (t > T.b3 && t < T.b4) {
        const f1 = prog(t, T.late3 + 0.3, 1.0, (x) => Math.min(1, Math.max(0, x))), f2 = prog(t, T.traffic3, 1.0, (x) => Math.min(1, Math.max(0, x)));
        if (f1 > 0 && f1 < 1) dot(ctx, lerp(N.late[0], N.traffic[0], f1), lerp(N.late[1] - 40, N.traffic[1] + 40, f1), 14, C.salmonDeep, m);
        if (f2 > 0 && f2 < 1) dot(ctx, lerp(N.traffic[0] - 60, N.rain[0] + 60, f2), lerp(N.traffic[1] - 30, N.rain[1] + 40, f2), 14, C.salmonDeep, m);
        text(ctx, 'reasoning backwards', CX, 1125, { font: F.semi(28), color: C.muted, alpha: m * prog(t, T.late3, 0.4) });
      }
      if (t > T.b4 && t < T.b5) text(ctx, 'explains the traffic', N.road[0], 560, { font: F.semi(30), color: C.peachDeep, alpha: m * prog(t, T.explains - 0.2, 0.4) });
      if (t > T.b5) tile(ctx, 'explaining away', CX, 1135, { fill: C.lavender, color: C.ink, size: 34, alpha: m, scale: pop(t, T.explaining - 0.2, 0.5) });
    }
    const b6 = a * prog(t, T.b6, 0.3);
    if (b6 > 0) {
      tile(ctx, 'Bayesian network', CX, 620, { fill: C.lavender, color: C.ink, size: 54, alpha: b6, scale: pop(t, T.bayesian - 0.2, 0.5) });
      text(ctx, 'a map of causes', CX, 760, { font: F.semi(40), color: C.ink, alpha: b6 * prog(t, T.bayesian + 1.2, 0.4) });
      text(ctx, 'any clue updates the rest', CX, 820, { font: F.semi(40), color: C.tealDeep, alpha: b6 * prog(t, T.updates - 0.3, 0.4) });
      tile(ctx, 'skip the rain tents', CX, 960, { fill: C.blue, color: C.ink, size: 36, alpha: b6, scale: pop(t, T.skips - 0.2, 0.5) });
      tile(ctx, 'staff to the car park', CX, 1060, { fill: C.peach, color: C.ink, size: 36, alpha: b6, scale: pop(t, T.staff - 0.2, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Bayesian networks',
    takeaway: 'A Bayesian network is a map of causes where every clue updates the rest.',
    section(t) {
      if (t < T.b2) return 'Bayesian networks';
      if (t < T.b3) return 'The map';
      if (t < T.b4) return 'Reason back';
      if (t < T.b5) return 'A new clue';
      if (t < T.b6) return 'Explaining away';
      return 'Name it';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { rain: C.blueDeep, roadworks: C.peachDeep, traffic: C.lavDeep, late: C.salmonDeep, arrivals: C.salmonDeep, bayesian: C.lavDeep, network: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); festival(ctx, t); },
  };
})();

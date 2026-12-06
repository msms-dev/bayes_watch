// Slope: Monty helps a gym track membership. Pastel Lab style.
// Script: video/scripts/slope.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, back, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    fast: at('fast'), changes: at('changes.'), monty: at("monty's"),
    b2: beat(2), year: at('year'), january: at('january'), from: at('from', 10), to260: at('260.'), summer: at('summer'),
    b3: beat(3), rise: at('rise'), jan2: at('january,', 15.5), rose: at('rose'), sixty: at('60', 19.5), july: at('july,'), rose0: at('0.', 22), zero: at('zero.'),
    b4: beat(4), steep: at('steep'), flat: at('flat', 27.5), cancel: at('cancel'), negative: at('negative'),
    b5: beat(5), curve: at('curve,'), zoom: at('zoom'), straight: at('straight,'), measure: at('measure'), derivative: at('derivative'),
    b6: beat(6), learn: at('learn.'), follow: at('follow'), downhill: at('downhill,'), smaller: at('smaller.'),
  };
  const months = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const members = [200, 260, 280, 295, 305, 310, 312, 312, 312, 330, 345, 350, 320];

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Slope', CX, 450, { font: F.semi(120), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    let ang = -0.6; ang = lerp(ang, 0, ease(prog(t, 1.4, 0.6))); ang = lerp(ang, 0.45, ease(prog(t, 2.6, 0.6)));
    const L = 320;
    strokeOn(ctx, [[CX - Math.cos(ang) * L, 840 - Math.sin(ang) * L], [CX + Math.cos(ang) * L, 840 + Math.sin(ang) * L]], prog(t, 0.2, 0.5), ang < -0.2 ? C.tealDeep : ang > 0.2 ? C.salmonDeep : C.lavDeep, 12, a);
    const lab = ang < -0.3 ? 'steep' : ang > 0.3 ? 'down' : 'flat';
    tile(ctx, lab, CX, 1080, { fill: C.surface, color: C.ink, size: 40, alpha: a * prog(t, 0.6, 0.3) });
    tile(ctx, 'how fast it changes', CX, 620, { fill: C.lavender, color: C.ink, size: 32, alpha: a, scale: pop(t, T.fast - 0.1, 0.5) });
  }

  function gym(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The gym', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.to260, T.derivative, T.smaller] });
    if (k < 0.9) return;
    // Beats 2–4: the membership chart.
    const ca = a * fadeOut(t, T.b5 - 0.3, 0.4);
    if (ca > 0 && t > T.b2 - 0.3) {
      const P = { l: 180, r: 960, t: 600, b: 1080 }, X = (i) => P.l + (i / 12) * (P.r - P.l), Y = (v) => P.b - ((v - 180) / 200) * (P.b - P.t);
      strokeOn(ctx, [[P.l, P.t - 20], [P.l, P.b], [P.r, P.b]], prog(t, T.b2, 0.6), C.muted, 3, ca);
      text(ctx, 'members', P.l + 8, P.t - 40, { font: F.semi(26), color: C.muted, align: 'left', alpha: ca * prog(t, T.b2, 0.4) });
      months.forEach((m, i) => { if (i % 2 === 1 || i === 12) text(ctx, m, X(i), P.b + 30, { font: F.mono(22), color: C.muted, alpha: ca * prog(t, T.year, 0.4) }); });
      const pts = members.map((v, i) => [X(i), Y(v)]);
      strokeOn(ctx, pts, prog(t, T.year - 0.2, 1.4), C.blueDeep, 6, ca);
      // Highlights.
      const seg = (i, col, k2, w = 10) => strokeOn(ctx, [pts[i], pts[i + 1]], k2, col, w, ca);
      seg(0, C.tealDeep, prog(t, T.january - 0.2, 0.5));
      seg(6, C.lavDeep, prog(t, T.summer - 0.2, 0.5));
      seg(11, C.salmonDeep, prog(t, T.cancel, 0.5));
      pts.forEach(([x, y], i) => E.dot(ctx, x, y, 8 * pop(t, T.year + i * 0.08, 0.3), C.blueDeep, ca));
      tile(ctx, '200 → 260', X(1) + 110, Y(250), { fill: C.tealTint, color: C.tealDeep, size: 28, alpha: ca * fadeOut(t, T.b3, 0.3), scale: pop(t, T.from, 0.5) });
      tile(ctx, 'flat', X(7), Y(312) - 50, { fill: C.lavender, color: C.ink, size: 28, alpha: ca * fadeOut(t, T.b3, 0.3), scale: pop(t, T.summer, 0.5) });
      // Beat 3: rise over run triangles.
      const b3 = ca * Math.min(prog(t, T.b3, 0.3), fadeOut(t, T.b4 - 0.2, 0.3));
      if (b3 > 0) {
        tile(ctx, 'slope = rise ÷ run', 640, 640, { fill: C.lavender, color: C.ink, size: 34, alpha: b3, scale: pop(t, T.rise - 0.1, 0.5) });
        strokeOn(ctx, [[X(0), Y(200)], [X(1), Y(200)]], prog(t, T.jan2, 0.4), C.peachDeep, 5, b3);
        text(ctx, '1 month', (X(0) + X(1)) / 2, Y(200) + 26, { font: F.semi(22), color: C.peachDeep, alpha: b3 * prog(t, T.jan2 + 0.3, 0.3) });
        strokeOn(ctx, [[X(1), Y(200)], [X(1), Y(260)]], prog(t, T.rose, 0.4), C.tealDeep, 5, b3);
        text(ctx, '+60', X(1) + 40, Y(230), { font: F.monoBold(30), color: C.tealDeep, alpha: b3 * prog(t, T.rose + 0.3, 0.3) });
        tile(ctx, 'slope = 60 a month', 400, 740, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b3, scale: pop(t, T.sixty - 0.1, 0.5) });
        strokeOn(ctx, [[X(6), Y(312) + 30], [X(7), Y(312) + 30]], prog(t, T.july, 0.4), C.peachDeep, 5, b3);
        tile(ctx, 'slope = 0', X(6.5), Y(312) + 80, { fill: C.lavender, color: C.ink, size: 30, alpha: b3, scale: pop(t, T.zero - 0.2, 0.5) });
      }
      // Beat 4: steep, flat, down.
      const b4 = ca * prog(t, T.b4, 0.3);
      if (b4 > 0) {
        tile(ctx, 'steep = fast growth', 430, 990, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: b4, scale: pop(t, T.steep - 0.1, 0.5) });
        tile(ctx, 'flat = no change', X(7), Y(312) - 60, { fill: C.lavender, color: C.ink, size: 28, alpha: b4, scale: pop(t, T.flat - 0.1, 0.5) });
        tile(ctx, 'negative slope', X(11) - 40, Y(300) + 70, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: b4, scale: pop(t, T.negative - 0.1, 0.5) });
      }
    }
    // Beat 5: a curve, zoomed in.
    const za = a * Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.2, 0.4));
    if (za > 0) {
      const f = (x) => 1000 - 380 * Math.sqrt(x / 10), X = (x) => 170 + x * 78;
      strokeOn(ctx, Array.from({ length: 61 }, (_, i) => { const x = 0.05 + i * (10 / 60); return [X(x), f(x)]; }), prog(t, T.b5, 0.8), C.blueDeep, 6, za);
      const x0 = 3, px = X(x0), py = f(x0);
      E.dot(ctx, px, py, 12 * pop(t, T.zoom - 0.3, 0.4), C.peachDeep, za);
      // Magnifier.
      const km = ease(prog(t, T.zoom, 1.2));
      if (km > 0) {
        const mx = 780, my = 680, R = 150 * km;
        ctx.save(); ctx.globalAlpha = za; ctx.beginPath(); ctx.arc(mx, my, R, 0, 6.28); ctx.fillStyle = C.surface; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.peachDeep; ctx.stroke(); ctx.clip();
        const zoomK = lerp(1, 6, km), d = (f(x0 + 0.01) - f(x0 - 0.01)) / (X(0.01) - X(-0.01));
        ctx.beginPath(); for (let i = -30; i <= 30; i++) { const dx = i * 6; const xx = x0 + dx / 78 / zoomK; const yy = (f(xx) - py) * zoomK; i === -30 ? ctx.moveTo(mx + dx, my + yy) : ctx.lineTo(mx + dx, my + yy); } ctx.strokeStyle = C.blueDeep; ctx.lineWidth = 6; ctx.stroke();
        const kt = prog(t, T.measure - 0.2, 0.5);
        if (kt > 0) { ctx.beginPath(); ctx.moveTo(mx - 140, my - 140 * d); ctx.lineTo(mx + 140, my + 140 * d); ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.globalAlpha = za * kt; ctx.stroke(); }
        ctx.restore();
        strokeOn(ctx, [[px + 12, py - 6], [mx - R * 0.85, my + R * 0.4]], km, C.peachDeep, 3, za, [6, 6]);
        tile(ctx, 'looks straight', mx, my + R + 40, { fill: C.surface, color: C.ink, size: 26, alpha: za, scale: pop(t, T.straight - 0.1, 0.5) });
      }
      tile(ctx, 'the derivative', CX, 1110, { fill: C.peach, color: C.ink, size: 36, alpha: za, scale: pop(t, T.derivative - 0.1, 0.5) });
    }
    // Beat 6: models follow the slope downhill.
    const va = a * prog(t, T.b6, 0.4);
    if (va > 0) {
      const V = (x) => 1060 - 400 * ((x - CX) / 380) ** 2;
      strokeOn(ctx, Array.from({ length: 41 }, (_, i) => { const x = 160 + i * 19; return [x, V(x)]; }), prog(t, T.b6, 0.8), C.peach, 9, va);
      const bx = lerp(200, CX, ease(prog(t, T.follow, 2.4)));
      E.dot(ctx, bx, V(bx) - 22, 20, C.tealDeep, va);
      if (bx < CX - 20) arrow(ctx, bx + 30, V(bx) - 10, bx + 110, V(bx + 80) - 10, C.tealDeep, { k: 1, width: 5, head: 16, alpha: va });
      tile(ctx, 'follow the slope downhill', CX, 560, { fill: C.tealTint, color: C.tealDeep, size: 32, alpha: va, scale: pop(t, T.follow - 0.1, 0.5) });
      tile(ctx, 'smaller mistakes', CX, 1110, { fill: C.lavender, color: C.ink, size: 32, alpha: va, scale: pop(t, T.smaller - 0.3, 0.5) });
    }
  }

  window.SCENE = {
    title: 'Slope',
    takeaway: 'Slope is rise over run: how fast one thing changes as another grows.',
    section(t) {
      if (t < T.b2) return 'Slope';
      if (t < T.b3) return 'A year of members';
      if (t < T.b4) return 'Rise over run';
      if (t < T.b5) return 'Steep, flat, down';
      if (t < T.b6) return 'On a curve';
      return 'How models learn';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { slope: C.lavDeep, slopes: C.salmonDeep, rise: C.tealDeep, run: C.peachDeep, steep: C.tealDeep, flat: C.lavDeep, negative: C.salmonDeep, derivative: C.peachDeep, downhill: C.tealDeep, curve: C.blueDeep },
    draw(ctx, t) { hook(ctx, t); gym(ctx, t); },
  };
})();

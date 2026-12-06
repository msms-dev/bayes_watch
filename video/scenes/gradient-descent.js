// Gradient descent: walking downhill in fog. Script: video/scripts/gradient-descent.md
(() => {
  const { C, F, Z, lerp, ease, easeOut, prog, at, beat, text, dot, arrow, panel, camera, equation } = E;
  const f = (x, y = 0) => 0.45 * (x * x + y * y);

  // Key moments, taken from the narration timings.
  const T = {
    walk: at('downhill', 3), blind: at('blindfolded'), fog: at('fog', 8),
    feel: at('slope', 12), step1: at('downhill', 15), step2: at('step', 17.5),
    b3: beat(3), height: at('height', 21), loss: at('loss', 23), weight: at('weight', 27), slope: at('slope', 28),
    b4: beat(4), nw: at('new', 32), eq: at('equals', 33), old: at('old', 33), minus: at('minus', 34),
    lr: at('learning', 35), times: at('times', 36), sl: at('slope', 36.5), minus2: at('minus', 38), against: at('against', 39), lr2: at('learning', 42),
    b5: beat(5), small: at('small', 46), big: at('big', 49), right: at('right', 54),
    b6: beat(6), flat: at('flattens', 61),
    b7: beat(7), mill2: at('millions', 65), but: at('but', 66.5), feel3: at('feel', 69), step3: at('step', 70), repeat: at('repeat', 71),
  };

  // Ball position over time: [time, x]. Each move eases over 0.6 s.
  const moves = [[0, 1.6], [T.walk, 1.32], [T.step1, 1.02], [T.step2, 0.78], [T.against, 0.5]];
  const ballX = (t) => {
    let x = moves[0][1];
    for (let i = 1; i < moves.length; i++) x = lerp(x, moves[i][1], prog(t, moves[i][0], 0.6));
    return x;
  };

  const VIEW3D = { cx: 500, cy: 930, scale: 165, yaw: 0.62, elev: 0.62 };
  const VIEW2D = { cx: 500, cy: 1030, scale: 160, yaw: 0, elev: 0 };
  const VIEWEQ = { cx: 500, cy: 1110, scale: 125, yaw: 0, elev: 0 };
  const mix = (a, b, k) => Object.fromEntries(Object.keys(a).map((key) => [key, lerp(a[key], b[key], k)]));

  function viewAt(t) {
    const toFlat = prog(t, T.height, 1.6), toEq = prog(t, T.b4 + 0.2, 1.0), back = prog(t, T.b7 + 0.1, 1.6);
    let v = mix(VIEW3D, VIEW2D, toFlat);
    v = mix(v, VIEWEQ, toEq);
    if (t > T.b6 - 0.5) v = mix(VIEWEQ, VIEW2D, prog(t, T.b6 - 0.4, 0.8));
    if (t > T.b7) v = mix(VIEW2D, VIEW3D, back);
    v.yaw += 0.05 * Math.sin(t * 0.25) * (1 - toFlat + back);
    return { v, flatK: Math.min(toFlat, 1 - back) };
  }

  function surface(ctx, cam, flatK, alpha = 1) {
    const R = 2, mesh = 0.4 * (1 - flatK) * alpha;
    const line = (pts, a, w, col) => {
      if (a <= 0.01) return;
      ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
      pts.forEach(([x, y], j) => { const [sx, sy] = cam(x, y, f(x, y)); j ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); });
      if (col === C.ink && flatK > 0.5) { ctx.shadowColor = C.ink; ctx.shadowBlur = 10; }
      ctx.stroke(); ctx.restore();
    };
    for (let i = 1; i <= 8; i++) { const r = (R * i) / 8; line(Array.from({ length: 61 }, (_, j) => [r * Math.cos((j / 60) * 2 * Math.PI), r * Math.sin((j / 60) * 2 * Math.PI)]), mesh, 2, C.muted); }
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 2 * Math.PI; if (i % 8 === 0) continue; line(Array.from({ length: 21 }, (_, j) => [((R * j) / 20) * Math.cos(a), ((R * j) / 20) * Math.sin(a)]), mesh, 2, C.muted); }
    line(Array.from({ length: 41 }, (_, j) => [-R + (2 * R * j) / 40, 0]), lerp(0.55, 1, flatK) * alpha, lerp(2.5, 5, flatK), C.ink);
  }

  const ballAt = (cam, x) => cam(x, 0, f(x));

  /** Downhill arrow from the ball along the curve. */
  function slopeArrow(ctx, cam, x, k, label = '') {
    const [x1, y1] = ballAt(cam, x), [x2, y2] = ballAt(cam, x - 0.55);
    arrow(ctx, x1, y1 - 30, x2, y2 - 30, C.teal, { k });
    if (label) text(ctx, label, (x1 + x2) / 2 + 20, Math.min(y1, y2) - 80, { font: F.mono(36), color: C.teal, alpha: k });
  }

  function fog(ctx, t, bx, by) {
    const k = Math.min(prog(t, T.blind - 0.1, 1.4), 1 - prog(t, T.b3 + 0.2, 1.2));
    if (k <= 0) return;
    const g = ctx.createRadialGradient(bx, by, 70, bx, by, 330);
    g.addColorStop(0, 'rgba(14,17,22,0)'); g.addColorStop(1, `rgba(14,17,22,${0.96 * k})`);
    ctx.fillStyle = g; ctx.fillRect(0, E.Z.stageTop - 60, E.W, E.Z.stageBottom - E.Z.stageTop + 120);
    for (let i = 0; i < 5; i++) {
      const x = ((t * 22 + i * 260) % 1400) - 200, y = 600 + 110 * i;
      const w = ctx.createRadialGradient(x, y, 0, x, y, 260);
      w.addColorStop(0, `rgba(195,200,209,${0.05 * k})`); w.addColorStop(1, 'rgba(195,200,209,0)');
      ctx.fillStyle = w; ctx.fillRect(x - 260, y - 260, 520, 520);
    }
  }

  function axes(ctx, cam, t, alpha) {
    const k = prog(t, T.height + 0.8, 0.8);
    if (k <= 0 || alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha;
    const [ox, oy] = cam(-2.6, 0, 0), [xx] = cam(2.6, 0, 0), [, ty] = cam(-2.6, 0, 2.7);
    ctx.strokeStyle = C.border; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(lerp(ox, xx, k), oy); ctx.moveTo(ox, oy); ctx.lineTo(ox, lerp(oy, ty, k)); ctx.stroke();
    const kl = prog(t, T.loss, 0.5), kw = prog(t, T.weight, 0.5);
    text(ctx, 'loss', ox + 18, ty - 34, { font: F.mono(34), color: C.ink, align: 'left', alpha: kl });
    text(ctx, 'how wrong the model is', ox + 18, ty + 6, { font: F.sans(28), color: C.muted, align: 'left', alpha: kl });
    text(ctx, 'weight', xx, oy + 44, { font: F.mono(34), color: C.lav, align: 'right', alpha: kw });
    text(ctx, "the model's setting", xx, oy + 84, { font: F.sans(28), color: C.muted, align: 'right', alpha: kw });
    ctx.restore();
  }

  // Step-size panels: [label, rate, start x, start time].
  function miniCurve(ctx, px, py, pw, ph, alpha) {
    const cx = px + pw / 2, cy = py + ph - 70, s = 56;
    const P = (x) => [cx + x * s, cy - f(x) * s];
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath();
    for (let j = 0; j <= 40; j++) { const x = -2.1 + (4.2 * j) / 40, [a, b] = P(x); j ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }
    ctx.stroke(); ctx.restore();
    return P;
  }

  function stepPanel(ctx, t, i, label, rate, x0, t0, endT) {
    const pw = 278, gap = 22, px = 500 - (3 * pw + 2 * gap) / 2 + i * (pw + gap), py = 520, ph = 560;
    const a = Math.min(prog(t, t0 - 0.3, 0.5), 1 - prog(t, endT, 0.5));
    if (a <= 0) return;
    panel(ctx, px, py, pw, ph, { alpha: a });
    text(ctx, label, px + pw / 2, py + 50, { font: F.semi(36), color: C.amber, alpha: a });
    text(ctx, `rate ${rate}`, px + pw / 2, py + 92, { font: F.mono(28), color: C.amber, alpha: 0.75 * a });
    const P = miniCurve(ctx, px, py, pw, ph, a);
    const dt = i === 1 ? 0.42 : 0.5, n = Math.max(0, Math.floor((t - t0) / dt));
    const xs = [x0];
    for (let s = 0; s < Math.min(n + 1, 14); s++) xs.push(xs.at(-1) - rate * xs.at(-1));
    const kk = ease(((t - t0) / dt) % 1), cur = Math.min(n, 13);
    let bx = t < t0 ? x0 : lerp(xs[cur], xs[cur + 1], kk);
    ctx.save(); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 24); ctx.clip();
    ctx.strokeStyle = C.teal; ctx.globalAlpha *= 0.45 * a; ctx.lineWidth = 2;
    ctx.beginPath(); xs.slice(0, cur + 1).forEach((x, j) => { const [p, q] = P(x); j ? ctx.lineTo(p, q) : ctx.moveTo(p, q); }); ctx.stroke();
    ctx.restore();
    if (Math.abs(bx) < 3.2) { const [p, q] = P(bx); ctx.save(); ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 24); ctx.clip(); dot(ctx, p, q - 12, 13, C.lav, a); ctx.restore(); }
  }

  function shrinkingSteps(ctx, t, cam) {
    const t0 = T.b6 + 0.35, dt = 0.62, xs = [1.9];
    for (let s = 0; s < 8; s++) xs.push(xs.at(-1) * 0.68);
    const n = Math.floor((t - t0) / dt), cur = Math.max(0, Math.min(n, 7)), kk = t < t0 ? 0 : ease(((t - t0) / dt) % 1);
    const bx = n >= 8 ? xs[8] : lerp(xs[cur], xs[cur + 1], t < t0 ? 0 : kk);
    // Step arrows under the curve, each shorter than the last.
    for (let j = 0; j < Math.min(n + 1, 8); j++) {
      const [a1, b1] = cam(xs[j], 0, 0), [a2] = cam(xs[j + 1], 0, 0);
      const k = j < n ? 1 : kk;
      arrow(ctx, a1, b1 + 50 + j * 0, a2, b1 + 50, C.teal, { k, width: 5, head: 16, alpha: 0.9 });
    }
    const [sx, sy] = ballAt(cam, bx);
    dot(ctx, sx, sy - 16, 16, C.lav);
    text(ctx, `slope = ${bx.toFixed(2)}`, 500, 560, { font: F.monoBold(54), color: C.teal, glow: 16, alpha: prog(t, T.b6, 0.5) });
    // Flat tangent at the bottom.
    const kf = prog(t, T.flat, 0.6);
    if (kf > 0) { const [l, y] = cam(-0.9, 0, 0), [r] = cam(0.9, 0, 0); ctx.save(); ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.globalAlpha = kf; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(l, y - 4); ctx.lineTo(r, y - 4); ctx.stroke(); ctx.restore(); }
  }

  window.SCENE = {
    title: 'Gradient descent',
    takeaway: 'Feel the slope, step downhill, repeat. That’s how models learn.',
    keywords: { slope: C.teal, weight: C.lav, weights: C.lav, learning: C.amber, rate: C.amber, minus: C.coral, loss: C.ink, downhill: C.teal },
    draw(ctx, t) {
      const { v, flatK } = viewAt(t);
      const cam = camera(v);
      const mainA = 1 - E.window(t, T.b5 - 0.3, T.b6 - 0.1, 0.5);
      const inB6 = E.window(t, T.b6 - 0.4, T.b7 + 0.4, 0.4);

      // Many surfaces for "millions of weights".
      const manyK = Math.min(prog(t, T.mill2 - 0.2, 0.8), 1 - prog(t, T.but, 0.8));
      if (manyK > 0) {
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
          if (r === 1 && c === 1) continue;
          const mc = camera({ cx: 200 + c * 300, cy: 540 + r * 175, scale: 36, yaw: 0.6 + r * 0.3 + c * 0.2 + t * 0.1, elev: 0.6 });
          surface(ctx, mc, 0, 0.6 * manyK);
        }
        text(ctx, 'millions of weights', 500, 1170, { font: F.mono(40), color: C.lav, alpha: manyK, glow: 14 });
      }

      if (mainA > 0) {
        ctx.save(); ctx.globalAlpha = mainA * (1 - 0.8 * manyK);
        surface(ctx, cam, flatK);
        axes(ctx, cam, t, flatK * (1 - inB6));
        if (inB6 < 0.5) {
          const bx = t > T.b7 ? 0.1 : ballX(t), [sx, sy] = ballAt(cam, bx);
          dot(ctx, sx, sy - 16, 17, C.lav);
          const ka = Math.min(prog(t, T.feel, 0.5), 1 - prog(t, T.b5 - 0.4, 0.3));
          if (t < T.b7) slopeArrow(ctx, cam, bx, ka, t > T.slope ? 'slope' : '');
          fog(ctx, t, sx, sy);
        }
        if (inB6 > 0) { ctx.save(); ctx.globalAlpha *= inB6; shrinkingSteps(ctx, t, cam); ctx.restore(); }
        ctx.restore();
      }

      // The update rule.
      const eqA = 1 - prog(t, T.b5 - 0.4, 0.4);
      if (t > T.nw - 0.2 && eqA > 0) {
        ctx.save(); ctx.globalAlpha = eqA;
        equation(ctx, [{ s: 'new weight', color: C.lav, t: T.nw }, { s: '=', t: T.eq }], t, 500, { size: 52, gap: 18 });
        equation(ctx, [
          { s: 'old weight', color: C.lav, t: T.old }, { s: '−', color: C.coral, t: T.minus }, { s: 'learning rate', color: C.amber, t: T.lr }, { s: '×', t: T.times }, { s: 'slope', color: C.teal, t: T.sl },
        ], t, 590, { size: 46, gap: 14, maxW: 900, pulse: [{ i: 1, t: T.minus2 }, { i: 2, t: T.lr2 }] });
        ctx.restore();
      }

      // Step sizes.
      stepPanel(ctx, t, 0, 'too small', 0.05, -1.8, T.small, T.b6 - 0.3);
      stepPanel(ctx, t, 1, 'too big', 2.1, 0.9, T.big, T.b6 - 0.3);
      stepPanel(ctx, t, 2, 'just right', 0.6, 1.8, T.right, T.b6 - 0.3);

      // Closing chips.
      [['feel the slope', C.teal, T.feel3], ['step downhill', C.lav, T.step3], ['repeat', C.ink, T.repeat]].forEach(([s, col, t0], i) => {
        const k = prog(t, t0, 0.4, easeOut);
        if (k <= 0) return;
        ctx.font = F.mono(32); const w = ctx.measureText(s).width + 44, x = [180, 500, 790][i];
        ctx.save(); ctx.globalAlpha = k; E.roundRect(ctx, x - w / 2, 400 - 30 + (1 - k) * 16, w, 60, 30);
        ctx.fillStyle = col + '1A'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        text(ctx, s, x, 401 + (1 - k) * 16, { font: F.mono(32), color: col, alpha: k });
      });
    },
  };
})();

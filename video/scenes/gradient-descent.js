// Gradient descent: Monty helps an ice cream van, in the Pastel Lab infographic style.
// Script: video/scripts/gradient-descent.md
(() => {
  const { C, F, Z, lerp, ease, easeOut, back, quad, prog, at, beat, text, card, tile, roundRect, clamp, dot, arrow, equation } = E;
  const CX = Z.cx, win = E.window;

  const T = {
    walks: at('walks'), leo: at('monty'), he: at('he', 19.0), predict: at('predict'), temp1: at('temperature', 9.2),
    b2: beat(2), cones: at('cones', 13.4), weight: at('weight', 17.7), guess: at('guess'), two: at('2', 20.2), twenty: at('20', 22.4), predicts: at('predicts'), sixty: at('60', 26.4),
    b3: beat(3), misses: at('misses'), total: at('total'), loss: at('loss', 34.2), now: at('now'), valley: at('valley', 38.8), best: at('best'),
    b4: beat(4), cant: at("can't"), fog: at('fog'), slope: at('slope', 49.5), step1: at('step', 52.4), feel2: at('feel', 54.0), step2: at('step', 55.0),
    b5: beat(5), gradient: at('gradient'), New: at('new', 61.3), eq: at('equals', 61.8), old: at('old'), minus: at('minus', 63.3), stepSize: at('step', 63.9), times: at('times', 64.5), slope2: at('slope', 64.9), sign: at('minus', 66.3), learning: at('learning', 70.5),
    b6: beat(6), make: at('make'), small: at('small', 75.9), tooBig: at('too', 78.5), get: at('get', 82.0), until: at('until'), fits: at('fits'),
    b7: beat(7), millions: at('millions'), feel3: at('feel', 93.7), step3: at('step', 94.9), repeat: at('repeat'),
  };
  const fadeOut = (t, t0, d = 0.5) => 1 - prog(t, t0, d);
  const pop = (t, t0, d = 0.6) => back(prog(t, t0, d, clamp));
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  // ---------- helpers ----------
  const strokeOn = (ctx, pts, k, color, width = 4, alpha = 1, dash = null) => {
    if (k <= 0 || alpha <= 0) return;
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = segs.reduce((a, b) => a + b, 0) * Math.min(k, 1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 0; i < segs.length && left > 0; i++) { const f = Math.min(1, left / segs[i]); ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); left -= segs[i]; }
    ctx.stroke(); ctx.restore();
  };
  const ball = (ctx, x, y, a = 1, r = 20) => dot(ctx, x, y, r, C.tealDeep, a);
  /** A small cone icon. */
  function cone(ctx, x, y, s = 1, a = 1) {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(0, 36); ctx.closePath(); ctx.fillStyle = C.peach; ctx.fill();
    ctx.beginPath(); ctx.arc(0, -8, 17, 0, Math.PI * 2); ctx.fillStyle = C.salmon; ctx.fill();
    ctx.restore();
  }

  // ---------- Leo's days ----------
  const days = [[12, 38], [15, 44], [17, 52], [20, 60], [22, 64], [25, 77], [28, 82], [30, 92]];
  const loss = (w) => days.reduce((s, [x, y]) => s + (y - w * x) ** 2, 0) / days.length;
  const LMAX = loss(0);
  const BEST = days.reduce((s, [x, y]) => s + x * y, 0) / days.reduce((s, [x]) => s + x * x, 0);

  const FULL = { x: 70, y: 420, w: 940, h: 750 };
  const TOP = { x: 70, y: 420, w: 940, h: 380 };
  const plotOf = (b) => ({ l: b.x + 110, r: b.x + b.w - 140, t: b.y + 140, b: b.y + b.h - 90 });

  /** The temperature–cones chart. */
  function chart(ctx, t, b, { a = 1, w = null, axesK = 1, dotsAt = null, header = 'leo' } = {}) {
    if (a <= 0) return;
    const P = plotOf(b), X = (v) => P.l + (v / 32) * (P.r - P.l), Y = (v) => P.b - (v / 100) * (P.b - P.t);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    // Header: the van, then the model's formula.
    const hy = b.y + 50, swap = prog(t, T.cones - 0.4, 0.4);
    if (header === 'leo') {
      cone(ctx, b.x + 62, hy - 4, 0.8, a * (1 - swap));
      text(ctx, 'The ice cream van', b.x + 110, hy, { font: F.semi(40), color: C.ink, align: 'left', alpha: a * (1 - swap) });
    }
    if (swap > 0 || header === 'formula') {
      const segs = [['cones sold = ', C.ink], ['weight', C.lavDeep], [' × temperature', C.ink]];
      ctx.save(); ctx.font = F.semi(40);
      const full = segs.map((s) => s[0]).join(''), total = ctx.measureText(full).width;
      const n = Math.round(full.length * (header === 'formula' ? 1 : prog(t, T.cones, 2.6, clamp)));
      const glow = win(t, T.weight - 0.2, T.weight + 1.4, 0.3);
      let x = b.x + b.w / 2 - total / 2, used = 0;
      segs.forEach(([s, col]) => {
        const part = s.slice(0, Math.max(0, n - used)); used += s.length;
        if (part) text(ctx, part, x, hy, { font: F.semi(40), color: col, align: 'left', alpha: a * (header === 'formula' ? 1 : swap), glow: col === C.lavDeep ? 24 * glow : 0 });
        x += ctx.measureText(s).width;
      });
      ctx.restore();
    }
    // Axes.
    strokeOn(ctx, [[P.l, P.t - 20], [P.l, P.b], [P.r + 20, P.b]], axesK, C.muted, 3, a);
    const la = a * prog(t, T.predict + 0.4, 0.5) * (header === 'formula' ? 0 : 1) + (header === 'formula' ? a : 0);
    text(ctx, 'temperature °C', (P.l + P.r) / 2, P.b + 58, { font: F.mono(26), color: C.muted, alpha: la * Math.min(1, b.h / 600) });
    [10, 20, 30].forEach((v) => text(ctx, `${v}°`, X(v), P.b + 16, { font: F.mono(20), color: C.muted, alpha: la * 0.8, base: 'top' }));
    text(ctx, 'cones', P.l + 14, P.t - 14, { font: F.mono(24), color: C.muted, align: 'left', alpha: la });
    // The model's line.
    if (w !== null) {
      const xEnd = Math.min(32, 100 / Math.max(w, 0.01));
      strokeOn(ctx, [[X(0), Y(0)], [X(xEnd), Y(w * xEnd)]], 1, C.lavDeep, 7, a);
    }
    // Days.
    const r = Math.max(9, 14 * Math.sqrt(b.h / 750));
    days.forEach(([x, y], i) => {
      const k = dotsAt ? dotsAt(i) : 1;
      if (k <= 0) return;
      const drop = (1 - clamp(k)) * -120;
      ctx.save(); ctx.globalAlpha = a * clamp(k * 3); ctx.beginPath(); ctx.arc(X(x), Y(y) + drop, r * Math.min(k, 1.15), 0, 6.28);
      ctx.fillStyle = C.blue; ctx.fill(); ctx.strokeStyle = C.blueDeep; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    });
    return { X, Y, P };
  }

  /** The model's weight at time t (the line in the chart). */
  function lineW(t) {
    if (t < T.b3 + 2) return 2 * easeOut(prog(t, T.guess, 0.9, clamp));
    if (t < T.now + 0.6) return 2;
    if (t < T.now + 1.0) return lerp(2, 0.6, ease(prog(t, T.now + 0.6, 0.4)));
    if (t < T.best - 0.4) return lerp(0.6, 4.8, ease(prog(t, T.now + 1.0, T.valley - T.now - 1.2)));
    return lerp(4.8, BEST, ease(prog(t, T.best - 0.4, 0.8)));
  }
  const SWEEP = [0.6, 1.2, 1.8, 2.4, 3.0, 3.6, 4.2, 4.8];

  // ---------- beat 1 ----------
  function intro(ctx, t) {
    const a = fadeOut(t, T.leo - 0.4, 0.5);
    if (a <= 0) return;
    text(ctx, 'HOW IT ACTUALLY WORKS', CX, 400, { font: F.mono(28), color: C.muted, alpha: a * prog(t, 0, 0.5), spacing: '3px' });
    text(ctx, 'Gradient descent', CX, 485, { font: F.semi(100), color: C.ink, alpha: a * prog(t, 0.1, 0.6) });
    const vy = (x) => 1040 - 330 * ((x - CX) / 400) ** 2;
    const pts = Array.from({ length: 41 }, (_, i) => { const x = 140 + i * 20; return [x, vy(x)]; });
    strokeOn(ctx, pts, prog(t, 0.4, 1.2), C.peach, 12, a);
    const s = Math.max(0, t - T.walks), x = CX - 360 * Math.exp(-1.6 * s) * Math.cos(3.0 * s);
    const yb = vy(x) - 30;
    if (t > 1.2) ball(ctx, x, yb, a * prog(t, 1.2, 0.5), 22);
    // A soft trail as it rolls.
    if (s > 0 && s < 2.5) for (let i = 1; i <= 5; i++) { const s2 = Math.max(0, s - i * 0.06), x2 = CX - 360 * Math.exp(-1.6 * s2) * Math.cos(3.0 * s2); dot(ctx, x2, vy(x2) - 30, 22 - i * 3, C.teal, a * 0.25 * (1 - i / 6)); }
    tile(ctx, 'downhill', CX, 1110, { fill: C.tealTint, color: C.tealDeep, size: 34, alpha: a, scale: pop(t, T.walks + 0.4, 0.5) });
  }

  // ---------- beats 1–3: Leo's chart ----------
  function leo(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b4 - 0.2, 0.5));
    if (t < T.leo - 0.3 || a <= 0) return;
    const k = pop(t, T.leo - 0.2, 0.7), shrink = ease(prog(t, T.now + 0.2, 0.8));
    const b = boxLerp(FULL, TOP, shrink);
    ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(k, k); ctx.translate(-CX, -(b.y + b.h / 2));
    const showLine = t > T.guess - 0.1;
    const res = chart(ctx, t, b, { a, w: showLine ? lineW(t) : null, axesK: prog(t, T.predict - 0.2, 0.8), dotsAt: (i) => back(prog(t, T.predict + 0.6 + i * 0.16, 0.5, clamp)) });
    ctx.restore();
    E.montyAt(ctx, t, b.x + b.w - 60, b.y + 50, 90, T.leo, { alpha: a * fadeOut(t, T.cones - 0.4, 0.4), hops: [T.leo + 0.8] });
    if (!res) return;
    const { X, Y } = res;
    // Beat 2: the 20 degree day.
    const b2a = a * fadeOut(t, T.b3 - 0.2, 0.4);
    if (b2a > 0) {
      tile(ctx, '2 cones per degree', 330, 600, { fill: C.lavender, color: C.ink, size: 30, alpha: b2a, scale: pop(t, T.two, 0.5) });
      strokeOn(ctx, [[X(20), Y(0)], [X(20), Y(40)]], prog(t, T.twenty, 0.6), C.peachDeep, 4, b2a, [10, 10]);
      if (t > T.twenty + 0.4) dot(ctx, X(20), Y(40), 12 * pop(t, T.twenty + 0.4, 0.4), C.peachDeep, b2a);
      tile(ctx, 'predicts 40', X(20) + 150, Y(40) + 30, { fill: C.peach, color: C.ink, size: 30, alpha: b2a, scale: pop(t, T.predicts + 0.3, 0.5) });
      const ks = prog(t, T.sixty - 0.1, 0.4);
      if (ks > 0) {
        const pulse = 1 + 0.25 * Math.max(0, Math.sin((t - T.sixty) * 6)) * fadeOut(t, T.sixty + 1.2, 0.4);
        ctx.save(); ctx.globalAlpha = b2a * ks; ctx.strokeStyle = C.greenDeep; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(X(20), Y(60), 24 * pulse, 0, 6.28); ctx.stroke(); ctx.restore();
        tile(ctx, 'sold 60', X(20) - 150, Y(60) - 40, { fill: C.greenFill, color: C.greenDeep, size: 30, alpha: b2a, scale: pop(t, T.sixty, 0.5) });
        strokeOn(ctx, [[X(20) + 1, Y(40)], [X(20) + 1, Y(60)]], prog(t, T.sixty + 0.4, 0.5), C.salmonDeep, 9, b2a);
      }
    }
    // Beat 3: every miss, then the loss stack.
    if (t > T.misses - 0.3 && t < T.now + 1.2) {
      const fly = ease(prog(t, T.total - 0.3, 0.9)), fa = a * fadeOut(t, T.now + 0.2, 0.4);
      const stackX = 930, gaps = days.map(([x, y]) => ({ x, y, len: Y(2 * x) - Y(y) }));
      let acc = 0;
      gaps.forEach((g, i) => {
        const k = prog(t, T.misses + i * 0.1, 0.4), h = g.len * lerp(1, 0.34, fly);
        const x0 = X(g.x), y0 = Y(g.y), y1 = Y(2 * g.x);
        const sx = lerp(x0, stackX, fly), sy = lerp(y1, Y(0) - acc, fly);
        acc += g.len * 0.34;
        strokeOn(ctx, [[sx, sy], [sx, sy - (fly > 0 ? h : y1 - y0)]], k, C.salmon, lerp(8, 28, fly), fa);
      });
      const kl = pop(t, T.loss - 0.3, 0.5);
      tile(ctx, 'loss', stackX, Y(0) - acc - 44, { fill: C.salmonTint, color: C.salmonDeep, size: 32, alpha: fa, scale: kl });
    }
  }

  // ---------- the loss valley (beats 3–5) ----------
  const VB3 = { x: 70, y: 830, w: 940, h: 340 }, VB4 = { x: 70, y: 420, w: 940, h: 750 }, VB5 = { x: 70, y: 610, w: 940, h: 560 };
  const steps = [[T.step1, 1.55], [T.step2, 2.05], [T.slope2 + 0.2, 2.4], [T.sign, 2.66], [T.sign + 1.2, 2.82], [T.learning - 0.3, 2.9]];
  function ballW(t) {
    let w = 0.9;
    for (const [s, to] of steps) { const k = ease(prog(t, s, 0.55)); if (k > 0) w = lerp(w, to, k); }
    return w;
  }
  function hop(t) { return steps.reduce((m, [s]) => Math.max(m, Math.sin(Math.PI * clamp((t - s) / 0.55))), 0); }

  function valleyScene(ctx, t) {
    const a = Math.min(prog(t, T.now + 0.2, 0.5), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    const b = t < T.b5 ? boxLerp(VB3, VB4, ease(prog(t, T.b4 - 0.1, 0.9))) : boxLerp(VB4, VB5, ease(prog(t, T.b5 + 0.2, 0.9)));
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    const P = { l: b.x + 90, r: b.x + b.w - 60, t: b.y + 80, b: b.y + b.h - 60 };
    const X = (w) => P.l + (w / 5) * (P.r - P.l), Y = (L) => P.b - (L / LMAX) * (P.b - P.t) * 0.95;
    strokeOn(ctx, [[P.l, P.t - 20], [P.l, P.b], [P.r + 10, P.b]], prog(t, T.now + 0.4, 0.7), C.muted, 3, a);
    text(ctx, 'loss', P.l - 10, b.y + 40, { font: F.semi(32), color: C.salmonDeep, align: 'left', alpha: a });
    text(ctx, 'weight', P.r, b.y + 40, { font: F.semi(32), color: C.lavDeep, align: 'right', alpha: a });
    [1, 2, 3, 4, 5].forEach((v) => text(ctx, String(v), X(v), P.b + 14, { font: F.mono(22), color: C.muted, alpha: a * 0.8, base: 'top' }));
    // Points traced by the sweep, then the smooth valley.
    const sweepK = prog(t, T.now + 1.0, T.valley - T.now - 1.2, (k) => clamp(k));
    const curveK = prog(t, T.valley - 0.2, 0.9);
    SWEEP.forEach((w, i) => {
      const shown = (sweepK * 4.2 + 0.6) >= w - 0.01 && t > T.now + 1.0;
      if (!shown) return;
      const k = back(clamp((t - (T.now + 1.0 + ((w - 0.6) / 4.2) * (T.valley - T.now - 1.2))) / 0.35));
      dot(ctx, X(w), Y(loss(w)), 12 * k, C.peachDeep, a * (1 - 0.6 * curveK));
    });
    const pts = Array.from({ length: 61 }, (_, i) => { const w = 0.15 + i * (4.85 / 60); return [X(w), Y(loss(w))]; });
    strokeOn(ctx, pts, curveK, C.peach, 9, a);
    // The best weight.
    const kb = pop(t, T.best - 0.1, 0.6) * fadeOut(t, T.b4 - 0.3, 0.4);
    if (kb > 0.01) {
      dot(ctx, X(BEST), Y(loss(BEST)), 14 * kb, C.tealDeep, a);
      tile(ctx, 'best weight ≈ 3', X(BEST), Y(loss(BEST)) - 70, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a, scale: kb });
    }
    // Beats 4–5: the ball in the fog.
    if (t > T.b4 - 0.1) {
      const w = ballW(t), bx = X(w), by = Y(loss(w)) - 26 - 36 * hop(t);
      const kball = prog(t, T.b4 + 0.2, 0.5);
      // Step trails (shrinking steps), from beat 5.
      if (t > T.b5) steps.forEach(([s, to], i) => {
        const from = i ? steps[i - 1][1] : 0.9, k = prog(t, s + 0.5, 0.4);
        if (k > 0) arrow(ctx, X(from), Y(loss(from)) - 52, X(to) - 6, Y(loss(to)) - 52, C.teal, { k, width: 5, head: 16, alpha: a * 0.9 });
      });
      ball(ctx, bx, by, a * kball, 20);
      // Feel the slope: a tangent under the ball, and a downhill arrow.
      const kt = win(t, T.slope - 0.2, T.b5 + 0.3, 0.3);
      if (kt > 0) {
        const d = 0.25, s = (Y(loss(w + d)) - Y(loss(w - d))) / (X(w + d) - X(w - d)), ang = Math.atan(s), L = 120;
        const gx = bx, gy = Y(loss(w));
        strokeOn(ctx, [[gx - Math.cos(ang) * L, gy - Math.sin(ang) * L], [gx + Math.cos(ang) * L, gy + Math.sin(ang) * L]], kt, C.tealDeep, 6, a);
        arrow(ctx, gx + 30, gy + 40, gx + 30 + Math.cos(ang) * 130, gy + 40 + Math.sin(ang) * 130, C.tealDeep, { k: prog(t, T.slope + 0.3, 0.5) * kt, width: 6, head: 22, alpha: a });
        tile(ctx, 'slope', gx - 40, gy - 110, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a * kt, scale: pop(t, T.slope, 0.5) });
      }
      // Fog: everything but a small window around the ball.
      const fogK = Math.min(prog(t, T.cant - 0.2, 1.0), fadeOut(t, T.b5 + 0.1, 0.9));
      if (fogK > 0) {
        const drift = Math.sin(t * 0.7) * 10;
        const g = ctx.createRadialGradient(bx, by + 20, 120, bx + drift, by + 20, 290);
        g.addColorStop(0, 'rgba(250,249,246,0)'); g.addColorStop(1, 'rgba(250,249,246,0.97)');
        ctx.save(); ctx.globalAlpha = a * fogK; ctx.fillStyle = g; roundRect(ctx, b.x + 2, b.y + 2, b.w - 4, b.h - 4, 22); ctx.fill(); ctx.restore();
        tile(ctx, 'fog', b.x + b.w - 110, b.y + 70, { fill: C.tile, color: C.muted, size: 30, alpha: a * fogK * prog(t, T.fog - 0.2, 0.4) });
      }
    }
  }

  // ---------- beat 5: the rule ----------
  function rule(ctx, t) {
    const a = Math.min(prog(t, T.b5, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const kg = prog(t, T.gradient - 0.1, 0.5) * fadeOut(t, T.New - 0.6, 0.4);
    if (kg > 0) text(ctx, 'Gradient descent', CX, 470, { font: F.semi(84), color: C.lavDeep, alpha: kg });
    if (t > T.New - 0.3) {
      equation(ctx, [{ s: 'new weight', color: C.lavDeep, t: T.New }, { s: '=', color: C.muted, t: T.eq }, { s: 'old weight', color: C.lavDeep, t: T.old }], t, 430, { size: 50 });
      equation(ctx, [{ s: '−', color: C.salmonDeep, t: T.minus }, { s: 'step size', color: C.peachDeep, t: T.stepSize }, { s: '×', color: C.muted, t: T.times }, { s: 'slope', color: C.tealDeep, t: T.slope2 }], t, 510, { size: 50, pulse: [{ i: 0, t: T.sign - 0.1 }, { i: 1, t: T.learning - 0.6 }] });
    }
    tile(ctx, 'the learning rate', 470, 580, { fill: C.peach, color: C.ink, size: 28, scale: pop(t, T.learning - 0.1, 0.5) });
    tile(ctx, 'downhill ↘', 830, 580, { fill: C.tealTint, color: C.tealDeep, size: 28, scale: pop(t, T.sign + 0.6, 0.5) * fadeOut(t, T.learning - 0.6, 0.3) });
    ctx.restore();
  }

  // ---------- beat 6: step size ----------
  const minis = [
    { x: 60, label: 'too small', fill: C.blue, t0: T.make, path: (s) => -0.85 + Math.min(0.45, 0.06 * Math.floor(s / 0.5) + 0.06 * ease(clamp((s % 0.5) / 0.3))) },
    { x: 390, label: 'too big', fill: C.salmonTint, t0: T.tooBig, jumps: [-0.6, 0.72, -0.92, 1.45] },
    { x: 720, label: 'just right', fill: C.tealTint, t0: T.get, jumps: [-0.85, -0.35, -0.12, -0.03, 0] },
  ];
  function mini(ctx, t, m, a, { x, y, w = 300, h = 330, u: uFixed = null, label = true } = {}) {
    const k = pop(t, m.t0 - 0.2, 0.6);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
    card(ctx, x, y, w, h, { alpha: a });
    if (label) tile(ctx, m.label, x + w / 2, y + 50, { fill: m.fill, color: C.ink, size: 28, alpha: a });
    const px = (u) => x + w / 2 + u * (w / 2 - 34);
    const bottom = y + h - 40, depth = h - (label ? 140 : 70);
    const vy = (u) => bottom - depth * Math.min(1.2, u * u);
    strokeOn(ctx, Array.from({ length: 31 }, (_, i) => { const u = -1 + i / 15; return [px(u), vy(u)]; }), 1, C.peach, 7, a);
    // The ball.
    const s = Math.max(0, t - m.t0);
    let u, lift = 0, alpha = a;
    if (uFixed !== null) u = uFixed;
    else if (m.path) u = m.path(s);
    else {
      const d = 0.55, i = Math.min(m.jumps.length - 1, Math.floor(s / d)), f = ease(clamp((s - i * d) / (d * 0.8)));
      const u0 = m.jumps[i], u1 = m.jumps[Math.min(i + 1, m.jumps.length - 1)];
      u = lerp(u0, u1, f); lift = Math.sin(Math.PI * f) * Math.abs(u1 - u0) * 40 * (i < m.jumps.length - 1 ? 1 : 0);
      if (Math.abs(u) > 1) { lift += (Math.abs(u) - 1) * 300; alpha = a * clamp(1 - (Math.abs(u) - 1) * 2.2); }
    }
    ball(ctx, px(u), vy(Math.min(Math.abs(u), 1) * Math.sign(u)) - 18 - lift, alpha, 15);
    ctx.restore();
  }
  function stepSize(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, T.b7 - 0.2, 0.5));
    if (a <= 0) return;
    minis.forEach((m) => mini(ctx, t, m, a, { x: m.x, y: 430, h: 380 }));
    // Leo's line settles.
    const kc = pop(t, T.until - 0.7, 0.6);
    if (kc > 0.01) {
      const b = { x: 70, y: 840, w: 940, h: 340 };
      ctx.save(); ctx.translate(CX, b.y + b.h / 2); ctx.scale(kc, kc); ctx.translate(-CX, -b.y - b.h / 2);
      chart(ctx, t, b, { a, w: lerp(2, BEST, ease(prog(t, T.until, 1.2))), header: 'formula' });
      ctx.restore();
      tile(ctx, '3 cones per degree ✓', 360, 1000, { fill: C.lavender, color: C.ink, size: 28, alpha: a, scale: pop(t, T.fits - 0.1, 0.5) });
    }
  }

  // ---------- beat 7: every model ----------
  function everyModel(ctx, t) {
    const a = fadeOut(t, E.duration + 0.3, 0.5);
    if (t < T.b7 - 0.1 || a <= 0) return;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const i = r * 4 + c, x = 70 + c * 240, y = 420 + r * 190, t0 = T.b7 + (r + c) * 0.12;
      const start = [-0.9, 0.85, -0.6, 0.95, -0.8, 0.7, -0.95, 0.6, 0.9, -0.7, 0.8, -0.85][i];
      const s = Math.max(0, t - t0 - 0.4), u = start * Math.exp(-0.9 * s) * Math.cos(2.6 * s);
      mini(ctx, t, { t0, label: '' }, a, { x, y, w: 220, h: 170, u, label: false });
    }
    const n = Math.round(Math.pow(10, 6 * ease(prog(t, T.millions - 0.2, 1.4))));
    const kc = pop(t, T.millions - 0.3, 0.5) * fadeOut(t, T.feel3 - 0.5, 0.4);
    tile(ctx, `${n.toLocaleString('en-GB')}${n >= 1e6 ? '+' : ''} weights`, CX, 1060, { fill: C.peach, color: C.ink, size: 40, scale: kc, alpha: a * Math.min(1, kc) });
    [['feel the slope', C.teal, T.feel3, 330], ['step downhill', C.peach, T.step3, 650], ['repeat ↺', C.lavender, T.repeat, 905]].forEach(([s, fill, t0, x]) =>
      tile(ctx, s, x, 1080, { fill, color: C.ink, size: 32, alpha: a, scale: pop(t, t0 - 0.1, 0.5) }));
  }

  window.SCENE = {
    title: 'Gradient descent',
    takeaway: "Feel the slope, step downhill, repeat. That's how models learn.",
    section(t) {
      if (t < T.b2) return 'Gradient descent';
      if (t < T.b3) return 'A first guess';
      if (t < T.b4) return 'The loss';
      if (t < T.b5) return 'Feel the slope';
      if (t < T.b6) return 'The rule';
      if (t < T.b7) return 'Step size';
      return 'Every model';
    },
    sectionAlpha(t) {
      return [T.b2, T.b3, T.b4, T.b5, T.b6, T.b7].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1);
    },
    keywords: { weight: C.lavDeep, weights: C.lavDeep, loss: C.salmonDeep, misses: C.salmonDeep, slope: C.tealDeep, downhill: C.tealDeep, valley: C.peachDeep, gradient: C.lavDeep, descent: C.lavDeep, learning: C.peachDeep, rate: C.peachDeep, fog: C.muted, minus: C.salmonDeep },
    draw(ctx, t) {
      intro(ctx, t);
      leo(ctx, t);
      valleyScene(ctx, t);
      rule(ctx, t);
      stepSize(ctx, t);
      everyModel(ctx, t);
    },
  };
})();

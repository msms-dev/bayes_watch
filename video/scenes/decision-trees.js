// Decision trees: Monty's coffee subscription. Script: video/scripts/decision-trees.md
// Customers sit on a tilted 3D sheet (months subscribed across, deliveries skipped in depth).
// Each question is a glowing wall that slices the sheet into regions.
(() => {
  const { C, F, Z, lerp, ease, back, quad, prog, at, beat, text, dot, roundRect, camera, clamp } = E;
  const CX = Z.cx, win = E.window;
  const BAG = '#3A2A1F', BAG_EDGE = '#8A6446';

  const T = {
    how: 0, meet: at('meet'), here: at('here'), green: at('green'), red: at('red'), mess: at('mess'),
    b2: beat(2), question: at('question', 17), have: at('have'), months: at('months'), yes: at('yeses'), no: at('nos'), most: at('most'), stayed: at('stayed', 27), tidier: at('tidier'),
    b3: beat(3), best: at('best', 33), measure: at('measure', 36), bag: at('bag', 39), grab: at('grab'), same: at('same', 43), coin: at('coin'), mess2: at('mess', 47),
    b4: beat(4), gini: at('gini'), zero: at('zero'), half: at('half'), tries: at('tries'), keeps: at('keeps'),
    b5: beat(5), did: at('did', 65), skip: at('skip', 66), when: at('when', 68), follows: at('follows'), branches: at('branches'),
    b6: beat(6), catch_: at('catch'), quirks: at('quirks'), grows: at('grows'), vote: at('vote', 82), random: at('random', 84), reliable: at('reliable'),
  };

  // ---------- data ----------
  let seed = 5;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const X = (months) => -3 + months / 2; // 0–12 months across
  const CUT1 = X(3), CUT2 = -0.85;
  const people = [];
  const add = (n, newbie, skipped, leftCount) => {
    for (let i = 0; i < n; i++) {
      const m = newbie ? 0.2 + rnd() * 2.6 : 3.4 + rnd() * 8.4;
      const y = skipped ? -0.6 + rnd() * 2.4 : -1.85 + rnd() * 0.85;
      people.push({ x: X(m), y, left: i < leftCount, newbie, skipped, phase: rnd() * 6.28, d: rnd() });
    }
  };
  add(28, true, true, 26); add(12, true, false, 4);
  add(30, false, true, 3); add(30, false, false, 2);
  people.forEach((p) => { if (!p.newbie) p.y = -1.85 + rnd() * 3.7; });

  const gini = (pts) => { if (!pts.length) return 0; const q = pts.filter((p) => p.left).length / pts.length; return 1 - q * q - (1 - q) * (1 - q); };
  const splitScore = (c) => { const L = people.filter((p) => p.x < c), R = people.filter((p) => p.x >= c); return (L.length * gini(L) + R.length * gini(R)) / people.length; };

  // ---------- helpers ----------
  const strokeOn = (ctx, pts, k, color, width = 4, glow = 12, alpha = 1) => {
    if (k <= 0 || alpha <= 0) return;
    const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let left = segs.reduce((a, b) => a + b, 0) * Math.min(k, 1);
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    for (let i = 0; i < segs.length && left > 0; i++) { const f = Math.min(1, left / segs[i]); ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)); left -= segs[i]; }
    ctx.stroke(); ctx.restore();
  };
  const poly = (ctx, pts, fill, alpha, stroke, glow = 0) => {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; if (glow) { ctx.shadowColor = stroke; ctx.shadowBlur = glow; } ctx.stroke(); }
    ctx.restore();
  };
  const pill = (ctx, s, x, y, color, alpha, size = 34) => {
    if (alpha <= 0) return;
    ctx.font = F.mono(size); const w = ctx.measureText(s).width + 36;
    ctx.save(); ctx.globalAlpha *= alpha; roundRect(ctx, x - w / 2, y - size * 0.8, w, size * 1.6, size * 0.8); ctx.fillStyle = 'rgba(12,16,24,0.85)'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    text(ctx, s, x, y + 1, { font: F.mono(size), color, alpha });
  };
  const rectPts = (x, y, w, h) => [[x + w / 2, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y], [x + w / 2, y]];
  function card(ctx, s, x, y, { k = 1, typed = 1, size = 36, color = C.ink, border = '#4A5263', glow = 0, alpha = 1, scale = 1 } = {}) {
    if (k <= 0 || alpha <= 0 || scale <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.scale(scale, scale);
    ctx.font = F.mono(size); const tw = ctx.measureText(s).width, w = tw + 50, h = size + 38;
    ctx.save(); ctx.globalAlpha *= Math.min(1, k * 2); roundRect(ctx, -w / 2, -h / 2, w, h, 18); ctx.fillStyle = 'rgba(22,26,33,0.92)'; ctx.fill(); ctx.restore();
    strokeOn(ctx, rectPts(-w / 2, -h / 2, w, h), k, border, 3, glow);
    ctx.font = F.mono(size); ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(s.slice(0, Math.round(s.length * clamp(typed))), -tw / 2, 2);
    ctx.restore();
  }
  const bean = (ctx, x, y, r, color, alpha = 1, spin = 0) => {
    if (alpha <= 0 || r <= 0) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(0.5 + spin);
    ctx.shadowColor = color; ctx.shadowBlur = 16; ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.25, r * 0.9, 0, 0, 6.28); ctx.fill();
    ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(14,17,22,0.75)'; ctx.lineWidth = r * 0.22; ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); ctx.quadraticCurveTo(0, r * 0.35, r * 0.95, 0); ctx.stroke();
    ctx.restore();
  };
  const tick = (ctx, x, y, k) => strokeOn(ctx, [[x - 26, y], [x - 6, y + 22], [x + 30, y - 24]], k, C.green, 9, 18);
  const cross = (ctx, x, y, k) => { strokeOn(ctx, [[x - 22, y - 22], [x + 22, y + 22]], Math.min(1, k * 2), C.coral, 9, 18); strokeOn(ctx, [[x + 22, y - 22], [x - 22, y + 22]], Math.max(0, k * 2 - 1), C.coral, 9, 18); };

  // ---------- the sheet ----------
  const sheetCam = (t, extra = {}) => camera({ cx: CX, cy: 790, scale: 155, yaw: -0.18 + 0.04 * Math.sin(t * 0.22), elev: 1.0, persp: 8.5, ...extra });
  /** Sheet visibility: present, away during the coffee bags, back for the search, gone for the forest. */
  const sheetAlpha = (t) => Math.min(1 - win(t, T.bag - 0.5, T.tries - 0.1, 0.6), 1 - prog(t, T.grows - 0.3, 0.6));
  const sepAmount = (t) => ease(prog(t, T.yes - 0.2, 1.0)) * (1 - prog(t, T.b3 + 2, 1.0)) * 0.32;

  function sheet(ctx, t, cam, a, opts = {}) {
    const { sep = 0, tint = {}, walls = [], dots = true, quirk = 0, newDot = null } = opts;
    const P = (x, y, z = 0) => { const s = x < CUT1 ? -sep : sep; return cam(x + s, y, z); };
    const corners = (x0, x1, y0, y1) => [P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)];
    // Base sheet.
    const sides = sep > 0.01 ? [[-3, CUT1 - 0.0001], [CUT1, 3]] : [[-3, 3]];
    sides.forEach(([x0, x1]) => poly(ctx, corners(x0, x1, -2, 2), 'rgba(28,78,110,0.55)', a, 'rgba(70,160,200,0.7)', 14));
    // Sparse grid on the sheet.
    ctx.save(); ctx.globalAlpha = a * 0.25; ctx.strokeStyle = '#9FD6F0'; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let gx = -3; gx <= 3; gx += 1) { const p1 = P(gx, -2), p2 = P(gx, 2); ctx.moveTo(...p1); ctx.lineTo(...p2); }
    for (let gy = -2; gy <= 2; gy += 1) { const p1 = P(-3, gy), p2 = P(3, gy); ctx.moveTo(...p1); ctx.lineTo(...p2); }
    ctx.stroke(); ctx.restore();
    // Region tints.
    const R = { newAll: [-3, CUT1, -2, 2], newSkip: [-3, CUT1, CUT2, 2], newNo: [-3, CUT1, -2, CUT2], old: [CUT1, 3, -2, 2] };
    Object.entries(tint).forEach(([k, [col, alpha, glow = 0]]) => { if (alpha > 0) poly(ctx, corners(...R[k]), col + '55', a * alpha, col, glow); });
    // Overfitting: tiny jagged regions.
    if (quirk > 0) {
      let s2 = 99; const r2 = () => ((s2 = (s2 * 16807) % 2147483647) - 1) / 2147483646;
      for (let i = 0; i < 70; i++) {
        const x0 = -3 + r2() * 5.6, y0 = -2 + r2() * 3.6, w = 0.15 + r2() * 0.4, h = 0.15 + r2() * 0.4;
        if (r2() > quirk) continue;
        poly(ctx, corners(x0, Math.min(3, x0 + w), y0, Math.min(2, y0 + h)), (r2() > 0.5 ? C.coral : C.green) + '66', a * 0.9, null);
      }
    }
    // Dots.
    if (dots) people.forEach((p) => {
      const [sx, sy, d] = P(p.x + Math.sin(t * 40 + p.phase) * p.jit, p.y + Math.cos(t * 37 + p.phase) * p.jit);
      const r = 11 * (8.5 / (8.5 + d));
      dot(ctx, sx, sy, r, p.col, a * p.alpha);
    });
    // Walls.
    walls.forEach(({ x0, x1, y0, y1, h, color = C.teal }) => {
      if (h <= 0) return;
      const base = [P(x0, y0), P(x1, y1)], top = [P(x0, y0, h), P(x1, y1, h)];
      poly(ctx, [base[0], base[1], top[1], top[0]], color + '30', a, color, 22);
    });
    if (newDot) { const [sx, sy] = P(newDot.x, newDot.y, newDot.z); dot(ctx, sx, sy, 15, C.ink, a); }
    return P;
  }

  function sheetScene(ctx, t) {
    const a = sheetAlpha(t);
    if (a <= 0) return;
    // Colour reveal as a sweeping wave, then jitter on "mess".
    const waveG = prog(t, T.green - 0.2, 1.1, clamp) * 8 - 3.5, waveR = prog(t, T.red - 0.2, 1.1, clamp) * 8 - 3.5;
    const jit = win(t, T.mess - 0.1, T.mess + 0.9, 0.2) * 0.05;
    people.forEach((p) => { const shown = p.left ? p.x < waveR : p.x < waveG; p.col = shown ? (p.left ? C.coral : C.green) : '#9AA3B2'; p.alpha = 1; p.jit = jit; });

    const cam = sheetCam(t);
    const searching = t > T.tries - 0.3 && t < T.b5;
    // Wall 1: rises on "months"; during the search it sweeps and then locks.
    let w1x = CUT1, w1h = 0.95 * back(prog(t, T.months - 0.2, 0.8, clamp)) * (1 - win(t, T.b3 + 2, T.tries, 0.5));
    if (searching) {
      const sweep = prog(t, T.tries, T.keeps - T.tries + 0.2, clamp);
      w1x = sweep < 0.5 ? lerp(-2.8, 2.8, ease(sweep * 2)) : lerp(2.8, CUT1, ease((sweep - 0.5) * 2));
      w1h = 0.95;
    }
    if (t >= T.b5) w1h = 0.95;
    const sep = sepAmount(t);
    const tint = {};
    if (t < T.b3 + 2.5) {
      tint.newAll = [C.coral, prog(t, T.most - 0.2, 0.5) * (1 - prog(t, T.b3 + 2, 0.6)), 16];
      tint.old = [C.green, prog(t, T.stayed - 0.4, 0.5) * (1 - prog(t, T.b3 + 2, 0.6)), 16];
    }
    if (t > T.b5) {
      const k2 = prog(t, T.skip, 0.6);
      tint.old = [C.green, prog(t, T.b5, 0.6) * (1 - prog(t, T.grows - 0.6, 0.4))];
      tint.newSkip = [C.coral, k2 * (1 - prog(t, T.grows - 0.6, 0.4)), 20 + 30 * win(t, T.branches - 0.2, T.branches + 1.2, 0.3)];
      tint.newNo = [C.green, k2 * (1 - prog(t, T.grows - 0.6, 0.4))];
    }
    const walls = [{ x0: w1x, x1: w1x, y0: -2, y1: 2, h: w1h }];
    if (t > T.did - 0.5) walls.push({ x0: -3, x1: CUT1, y0: CUT2, y1: CUT2, h: 0.8 * back(prog(t, T.skip - 0.3, 0.8, clamp)), color: C.amber });
    // The new customer drops in.
    let newDot = null;
    if (t > T.when - 0.1 && t < T.grows) { const k = prog(t, T.when, 0.9, clamp); newDot = { x: -2.25, y: 0.9, z: 3.2 * (1 - k) * (1 - k) + Math.abs(Math.sin(k * 6)) * 0.25 * (1 - k) }; }
    const quirk = prog(t, T.quirks - 0.4, 1.4, clamp) * (1 - prog(t, T.grows - 0.3, 0.4));
    const P = sheet(ctx, t, cam, a, { sep, tint, walls, newDot, quirk });

    // Axis labels.
    const ka = prog(t, T.here, 0.6) * a * (1 - prog(t, T.b2, 0.6));
    if (ka > 0) { const [lx, ly] = P(0, -2.35); text(ctx, 'months subscribed →', lx, ly + 30, { font: F.mono(32), color: C.muted, alpha: ka }); const [rx, ry] = P(-2.2, 2.35); text(ctx, '↑ deliveries skipped', rx, ry - 26, { font: F.mono(30), color: C.muted, alpha: ka }); }
    // Counters on each side.
    const kc1 = prog(t, T.most - 0.2, 0.5) * (1 - prog(t, T.b3 + 2, 0.6)), kc2 = prog(t, T.stayed - 0.3, 0.5) * (1 - prog(t, T.b3 + 2, 0.6));
    if (kc1 > 0) { const [x, y] = P(-2.4, 2.45); pill(ctx, `${Math.round(30 * prog(t, T.most, 1.1, clamp))} of 40 left`, x + 30, y - 30, C.coral, kc1 * a); }
    if (kc2 > 0) { const [x, y] = P(1.2, 2.45); pill(ctx, `${Math.round(55 * prog(t, T.stayed, 1.1, clamp))} of 60 stayed`, x, y - 30, C.green, kc2 * a); }
    // Live score during the search.
    if (searching) {
      const ks = prog(t, T.tries - 0.2, 0.4);
      const sc = splitScore(w1x), locked = prog(t, T.keeps + 0.1, 0.4);
      text(ctx, `mix after split  ${sc.toFixed(2)}`, CX, 470, { font: F.monoBold(46), color: locked > 0.5 ? C.teal : C.lav, alpha: ks, glow: 14 });
      text(ctx, 'best split ✓', CX, 540, { font: F.semi(42), color: C.teal, alpha: locked, glow: 14 });
    }
    // The landing label.
    const kl = back(prog(t, T.branches - 0.2, 0.6, clamp)) * (1 - prog(t, T.grows - 0.6, 0.4));
    if (kl > 0.01) { const [x, y] = P(-2.0, 0.1); pill(ctx, 'likely to cancel', x + 40, y, C.coral, Math.min(1, kl), 34); }
  }

  // ---------- question card and tree diagram at the top ----------
  function topCards(ctx, t) {
    // Beat 2: the question card.
    const a2 = (1 - win(t, T.bag - 0.5, T.b5 + 0.2, 0.5)) * (1 - prog(t, T.grows - 0.5, 0.4));
    if (t > T.question - 0.5 && a2 > 0) {
      const wob = win(t, T.best - 0.3, T.measure, 0.3) * Math.sin(t * 7) * 0.04;
      ctx.save(); ctx.translate(CX, 380); ctx.rotate(wob); ctx.translate(-CX, -380);
      const lit = 30 * win(t, T.follows - 0.1, T.branches + 0.8, 0.3);
      card(ctx, 'subscribed < 3 months?', CX, 380, { k: prog(t, T.question - 0.5, 0.8), typed: prog(t, T.have, T.months - T.have + 0.3, clamp), size: 40, alpha: a2, glow: lit, border: lit ? C.teal : '#4A5263' });
      ctx.restore();
      const kq = back(prog(t, T.best - 0.3, 0.5, clamp)) * (1 - prog(t, T.measure, 0.4));
      if (kq > 0.02) text(ctx, '?', CX + 340, 330, { font: F.monoBold(70 * kq), color: C.amber, alpha: Math.min(1, kq), glow: 16 });
    }
    // Beat 5: the second level of the tree.
    const k2 = prog(t, T.did - 0.4, 0.6), a5 = 1 - prog(t, T.grows - 0.5, 0.4);
    if (k2 > 0 && a5 > 0) {
      strokeOn(ctx, [[CX - 120, 425], [300, 480]], k2, '#4A5263', 4, 0, a5);
      strokeOn(ctx, [[CX + 120, 425], [800, 480]], k2, '#4A5263', 4, 0, a5);
      const lit = 30 * win(t, T.follows + 0.3, T.branches + 0.8, 0.3);
      card(ctx, 'skipped a delivery?', 290, 510, { size: 32, typed: prog(t, T.skip - 0.2, 0.9, clamp), alpha: a5, scale: back(prog(t, T.did - 0.4, 0.6, clamp)), glow: lit, border: lit ? C.amber : '#4A5263', color: C.amber });
      card(ctx, 'stay', 800, 510, { size: 32, color: C.green, border: C.green, alpha: a5, scale: back(prog(t, T.did - 0.2, 0.6, clamp)) });
      text(ctx, 'yes', 400, 438, { font: F.mono(28), color: C.muted, alpha: a5 * k2 });
      text(ctx, 'no', 690, 438, { font: F.mono(28), color: C.muted, alpha: a5 * k2 });
    }
    // Hook label.
    const km = back(prog(t, T.meet - 0.2, 0.6, clamp)) * (1 - prog(t, T.here - 0.3, 0.5));
    if (km > 0.01) pill(ctx, "Monty's coffee club", CX, 400, C.amber, Math.min(1, km), 40);
  }

  // ---------- coffee bags ----------
  const tidyBag = Array(12).fill(false), mixedBag = [0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0].map(Boolean);
  function gauge(ctx, x, y, R, value, show, alpha) {
    if (R <= 1) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.lineCap = 'round';
    ctx.strokeStyle = '#262C36'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, 2 * Math.PI); ctx.stroke();
    const end = Math.PI + Math.PI * Math.max(0, value / 0.5);
    ctx.strokeStyle = C.lav; ctx.shadowColor = C.lav; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, R, Math.PI, Math.max(Math.PI + 0.001, end)); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(end) * R * 0.8, y + Math.sin(end) * R * 0.8); ctx.stroke();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    text(ctx, value < 0.01 ? '0' : Math.min(value, 0.5).toFixed(1), x, y + 46, { font: F.monoBold(46), color: C.lav, alpha: alpha * show, glow: 12 });
  }
  function bags(ctx, t) {
    const a = Math.min(prog(t, T.bag - 0.5, 0.5), 1 - prog(t, T.tries - 0.3, 0.5));
    if (a <= 0) return;
    const slide = ease(prog(t, T.tries - 0.3, 0.8)) * -800;
    [[tidyBag, 280, 'tidy', C.green], [mixedBag, 800, 'mixed', C.coral]].forEach(([g, cx0, label, col], gi) => {
      const cx = cx0 + slide, pop = back(prog(t, T.bag - 0.5 + gi * 0.2, 0.8, clamp));
      if (pop <= 0.01) return;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, 820); ctx.scale(pop, pop); ctx.translate(-cx, -820);
      // A coffee bag: folded top, label band.
      ctx.beginPath(); ctx.moveTo(cx - 230, 650); ctx.lineTo(cx + 230, 650); ctx.lineTo(cx + 245, 1010); ctx.quadraticCurveTo(cx, 1035, cx - 245, 1010); ctx.closePath();
      ctx.fillStyle = BAG; ctx.fill(); ctx.strokeStyle = BAG_EDGE; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = BAG_EDGE; ctx.fillRect(cx - 230, 650, 460, 26);
      text(ctx, label, cx, 600, { font: F.semi(54), color: col });
      const grabbed = ease(prog(t, T.grab + gi * 0.3, 0.9)) * (1 - prog(t, T.b4, 0.7));
      g.forEach((left, i) => {
        const r = Math.floor(i / 4), c = i % 4, home = [cx - 150 + c * 100, 740 + r * 95];
        let [x, y] = home, spin = 0;
        if (i < 2) { [x, y] = quad(home, [home[0], 380], [cx - 60 + i * 120, 470], grabbed); spin = grabbed * 6.28; }
        let fill = left ? C.coral : C.green;
        if (gi === 1 && i === 1 && t > T.coin - 0.1 && t < T.coin + 1.0) fill = Math.floor((t - T.coin) * 7) % 2 ? C.green : C.coral;
        bean(ctx, x, y, 26, fill, 1, spin);
      });
      if (gi === 0) tick(ctx, cx + 165, 472, prog(t, T.same, 0.5) * (1 - prog(t, T.b4, 0.5)));
      else cross(ctx, cx + 165, 472, prog(t, T.mess2 - 0.2, 0.6) * (1 - prog(t, T.b4, 0.5)));
      ctx.restore();
      if (gi === 1) {
        const kc = win(t, T.coin - 0.2, T.mess2, 0.2);
        if (kc > 0) {
          const flip = Math.cos((t - T.coin) * 16), up = Math.sin(clamp((t - T.coin + 0.2) / 1.1) * Math.PI) * 90;
          ctx.save(); ctx.globalAlpha = kc * a; ctx.translate(cx, 470 - up); ctx.scale(Math.max(0.08, Math.abs(flip)), 1);
          ctx.fillStyle = flip > 0 ? C.amber : '#B7791F'; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(0, 0, 38, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      const kg = back(prog(t, T.gini + 0.6 + gi * 0.2, 0.7, clamp));
      gauge(ctx, cx, 1150, 95 * kg, gi === 0 ? 0 : back(prog(t, T.half - 0.1, 1.0, clamp)) * 0.5, prog(t, gi === 0 ? T.zero - 0.1 : T.half - 0.1, 0.5), a);
    });
    const kgini = prog(t, T.gini - 0.1, 0.9);
    if (kgini > 0) { const s = 'Gini impurity'; text(ctx, s.slice(0, Math.round(s.length * kgini)), CX + slide, 400, { font: F.semi(80), color: C.lav, alpha: a, glow: 24 }); }
  }
  /** "Measure how tidy": an amber tape sweeping along the front of the sheet. */
  function measuring(ctx, t) {
    const k = win(t, T.measure - 0.1, T.bag - 0.4, 0.4);
    if (k <= 0) return;
    const sweep = prog(t, T.measure, 1.3), y = 1140;
    strokeOn(ctx, [[60, y], [1020, y]], sweep, C.amber, 6, 14, k);
    for (let i = 0; i <= 24; i++) if (i / 24 <= sweep) strokeOn(ctx, [[60 + i * 40, y], [60 + i * 40, y - (i % 4 ? 14 : 28)]], 1, C.amber, 3, 0, k);
    text(ctx, 'how tidy is each group?', CX, y - 60, { font: F.mono(38), color: C.amber, alpha: k });
  }

  // ---------- forest ----------
  const spots = [[220, 520], [540, 520], [860, 520], [220, 790], [540, 790], [860, 790]];
  const cuts = [[-1.5, -0.85], [-1.2, -0.4], [-1.8, -1.1], [-1.4, 0.1], [-1.6, -0.6], [-1.1, -1.0]];
  const votes = [C.coral, C.coral, C.green, C.coral, C.coral, C.coral];
  function forest(ctx, t) {
    const a = 1 - prog(t, E.duration + 0.3, 0.5);
    if (t < T.grows - 0.4 || a <= 0) return;
    spots.forEach(([x, y], i) => {
      const k = back(prog(t, T.grows - 0.3 + i * 0.12, 0.8, clamp));
      if (k <= 0.01) return;
      const cam = camera({ cx: lerp(CX, x, Math.min(k, 1)), cy: lerp(790, y, Math.min(k, 1)), scale: 44 * k, yaw: -0.18 + Math.sin(t * 1.2 + i) * 0.06, elev: 0.98, persp: 8.5 });
      const [c1, c2] = cuts[i];
      const corners = (x0, x1, y0, y1) => [cam(x0, y0, 0), cam(x1, y0, 0), cam(x1, y1, 0), cam(x0, y1, 0)];
      poly(ctx, corners(-3, 3, -2, 2), 'rgba(28,78,110,0.55)', a, 'rgba(70,160,200,0.7)', 10);
      poly(ctx, corners(-3, c1, c2, 2), C.coral + '66', a, C.coral);
      poly(ctx, corners(-3, c1, -2, c2), C.green + '44', a, null);
      poly(ctx, corners(c1, 3, -2, 2), C.green + '44', a, null);
    });
    const ballot = [CX, 1070];
    let landed = 0;
    spots.forEach(([x, y], i) => {
      const k = ease(prog(t, T.vote - 0.3 + i * 0.16, 0.9));
      if (k >= 1) landed++;
      if (k > 0 && k < 1) dot(ctx, ...quad([x, y + 60], [x, 1000], ballot, k), 14, votes[i], a);
    });
    const kb = back(prog(t, T.vote - 0.5, 0.6, clamp));
    if (kb > 0.01) {
      ctx.save(); ctx.globalAlpha = a; ctx.translate(...ballot); ctx.scale(kb, kb);
      ctx.fillStyle = '#161A21'; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.28); ctx.fill();
      for (let j = 0; j < landed; j++) { ctx.fillStyle = votes[j]; ctx.globalAlpha = 0.85 * a; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 80, -Math.PI / 2 + (j / 6) * 6.28, -Math.PI / 2 + ((j + 1) / 6) * 6.28); ctx.fill(); }
      ctx.globalAlpha = a; ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.shadowColor = C.teal; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(0, 0, 80, 0, 6.28); ctx.stroke();
      ctx.restore();
      pill(ctx, '5 of 6 say: cancel', CX, 945, C.coral, prog(t, T.vote + 1.1, 0.5) * a, 36);
    }
    const kr = back(prog(t, T.random - 0.1, 0.6, clamp));
    if (kr > 0.01) text(ctx, 'random forest', CX, 380, { font: F.semi(76 * Math.min(kr, 1.1)), color: C.lav, alpha: Math.min(1, kr) * a, glow: 24 });
  }

  window.SCENE = {
    title: 'Decision trees',
    takeaway: 'Ask the question that tidies things up most. Then ask again.',
    keywords: { green: C.green, red: C.coral, stayed: C.green, cancel: C.coral, mess: C.coral, tidy: C.green, tidier: C.green, gini: C.lav, impurity: C.lav, zero: C.lav, half: C.lav, vote: C.teal, coffee: C.amber, random: C.lav, forest: C.lav, skip: C.amber },
    camera(t) {
      // Open close on the sheet and settle; nudge in when the new customer lands.
      const intro = 1 - ease(prog(t, 0.2, 3.0));
      return { x: CX, y: 760, z: 1 + 0.28 * intro };
    },
    draw(ctx, t) {
      sheetScene(ctx, t);
      measuring(ctx, t);
      bags(ctx, t);
      topCards(ctx, t);
      forest(ctx, t);
    },
  };
})();

// Correlation: Monty helps a bike rental shop. Pastel Lab style.
// Script: video/scripts/correlation.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, cross, bigCard, montyAt, arrow, quad, back } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    together: at('together'), cause: at('cause'), monty: at("monty's"), odd: at('odd'), sunglasses: at('sunglasses'), bikes: at('bikes'),
    b2: beat(2), plots: at('plots'), sung2: at('sunglasses', 14), bikes2: at('bikes', 16.5), dots: at('dots'), streak: at('streak'), corr: at('correlation', 22),
    b3: beat(3), r: at('r', 27), plus: at('plus'), zero: at('zero'), r08: at('08'), strong: at('strong'),
    b4: beat(4), idea: at('idea'), give: at('give'), soar: at('soar'), catch_: at('catch'),
    b5: beat(5), weather: at('weather'), sunny: at('sunny'), rainy: at('rainy'), sunshine: at('sunshine'), neither: at('neither'),
    b6: beat(6), confounder: at('confounder'), hidden: at('hidden'), together2: at('together', 64), why: at('why', 66), experiment: at('experiment'), driving: at('driving'),
  };

  // ---------- data: a year of days, driven by sunshine ----------
  let seed = 21; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) * 1.15;
  const days = Array.from({ length: 64 }, () => { const s = rnd(); return { s, x: clamp(12 + 72 * s + gauss() * 12, 4, 96), y: clamp(12 + 70 * s + gauss() * 13, 4, 96), d: rnd() }; });
  const n = days.length, mx = days.reduce((a, d) => a + d.x, 0) / n, my = days.reduce((a, d) => a + d.y, 0) / n;
  const sxy = days.reduce((a, d) => a + (d.x - mx) * (d.y - my), 0), sxx = days.reduce((a, d) => a + (d.x - mx) ** 2, 0);
  const slope = sxy / sxx, icpt = my - slope * mx;

  const FULL = { x: 70, y: 420, w: 940, h: 760 }, TOP = { x: 70, y: 420, w: 940, h: 380 }, LOW = { x: 70, y: 760, w: 940, h: 420 };
  const boxLerp = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

  // ---------- beat 1 ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Correlation', CX, 450, { font: F.semi(104), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    [['sunglasses', 290, C.peach], ['bikes', 790, C.teal]].forEach(([s, x, fill], i) => {
      const k = pop(t, 0.2 + i * 0.25, 0.6);
      tile(ctx, s, x, 760, { fill, color: C.ink, size: 48, scale: k, alpha: a });
      arrow(ctx, x, 940, x, 860 - 40 * prog(t, T.together - 0.4, 0.8), i ? C.tealDeep : C.peachDeep, { k: prog(t, 0.6 + i * 0.2, 0.6), width: 8, head: 26, alpha: a });
    });
    strokeOn(ctx, [[420, 760], [700, 760]], prog(t, T.cause - 0.3, 0.6), C.muted, 5, a, [14, 12]);
    tile(ctx, 'causes?', CX, 680, { fill: C.surface, color: C.ink, size: 34, alpha: a, scale: pop(t, T.cause, 0.5) });
  }

  // ---------- the chart (beats 1–5) ----------
  function boxAt(t) {
    if (t < T.b3) return FULL;
    if (t < T.b5) return boxLerp(FULL, TOP, ease(prog(t, T.b3 - 0.1, 0.8)));
    if (t < T.sunshine - 0.3) return boxLerp(TOP, FULL, ease(prog(t, T.b5, 0.8)));
    return boxLerp(FULL, LOW, ease(prog(t, T.sunshine - 0.3, 0.8)));
  }
  function chart(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b6 - 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), b = boxAt(t), cy = b.y + b.h / 2;
    ctx.save(); ctx.translate(CX, cy); ctx.scale(k, k); ctx.translate(-CX, -cy);
    card(ctx, b.x, b.y, b.w, b.h, { alpha: a });
    const hdrA = a * fadeOut(t, T.sunshine - 0.4, 0.3) + a * prog(t, T.sunshine + 0.5, 0.4) * 0;
    text(ctx, 'The bike rental shop', 190, b.y + 55, { font: F.semi(40), color: C.ink, align: 'left', alpha: hdrA });
    ctx.restore();
    montyAt(ctx, t, 130, b.y + 52, 100, T.monty, { alpha: hdrA, hops: [T.odd - 0.2] });
    if (k < 0.9) return;
    // Before the plot: the two things they noticed.
    const nA = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (nA > 0) {
      tile(ctx, 'more sunglasses sold', CX, 720, { fill: C.peach, color: C.ink, size: 40, alpha: nA, scale: pop(t, T.sunglasses - 0.1, 0.5) });
      text(ctx, '+', CX, 830, { font: F.semi(70), color: C.muted, alpha: nA * prog(t, T.bikes - 0.5, 0.3) });
      tile(ctx, 'more bikes rented', CX, 940, { fill: C.teal, color: C.ink, size: 40, alpha: nA, scale: pop(t, T.bikes - 0.1, 0.5) });
    }
    if (t < T.b2 - 0.2) return;
    const P = { l: b.x + 110, r: b.x + b.w - 60, t: b.y + (b.h > 500 ? 160 : 130), b: b.y + b.h - 80 };
    const X = (v) => P.l + (v / 100) * (P.r - P.l), Y = (v) => P.b - (v / 100) * (P.b - P.t);
    strokeOn(ctx, [[P.l, P.t - 10], [P.l, P.b], [P.r, P.b]], prog(t, T.plots, 0.8), C.muted, 3, a);
    const la = a * (b.h > 500 ? 1 : 0.85);
    text(ctx, 'sunglasses sold →', (P.l + P.r) / 2, P.b + 42, { font: F.semi(28), color: C.peachDeep, alpha: la * prog(t, T.sung2, 0.5) });
    text(ctx, '↑ bikes rented', P.l + 10, P.t - 22, { font: F.semi(28), color: C.tealDeep, align: 'left', alpha: la * prog(t, T.bikes2, 0.5) });
    // The streak band.
    const band = Math.min(prog(t, T.streak - 0.3, 0.9), fadeOut(t, T.b5, 0.4));
    if (band > 0) strokeOn(ctx, [[X(5), Y(icpt + slope * 5)], [X(95), Y(icpt + slope * 95)]], band, 'rgba(138,198,192,0.35)', b.h * 0.12, a);
    // Dots, flowing in from the left; then coloured by weather.
    const wave = prog(t, T.weather - 0.2, 1.4, clamp) * 120;
    days.forEach((d, i) => {
      const kk = ease(prog(t, T.dots - 0.6 + d.d * 1.2, 0.7));
      if (kk <= 0) return;
      const [x, y] = quad([P.l - 200, P.b + 100], [X(d.x) - 100, Y(d.y) - 120], [X(d.x), Y(d.y)], kk);
      let fill = C.blue, stroke = C.blueDeep;
      if (d.x + (100 - d.y) * 0.2 < wave) { fill = d.s > 0.5 ? C.peach : C.blue; stroke = d.s > 0.5 ? C.peachDeep : C.blueDeep; if (d.s <= 0.5) { fill = '#C9DDEE'; } }
      ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, Math.max(8, 13 * Math.sqrt(b.h / 760)), 0, 6.28); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
    });
    tile(ctx, 'correlation', X(78), Y(28), { fill: C.lavender, color: C.ink, size: 34, alpha: a * fadeOut(t, T.b3, 0.4), scale: pop(t, T.corr, 0.5) });
    const wa = a * fadeOut(t, T.sunshine - 0.5, 0.4);
    tile(ctx, 'sunny days', X(78), Y(98), { fill: C.peach, color: C.ink, size: 30, alpha: wa, scale: pop(t, T.sunny, 0.5) });
    tile(ctx, 'rainy days', X(22), Y(4) - 40, { fill: C.blue, color: C.ink, size: 30, alpha: wa, scale: pop(t, T.rainy, 0.5) });
  }

  // ---------- beat 3: the r dial ----------
  function dial(ctx, t) {
    const a = Math.min(prog(t, T.b3 + 0.3, 0.5), fadeOut(t, T.b4 - 0.2, 0.5));
    if (a <= 0) return;
    const k = pop(t, T.b3 + 0.3, 0.7), cx = CX, cy = 1110, R = 230;
    ctx.save(); ctx.translate(cx, 1000); ctx.scale(k, k); ctx.translate(-cx, -1000);
    card(ctx, 70, 830, 940, 340, { alpha: a });
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = C.tile; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI); ctx.stroke();
    // Needle value: 0, then +1, then 0, then 0.8.
    let v = 0;
    v = lerp(v, 1, back(prog(t, T.plus, 0.8, clamp)));
    v = lerp(v, 0, back(prog(t, T.zero, 0.8, clamp)));
    v = lerp(v, 0.8, back(prog(t, T.r08 - 0.2, 0.9, clamp)));
    const ang = Math.PI * 1.5 + v * Math.PI / 2;
    ctx.strokeStyle = C.lavender; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 1.5, ang, v < 0); ctx.stroke();
    ctx.strokeStyle = C.lavDeep; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * R * 0.82, cy + Math.sin(ang) * R * 0.82); ctx.stroke();
    ctx.fillStyle = C.lavDeep; ctx.beginPath(); ctx.arc(cx, cy, 14, 0, 6.28); ctx.fill(); ctx.restore();
    text(ctx, '−1', cx - R - 10, cy + 35, { font: F.mono(30), color: C.muted, alpha: a });
    text(ctx, '0', cx, cy - R - 38, { font: F.mono(30), color: C.muted, alpha: a });
    text(ctx, '+1', cx + R + 10, cy + 35, { font: F.mono(30), color: C.muted, alpha: a });
    ctx.restore();
    text(ctx, 'r', 150, 900, { font: F.monoBold(70), color: C.lavDeep, alpha: a * prog(t, T.r - 0.1, 0.4) });
    // Mini examples.
    const kp = pop(t, T.plus, 0.5) * fadeOut(t, T.r08 - 0.3, 0.3);
    if (kp > 0.01) { for (let i = 0; i < 6; i++) E.dot(ctx, 820 + i * 22, 1000 - i * 18, 6 * kp, C.lavDeep, a); text(ctx, 'perfect line', 880, 1050, { font: F.mono(24), color: C.muted, alpha: a * kp }); }
    const kz = pop(t, T.zero, 0.5) * fadeOut(t, T.r08 - 0.3, 0.3);
    if (kz > 0.01) { [[0, 0], [30, 20], [-25, 30], [15, -20], [-30, -10], [40, -5], [-5, 15]].forEach(([dx, dy]) => E.dot(ctx, 230 + dx, 990 + dy, 6 * kz, C.blueDeep, a)); text(ctx, 'no pattern', 230, 1050, { font: F.mono(24), color: C.muted, alpha: a * kz }); }
    tile(ctx, 'r ≈ 0.8 · strong', 250, 1040, { fill: C.lavender, color: C.ink, size: 34, alpha: a, scale: pop(t, T.r08 + 0.2, 0.5) * (1 + 0.1 * win(t, T.strong, T.strong + 1, 0.3)) });
  }

  // ---------- beat 4: the plan ----------
  function plan(ctx, t) {
    const a = Math.min(prog(t, T.b4, 0.4), fadeOut(t, T.b5 - 0.2, 0.4));
    if (a <= 0) return;
    bigCard(ctx, 'Free sunglasses → more rentals?', CX, 950, { alpha: a, size: 44, outline: C.peach, scale: pop(t, T.idea - 0.3, 0.6), typed: prog(t, T.give, T.soar - T.give + 0.4, clamp) });
    const kc = E.back(prog(t, T.catch_ - 0.2, 0.5, clamp));
    if (kc > 0.01) { ctx.save(); ctx.translate(CX, 1090); ctx.rotate(-0.12 * (1 - kc) + Math.sin((t - T.catch_) * 8) * 0.06 * fadeOut(t, T.catch_ + 0.8, 0.3)); tile(ctx, 'one catch…', 0, 0, { fill: C.salmonTint, color: C.salmonDeep, size: 34, scale: kc, alpha: a }); ctx.restore(); }
  }

  // ---------- beats 5–6: the hidden cause ----------
  function cause(ctx, t) {
    const a = Math.min(prog(t, T.sunshine - 0.2, 0.5), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const sx = CX, sy = 480, up = ease(prog(t, T.b6 - 0.2, 0.8));
    const sk = pop(t, T.sunshine - 0.2, 0.7);
    // The sun.
    ctx.save(); ctx.globalAlpha = a; ctx.translate(sx, sy); ctx.scale(sk, sk); ctx.rotate(t * 0.4);
    ctx.strokeStyle = C.peachDeep; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const q = (i / 10) * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(q) * 62, Math.sin(q) * 62); ctx.lineTo(Math.cos(q) * 82, Math.sin(q) * 82); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(0, 0, 48, 0, 6.28); ctx.fillStyle = C.peach; ctx.fill(); ctx.restore();
    text(ctx, 'sunshine', sx + 190, sy, { font: F.semi(36), color: C.peachDeep, alpha: a * prog(t, T.sunshine, 0.4) * fadeOut(t, T.confounder - 0.2, 0.3) });
    const kconf = pop(t, T.confounder, 0.5);
    tile(ctx, 'confounder', sx + 230, sy, { fill: C.lavender, color: C.ink, size: 34, alpha: a, scale: kconf });
    text(ctx, 'a hidden cause', sx - 230, sy, { font: F.semi(32), color: C.lavDeep, alpha: a * prog(t, T.hidden, 0.4) });
    const ty = 690;
    tile(ctx, 'sunglasses', 290, ty, { fill: C.peach, color: C.ink, size: 40, alpha: a, scale: pop(t, T.sunshine + 0.2, 0.5) });
    tile(ctx, 'bikes', 790, ty, { fill: C.teal, color: C.ink, size: 40, alpha: a, scale: pop(t, T.sunshine + 0.35, 0.5) });
    arrow(ctx, sx - 60, sy + 70, 330, ty - 50, C.peachDeep, { k: prog(t, T.sunshine + 0.4, 0.6), width: 7, head: 24, alpha: a });
    arrow(ctx, sx + 60, sy + 70, 750, ty - 50, C.tealDeep, { k: prog(t, T.sunshine + 0.6, 0.6), width: 7, head: 24, alpha: a });
    strokeOn(ctx, [[430, ty], [700, ty]], prog(t, T.neither - 0.3, 0.5), C.muted, 5, a, [12, 12]);
    cross(ctx, CX, ty, prog(t, T.neither, 0.6), 1.3, a);
    // Beat 6: what correlation does and doesn't tell you.
    const b6 = prog(t, T.together2 - 0.9, 0.5);
    if (b6 > 0) {
      card(ctx, 70, 790, 940, 230, { alpha: a * b6 });
      text(ctx, 'move together', 130, 860, { font: F.semi(40), color: C.ink, align: 'left', alpha: a * prog(t, T.together2 - 0.6, 0.4) });
      tick(ctx, 880, 860, prog(t, T.together2 - 0.2, 0.5), 1.2, a);
      text(ctx, 'why', 130, 950, { font: F.semi(40), color: C.ink, align: 'left', alpha: a * prog(t, T.why - 0.4, 0.4) });
      cross(ctx, 880, 950, prog(t, T.why, 0.5), 1.1, a);
      tile(ctx, 'run an experiment', 420, 1100, { fill: C.tealTint, color: C.tealDeep, size: 36, alpha: a, scale: pop(t, T.experiment - 0.1, 0.5) });
      montyAt(ctx, t, 860, 1095, 120, T.experiment - 0.3, { alpha: a, hops: [T.experiment + 0.2, T.driving] });
    }
  }

  window.SCENE = {
    title: 'Correlation',
    takeaway: "Correlation shows things move together. It doesn't say why.",
    section(t) {
      if (t < T.b2) return 'Correlation';
      if (t < T.b3) return 'The pattern';
      if (t < T.b4) return 'Measuring it';
      if (t < T.b5) return 'The plan';
      if (t < T.b6) return 'The hidden cause';
      return 'Confounder';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { correlation: C.lavDeep, sunglasses: C.peachDeep, bikes: C.tealDeep, sunshine: C.peachDeep, sunny: C.peachDeep, rainy: C.blueDeep, confounder: C.lavDeep, r: C.lavDeep, experiment: C.tealDeep, strong: C.lavDeep },
    draw(ctx, t) { hook(ctx, t); chart(ctx, t); dial(ctx, t); plan(ctx, t); cause(ctx, t); },
  };
})();

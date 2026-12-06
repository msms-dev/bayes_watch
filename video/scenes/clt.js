// Central limit theorem: Monty helps a doughnut shop. Pastel Lab style.
// Script: video/scripts/clt.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, cross, montyAt, arrow, quad } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    bell: at('bell'), everywhere: at('everywhere'), monty: at("monty's"), one: at('one', 6.5), two: at('two', 7), box: at('box'),
    b2: beat(2), thousand: at('thousand'), lopsided: at('lopsided'), pile: at('pile'), tail: at('tail'), bell2: at('bell', 18),
    b3: beat(3), grabs: at('grabs'), avg: at('average', 24.5), three: at('3', 26), again1: at('again', 28), again2: at('again', 29.4), plots: at('plots'), dot: at('dot'),
    b4: beat(4), averages: at('averages', 35), bell3: at('bell', 37.5), trueAvg: at('true'), lopsided2: at('lopsided', 42),
    b5: beat(5), central: at('central'), whatever: at('whatever'), bigger: at('bigger'), narrower: at('narrower'),
    b6: beat(6), error: at('error'), sure: at('sure'), survey: at('survey'), millions: at('millions'),
  };

  // ---------- doughnut orders ----------
  const P = [0.34, 0.27, 0.12, 0.07, 0.04, 0.05, 0.02, 0.02, 0.01, 0.01, 0.005, 0.045];
  const tot = P.reduce((a, b) => a + b, 0); P.forEach((p, i) => (P[i] = p / tot));
  const MU = P.reduce((a, p, i) => a + p * (i + 1), 0), SD = Math.sqrt(P.reduce((a, p, i) => a + p * (i + 1 - MU) ** 2, 0));
  let seed = 42; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const draw1 = () => { let u = rnd(); for (let i = 0; i < 12; i++) { u -= P[i]; if (u <= 0) return i + 1; } return 12; };
  const means = Array.from({ length: 340 }, () => { let s = 0; for (let j = 0; j < 30; j++) s += draw1(); return s / 30; });
  means[0] = 2.9; means[1] = 3.3; means[2] = 2.6;
  // Dot-plot stacking (bins of 0.1).
  const counts = {}; const stackPos = means.map((m) => { const b = Math.round(m * 10); counts[b] = (counts[b] || 0) + 1; return [b / 10, counts[b] - 1]; });
  const EMP_MU = means.reduce((a, b) => a + b, 0) / means.length, EMP_SD = Math.sqrt(means.reduce((a, b) => a + (b - EMP_MU) ** 2, 0) / means.length), MAXC = Math.max(...Object.values(counts));
  const gauss = (x, mu, sd) => Math.exp(-0.5 * ((x - mu) / sd) ** 2);
  function doughnut(ctx, x, y, r, a = 1) {
    ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fillStyle = C.peach; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - r * 0.05, r * 0.8, 0, 6.28); ctx.fillStyle = C.salmon; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r * 0.32, 0, 6.28); ctx.fillStyle = C.surface; ctx.fill(); ctx.restore();
  }

  // ---------- beat 1 ----------
  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Central limit', CX, 430, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    text(ctx, 'theorem', CX, 530, { font: F.semi(96), color: C.ink, alpha: a * prog(t, 0.15, 0.5) });
    const bell = (cx, cy, w, h) => Array.from({ length: 41 }, (_, i) => { const u = -3 + i * 0.15; return [cx + u * w / 6, cy - h * gauss(u, 0, 1)]; });
    strokeOn(ctx, bell(CX, 1050, 640, 340), prog(t, T.bell - 0.2, 1.0), C.tealDeep, 10, a);
    [[160, 760], [920, 760], [170, 1010], [910, 1010]].forEach(([x, y], i) => {
      const k = pop(t, T.everywhere + i * 0.12, 0.5);
      if (k > 0.01) strokeOn(ctx, bell(x, y, 150 * k, 70 * k), 1, C.teal, 5, a);
    });
  }

  // ---------- the shop card, histogram (beats 1–3) ----------
  const HX = (v) => 150 + (v - 1) * 72, HB = 1060;
  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b4 - 0.2, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7), shrink = ease(prog(t, T.b3, 0.8));
    const top = 420, h = lerp(760, 380, shrink);
    ctx.save(); ctx.translate(CX, top + h / 2); ctx.scale(k, k); ctx.translate(-CX, -top - h / 2);
    card(ctx, 70, top, 940, h, { alpha: a });
    text(ctx, 'The doughnut shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.box + 0.3] });
    if (k < 0.9) return;
    // Orders: 1, 2, a box of 12.
    const oa = a * fadeOut(t, T.b2 - 0.2, 0.4);
    if (oa > 0) {
      const k1 = pop(t, T.one - 0.1, 0.5), k2 = pop(t, T.two - 0.1, 0.5), kb = pop(t, T.box - 0.1, 0.6);
      if (k1 > 0.01) doughnut(ctx, 250, 760, 60 * k1, oa);
      if (k2 > 0.01) { doughnut(ctx, 470, 760, 60 * k2, oa); doughnut(ctx, 470 + 60, 790, 60 * k2, oa); }
      text(ctx, 'most orders', 360, 900, { font: F.semi(34), color: C.ink, alpha: oa * prog(t, T.two, 0.4) });
      if (kb > 0.01) { ctx.save(); ctx.translate(820, 780); ctx.scale(kb, kb); card(ctx, -140, -110, 280, 220, { alpha: oa, fill: C.tealTint, stroke: C.teal }); for (let i = 0; i < 12; i++) doughnut(ctx, -96 + (i % 4) * 64, -64 + Math.floor(i / 4) * 64, 26, oa); ctx.restore(); text(ctx, 'a few: box of 12', 820, 940, { font: F.semi(34), color: C.ink, alpha: oa * kb }); }
    }
    if (t < T.b2 - 0.2) return;
    // Histogram of 1,000 orders.
    const yScale = lerp(1.3, 0.62, shrink), base = lerp(HB, 760, shrink), grow = prog(t, T.thousand - 0.3, 1.4);
    strokeOn(ctx, [[110, base], [990, base]], prog(t, T.b2, 0.5), C.muted, 3, a);
    P.forEach((p, i) => {
      const hh = 1000 * p * yScale * clamp(grow * 1.3 - i * 0.04), x = HX(i + 1);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.peach; roundRect(ctx, x - 28, base - hh, 56, hh, 8); ctx.fill(); ctx.restore();
      text(ctx, String(i + 1), x, base + 26, { font: F.mono(24), color: C.muted, alpha: a * prog(t, T.b2, 0.4) });
    });
    const la = a * fadeOut(t, T.b3 - 0.2, 0.4);
    text(ctx, '1,000 orders · doughnuts per order →', CX, base + 64, { font: F.mono(24), color: C.muted, alpha: la * prog(t, T.thousand, 0.4) });
    tile(ctx, 'lopsided', 760, 640, { fill: C.salmonTint, color: C.salmonDeep, size: 36, alpha: la, scale: pop(t, T.lopsided - 0.1, 0.5) });
    tile(ctx, 'big pile', HX(3.4), 680, { fill: C.peach, color: C.ink, size: 30, alpha: la, scale: pop(t, T.pile - 0.1, 0.5) });
    strokeOn(ctx, [[HX(4), 960], [HX(7), 990], [HX(11.5), 1000]], prog(t, T.tail - 0.2, 0.8), C.peachDeep, 4, la, [10, 8]);
    tile(ctx, 'long tail', HX(8), 930, { fill: C.peach, color: C.ink, size: 30, alpha: la, scale: pop(t, T.tail, 0.5) });
    const kb = prog(t, T.bell2 - 0.5, 0.6);
    if (kb > 0) { strokeOn(ctx, Array.from({ length: 41 }, (_, i) => { const u = -3 + i * 0.15; return [CX + u * 140, base - 380 * gauss(u, 0, 1)]; }), kb, C.muted, 4, la * 0.7, [8, 8]); cross(ctx, CX, base - 420, prog(t, T.bell2, 0.4), 1.3, la); }
  }

  // ---------- beats 3–4: averages ----------
  const MX = (v) => 140 + (v - 1.5) / 3 * 800;
  function averages(ctx, t) {
    const a = Math.min(prog(t, T.b3 + 0.3, 0.5), fadeOut(t, T.b5 - 0.3, 0.5));
    if (a <= 0) return;
    const grow = ease(prog(t, T.b4, 0.8));
    const top = lerp(830, 430, grow), h = lerp(350, 750, grow), base = top + h - 80;
    card(ctx, 70, top, 940, h, { alpha: a });
    text(ctx, 'averages of 30 orders', 110, top + 45, { font: F.semi(32), color: C.lavDeep, align: 'left', alpha: a });
    strokeOn(ctx, [[110, base], [990, base]], prog(t, T.b3 + 0.5, 0.6), C.muted, 3, a);
    [2, 3, 4].forEach((v) => text(ctx, String(v), MX(v), base + 26, { font: F.mono(24), color: C.muted, alpha: a }));
    const step = lerp(10, 16, grow), r = lerp(5, 7.5, grow);
    // The first sample: 30 orders fly out of the histogram and merge into one average.
    if (t > T.grabs - 0.2 && t < T.three + 1.2) {
      const fly = ease(prog(t, T.grabs, 1.0)), merge = ease(prog(t, T.avg - 0.3, 0.7));
      for (let i = 0; i < 30; i++) {
        const v = 1 + Math.floor(((i * 7) % 30) / 30 * 5 + (i % 9 === 0 ? 6 : 0));
        const from = [HX(Math.min(12, v)) + ((i * 13) % 40) - 20, 740 - ((i * 29) % 120)], mid = [CX + ((i % 10) - 4.5) * 34, 930 + Math.floor(i / 10) * 30];
        const [x, y] = quad(from, [lerp(from[0], mid[0], 0.5), 640], mid, fly);
        const fx = lerp(x, CX, merge), fy = lerp(y, 960, merge);
        tile(ctx, '', fx, fy, { fill: C.peach, w: 22, h: 22, alpha: a * (1 - merge * 0.9) });
      }
    }
    const kd = prog(t, T.avg - 0.1, 0.3);
    if (kd > 0 && t < T.three + 1.5) {
      const drop = ease(prog(t, T.three - 0.2, 0.6));
      const x = lerp(CX, MX(2.9), drop), y = lerp(960, base - r, drop);
      E.dot(ctx, x, y, lerp(16, r, drop), C.lavDeep, a);
      tile(ctx, 'average ≈ 3', x + 120, y - 10, { fill: C.lavender, color: C.ink, size: 30, alpha: a * fadeOut(t, T.again1 - 0.3, 0.3), scale: pop(t, T.avg, 0.5) });
    }
    // The stack of averages.
    const n = (t < T.again1 ? 1 : t < T.again2 ? 2 : t < T.plots ? 3 : 3 + Math.floor(337 * Math.pow(prog(t, T.plots, T.bell3 - T.plots, clamp), 1.6)));
    for (let i = 0; i < Math.min(n, means.length); i++) {
      if (i === 0 && t < T.three + 0.4) continue;
      const [v, s] = stackPos[i];
      if (v < 1.55 || v > 4.45) continue;
      E.dot(ctx, MX(v), base - r - s * step, r, C.lavDeep, a);
    }
    // Bell over the stack.
    const kb = prog(t, T.bell3 - 0.2, 1.0);
    if (kb > 0) {
      const sdm = EMP_SD, peak = MAXC * step * 0.95;
      strokeOn(ctx, Array.from({ length: 61 }, (_, i) => { const v = 1.6 + i * 0.048; return [MX(v), base - r - peak * gauss(v, EMP_MU, sdm)]; }), kb, C.tealDeep, 7, a);
      strokeOn(ctx, [[MX(EMP_MU), base], [MX(EMP_MU), base - peak - 40]], prog(t, T.trueAvg - 0.2, 0.5), C.tealDeep, 4, a, [10, 8]);
      tile(ctx, 'true average', MX(EMP_MU) + 240, base - peak - 50, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a, scale: pop(t, T.trueAvg, 0.5) });
    }
    tile(ctx, 'from lopsided orders!', 300, 600, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: a, scale: pop(t, T.lopsided2 - 0.2, 0.5) });
  }

  // ---------- beat 5: name it ----------
  function nameIt(ctx, t) {
    const a = Math.min(prog(t, T.b5 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    text(ctx, 'Central limit theorem', CX, 440, { font: F.semi(78), color: C.lavDeep, alpha: a * prog(t, T.central - 0.1, 0.5) });
    card(ctx, 70, 530, 420, 360, { alpha: a * pop(t, T.b5 + 0.3, 0.5) });
    card(ctx, 590, 530, 420, 360, { alpha: a * pop(t, T.b5 + 0.5, 0.5) });
    text(ctx, 'any shape', 280, 575, { font: F.semi(30), color: C.peachDeep, alpha: a });
    text(ctx, 'averages', 800, 575, { font: F.semi(30), color: C.tealDeep, alpha: a });
    arrow(ctx, 500, 710, 580, 710, C.muted, { k: prog(t, T.b5 + 0.8, 0.5), width: 6, head: 20, alpha: a });
    // Left: shapes cycle on "whatever shape".
    const shapes = [P.map((p) => p / 0.35), Array(12).fill(0.6), [0.2, 0.6, 0.9, 0.6, 0.2, 0.1, 0.1, 0.2, 0.6, 0.9, 0.6, 0.2]];
    const s = clamp((t - T.whatever) / 0.7, 0, 2), i0 = Math.floor(s), f = ease(s - i0);
    shapes[0].forEach((_, j) => {
      const v = lerp(shapes[Math.min(i0, 2)][j], shapes[Math.min(i0 + 1, 2)][j], f) * prog(t, T.b5 + 0.4, 0.6);
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.peach; roundRect(ctx, 105 + j * 30, 860 - v * 230, 22, v * 230, 5); ctx.fill(); ctx.restore();
    });
    // Right: the bell, narrowing as the sample grows.
    const nS = lerp(30, 120, ease(prog(t, T.bigger - 0.2, 1.4))), wdt = Math.sqrt(30 / nS);
    strokeOn(ctx, Array.from({ length: 61 }, (_, i) => { const u = -3 + i * 0.1; return [800 + u * 55 * wdt, 860 - 240 * gauss(u, 0, 1)]; }), prog(t, T.b5 + 0.7, 0.8), C.tealDeep, 7, a);
    // Slider.
    const ks = prog(t, T.bigger - 0.5, 0.5);
    if (ks > 0) {
      text(ctx, 'orders in each sample', CX, 960, { font: F.semi(32), color: C.ink, alpha: a * ks });
      ctx.save(); ctx.globalAlpha = a * ks; ctx.fillStyle = C.tile; roundRect(ctx, 200, 1015, 680, 14, 7); ctx.fill(); ctx.restore();
      const kx = lerp(200, 880, (nS - 30) / 90);
      E.dot(ctx, kx, 1022, 18, C.peachDeep, a * ks);
      text(ctx, `${Math.round(nS)}`, kx, 1075, { font: F.monoBold(34), color: C.peachDeep, alpha: a * ks });
      tile(ctx, 'narrower bell', 800, 1120, { fill: C.tealTint, color: C.tealDeep, size: 30, alpha: a, scale: pop(t, T.narrower - 0.1, 0.5) });
    }
  }

  // ---------- beat 6: everywhere ----------
  function everywhere(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const k1 = pop(t, T.b6 + 0.6, 0.6);
    card(ctx, 70, 440, 940, 330, { alpha: a * Math.min(1, k1) });
    text(ctx, 'error bars', 110, 490, { font: F.semi(32), color: C.lavDeep, align: 'left', alpha: a * k1 });
    const ke = prog(t, T.error - 0.3, 0.6);
    strokeOn(ctx, [[340, 640], [740, 640]], ke, C.lavDeep, 6, a);
    strokeOn(ctx, [[340, 610], [340, 670]], ke, C.lavDeep, 6, a);
    strokeOn(ctx, [[740, 610], [740, 670]], ke, C.lavDeep, 6, a);
    E.dot(ctx, CX, 640, 20 * k1, C.lavDeep, a);
    text(ctx, 'average', CX, 580, { font: F.semi(30), color: C.ink, alpha: a * k1 });
    tile(ctx, '± how sure', CX, 720, { fill: C.lavender, color: C.ink, size: 30, alpha: a, scale: pop(t, T.sure - 0.2, 0.5) });
    // Survey.
    const ks = pop(t, T.survey - 0.3, 0.6);
    if (ks > 0.01) {
      card(ctx, 70, 810, 330, 330, { alpha: a * Math.min(1, ks) });
      for (let i = 0; i < 100; i++) E.dot(ctx, 105 + (i % 10) * 26, 845 + Math.floor(i / 10) * 26, 6 * Math.min(1, ks), C.peachDeep, a);
      text(ctx, '1,000 asked', 235, 1110, { font: F.semi(28), color: C.peachDeep, alpha: a * ks });
      arrow(ctx, 420, 975, 520, 975, C.muted, { k: prog(t, T.survey + 0.6, 0.4), width: 6, head: 20, alpha: a });
      const km = prog(t, T.millions - 0.8, 1.0);
      card(ctx, 540, 810, 470, 330, { alpha: a * km });
      for (let i = 0; i < 360; i++) { const hx = Math.sin(i * 12.9898) * 43758.5453, hy = Math.sin(i * 78.233) * 12345.678; const x = 565 + (hx - Math.floor(hx)) * 420, y = 830 + (hy - Math.floor(hy)) * 260; E.dot(ctx, x, y, 3.2, C.blueDeep, a * clamp(km * 3 - (i / 360) * 2)); }
      text(ctx, 'millions', 775, 1110, { font: F.semi(30), color: C.blueDeep, alpha: a * km });
    }
    montyAt(ctx, t, 900, 500, 100, T.b6 + 0.6, { alpha: a, hops: [T.millions] });
  }

  window.SCENE = {
    title: 'Central limit theorem',
    takeaway: 'Average enough random samples and you get a bell, whatever you started with.',
    section(t) {
      if (t < T.b2) return 'Central limit theorem';
      if (t < T.b3) return 'The orders';
      if (t < T.b4) return 'Averages';
      if (t < T.b5) return 'The bell';
      if (t < T.b6) return 'Central limit theorem';
      return 'Everywhere';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { bell: C.tealDeep, lopsided: C.salmonDeep, average: C.lavDeep, averages: C.lavDeep, central: C.lavDeep, limit: C.lavDeep, theorem: C.lavDeep, doughnuts: C.peachDeep, narrower: C.tealDeep, survey: C.peachDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); averages(ctx, t); nameIt(ctx, t); everywhere(ctx, t); },
  };
})();

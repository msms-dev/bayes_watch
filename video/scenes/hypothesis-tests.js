// Hypothesis tests: Monty helps a candle shop check a new scent. Pastel Lab style.
// Script: video/scripts/hypothesis-tests.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, tick, montyAt, quad, back, arrow } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    real: at('real,'), luck: at('luck?'), monty: at("monty's"), newS: at('new', 6), fig: at('fig'), better: at('better.'),
    b2: beat(2), avg23: at('23'), avg19: at('19.'), four: at('4.', 17.5), jump: at('jump'), could: at('could'),
    b3: beat(3), imagine: at('imagine'), labels: at('labels'), shuffle: at('shuffle'), mix: at('mix'), deal: at('deal'), measure: at('measure'),
    b4: beat(4), thousand: at('thousand'), zero: at('zero'), few: at('few'), twothree: at('2', 42), rarely: at('rarely'), reach4: at('4.', 45),
    b5: beat(5), n30: at('30'), p3: at('3%.'), pvalue: at('p-value'), nothing: at('nothing', 55), chance: at('chance'),
    b6: beat(6), believes: at('believes'), hypothesis: at('hypothesis'), assume: at('assume'), surprising: at('surprising'),
  };
  // Two weeks of daily sales.
  const newD = [21, 27, 19, 25, 22, 28, 20, 24, 18, 26, 23, 25, 21, 23], oldD = [17, 22, 15, 21, 18, 24, 16, 20, 14, 23, 19, 18, 17, 22];
  const days = [...newD.map((v, i) => ({ v, row: 0, col: i })), ...oldD.map((v, i) => ({ v, row: 1, col: i }))];
  let seed = 23; const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const perm = days.map((_, i) => i).sort(() => rnd() - 0.5);
  perm.forEach((d, j) => { days[d].row2 = j < 14 ? 0 : 1; days[d].col2 = j % 14; });
  const gap2 = (days.filter((d) => d.row2 === 0).reduce((s, d) => s + d.v, 0) - days.filter((d) => d.row2 === 1).reduce((s, d) => s + d.v, 0)) / 14;
  // 1,000 shuffle gaps: exact normal quantiles, so exactly 30 are 4 or more.
  const inv = (p) => { const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416]; const q0 = Math.min(p, 1 - p); let x; if (q0 < 0.02425) { const q = Math.sqrt(-2 * Math.log(q0)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); } else { const q = q0 - 0.5, r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); } return p < 0.5 ? (q0 < 0.02425 ? x : x) : -x * (q0 < 0.02425 ? 1 : 1); };
  const SD = 4 / 1.8808;
  const gaps = Array.from({ length: 1000 }, (_, i) => { const p = (i + 0.5) / 1000; const z = p < 0.5 ? inv(p) : -inv(1 - p); return SD * z; });
  const order = gaps.map((_, i) => i).sort(() => rnd() - 0.5);
  const bins = {}; const stack = gaps.map((g) => { const b = Math.round(g * 4); bins[b] = (bins[b] || 0) + 1; return bins[b] - 1; });
  const fallIdx = new Array(1000); order.forEach((g, j) => (fallIdx[g] = j));

  function jar(ctx, x, y, s, fill, a, flame = 1) {
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
    roundRect(ctx, -50, -40, 100, 110, 16); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.1)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = C.surface; roundRect(ctx, -34, -10, 68, 40, 8); ctx.fill();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, -54); ctx.stroke();
    if (flame > 0) { ctx.fillStyle = C.peach; ctx.beginPath(); ctx.ellipse(0, -70 + Math.sin(Date.now ? 0 : 0), 10 * flame, 18 * flame, 0, 0, 6.28); ctx.fill(); ctx.fillStyle = C.peachDeep; ctx.beginPath(); ctx.ellipse(0, -64, 4, 8, 0, 0, 6.28); ctx.fill(); }
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    text(ctx, 'Hypothesis tests', CX, 450, { font: F.semi(100), color: C.ink, alpha: a * prog(t, 0, 0.5) });
    jar(ctx, 360, 800, 1.6 * pop(t, 0.2, 0.6), C.lavender, a, 1 + 0.1 * Math.sin(t * 9));
    tile(ctx, 'real?', 360, 1000, { fill: C.tealTint, color: C.tealDeep, size: 40, alpha: a, scale: pop(t, T.real - 0.1, 0.5) });
    // A coin flipping.
    const kc = pop(t, T.luck - 0.6, 0.5);
    if (kc > 0.01) { const f = Math.cos((t - T.luck) * 10); ctx.save(); ctx.globalAlpha = a; ctx.translate(730, 780 - Math.max(0, Math.sin(Math.min(Math.PI, (t - T.luck + 0.3) * 2.2))) * 120); ctx.scale(kc, kc * Math.max(0.08, Math.abs(f))); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 6.28); ctx.fillStyle = f > 0 ? C.peach : C.peachDeep; ctx.fill(); ctx.restore(); }
    tile(ctx, 'luck?', 730, 1000, { fill: C.peach, color: C.ink, size: 40, alpha: a, scale: pop(t, T.luck - 0.1, 0.5) });
  }

  const BX = (c) => 190 + c * 56, BASE = [770, 1090], SC = 7;
  function shop(ctx, t) {
    const a = Math.min(1, fadeOut(t, T.b4 - 0.2, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The candle shop', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.better, T.could] });
    if (k < 0.9) return;
    const ia = a * fadeOut(t, T.b2 - 0.3, 0.4);
    if (ia > 0) {
      jar(ctx, 320, 800, 1.3 * pop(t, T.newS - 0.6, 0.5), C.blue, ia);
      text(ctx, 'old scent', 320, 940, { font: F.semi(32), color: C.blueDeep, alpha: ia * prog(t, T.newS - 0.4, 0.3) });
      jar(ctx, 760, 800, 1.3 * pop(t, T.fig - 0.2, 0.5), C.lavender, ia, 1 + 0.12 * Math.sin(t * 9));
      text(ctx, 'fig & cedar', 760, 940, { font: F.semi(32), color: C.lavDeep, alpha: ia * prog(t, T.fig, 0.3) });
      arrow(ctx, 880, 860, 880, 720, C.greenDeep, { k: prog(t, T.better - 0.4, 0.5), width: 8, head: 24, alpha: ia });
    }
    if (t < T.b2 - 0.3) return;
    const labelsOff = prog(t, T.labels - 0.2, 0.6);
    const shufK = ease(prog(t, T.mix - 0.4, 1.0)), dealK = ease(prog(t, T.deal - 0.2, 1.2));
    [0, 1].forEach((r) => {
      strokeOn(ctx, [[150, BASE[r]], [960, BASE[r]]], prog(t, T.b2, 0.5), C.muted, 3, a);
      const name = r ? 'old · avg 19' : 'new · avg 23';
      text(ctx, name, 150, BASE[r] - 225, { font: F.semi(30), color: r ? C.blueDeep : C.lavDeep, align: 'left', alpha: a * prog(t, r ? T.avg19 - 0.3 : T.avg23 - 0.3, 0.4) * (1 - labelsOff) });
      text(ctx, `pile ${r ? 'B' : 'A'}`, 150, BASE[r] - 225, { font: F.semi(30), color: C.peachDeep, align: 'left', alpha: a * prog(t, T.deal + 0.6, 0.4) });
    });
    days.forEach((d, i) => {
      const kb = back(prog(t, T.b2 + 0.2 + (d.col + d.row * 3) * 0.04, 0.5, clamp));
      if (kb <= 0) return;
      const p0 = [BX(d.col), BASE[d.row]], pool = [CX + ((i * 37) % 300) - 150, 930 - ((i * 53) % 120)], p1 = [BX(d.col2), BASE[d.row2]];
      let [x, y] = p0;
      if (shufK > 0) { [x, y] = [lerp(p0[0], pool[0], shufK), lerp(p0[1], pool[1], shufK)]; }
      if (dealK > 0) { [x, y] = quad(pool, [lerp(pool[0], p1[0], 0.5), Math.min(pool[1], p1[1]) - 100], p1, dealK); }
      const h = d.v * SC * kb * (shufK > 0 && dealK < 1 ? lerp(1, 0.35, shufK * (1 - dealK)) : 1);
      const neutral = labelsOff > 0.5;
      const fill = neutral ? C.peach : d.row ? C.blue : C.lavender;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; roundRect(ctx, x - 19, y - h, 38, h, 7); ctx.fill(); ctx.restore();
    });
    // Averages and the gap.
    const avA = a * fadeOut(t, T.labels - 0.3, 0.4);
    [[0, 23, T.avg23], [1, 19, T.avg19]].forEach(([r, v, t0]) => strokeOn(ctx, [[150, BASE[r] - v * SC], [960, BASE[r] - v * SC]], prog(t, t0 - 0.2, 0.6), r ? C.blueDeep : C.lavDeep, 4, avA, [10, 8]));
    if (avA > 0) { tile(ctx, 'gap: 4', 820, 830, { fill: C.peach, color: C.ink, size: 34, alpha: avA, scale: pop(t, T.four - 0.2, 0.5) }); }
    tile(ctx, 'jumps around a lot', 380, 830, { fill: C.surface, color: C.muted, size: 28, alpha: avA * fadeOut(t, T.b3 - 0.2, 0.3), scale: pop(t, T.jump, 0.5) });
    tile(ctx, 'luck?', 620, 830, { fill: C.salmonTint, color: C.salmonDeep, size: 30, alpha: avA * fadeOut(t, T.b3 - 0.2, 0.3), scale: pop(t, T.could + 0.4, 0.5) });
    tile(ctx, 'labels don\'t matter', CX, 830, { fill: C.lavender, color: C.ink, size: 30, alpha: a * prog(t, T.labels, 0.4) * fadeOut(t, T.shuffle - 0.2, 0.3) });
    tile(ctx, 'shuffle!', CX, 620, { fill: C.peach, color: C.ink, size: 34, alpha: a * fadeOut(t, T.deal + 0.5, 0.3), scale: pop(t, T.shuffle, 0.5) });
    tile(ctx, `new gap: ${gap2.toFixed(1)}`, 820, 830, { fill: C.peach, color: C.ink, size: 32, alpha: a, scale: pop(t, T.measure, 0.5) });
  }

  // ---------- beats 4–5: a thousand shuffles ----------
  const NX = (g) => CX + g * 62, NB = 1060;
  function shuffles(ctx, t) {
    const a = Math.min(prog(t, T.b4 - 0.1, 0.4), fadeOut(t, T.b6 - 0.3, 0.5));
    if (a <= 0) return;
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'gap in 1,000 random shuffles', 110, 475, { font: F.semi(34), color: C.ink, align: 'left', alpha: a });
    strokeOn(ctx, [[110, NB], [970, NB]], prog(t, T.b4, 0.6), C.muted, 3, a);
    [-6, -4, -2, 0, 2, 4, 6].forEach((v) => text(ctx, String(v), NX(v), NB + 30, { font: F.mono(24), color: C.muted, alpha: a }));
    const n = Math.floor(1000 * Math.pow(prog(t, T.thousand - 0.2, T.rarely - T.thousand + 0.3, clamp), 1.4));
    const red = prog(t, T.n30 - 0.3, 0.6);
    for (let i = 0; i < 1000; i++) {
      if (fallIdx[i] >= n) continue;
      const g = gaps[i], x = NX(Math.round(g * 4) / 4), y = NB - 6 - stack[i] * 7;
      const isTail = g >= 4;
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = isTail && red > 0 ? C.salmon : C.lavender; roundRect(ctx, x - 7, y - 3, 14, 6, 2); ctx.fill(); ctx.restore();
    }
    tile(ctx, 'near zero', NX(0), 560, { fill: C.lavender, color: C.ink, size: 28, alpha: a * fadeOut(t, T.b5, 0.3), scale: pop(t, T.zero - 0.1, 0.4) });
    tile(ctx, '2 or 3', NX(2.6), 820, { fill: C.surface, color: C.ink, size: 28, alpha: a * fadeOut(t, T.b5, 0.3), scale: pop(t, T.twothree - 0.1, 0.4) });
    // The real gap.
    const k4 = prog(t, T.reach4 - 0.4, 0.6);
    strokeOn(ctx, [[NX(4), NB], [NX(4), 880]], k4, C.peachDeep, 5, a, [10, 8]);
    tile(ctx, 'our gap: 4', NX(4), 850, { fill: C.peach, color: C.ink, size: 30, alpha: a, scale: pop(t, T.reach4 - 0.1, 0.5) });
    // Beat 5.
    if (red > 0) {
      text(ctx, '30 of 1,000', NX(4.6), 640, { font: F.monoBold(36), color: C.salmonDeep, alpha: a * red });
      text(ctx, '= 3%', NX(4.6), 700, { font: F.monoBold(40), color: C.salmonDeep, alpha: a * prog(t, T.p3 - 0.2, 0.4) });
      tile(ctx, 'p-value', NX(4.6), 770, { fill: C.salmonTint, color: C.salmonDeep, size: 34, alpha: a, scale: pop(t, T.pvalue - 0.1, 0.5) });
    }
    const kb = prog(t, T.nothing - 0.2, 1.2);
    if (kb > 0) {
      const peak = Math.max(...Object.values(bins)) * 7;
      strokeOn(ctx, Array.from({ length: 61 }, (_, i) => { const g = -6.5 + i * (13 / 60); return [NX(g), NB - 6 - peak * Math.exp(-0.5 * (g / SD) ** 2)]; }), kb, C.lavDeep, 5, a);
      tile(ctx, 'if the scent did nothing', NX(-3.4), 640, { fill: C.lavender, color: C.ink, size: 28, alpha: a, scale: pop(t, T.nothing, 0.5) });
    }
  }

  function decision(ctx, t) {
    const a = Math.min(prog(t, T.b6 - 0.1, 0.4), fadeOut(t, E.duration + 0.3, 0.5));
    if (a <= 0) return;
    const k = pop(t, T.b6, 0.6);
    ctx.save(); ctx.translate(CX, 640); ctx.scale(k, k); ctx.translate(-CX, -640);
    card(ctx, 70, 460, 940, 340, { alpha: a });
    jar(ctx, 220, 650, 1.1, C.lavender, a, 1 + 0.12 * Math.sin(t * 9));
    text(ctx, 'fig & cedar', 360, 610, { font: F.semi(44), color: C.lavDeep, align: 'left', alpha: a });
    text(ctx, 'really sells better', 360, 680, { font: F.semi(44), color: C.ink, align: 'left', alpha: a });
    tick(ctx, 900, 650, prog(t, T.believes, 0.5), 1.6, a);
    ctx.restore();
    text(ctx, 'Hypothesis test', CX, 900, { font: F.semi(64), color: C.lavDeep, alpha: a * prog(t, T.hypothesis - 0.1, 0.4) });
    tile(ctx, 'assume nothing', 300, 1040, { fill: C.lavender, color: C.ink, size: 36, alpha: a, scale: pop(t, T.assume - 0.1, 0.5) });
    arrow(ctx, 470, 1040, 560, 1040, C.muted, { k: prog(t, T.assume + 0.6, 0.4), width: 6, head: 20, alpha: a });
    tile(ctx, 'how surprising?', 740, 1040, { fill: C.peach, color: C.ink, size: 36, alpha: a, scale: pop(t, T.surprising - 0.1, 0.5) });
    montyAt(ctx, t, 940, 895, 100, T.b6 + 0.3, { alpha: a, hops: [T.believes + 0.4, T.surprising] });
  }

  window.SCENE = {
    title: 'Hypothesis tests',
    takeaway: "Assume nothing's going on, then ask how surprising your result would be.",
    section(t) {
      if (t < T.b2) return 'Hypothesis tests';
      if (t < T.b3) return 'The numbers';
      if (t < T.b4) return 'Imagine no difference';
      if (t < T.b5) return '1,000 shuffles';
      if (t < T.b6) return 'The p-value';
      return 'The decision';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { luck: C.peachDeep, shuffle: C.peachDeep, shuffles: C.peachDeep, gap: C.peachDeep, pvalue: C.salmonDeep, hypothesis: C.lavDeep, test: C.lavDeep, scent: C.lavDeep, nothing: C.lavDeep, surprising: C.peachDeep, '3': C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); shop(ctx, t); shuffles(ctx, t); decision(ctx, t); },
  };
})();

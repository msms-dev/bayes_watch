// Sample spaces: Monty helps a board game café settle which dice total is most likely. Pastel Lab style.
// Script: video/scripts/sample-spaces.md
(() => {
  const { C, F, Z, lerp, ease, prog, at, beat, text, card, tile, roundRect, clamp, pop, fadeOut, strokeOn, montyAt, dot, tick } = E;
  const CX = Z.cx, win = E.window;
  const T = {
    dice: at('dice?'), monty: at("monty's", 2.5), argument: at('argument.'),
    b2: beat(2), regulars: at('regulars'), most: at('most.', 8), newcomer: at('newcomer', 9), eleven: at('11', 13.9),
    b3: beat(3), lists: at('lists'), sample: at('sample', 17), make: at('make', 21), p16: at('6,', 23.3), p61: at('1.', 24.3), equally3: at('equally', 26),
    b4: beat(4), count: at('count', 28.4), two: at('2.', 31.5), seven: at('7.', 33.8), sixIn36: at('36', 36.3), oneInSix: at('six.', 38),
    b5: beat(5), totals: at('totals,', 41), event: at('event,'), group: at('group'),
    b6: beat(6), list6: at('list', 50.5), itself: at('itself.'),
  };
  const G = 80, gx = 300, gy = 580; // 6×6 grid of 80px cells
  const cell = (i, j) => [gx + (i - 1) * G + G / 2, gy + (j - 1) * G + G / 2];

  function die(ctx, x, y, s, n, rot, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = C.surface; ctx.strokeStyle = C.ink; ctx.lineWidth = 6; roundRect(ctx, -s / 2, -s / 2, s, s, s * 0.18); ctx.fill(); ctx.stroke();
    const p = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n];
    ctx.fillStyle = C.ink; p.forEach(([a, b]) => { ctx.beginPath(); ctx.arc(a * s * 0.26, b * s * 0.26, s * 0.085, 0, 6.283); ctx.fill(); });
    ctx.restore();
  }

  function hook(ctx, t) {
    const a = fadeOut(t, T.monty - 0.5, 0.5);
    if (a <= 0) return;
    const r = clamp(t / 1.6), sp = (1 - ease(r)) * 8;
    die(ctx, 400, 760, 180, t < 1.6 ? 1 + (Math.floor(t * 9) % 6) : 3, sp, a * pop(t, 0.1, 0.5));
    die(ctx, 680, 760, 180, t < 1.6 ? 1 + (Math.floor(t * 7 + 2) % 6) : 4, -sp * 0.8, a * pop(t, 0.25, 0.5));
    text(ctx, 'Most likely total?', CX, 1040, { font: F.semi(60), color: C.ink, alpha: a * prog(t, 0.6, 0.4) });
  }

  function cafe(ctx, t) {
    const a = Math.min(1, fadeOut(t, E.duration + 0.3, 0.5));
    if (t < T.monty - 0.3 || a <= 0) return;
    const k = pop(t, T.monty - 0.2, 0.7);
    ctx.save(); ctx.translate(CX, 800); ctx.scale(k, k); ctx.translate(-CX, -800);
    card(ctx, 70, 420, 940, 760, { alpha: a });
    text(ctx, 'The board game café', 190, 475, { font: F.semi(40), color: C.ink, align: 'left', alpha: a });
    ctx.restore();
    montyAt(ctx, t, 130, 472, 100, T.monty, { alpha: a, hops: [T.argument, T.oneInSix, T.itself] });
    if (k < 0.9) return;
    // Beat 2: the argument.
    const b2 = a * Math.min(prog(t, T.b2, 0.3), fadeOut(t, T.b3 - 0.2, 0.4));
    if (b2 > 0) {
      text(ctx, 'regulars', 300, 600, { font: F.semi(32), color: C.tealDeep, alpha: b2 * prog(t, T.regulars - 0.2, 0.4) });
      tile(ctx, '"7 comes up most!"', 380, 680, { fill: C.teal, color: C.ink, size: 40, alpha: b2, scale: pop(t, T.most - 0.6, 0.5) });
      text(ctx, 'newcomer', 780, 820, { font: F.semi(32), color: C.salmonDeep, alpha: b2 * prog(t, T.newcomer - 0.2, 0.4) });
      tile(ctx, '"every total 2–12 is equally likely"', CX, 900, { fill: C.salmonTint, color: C.ink, size: 34, alpha: b2, scale: pop(t, T.newcomer + 0.6, 0.5) });
      text(ctx, '1 in 11 each?', CX, 1030, { font: F.monoBold(50), color: C.salmonDeep, alpha: b2 * pop(t, T.eleven - 0.4, 0.5) });
    }
    // Beats 3–6: the 6×6 grid.
    const gA = a * prog(t, T.b3, 0.3);
    if (gA > 0) {
      const fadeG = t > T.b6 ? 0.35 : 1;
      for (let i = 1; i <= 6; i++) {
        text(ctx, `${i}`, cell(i, 1)[0], gy - 26, { font: F.monoBold(30), color: C.blueDeep, alpha: gA * prog(t, T.make - 0.6, 0.4) * fadeG });
        text(ctx, `${i}`, gx - 30, cell(1, i)[1], { font: F.monoBold(30), color: C.peachDeep, alpha: gA * prog(t, T.make - 0.6, 0.4) * fadeG });
      }
      for (let j = 1; j <= 6; j++) for (let i = 1; i <= 6; i++) {
        const [x, y] = cell(i, j), n = (j - 1) * 6 + (i - 1);
        const kk = pop(t, T.make + n * 0.035, 0.35);
        if (kk <= 0.01) continue;
        const sum = i + j;
        let fill = C.bg;
        if (t > T.two - 0.4 && sum === 2) fill = C.salmonTint;
        if (t > T.seven - 0.5 && sum === 7) fill = C.teal;
        if ((t > T.p16 - 0.4 && t < T.b4 && i === 1 && j === 6) || (t > T.p61 - 0.4 && t < T.b4 && i === 6 && j === 1)) fill = C.peach;
        ctx.save(); ctx.globalAlpha = gA * fadeG; ctx.translate(x, y); ctx.scale(kk, kk); ctx.fillStyle = fill; ctx.strokeStyle = C.border; ctx.lineWidth = 2; roundRect(ctx, -G / 2 + 4, -G / 2 + 4, G - 8, G - 8, 10); ctx.fill(); ctx.stroke(); ctx.restore();
        const showSum = t > T.count - 0.2;
        text(ctx, showSum ? `${sum}` : `${i},${j}`, x, y, { font: showSum ? F.monoBold(30) : F.mono(22), color: C.ink, alpha: gA * kk * fadeG });
      }
      if (t > T.b3 && t < T.b4) text(ctx, '36 pairs, all equally likely', CX, 1110, { font: F.semi(34), color: C.ink, alpha: gA * prog(t, T.equally3 - 0.4, 0.4) });
      if (t > T.b4 && t < T.b5) text(ctx, 'P(7) = 6/36 = 1/6', CX, 1110, { font: F.monoBold(44), color: C.tealDeep, alpha: gA * pop(t, T.sixIn36 - 0.6, 0.5) });
      // Beat 5: the event ring around the 7s.
      if (t > T.b5) {
        const ra = gA * prog(t, T.event - 0.3, 0.5) * fadeG;
        ctx.save(); ctx.globalAlpha = ra; ctx.translate(gx + 3 * G, gy + 3 * G); ctx.rotate(-Math.PI / 4); ctx.strokeStyle = C.lavDeep; ctx.lineWidth = 6; roundRect(ctx, -6 * G * 0.71 - 6, -G * 0.52, 12 * G * 0.71 + 12, G * 1.04, 40); ctx.stroke(); ctx.restore();
        if (t < T.b6) text(ctx, 'event: "total is 7" = 6 outcomes', CX, 1110, { font: F.semi(34), color: C.lavDeep, alpha: ra });
      }
      if (t > T.b6) {
        text(ctx, 'list what can happen first', CX, 1110, { font: F.semi(40), color: C.ink, alpha: a * prog(t, T.list6 - 0.3, 0.4) });
        tick(ctx, CX, 800, prog(t, T.itself - 1, 0.5), 3, a);
      }
    }
  }

  window.SCENE = {
    title: 'Sample spaces and events',
    takeaway: 'List every equally likely outcome before you work out any chances.',
    section(t) {
      if (t < T.b2) return 'Sample spaces';
      if (t < T.b3) return 'The argument';
      if (t < T.b4) return 'List everything';
      if (t < T.b5) return 'Count the pairs';
      if (t < T.b6) return 'Events';
      return 'List first';
    },
    sectionAlpha(t) { return [T.b2, T.b3, T.b4, T.b5, T.b6].reduce((m, c) => Math.min(m, 1 - win(t, c - 0.25, c + 0.25, 0.25)), 1); },
    keywords: { sample: C.blueDeep, space: C.blueDeep, event: C.lavDeep, '7': C.tealDeep, '36': C.ink, pairs: C.peachDeep, totals: C.salmonDeep },
    draw(ctx, t) { hook(ctx, t); cafe(ctx, t); },
  };
})();
